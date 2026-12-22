'use strict';
/* TYPE OR DIE - tiny static file + WebSocket room relay server.
   Run: npm install && npm start  (or PORT=xxxx node server.js) */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { WebSocketServer } = require('ws');

const PORT = Number(process.env.PORT) || 8080;
const ROOT = __dirname;
const MAX_PLAYERS = 8;
const CODE_LEN = 4;
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

const server = http.createServer(function(req, res) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch (e) {
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    res.end('bad request');
    return;
  }
  if (pathname === '/') pathname = '/index.html';
  const file = path.resolve(ROOT, '.' + pathname);
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('forbidden');
    return;
  }
  fs.readFile(file, function(err, data) {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    res.end(data);
  });
});

const wss = new WebSocketServer({ server: server, path: '/ws', maxPayload: 2 * 1024 * 1024 });
const rooms = new Map();
let nextId = 1;

function send(ws, obj) {
  if (ws.readyState === 1) {
    try { ws.send(JSON.stringify(obj)); } catch (e) {}
  }
}

function genCode() {
  for (let tries = 0; tries < 200; tries++) {
    let code = '';
    for (let i = 0; i < CODE_LEN; i++) code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    if (!rooms.has(code)) return code;
  }
  return null;
}

function peersOf(room) {
  return room.members.map(function(m) { return { id: m.id, host: m.id === room.hostId }; });
}

function leaveRoom(ws) {
  const room = ws.room;
  if (!room) return;
  ws.room = null;
  room.members = room.members.filter(function(m) { return m !== ws; });
  if (ws.id === room.hostId) {
    rooms.delete(room.code);
    for (const m of room.members) {
      send(m, { type: 'room-closed', reason: 'HOST LEFT' });
      m.room = null;
    }
    room.members = [];
  } else {
    for (const m of room.members) send(m, { type: 'peer-leave', id: ws.id });
    if (room.members.length === 0) rooms.delete(room.code);
  }
}

wss.on('connection', function(ws) {
  ws.id = 'p' + (nextId++);
  ws.room = null;
  ws.isAlive = true;
  ws.on('pong', function() { ws.isAlive = true; });
  ws.on('message', function(raw) {
    let m;
    try { m = JSON.parse(raw.toString()); } catch (e) { return; }
    if (!m || typeof m !== 'object') return;
    if (m.type === 'create') {
      if (ws.room) leaveRoom(ws);
      const code = genCode();
      if (!code) { send(ws, { type: 'error', message: 'NO ROOMS AVAILABLE' }); return; }
      const room = { code: code, hostId: ws.id, members: [ws] };
      rooms.set(code, room);
      ws.room = room;
      send(ws, { type: 'room', code: code, id: ws.id, host: true, peers: peersOf(room) });
      return;
    }
    if (m.type === 'join') {
      const code = String(m.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, CODE_LEN);
      if (ws.room) leaveRoom(ws);
      const room = rooms.get(code);
      if (!room) { send(ws, { type: 'error', message: 'ROOM NOT FOUND' }); return; }
      if (room.members.length >= MAX_PLAYERS) { send(ws, { type: 'error', message: 'ROOM FULL' }); return; }
      ws.room = room;
      room.members.push(ws);
      send(ws, { type: 'room', code: code, id: ws.id, host: false, peers: peersOf(room) });
      for (const other of room.members) {
        if (other !== ws) send(other, { type: 'peer-join', id: ws.id });
      }
      return;
    }
    if (m.type === 'msg') {
      const room = ws.room;
      if (!room) return;
      const out = JSON.stringify({ type: 'msg', from: ws.id, data: m.data });
      for (const other of room.members) {
        if (other !== ws && other.readyState === 1) {
          try { other.send(out); } catch (e) {}
        }
      }
      return;
    }
    if (m.type === 'leave') leaveRoom(ws);
  });
  ws.on('close', function() { leaveRoom(ws); });
  ws.on('error', function() {});
});

const heartbeat = setInterval(function() {
  for (const ws of wss.clients) {
    if (!ws.isAlive) { ws.terminate(); continue; }
    ws.isAlive = false;
    try { ws.ping(); } catch (e) {}
  }
}, 30000);
wss.on('close', function() { clearInterval(heartbeat); });

server.listen(PORT, function() {
  console.log('TYPE OR DIE listening on http://localhost:' + PORT);
});
