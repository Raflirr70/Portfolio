(() => {
  'use strict';

  const host = document.querySelector('#thelab-playground .wrap');
  if (!host || document.querySelector('#rpg-game')) return;

  const style = document.createElement('style');
  style.textContent = `
    #rpg-launch{margin:22px 0 0;padding:12px 20px;border:1px solid #c6f36b;background:var(--accent);color:#111115;border-radius:40px;font:600 13px 'Space Grotesk',sans-serif;cursor:pointer}
    #rpg-game-popup{width:min(760px,calc(100% - 24px));max-height:calc(100dvh - 28px);margin:auto;padding:0;color:#172019;background:#f7f8f4;border:1px solid #fff;border-radius:12px;box-shadow:0 18px 70px #000b;overflow:hidden}
    #rpg-game-popup::backdrop{background:#050607c9;backdrop-filter:blur(5px)}#rpg-popup-head{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:64px;padding:11px 18px;background:linear-gradient(115deg,#fff 0%,#f2f5ee 58%,#e9f1e4 100%);border-bottom:1px solid #cbd8c4;box-shadow:0 3px 12px #17201912;font:14px 'JetBrains Mono',Consolas,monospace}#rpg-popup-head .rg-brand{display:flex;align-items:center;gap:12px;min-width:0}#rpg-popup-head .rg-brand-icon{display:grid;place-items:center;width:34px;height:34px;border-radius:9px;background:#162218;color:#b6f18a;box-shadow:0 3px 10px #16221835;font:bold 13px 'JetBrains Mono',monospace}#rpg-popup-head .rg-brand-kicker{display:block;margin-bottom:2px;color:#687a62;font-size:8px;font-weight:700;letter-spacing:1.8px}#rpg-popup-head h2{margin:0;color:#172019;font:700 15px 'Space Grotesk',sans-serif;letter-spacing:.2px}#rpg-popup-head button{position:relative;flex:0 0 15px;width:15px;height:15px;padding:0;background:#ff5f57;border:1px solid #e0443e;border-radius:50%;box-shadow:inset 0 1px 1px #ffffff80,0 1px 3px #17201925;cursor:pointer}#rpg-popup-head button:hover{background:#ff4b43;transform:scale(1.08)}#rpg-popup-head button::after{content:'×';position:absolute;inset:-2px 0 0;color:#6d1b18;font:12px/14px Arial,sans-serif;opacity:0}#rpg-popup-head button:hover::after{opacity:1}
    #rpg-game{max-width:600px;margin:12px auto;padding:12px;background:#080b09;color:#c3f4a8;border:1px solid #456b48;border-radius:7px;outline:none;overflow:hidden;font:12px/1.3 'JetBrains Mono',Consolas,monospace}
    #rpg-game:focus{border-color:#a2e88b}#rpg-game pre{margin:0;white-space:pre;font:inherit;text-shadow:0 0 7px #91ff7150;min-width:max-content}#rpg-game .rg-hint{margin:8px 0 0;color:#8ba18a;font-size:10px}@media(max-width:600px){#rpg-game{font-size:10px;padding:8px}#rpg-popup-head{gap:9px;padding:10px;font-size:11px}}@media(max-width:480px){#rpg-game{font-size:8px}}@media(max-width:360px){#rpg-game{font-size:6px}}@media(max-height:600px) and (min-width:481px){#rpg-game{font-size:9px}}
  `;
  document.head.append(style);

  const existingLauncher = host.querySelector('#rpg-launch');
  const launcher = existingLauncher || document.createElement('button');
  if (!existingLauncher) {
    launcher.id = 'rpg-launch';
    launcher.type = 'button';
    launcher.textContent = 'Mainkan Game ↗';
  }

  const popup = document.createElement('dialog');
  popup.id = 'rpg-game-popup';
  const header = document.createElement('div');
  header.id = 'rpg-popup-head';
  header.innerHTML = '<div class="rg-brand"><span class="rg-brand-icon">&gt;_</span><div><span class="rg-brand-kicker">THELAB / CONSOLE RPG</span><h2>The Last CMD: Repeat</h2></div></div><button type="button" aria-label="Tutup game" title="Tutup game"></button>';

  const root = document.createElement('div');
  root.id = 'rpg-game';
  root.tabIndex = 0;
  root.setAttribute('aria-label', 'RPG console');
  root.innerHTML = '<pre></pre><div class="rg-hint">Gunakan keyboard untuk memainkan game</div>';
  popup.append(header, root);
  host.append(popup);
  if (!existingLauncher) host.append(launcher);
  let previousScrollStyle;
  launcher.addEventListener('click', () => {
    previousScrollStyle = { html: document.documentElement.style.overflow, body: document.body.style.overflow };
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    popup.showModal();
    root.focus();
  });
  header.querySelector('button').addEventListener('click', () => popup.close());
  popup.addEventListener('close', () => {
    if (previousScrollStyle) {
      document.documentElement.style.overflow = previousScrollStyle.html;
      document.body.style.overflow = previousScrollStyle.body;
      previousScrollStyle = null;
    }
    launcher.focus();
  });

  const names = ['Knife', 'Long Sword', 'Bow', 'Cross Bow', 'Tongkat', 'Magic Core', 'Armor Ringan', 'Armor Berat'];
  const rand = n => Math.floor(Math.random() * n);
  const random = (min, max) => min + rand(max - min + 1);
  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
  const freshItem = name => ({ name: name || ' ', str: 1, agi: 1, int: 1, hp: 1, def: 1, dmg: 2 });
  const armorStart = freshItem();
  const weaponStart = freshItem('Ranting');

  const game = {
    day: 1, place: 'Home', menu: 'game', selected: 0, job: 'Tidak Ada', level: 1,
    hp: 0, str: 1, agi: 1, int: 1, damage: 1, defense: 0,
    exp: 0, needExp: 10, statUp: 0, monster: { hp: 3, level: 1, damage: 3, defense: 2, xp: 3 },
    inventory: [weaponStart], weapon: weaponStart, armor: armorStart,
    message: '', messageAt: null, animation: '', itemPopup: null, monsterHit: false, playerHit: false, dead: false, busy: false, exit: false
  };

  function calculate() {
    game.hpMax = 8 + (game.str + game.weapon.str + game.armor.str) * 2;
    game.defense = Math.trunc((game.agi + game.weapon.agi + game.armor.agi) / 2);
    if (game.job === 'Warrior') game.damage = 2 + game.int + Math.trunc(game.weapon.int / 4) + Math.trunc((game.str + game.armor.str + game.weapon.str) / 4);
    else if (game.job === 'Archer') game.damage = 2 + game.int + Math.trunc(game.weapon.int / 4) + Math.trunc((game.agi + game.armor.agi + game.weapon.agi) / 4);
    else if (game.job === 'Mage') game.damage = 2 + game.int + Math.trunc(game.weapon.int / 2) + game.int + game.armor.int + game.weapon.int;
    else game.damage = 2 + game.int + Math.trunc(game.weapon.int / 4);
  }
  calculate();
  game.hp = game.hpMax + game.weapon.hp + game.armor.hp;

  function itemStats(item, type, level) {
    const l = level;
    const s = l - 1;
    switch (type) {
      case 0: item.str = (l - 1) * 2; item.agi = rand(4) + s * 3 + 1; item.int = s; item.dmg = rand(3) + s * 2 + 1 + Math.trunc(1 / 2) + Math.trunc(1 / 2); item.hp = s; item.def = l; break;
      case 1: item.str = rand(6) + s * 5 + 2; item.agi = s; item.int = s; item.dmg = rand(4) + l * 2 + 1 + 1; item.hp = rand(3) + s * 2; item.def = l; break;
      case 2: item.str = s; item.agi = rand(6) + s * 5 + 1; item.int = s; item.dmg = rand(2) + l * 2 + 1 + 1; item.hp = rand(4) + s * 2; item.def = s; break;
      case 3: item.str = s * 2; item.agi = rand(3) + s * 3 + 2; item.int = s; item.dmg = rand(2) + l * 2 + 1 + 1 + Math.trunc(1 / 2); item.hp = s * 2; item.def = s; break;
      case 4: item.str = s * 2; item.agi = s; item.int = rand(3) + s * 3 + 1; item.dmg = rand(2) + l * 2 + 1 + 2; item.hp = s; item.def = s; break;
      case 5: item.str = s; item.agi = s * 2; item.int = rand(5) + s * 3 + 1; item.dmg = rand(2) + l * 2 + 1 + 2; item.hp = s; item.def = s; break;
      case 6: item.str = s * 2 + 1; item.agi = s * 2; item.int = 0; item.dmg = 0; item.hp = s * 2; item.def = s + 1; break;
      case 7: item.str = rand(6) + s * 5 + 2; item.agi = s * -2; item.int = 0; item.dmg = 0; item.hp = s * 2; item.def = s * 2 + 1; break;
    }
  }

  function spawnMonster() {
    const level = rand(game.level) + 1;
    const range = rand(0x7fffffff) | 0;
    game.monster = {
      level,
      damage: range & (level + level * 2 + 2),
      defense: rand(level) + level * 2 - 1,
      hp: rand(level * 2) + level * 3 + 2,
      xp: 0
    };
    game.monster.xp = game.monster.damage + game.monster.defense + 1;
    game.message = 'Monster muncul...'; game.messageAt = [48, 3];
  }

  function draw() {
    const cols = 76, rows = 28;
    const screen = Array.from({ length: rows }, () => Array(cols).fill(' '));
    const put = (x, y, text) => {
      if (y < 0 || y >= rows) return;
      [...String(text)].forEach((char, index) => { if (x + index >= 0 && x + index < cols) screen[y][x + index] = char; });
    };
    const text = (x, y, value) => put(x, y, value);

    if (game.menu === 'game') {
      text(1, 1, `Day ${game.day}`);
      text(2, 3, `Level    : ${game.level}`);
      text(2, 4, `HP       : ${game.hp} / ${game.hpMax + game.weapon.hp + game.armor.hp}`);
      text(3, 25, 's = Status'); text(3, 26, 'i = Inventory');
    } else if (game.menu === 'inventory') {
      text(3, 25, 's = Status'); text(3, 26, 'i = Inventory');
    } else if (game.menu === 'status') {
      text(3, 25, 's = Status'); text(3, 26, 'i = Inventory');
    }

    if (game.menu === 'inventory') {
      for (let x = 3; x < 70; x++) { put(x, 1, '='); put(x, 3, '='); put(x, 20, '='); }
      for (let y = 1; y < 21; y++) { put(1, y, '||'); put(20, y, '|'); put(30, y, '|'); put(40, y, '|'); put(50, y, '|'); put(60, y, '|'); put(70, y, '||'); }
      text(7, 2, 'Senjata'); text(22, 2, 'Damage'); text(33, 2, 'Armmor'); text(44, 2, 'Str'); text(54, 2, 'Agi'); text(64, 2, 'Int');
      game.inventory.forEach((item, index) => {
        const y = index + 4;
        if (item === game.weapon || item === game.armor) text(17, y, '(E)');
        text(4, y, item.name); text(23, y, item.dmg); text(33, y, item.def); text(43, y, item.str); text(53, y, item.agi); text(63, y, item.int);
      });
      text(0, game.selected + 4, '==>'); text(70, game.selected + 4, '<==');
    } else if (game.menu === 'status') {
      for (let x = 3; x < 70; x++) { put(x, 1, '='); if (x < 40) put(x, 14, '='); put(x, 20, '='); }
      for (let y = 1; y < 21; y++) { put(1, y, '||'); put(40, y, '|'); put(70, y, '||'); }
      ['       .*****.       ', "       | '_' |       ", '        *****        ', '     .*********.     ', '     |=*     *=|     ', '    .|=*     *=|.    ', '       *******       ', '       []   []       ', '       []   []       '].forEach((line, i) => text(15, i + 4, line));
      text(16, 15, 'EQUIPMENT'); text(3, 17, `Senjata : ${game.weapon.name}`); text(3, 18, `Armmor  : ${game.armor.name}`);
      text(53, 2, 'STATUS'); text(5, 3, 'Player 1'); text(5, 5, 'Job :'); text(7, 6, game.job);
      text(42, 4, `Level       : ${game.level}`); text(42, 5, `Exp         : ${game.exp}/(${game.needExp})`);
      text(42, 7, `HP          : ${game.hp}/${game.hpMax + game.weapon.hp + game.armor.hp}`);
      text(42, 8, `Damage      : ${game.damage + game.weapon.dmg + game.armor.dmg}`);
      text(42, 9, `Deffend     : ${game.defense + game.weapon.def + game.armor.def}`);
      text(42, 12, `STR         : ${game.str + game.weapon.str + game.armor.str}`);
      text(42, 13, `AGI         : ${game.agi + game.weapon.agi + game.armor.agi}`);
      text(42, 14, `INT         : ${game.int + game.weapon.int + game.armor.int}`);
      text(42, 17, `Inventory   : ${game.inventory.length}/16`); text(42, 18, 'Sta UP      : 0');
      for (let y = 12; y <= 14; y++) text(62, y, `(${game.statUp})`);
      text(66, game.selected + 12, '<==');
    } else {
      if (game.place === 'Home') {
        text(6, 10, 'Battle'); text(6, 11, 'Sleep'); text(6, 12, 'Exit Game'); text(20, game.selected + 10, '<==');
      } else {
        if (game.monster.hp <= 0) {
          ['       ._______.        ', '     .* _    _  *-      ', '    |.  X    X    |     ', '      `**********`      '].forEach((line, i) => text(50, i + 7, line));
        } else if (game.monsterHit) {
          ['      .*-----.*.       ', '     * .     . *        ', '    *   x   x   *       ', '   |   <  ^  >   |      ', '    *  ._____.  *       ', '      `*******`         '].forEach((line, i) => text(50, i + 5, line));
        } else {
          ['        .-----.        ', '      .*       **      ', '     *  _  _     *     ', '    |   #  #      *    ', '     *.          *     ', '       `********`      '].forEach((line, i) => text(50, i + 5, line));
        }
        text(50, 12, `       HP  = ${game.monster.hp}`);
        text(40, 20, 'Attack'); text(40, 21, 'Skill (50%)'); text(40, 22, 'Run'); text(35, game.selected + 20, '==>');
      }
      const artX = game.place === 'Home' ? 40 : 5;
      const playerArt = game.playerHit
        ? ['       .******.        ', '      *  >  <  *       ', '     *   o  o   *      ', '     *    __    *      ', '      * __ ___ *       ', '         |  |          ', '  =*****-.  .-*****=   ', '  |||:****--****:|||   ', ' ||| :**********: |||  ', ' ||| :**********: |||  ']
        : ['       .******.        ', '      *        *       ', '     *          *      ', '     *          *      ', '      * __ ___ *       ', '         |  |          ', '  =*****-.  .-*****=   ', '  |||:****--****:|||   ', ' ||| :**********: |||  ', ' ||| :**********: |||  '];
      playerArt.forEach((line, i) => text(artX, i + 13, line));
    }

    if (game.menu === 'game' && game.message) {
      const [x, y] = game.messageAt || [2, 23];
      text(x, y, game.message);
    }
    if (game.menu === 'game' && game.animation) text(60, 10, game.animation);
    if (game.itemPopup) {
      const width = 44, x = Math.floor((cols - width) / 2), y = Math.floor((rows - 8) / 2);
      const border = `+${'-'.repeat(width - 2)}+`;
      const centered = value => {
        const label = String(value).slice(0, width - 2), innerWidth = width - 2;
        const left = Math.floor((innerWidth - label.length) / 2);
        return `|${' '.repeat(left)}${label}${' '.repeat(innerWidth - left - label.length)}|`;
      };
      [border, centered('ITEM DIDAPATKAN'), centered(game.itemPopup.name), centered(`DMG ${game.itemPopup.dmg}   DEF ${game.itemPopup.def}`), centered(`STR ${game.itemPopup.str}   AGI ${game.itemPopup.agi}   INT ${game.itemPopup.int}`), centered(`HP +${game.itemPopup.hp}`), centered('Masuk ke Inventory'), border].forEach((line, index) => put(x, y + index, line));
    }
    root.querySelector('pre').textContent = screen.map(row => row.join('')).join('\n');
  }

  function showJob() {
    game.menu = 'job';
    const screen = ['Menu'];
    ['Warrior', 'Archer', 'Mage'].forEach((job, index) => screen.push(`${game.selected === index ? '==>' : '   '} ${index + 1}. ${job}`));
    screen.push('Masukan Pilihan : gunakan panah dan Enter');
    root.querySelector('pre').textContent = screen.join('\n');
  }
  function selectJob() {
    const job = ['Warrior', 'Archer', 'Mage'][game.selected];
    game.job = job;
    if (job === 'Warrior') { game.str += 15; game.agi += 5; }
    else if (job === 'Archer') { game.str += 2; game.agi += 15; game.int += 3; }
    else { game.str++; game.agi += 2; game.int += 17; }
    calculate(); game.hp = game.hpMax + game.weapon.hp + game.armor.hp;
    game.menu = 'game'; game.selected = 0; game.message = '';
    draw();
  }
  async function loot() {
    if (rand(0) !== 0) return;
    const type = rand(8), level = rand(game.level) + 1;
    const item = freshItem(names[type]); itemStats(item, type, level);
    game.inventory.push(item);
    game.itemPopup = item; draw(); await delay(1800);
    game.itemPopup = null; draw();
  }
  function levelUp() {
    game.level++;
    game.statUp += 5; game.damage++; game.hpMax++; game.str++; game.agi++; game.int++;
    game.needExp = 10 * (game.level * 2) - 10;
    game.exp = 0;
  }
  function hitMonster() {
    const damage = game.damage + game.weapon.dmg - game.monster.defense - rand(12);
    if (damage > 0) { game.monster.hp -= damage; game.message = `- ${damage} HP`; game.monsterHit = true; }
    else { game.message = 'Guard'; game.monsterHit = false; }
    game.messageAt = [60, 3];
  }
  async function monsterHit() {
    const damage = game.monster.damage - game.defense - rand(4);
    if (damage > 0) { game.hp -= damage; game.message = `- ${damage} HP`; game.playerHit = true; }
    else { game.message = 'Guard'; game.playerHit = false; }
    game.messageAt = [14, 11]; game.monsterHit = false;
    draw(); await delay(500); game.playerHit = false;
  }
  async function killReward() {
    game.exp += game.monster.xp;
    await loot();
  }
  async function sleepAtHome() {
    game.hp = game.hpMax + game.weapon.hp + game.armor.hp;
    game.messageAt = [45, 10];
    for (let heal = 0; heal <= 66; heal += 33) {
      game.message = `Heal = ${heal}%`; game.animation = ''; draw();
      for (let z = 0; z < 3; z++) { await delay(500); game.animation = 'Z '.repeat(z + 1); draw(); }
      let nextHeal = heal + 33;
      if (nextHeal === 99) nextHeal += 1;
      game.message = `Heal = ${nextHeal}%`; game.animation = ''; draw();
    }
    await delay(1000); game.animation = ''; game.message = ''; game.messageAt = null; game.day++;
  }
  async function death() {
    game.busy = true;
    const lines = ['¦¦   ¦¦       ¦¦¦¦    ¦¦¦¦¦   ¦¦¦¦¦', '¦¦   ¦¦       ¦¦ ¦¦     ¦¦    ¦¦   ', '¦¦   ¦¦       ¦¦  ¦¦    ¦¦    ¦¦¦¦ ', ' ¦¦ ¦¦        ¦¦ ¦¦     ¦¦    ¦¦   ', '  ¦¦¦         ¦¦¦¦    ¦¦¦¦¦   ¦¦¦¦¦'];
    root.querySelector('pre').textContent = lines.join('\n');
    for (let i = 0; i < lines.length; i++) await delay(200);
    root.querySelector('pre').textContent += '\n\n     Press any Key To Continue';
    game.dead = true; game.busy = false;
  }
  async function afterBattleAction() {
    if (game.exp >= game.needExp) levelUp();
    else if (game.hp <= 0) return death();
    if (game.job === 'Tidak Ada' && game.level === 10) return showJob();
    if (game.monster.hp <= 0) {
      game.message = 'Monster muncul'; draw(); await delay(2000); spawnMonster();
    }
    draw();
  }
  async function battleAction(index) {
    game.busy = true;
    if (index === 0) {
      hitMonster(); draw(); await delay(500); game.monsterHit = false;
      if (game.monster.hp <= 0) await killReward(); else await monsterHit();
    } else if (index === 1) {
      if (rand(2) === 1) {
        game.message = '^#$@#^'; draw(); await delay(500);
        hitMonster(); draw(); await delay(500); game.monsterHit = false;
        hitMonster(); draw(); await delay(500); game.monsterHit = false;
        if (game.monster.hp <= 0) await killReward();
      } else await monsterHit();
    } else {
      game.selected = 0; spawnMonster(); game.place = 'Home';
    }
    game.busy = false;
    await afterBattleAction();
  }
  function removeSelected() {
    if (game.inventory.length === 1) return;
    game.inventory.splice(game.selected, 1);
    game.selected = Math.min(game.selected, game.inventory.length - 1);
  }
  function equipSelected() {
    const item = game.inventory[game.selected];
    if (!item) return;
    if (item.name === 'Armor Ringan' || item.name === 'Armor Berat') game.armor = item;
    else game.weapon = item;
  }
  function screenRows() {
    if (game.menu === 'job') return 3;
    if (game.menu === 'inventory') return Math.min(15, game.inventory.length - 1);
    if (game.menu === 'status' || game.place === 'Home' || game.place === 'Battle') return 2;
    return 0;
  }

  root.addEventListener('pointerdown', () => root.focus());
  root.addEventListener('keydown', async event => {
    if (game.busy || game.exit) return;
    if (game.dead) {
      game.dead = false; game.hp = game.hpMax + game.weapon.hp + game.armor.hp; spawnMonster(); game.place = 'Home'; draw(); return;
    }
    if (game.menu === 'job') {
      if (event.key === 'ArrowUp') game.selected = Math.max(0, game.selected - 1);
      else if (event.key === 'ArrowDown') game.selected = Math.min(2, game.selected + 1);
      else if (event.key === 'Enter') return selectJob();
      else return;
      event.preventDefault(); showJob(); return;
    }
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      game.selected = Math.max(0, Math.min(screenRows(), game.selected + (event.key === 'ArrowUp' ? -1 : 1)));
      event.preventDefault(); draw(); return;
    }
    const key = event.key.toLowerCase();
    if (game.menu === 'inventory') {
      if (key === 'i') { game.menu = 'game'; game.selected = 0; draw(); }
      else if (event.key === 'Enter') { equipSelected(); draw(); }
      else if (event.key === 'Backspace') { event.preventDefault(); removeSelected(); draw(); }
      return;
    }
    if (game.menu === 'status') {
      if (key === 's') { game.menu = 'game'; game.selected = 0; draw(); }
      else if (event.key === 'Enter' && game.statUp > 0) {
        game.statUp--; if (game.selected === 0) game.str++; else if (game.selected === 1) game.agi++; else game.int++;
        calculate(); draw();
      }
      return;
    }
    if (key === 'i') { game.menu = 'inventory'; game.selected = 0; draw(); return; }
    if (key === 's') { game.menu = 'status'; game.selected = 0; calculate(); draw(); return; }
    if (event.key !== 'Enter') return;
    event.preventDefault();
    if (game.place === 'Home') {
      if (game.selected === 0) { game.place = 'Battle'; game.selected = 0; draw(); }
      else if (game.selected === 1) { game.busy = true; await sleepAtHome(); game.busy = false; draw(); }
      else { game.exit = true; game.message = 'Game ended.'; draw(); }
    } else await battleAction(game.selected);
  });

  draw();
})();
