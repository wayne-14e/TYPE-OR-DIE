<div align="center">

<pre>
### # # ##  ###    #  ##    ##  ### ###
 #  # # # # #     # # # #   # #  #  #  
 #   #  ##  ##    # # ##    # #  #  ## 
 #   #  #   #     # # # #   # #  #  #  
 #   #  #   ###    #  # #   ##  ### ###
</pre>

**type a weapon. throw it. it comes back. try not to die.**

[![TYPE_OR_DIE](https://img.shields.io/badge/TYPE__OR__DIE-v1.0-ff3b3b?style=for-the-badge&labelColor=000000)](https://github.com/wayne-14e/TYPE-OR-DIE)
![ASCII](https://img.shields.io/badge/GFX-100%25%20ASCII-ff3b3b?style=for-the-badge&labelColor=000000)
![MERCY](https://img.shields.io/badge/MERCY-0%25-8a2222?style=for-the-badge&labelColor=000000)

![PLAYERS](https://img.shields.io/badge/PLAYERS-1%20OR%202-3d9bff?style=for-the-badge&labelColor=000000)
![FILES](https://img.shields.io/badge/FILES-index.html%20only-3d9bff?style=for-the-badge&labelColor=000000)
![BUILD](https://img.shields.io/badge/BUILD-none%20required-1e4f86?style=for-the-badge&labelColor=000000)
![STACK](https://img.shields.io/badge/STACK-vanilla%20JS%20%2B%20canvas-565656?style=for-the-badge&labelColor=000000&logo=javascript&logoColor=f7df1e)

![AUDIO](https://img.shields.io/badge/AUDIO-100%25%20WebAudio-3d9bff?style=for-the-badge&labelColor=000000)
![DEPS](https://img.shields.io/badge/DEPS-1%20font%20(VT323)-565656?style=for-the-badge&labelColor=000000)
![SIZE](https://img.shields.io/github/repo-size/wayne-14e/TYPE-OR-DIE?style=for-the-badge&labelColor=000000&color=565656)
[![STARS](https://img.shields.io/github/stars/wayne-14e/TYPE-OR-DIE?style=for-the-badge&labelColor=000000&color=ff3b3b&logo=github&logoColor=f0f0f0)](https://github.com/wayne-14e/TYPE-OR-DIE/stargazers)
[![LAST COMMIT](https://img.shields.io/github/last-commit/wayne-14e/TYPE-OR-DIE?style=for-the-badge&labelColor=000000&color=3d9bff&logo=git&logoColor=f0f0f0)](https://github.com/wayne-14e/TYPE-OR-DIE/commits/main)

</div>

**TYPE OR DIE** is a single-file, browser-based ASCII arena brawler for one or two players on one keyboard.
You don't pick a weapon — you **type** it. Every letter you forge becomes damage, reach, speed, or a terrible mistake.
Then you hit things with it, throw it, call it back, and watch it lose a letter every time it connects.
Everything on screen is made of characters. No sprites, no images, no engine, no mercy.

```text
+------------------------------------------------------------------------+
| P1 <3 <3 <3 <3 </3                                        WAVE 07   x4 |
| [TNT#] OUT                                       SCORE 004200  FOES 05 |
|                                                                        |
|        .         .              ,^,               .                    |
|             .           .      (o.o)       .                           |
|   .     .         .    .       d| |b   .          .                    |
|              .    [=================]        .                         |
|    .          .               .            .         .                 |
|   .      .        o  BONK          .   .               .               |
|             .    /|\ ####     .             .                          |
|      .         . / \     .         .    [TNT]       .                  |
|          .           .        .   .      '---'   .                     |
|  .    .        .         .          .            .                     |
|====#====%====#====%====#====%====#====%====#====%====#====%====#====%==|
|####%####%####%####%####%####%####%####%####%####%####%####%####%####%##|
+------------------------------------------------------------------------+
```

---

## // QUICK START

No install. No build. No `node_modules` shaped hole in your soul. Just open the file.

```bash
git clone https://github.com/wayne-14e/TYPE-OR-DIE.git
cd TYPE-OR-DIE
xdg-open index.html    # Linux
open index.html        # macOS
start index.html       # Windows
```

Or double-click `index.html`. If you'd rather serve it:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

On the title screen: **`1`** for solo, **`2`** for duo, **`D`** to flip between **BRUTAL** and **MERCIFUL**.
Press **`H`** any time for the in-game field manual.

---

## // CONTROLS

Two players. One keyboard. Zero personal space.

| Action | Player 1 | Player 2 |
| :--- | :---: | :---: |
| Move | `A` / `D` | `←` / `→` |
| Jump (double jump) | `W` | `↑` |
| Drop through platform / fast-fall | `S` | `↓` |
| Swing weapon | `F` | `,` |
| Throw / recall weapon | `G` | `.` |
| Open forge / commit word | `Enter` | `/` |
| Cancel typing | `Esc` | `Esc` |

| Global key | What it does |
| :--- | :--- |
| `1` / `2` | Start solo / duo from the title screen (`Enter` also starts solo) |
| `D` | Toggle difficulty on the title screen (`BRUTAL` / `MERCIFUL`) |
| `M` | Sound on / off (remembered between sessions) |
| `H` | Field manual |
| `P` / `Esc` | Pause / resume |
| `R` | Restart (pause or game over) |
| `Q` | Quit to title |
| `Enter` | Rematch on game over |

> While one player is typing, the other player can still move and fight on their own keys.
> The keyboard is shared. The blame is also shared.

---

## // FORGE YOUR WEAPON

Press your **type** key, hammer out up to **12 printable ASCII characters**, then press it again.
That string is now a weapon with its own damage, reach, cooldown, and knockback.

```text
    +------------------------------------+
    | P1 TYPING...                       |
    | +--------------------------------+ |
    | | TNT#~!                         | |
    | +--------------------------------+ |
    | TNT=bomb  #x1 heavy  * boom        |
    | !x1 knock  ~x1 fast                |
    | 12 chars max. any ascii.           |
    | ENTER=FORGE  ESC=CANCEL            |
    +------------------------------------+
```

### Traits

| Symbol / word | Effect |
| :--- | :--- |
| `#` | **Heavy.** +2 damage per `#`, slightly slower swing. Damage caps at 24. |
| `*` | **Explosive.** A thrown word detonates on impact for a small blast (enemies only). |
| `!` | **Knockback.** +90 knockback force per `!`. Send them to the other wall. |
| `~` | **Swift.** Swing cooldown × 0.82 per `~`, down to a 0.22 s floor. Also flies faster when thrown. |
| `TNT` | **It's a bomb.** Hitting an enemy with it detonates at the tip and can catch you in the blast too. Throwing it clears the room. |
| `BONK` | **Certified bonk.** ×2.5 swing knockback and a 40% chance of a `BONK.` popup. |
| `<3` | **Weaponized love.** Kills with this word heal +1 heart (up to 5). |

### The numbers

```text
damage   = min(24, 2 + len + 2 * count('#'))
reach    = 24 + 7 * len                         # pixels
cooldown = max(0.22,
  (0.34 + 0.012 * len + 0.03 * count('#')) * 0.82 ** count('~'))
knock    = 160 + 90 * count('!')

bare fists: 2 damage, 30 reach, 0.28 s cooldown, no throw
thrown hit: 4 + 2 * len + 3 * count('#'), then chips 2 letters
recall:     pierces every enemy on the way home for 3 + len
```

### The fine print

- **Weapons degrade.** Every hit chips one letter off the end (a thrown impact chips two). Empty string = empty hands = fists.
- **Throwing is free.** The word leaves your hand, sticks in walls, floors, and platforms, and waits for you.
  Press throw again to recall it — it homes back, pierces everything, and catches in your hand.
- **`TNT`** detonates when a swing connects (95 px, 26 damage, and yes it can hurt you too); thrown, it's a
  100 px, 28-damage room-ender. It does not lose letters.
- **`BONK`** is not a magic damage word. It is a magic *yeet* word. Use accordingly.

---

## // BESTIARY

```text
 ,^,        .-.       \#####/       ,#######,
(o.o)      (o_o)      [O _ O]      ( O     O )
d| |b      /|*|\      /|###|\      |[=======]|
                      d | | b      /|#######|\
                                   d |## ##| b
                                    //     \\
 IMP        SPIT       BRUTE           MEGA
```

| Enemy | Base HP | Score | What it does |
| :--- | :---: | :---: | :--- |
| **IMP** | 6 | 10 | Hops at you and bites. Occasionally jumps alarmingly high. |
| **SPIT** | 5 | 15 | Keeps its distance and lobs `*` projectiles. Parry them with a swing for +5 and a `PARRY!`. |
| **BRUTE** | 26 | 40 | Telegraphs a `!`, then lunges. Big, angry, hittable. |
| **MEGA** | 70 | 120 | Ground-pounds out two floor shockwaves — jump them. Enrages below 30% HP (+50% speed). |

Enemies pull themselves out of the floor character by character, then get faster and tankier every wave:

```text
enemy HP    = base * (1 + wave * 0.05 + (BRUTAL ? 0.12 : 0))
enemy speed = base * (1 + min(0.55, wave * 0.035) + (BRUTAL ? 0.08 : 0))
```

### FUSION

From **wave 3**, two walkers will abandon their friends and slide toward each other to fuse.

- **Imp/Spit + Imp/Spit → BRUTE.** From **wave 5**, two **BRUTEs** can fuse into a **MEGA** (never more than two MEGAs at once).
- A fusion is born with **110% of its parents' combined HP** and an announcement nobody asked for:
  `FUSION!!`, `OH LAWD IT COMES`, `THEY COMBINED. WHY.`, `MEGA MERGE`.
- Kill either participant while it's sliding to interrupt the merge, get a `DENIED.`, and bank +10 points.
- In the title-screen demo, the AI does this to itself constantly. It's fine. Everything is fine.

---

## // FIELD MANUAL

- **TNT crates** spawn before waves. Hit one to light a 0.9 s fuse; nearby crates chain-react in 0.35 s.
  The blast is 115 px, hits everyone, and permanently redecorates the floor. Hit it. Run.
- **Platforms** are real. Double-jump, drop through with down, fast-fall, and camp like a coward.
  The MEGA's shockwaves only travel along the floor.
- **Combos** build if you kill within 2.5 s. Multiplier climbs to **×5** with `TRIPLE!!` and `RAMPAGE!!` popups.
- **Wave clear** pays `25 × wave` points and heals **+2 hearts** on `MERCIFUL` / **+1 heart** on `BRUTAL`.
  Starting a run and every new wave gives you a short prep countdown; every third wave brings an extra TNT crate.
- **DUO revive:** stand on a fallen partner's grave for 2.2 s (grounded, on the floor) to bring them back with
  2 hearts and 2 s of invulnerability. If you both go down, time slows, the skull arrives, and the run is over.
- **Difficulty:** `BRUTAL` gives enemies +12% HP, +8% speed, 20% more imps and spits, faster assembly,
  a leaner wave heal, and allows 15 enemies on screen at once (vs 13 on `MERCIFUL`).
- **Touch screens:** solo is recommended. On-screen buttons cover move/jump/hit/throw/type, and a hidden input
  opens the soft keyboard for forging. Player 2 still needs a real keyboard.
- **Auto-pause:** switching tabs or losing window focus pauses the game. The arena waits. It's patient.

<details>
<summary><b>// WAVE TITLES (waves 01–10)</b></summary>

```text
01  HELLO WORLD
02  THEY BROUGHT FRIENDS
03  MERGE CONFLICT
04  GIT PUSH --FORCE
05  SEGFAULT SOCIETY
06  STACK OVERFLOW
07  NULL POINTER EXCEPTION
08  THE FUSION ECONOMY
09  KERNEL PANIC
10  BOSS MEETING
```

After wave 10 the names get shuffled from `OVERTIME`, `NO REFUNDS`, `CTRL+ALT+DEFEAT`,
`404: MERCY NOT FOUND`, `RUNTIME TERROR`, `BRUTE FORCE`, `MEMORY LEAK`, and `UNHANDLED EXCEPTION`.

</details>

---

## // UNDER THE HOOD

- **One file.** `index.html` is the markup, the terminal-styled CSS, and the entire game. No bundler, no transpiler, no framework.
- **Pure glyph rendering.** A fixed `800 × 494` canvas on an `8 × 13` character grid; every star, sprite, particle,
  shockwave, HUD label, and skull is drawn glyph by glyph with Canvas 2D `fillText`.
  The title and wave banners use a hand-built 3×5 pixel alphabet made of `#` characters.
- **Synthesized audio.** All sound effects are WebAudio oscillators and filtered noise — no audio files.
  A procedural four-note bassline runs on the title and in play, speeding up from 96 BPM as waves climb (capped at 150).
- **Fixed-step simulation.** 60 Hz accumulator loop with hitstop, screen shake, slow-motion death, and a separate
  offscreen canvas for the pre-rendered ASCII terrain.
- **The only external dependency** is the `VT323` font from `@fontsource/vt323` via jsDelivr. If it fails to load,
  the game falls back to `monospace` and keeps swinging.
- **Persistence.** Best score/wave live in `localStorage` under `tod_best_v1`; the mute switch lives under `tod_snd`.
- **Debug hook.** `window.__TOD` exposes `{ G, startGame, toTitle }` from the console. Break it responsibly.

```text
type_or_die/
└── index.html    # the whole game. all of it. 100% ASCII, 0% mercy.
```

---

## // LAST WORDS

Possible epitaphs, depending on how badly you typed:

```text
"skill issue detected."
"the alphabet won this round."
"typed too slow."
"git commit -m 'dead'"
"404: player not found."
"the letters send their regards."
```

<div align="center">

```text
> type a weapon. throw it. it comes back. try not to die.
```

**everything is letters. even the pain.**

</div>
