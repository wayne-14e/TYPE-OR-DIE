import { DurableObject } from 'cloudflare:workers';

/* TYPE OR DIE - Cloudflare Workers + Durable Objects deployment.
   Serves the static game through Workers Static Assets and relays rooms
   through one hibernatable Durable Object. No cron jobs or long-lived
   Node process required. Deploy with: npm run deploy:cf */

const MAX_PLAYERS = 8;
const CODE_LEN = 4;
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function safeSend(ws, data) {
  try {
    if (ws.readyState === 1) ws.send(typeof data === 'string' ? data : JSON.stringify(data));
  } catch (e) {}
}

function newId() {
  return 'p' + crypto.randomUUID().replace(/-/g, '').slice(0, 12);
}

export class GameRelay extends DurableObject {
  members(code) {
    const out = [];
    for (const ws of this.ctx.getWebSockets()) {
      const att = ws.deserializeAttachment();
      if (att && att.room === code) out.push({ ws, att });
    }
    return out;
  }

  peersOf(code) {
    return this.members(code).map(function(m) {
      return { id: m.att.id, host: !!m.att.host };
    });
  }

  genCode() {
    const used = new Set();
    for (const ws of this.ctx.getWebSockets()) {
      const att = ws.deserializeAttachment();
      if (att && att.room) used.add(att.room);
    }
    for (let tries = 0; tries < 200; tries++) {
      const bytes = new Uint8Array(CODE_LEN);
      crypto.getRandomValues(bytes);
      let code = '';
      for (let i = 0; i < CODE_LEN; i++) code += CODE_CHARS[bytes[i] % CODE_CHARS.length];
      if (!used.has(code)) return code;
    }
    return null;
  }

  leaveRoom(ws) {
    const att = ws.deserializeAttachment();
    if (!att || !att.room) return;
    const code = att.room;
    const wasHost = !!att.host;
    try { ws.serializeAttachment({ id: att.id, room: null, host: false }); } catch (e) {}

    const others = this.members(code);
    if (wasHost) {
      const out = JSON.stringify({ type: 'room-closed', reason: 'HOST LEFT' });
      for (const m of others) {
        try { m.ws.serializeAttachment({ id: m.att.id, room: null, host: false }); } catch (e) {}
        safeSend(m.ws, out);
      }
    } else {
      const out = JSON.stringify({ type: 'peer-leave', id: att.id });
      for (const m of others) safeSend(m.ws, out);
    }
  }

  async fetch(request) {
    const upgrade = request.headers.get('Upgrade');
    if (!upgrade || upgrade.toLowerCase() !== 'websocket') {
      return new Response('Expected WebSocket upgrade', { status: 426 });
    }
    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ id: newId(), room: null, host: false });
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, raw) {
    let m;
    try {
      const text = typeof raw === 'string' ? raw : new TextDecoder().decode(raw);
      m = JSON.parse(text);
    } catch (e) { return; }
    if (!m || typeof m !== 'object') return;

    const att = ws.deserializeAttachment() || { id: newId(), room: null, host: false };
    if (!ws.deserializeAttachment()) ws.serializeAttachment(att);

    if (m.type === 'create') {
      if (att.room) { this.leaveRoom(ws); att.room = null; att.host = false; }
      const code = this.genCode();
      if (!code) { safeSend(ws, { type: 'error', message: 'NO ROOMS AVAILABLE' }); return; }
      att.room = code;
      att.host = true;
      ws.serializeAttachment(att);
      safeSend(ws, { type: 'room', code: code, id: att.id, host: true, peers: [{ id: att.id, host: true }] });
      return;
    }

    if (m.type === 'join') {
      const code = String(m.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, CODE_LEN);
      if (att.room) { this.leaveRoom(ws); att.room = null; att.host = false; }
      const existing = this.members(code);
      if (!existing.length) { safeSend(ws, { type: 'error', message: 'ROOM NOT FOUND' }); return; }
      if (existing.length >= MAX_PLAYERS) { safeSend(ws, { type: 'error', message: 'ROOM FULL' }); return; }
      att.room = code;
      att.host = false;
      ws.serializeAttachment(att);
      safeSend(ws, { type: 'room', code: code, id: att.id, host: false, peers: this.peersOf(code) });
      const out = JSON.stringify({ type: 'peer-join', id: att.id });
      for (const other of existing) {
        if (other.ws !== ws) safeSend(other.ws, out);
      }
      return;
    }

    if (m.type === 'msg') {
      if (!att.room) return;
      const out = JSON.stringify({ type: 'msg', from: att.id, data: m.data });
      for (const other of this.members(att.room)) {
        if (other.ws !== ws) safeSend(other.ws, out);
      }
      return;
    }

    if (m.type === 'leave') this.leaveRoom(ws);
  }

  async webSocketClose(ws, code, reason) {
    this.leaveRoom(ws);
    try {
      if (code >= 1000 && code < 5000 && ![1004, 1005, 1006, 1015].includes(code)) {
        ws.close(code, reason);
      } else {
        ws.close();
      }
    } catch (e) {}
  }

  async webSocketError(ws) {
    this.leaveRoom(ws);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/ws') {
      const upgrade = request.headers.get('Upgrade');
      if (!upgrade || upgrade.toLowerCase() !== 'websocket') {
        return new Response('Expected WebSocket upgrade', { status: 426 });
      }
      const id = env.GAME_RELAY.idFromName('global');
      return env.GAME_RELAY.get(id).fetch(request);
    }
    return env.ASSETS.fetch(request);
  }
};
