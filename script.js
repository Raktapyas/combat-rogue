/* ═══════════════════════════════════════════════════
   MAKURA — Combat Rogue Guide | script.js
   Item IDs verified against wotlk.cavernoftime.com
   Icons: wow.zamimg.com/images/wow/icons/small/{icon}.jpg
═══════════════════════════════════════════════════ */

const ICON_BASE = 'https://wow.zamimg.com/images/wow/icons/small/';

/* ══════════════════════════════════════
   ITEM DATABASE
   q: 0=poor 1=common 2=uncommon 3=rare 4=epic 5=legendary
   icon: filename for wow.zamimg.com CDN
══════════════════════════════════════ */
const ITEM_DATA = {

  /* ─── PHASE 5 / ICC 25H BiS ─── */

  "51252": {
    name: "Sanctified Shadowblade Helmet",
    q: 4, ilvl: 277, bind: "Binds when picked up",
    slot: "Head", type: "Leather", armor: 322,
    icon: "inv_helmet_leather_raidrogue_n_01",
    stats: ["+128 Agility", "+190 Stamina"],
    sockets: ["Meta Socket", "Yellow Socket"],
    socketBonus: "+9 Stamina",
    equip: ["+128 Critical Strike Rating", "+56 Haste Rating"],
    set: "Shadowblade's Battlegear (2-pc / 4-pc bonus)",
    source: "Token from ICC 25H bosses — 95 Emblems of Frost"
  },

  "50633": {
    name: "Sindragosa's Cruel Claw",
    q: 4, ilvl: 277, bind: "Binds when picked up",
    slot: "Neck",
    icon: "inv_jewelry_necklace_49",
    stats: ["+83 Agility", "+92 Stamina"],
    sockets: ["Blue Socket"],
    socketBonus: "+4 Agility",
    equip: ["+68 Critical Strike Rating", "+52 Armor Penetration Rating"],
    source: "Sindragosa — ICC 25H"
  },

  "51254": {
    name: "Sanctified Shadowblade Pauldrons",
    q: 4, ilvl: 277, bind: "Binds when picked up",
    slot: "Shoulder", type: "Leather", armor: 243,
    icon: "inv_shoulder_leather_raidrogue_n_01",
    stats: ["+108 Agility", "+163 Stamina"],
    sockets: ["Yellow Socket", "Blue Socket"],
    socketBonus: "+4 Agility",
    equip: ["+100 Critical Strike Rating", "+76 Expertise Rating"],
    set: "Shadowblade's Battlegear (2-pc / 4-pc bonus)",
    source: "Token from ICC 25H bosses — 60 Emblems of Frost"
  },

  "47545": {
    name: "Vereesa's Dexterity",
    q: 4, ilvl: 258, bind: "Binds when picked up",
    slot: "Back", armor: 108,
    icon: "inv_misc_cape_20",
    stats: ["+64 Agility", "+84 Stamina"],
    equip: ["+48 Critical Strike Rating", "+56 Armor Penetration Rating"],
    source: "Argent Crusade Tribute Chest — Trial of the Crusader 25H"
  },

  "50656": {
    name: "Ikfirus's Sack of Wonder",
    q: 4, ilvl: 277, bind: "Binds when picked up",
    slot: "Chest", type: "Leather", armor: 418,
    icon: "inv_chest_leather_raidrogue_n_01",
    stats: ["+174 Agility", "+222 Stamina"],
    sockets: ["Red Socket", "Yellow Socket", "Blue Socket"],
    socketBonus: "+6 Agility",
    equip: ["+115 Critical Strike Rating", "+98 Haste Rating"],
    source: "Trash mobs — ICC 25H (BoE rare drop)"
  },

  "50670": {
    name: "Toskk's Maximized Wristguards",
    q: 4, ilvl: 277, bind: "Binds when picked up",
    slot: "Wrist", type: "Leather", armor: 161,
    icon: "inv_bracer_15",
    stats: ["+97 Agility", "+130 Stamina"],
    equip: ["+64 Critical Strike Rating", "+64 Armor Penetration Rating"],
    source: "Deathbringer Saurfang — ICC 25H"
  },

  "50675": {
    name: "Aldriana's Gloves of Secrecy",
    q: 4, ilvl: 277, bind: "Binds when picked up",
    slot: "Hands", type: "Leather", armor: 243,
    icon: "inv_gauntlets_06",
    stats: ["+97 Agility", "+148 Stamina"],
    sockets: ["Yellow Socket"],
    socketBonus: "+4 Agility",
    equip: ["+79 Hit Rating", "+64 Critical Strike Rating"],
    source: "Rotface — ICC 25H"
  },

  "50707": {
    name: "Astrylian's Sutured Cinch",
    q: 4, ilvl: 277, bind: "Binds when picked up",
    slot: "Waist", type: "Leather", armor: 226,
    icon: "inv_belt_13",
    stats: ["+105 Agility", "+148 Stamina"],
    sockets: ["Red Socket"],
    socketBonus: "+4 Agility",
    equip: ["+88 Armor Penetration Rating", "+64 Critical Strike Rating"],
    source: "Professor Putricide — ICC 25H"
  },

  "50697": {
    name: "Gangrenous Leggings",
    q: 4, ilvl: 277, bind: "Binds when picked up",
    slot: "Legs", type: "Leather", armor: 383,
    icon: "inv_pants_leather_04",
    stats: ["+152 Agility", "+200 Stamina"],
    sockets: ["Red Socket", "Yellow Socket"],
    socketBonus: "+4 Agility",
    equip: ["+107 Critical Strike Rating", "+90 Haste Rating"],
    source: "Festergut — ICC 25H"
  },

  "50607": {
    name: "Frostbitten Fur Boots",
    q: 4, ilvl: 264, bind: "Binds when picked up",
    slot: "Feet", type: "Leather", armor: 243,
    icon: "inv_boots_leather_09",
    stats: ["+128 Agility", "+163 Stamina"],
    sockets: ["Blue Socket"],
    socketBonus: "+4 Agility",
    equip: ["+88 Critical Strike Rating", "+70 Armor Penetration Rating"],
    source: "Lord Marrowgar — ICC 25H"
  },

  "50402": {
    name: "Ashen Band of Endless Vengeance",
    q: 4, ilvl: 277, bind: "Binds when picked up",
    slot: "Finger",
    icon: "inv_jewelry_ring_07",
    stats: ["+64 Agility", "+88 Stamina"],
    equip: ["+72 Critical Strike Rating",
            "Chance on melee or ranged hit to increase Attack Power by 285 for 10 sec."],
    source: "Ashen Verdict — Exalted reputation reward"
  },

  "54576": {
    name: "Signet of Twilight",
    q: 4, ilvl: 277, bind: "Binds when picked up",
    slot: "Finger",
    icon: "inv_jewelry_ring_80",
    stats: ["+72 Agility", "+93 Stamina"],
    equip: ["+68 Critical Strike Rating", "+64 Armor Penetration Rating"],
    source: "Halion — The Ruby Sanctum 25H"
  },

  "50363": {
    name: "Deathbringer's Will",
    q: 4, ilvl: 277, bind: "Binds when picked up",
    slot: "Trinket",
    icon: "inv_misc_necklacea9",
    stats: ["+155 Armor Penetration Rating"],
    equip: ["Your attacks have a chance to awaken the powers of Northrend's races for 30 sec:\n• Agility of the Vrykul — +700 Agility\n• Speed of the Vrykul — +700 Haste Rating\n• Power of the Taunka — +1400 Attack Power"],
    source: "Deathbringer Saurfang — ICC 25H"
  },

  "54590": {
    name: "Sharpened Twilight Scale",
    q: 4, ilvl: 277, bind: "Binds when picked up",
    slot: "Trinket",
    icon: "inv_misc_blackdragonscale",
    equip: ["+763 Armor Penetration Rating"],
    use: "+1472 Attack Power for 15 sec. (1 Min 45 Sec Cooldown)",
    source: "Halion — The Ruby Sanctum 25H"
  },

  "50737": {
    name: "Havoc's Call, Blade of Lordaeron Kings",
    q: 4, ilvl: 277, bind: "Binds when picked up",
    slot: "Main Hand", type: "One-Hand Sword",
    icon: "inv_sword_2h_hyjal_d_01",
    dmg: "287–537 Damage", spd: "Speed 1.50", dps: "275.0 DPS",
    stats: ["+114 Agility", "+108 Stamina"],
    equip: ["+64 Critical Strike Rating", "+72 Expertise Rating"],
    source: "The Lich King — ICC 25H"
  },

  "50654": {
    name: "Scourgeborne Waraxe",
    q: 4, ilvl: 277, bind: "Binds when picked up",
    slot: "Off Hand", type: "One-Hand Axe",
    icon: "inv_axe_68",
    dmg: "165–308 Damage", spd: "Speed 1.40", dps: "168.6 DPS",
    stats: ["+75 Agility", "+102 Stamina"],
    equip: ["+64 Hit Rating", "+48 Critical Strike Rating"],
    source: "Gunship Battle — ICC 25H"
  },

  "50733": {
    name: "Fal'inrush, Defender of Quel'thalas",
    q: 4, ilvl: 277, bind: "Binds when picked up",
    slot: "Ranged", type: "Bow",
    icon: "inv_weapon_bow_42",
    dmg: "180–336 Damage", spd: "Speed 3.00", dps: "86.0 DPS",
    stats: ["+52 Agility", "+66 Stamina"],
    equip: ["+32 Critical Strike Rating", "+40 Haste Rating"],
    source: "The Lich King — ICC 25H"
  },

  /* ─── ENCHANTS — cavernoftime item IDs ─── */

  "50367": {
    name: "Arcanum of Torment",
    q: 3, ilvl: 80, bind: "Binds when picked up",
    slot: "Head Enchant",
    icon: "inv_inscription_talenttome02",
    use: "Permanently enchants a head slot item to increase Attack Power by 50 and Critical Strike Rating by 20. Requires character level 80.",
    source: "Knights of the Ebon Blade — Revered"
  },

  "44957": {
    name: "Greater Inscription of the Axe",
    q: 3, ilvl: 80, bind: "Binds when picked up",
    slot: "Shoulder Enchant",
    icon: "inv_shoulder_25",
    use: "Permanently enchants shoulder armor to increase Attack Power by 40 and Critical Strike Rating by 15.",
    source: "Sons of Hodir — Exalted"
  },

  "44457": {
    name: "Scroll of Enchant Cloak — Major Agility",
    q: 2, ilvl: 80, bind: "Binds when picked up",
    slot: "Back Enchant",
    icon: "inv_scroll_03",
    use: "Permanently enchants a cloak to increase Agility by 22. Requires a level 60 or higher item.",
    source: "Enchanting (Northrend) — AH or crafted"
  },

  "44465": {
    name: "Scroll of Enchant Chest — Powerful Stats",
    q: 2, ilvl: 80, bind: "Binds when picked up",
    slot: "Chest Enchant",
    icon: "inv_scroll_03",
    use: "Permanently enchants a chest piece to increase all stats by 10. Requires a level 60 or higher item.",
    source: "Enchanting (Northrend) — AH or crafted"
  },

  "44458": {
    name: "Scroll of Enchant Gloves — Crusher",
    q: 2, ilvl: 80, bind: "Binds when picked up",
    slot: "Hands Enchant",
    icon: "inv_scroll_03",
    use: "Permanently enchants gloves to increase Attack Power by 44.",
    source: "Enchanting (Northrend) — AH or crafted"
  },

  "38374": {
    name: "Icescale Leg Armour",
    q: 3, ilvl: 78, bind: "Binds when picked up",
    slot: "Legs Enchant",
    icon: "inv_misc_leatherscrap_09",
    use: "Permanently embroiders leg armor to increase Attack Power by 75 and Critical Strike Rating by 22.",
    source: "Leatherworking (Northrend) — AH or crafted"
  },

  "38986": {
    name: "Scroll of Enchant Boots — Icewalker",
    q: 2, ilvl: 80, bind: "Binds when picked up",
    slot: "Feet Enchant",
    icon: "inv_scroll_03",
    use: "Permanently enchants boots to increase Critical Strike Rating by 12 and Hit Rating by 12.",
    source: "Enchanting (Northrend) — AH or crafted"
  },

  "44493": {
    name: "Scroll of Enchant Weapon — Berserking",
    q: 2, ilvl: 79, bind: "Binds when picked up",
    slot: "Weapon Enchant",
    icon: "inv_scroll_03",
    use: "Permanently enchants a melee weapon to sometimes increase Attack Power by 400, granting 10% increased melee and ranged damage for 15 sec.",
    source: "Enchanting (Northrend) — AH or crafted (Formula: item 44492)"
  },

  /* ─── CONSUMABLES ─── */

  "46376": {
    name: "Flask of Endless Rage",
    q: 3, ilvl: 80,
    slot: "Flask (Consumable)",
    icon: "inv_alchemy_flask_05",
    use: "Increases Attack Power by 180 for 1 hour. Counts as both a Battle and Guardian Elixir. Persists through death.",
    source: "Alchemy (Northrend Alchemy) — AH or crafted"
  },

  "42999": {
    name: "Blackened Dragonfin",
    q: 2, ilvl: 80,
    slot: "Food (Consumable)",
    icon: "inv_misc_fish_12",
    use: "Well Fed: Increases Agility by 40 and Stamina by 40 for 1 hour.",
    source: "Cooking (Northrend) — Dragonfin Angelfish"
  },

  "43015": {
    name: "Fish Feast",
    q: 2, ilvl: 80,
    slot: "Food — Communal (Consumable)",
    icon: "inv_misc_fish_52",
    use: "Well Fed: Increases Attack Power by 80, Stamina by 40, and Spell Power by 46 for 1 hour.",
    note: "80 AP is much weaker than 40 Agility food. Bring your own Blackened Dragonfin.",
    source: "Cooking (Northrend) — communal feast for the raid"
  },

  "40211": {
    name: "Potion of Speed",
    q: 3, ilvl: 75, bind: "Binds when picked up",
    slot: "Potion (Consumable)",
    icon: "inv_potion_133",
    use: "Increases Haste Rating by 500 for 15 sec. (2 Min Cooldown — Battle Elixir)",
    source: "Alchemy (Northrend) — AH or crafted"
  },

  "44329": {
    name: "Elixir of Expertise",
    q: 3, ilvl: 75, bind: "Binds when picked up",
    slot: "Elixir (Consumable)",
    icon: "inv_potion_118",
    use: "Increases Expertise Rating by 45 for 1 hour. (Battle Elixir)",
    source: "Alchemy (Northrend) — AH or crafted"
  },

  "44330": {
    name: "Elixir of Deadly Strikes",
    q: 3, ilvl: 75, bind: "Binds when picked up",
    slot: "Elixir (Consumable)",
    icon: "inv_potion_110",
    use: "Increases Critical Strike Rating by 45 for 1 hour. (Battle Elixir)",
    source: "Alchemy (Northrend) — AH or crafted"
  }
};

/* ══════════════════════════════════════
   QUALITY MAP
══════════════════════════════════════ */
const Q_COLOR = ['#9d9d9d','#ffffff','#1eff00','#0070dd','#a335ee','#ff8000'];
const Q_CLASS = ['q-poor','q-common','q-uncommon','q-rare','q-epic','q-legendary'];

/* ══════════════════════════════════════
   TOOLTIP SYSTEM
══════════════════════════════════════ */
let tipEl = null;

function initTip() {
  tipEl = document.createElement('div');
  tipEl.className = 'wow-tooltip-box';
  tipEl.style.display = 'none';
  document.body.appendChild(tipEl);
}

function buildTip(d) {
  const qc = Q_COLOR[d.q] ?? '#ffffff';
  let h = '';

  h += `<div class="tt-name" style="color:${qc}">${d.name}</div>`;
  if (d.bind)             h += `<div class="tt-meta">${d.bind}</div>`;
  if (d.slot && d.type)   h += `<div class="tt-row"><span>${d.slot}</span><span class="tt-r">${d.type}</span></div>`;
  else if (d.slot)        h += `<div class="tt-meta">${d.slot}</div>`;
  if (d.dmg) {
    h += `<div class="tt-wdmg">${d.dmg}</div>`;
    h += `<div class="tt-row"><span>${d.spd}</span><span class="tt-r">${d.dps}</span></div>`;
  }
  if (d.armor)  h += `<div class="tt-armor">${d.armor} Armor</div>`;
  if (d.ilvl)   h += `<div class="tt-sep"></div><div class="tt-ilvl">Item Level ${d.ilvl}</div>`;
  if (d.stats?.length) {
    d.stats.forEach(s => { h += `<div class="tt-stat">${s}</div>`; });
  }
  if (d.sockets?.length) {
    h += '<div class="tt-sep"></div>';
    d.sockets.forEach(s => {
      const cls = s.split(' ')[0].toLowerCase();
      h += `<div class="tt-socket"><span class="sock-gem sock-${cls}"></span>${s}</div>`;
    });
    if (d.socketBonus) h += `<div class="tt-sockbonus">Socket Bonus: ${d.socketBonus}</div>`;
  }
  if (d.equip?.length) {
    h += '<div class="tt-sep"></div>';
    d.equip.forEach(e => {
      h += `<div class="tt-equip"><b>Equip:</b> ${e.replace(/\n/g,'<br>')}</div>`;
    });
  }
  if (d.use) {
    h += '<div class="tt-sep"></div>';
    h += `<div class="tt-use"><b>Use:</b> ${d.use}</div>`;
  }
  if (d.set) h += `<div class="tt-sep"></div><div class="tt-set">${d.set}</div>`;
  if (d.note) h += `<div class="tt-sep"></div><div class="tt-note">${d.note}</div>`;
  if (d.source) h += `<div class="tt-sep"></div><div class="tt-source">⚔ ${d.source}</div>`;
  if (d._hasLink) h += `<div class="tt-click">Click to view on wotlk.cavernoftime.com ↗</div>`;
  return h;
}

function showTip(id, e) {
  const d = ITEM_DATA[String(id)];
  if (!d || !tipEl) return;
  tipEl.className = 'wow-tooltip-box ' + (Q_CLASS[d.q] ?? 'q-common');
  tipEl.innerHTML = buildTip(d);
  tipEl.style.display = 'block';
  moveTip(e);
}

function moveTip(e) {
  if (!tipEl || tipEl.style.display === 'none') return;
  const PAD = 18, W = tipEl.offsetWidth || 280, H = tipEl.offsetHeight || 220;
  let x = e.clientX + PAD, y = e.clientY - Math.round(H * 0.35);
  if (x + W > window.innerWidth  - PAD) x = e.clientX - W - PAD;
  y = Math.max(PAD, Math.min(y, window.innerHeight - H - PAD));
  tipEl.style.left = x + 'px';
  tipEl.style.top  = y + 'px';
}

function hideTip() {
  if (tipEl) tipEl.style.display = 'none';
}

/* ══════════════════════════════════════
   INIT
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. ACTIVE NAV ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('nav ul li a');
  const navObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => a.classList.remove('active'));
        const hit = document.querySelector(`nav a[href="#${e.target.id}"]`);
        if (hit) hit.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => navObs.observe(s));

  /* ── 2. SCROLL REVEAL ── */
  const revObs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        const el = e.target;
        el.style.opacity = '0';
        el.style.transform = 'translateY(16px)';
        el.style.transition = `opacity 0.45s ${i * 0.045}s ease, transform 0.45s ${i * 0.045}s ease`;
        requestAnimationFrame(() => requestAnimationFrame(() => {
          el.style.opacity = '1'; el.style.transform = 'translateY(0)';
        }));
        revObs.unobserve(el);
      }
    });
  }, { threshold: 0.07 });
  document.querySelectorAll('.stat-card, .card, .talent-block, tbody tr, .bis-row')
    .forEach(el => revObs.observe(el));

  /* ── 3. LIGHTBOX ── */
  const overlay = document.getElementById('lightbox-overlay');
  const lbImg   = document.getElementById('lightbox-img');
  const lbClose = document.getElementById('lightbox-close');

  function openLB(src, alt) {
    lbImg.src = src; lbImg.alt = alt || '';
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLB() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { lbImg.src = ''; }, 300);
  }
  document.querySelectorAll('.zoomable').forEach(img => {
    img.addEventListener('click', () => openLB(img.src, img.alt));
  });
  overlay?.addEventListener('click', e => { if (e.target === overlay) closeLB(); });
  lbClose?.addEventListener('click', closeLB);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay?.classList.contains('open')) closeLB();
  });

  /* ── 4. TOOLTIP + ITEM ICON INJECTION ── */
  initTip();

  document.querySelectorAll('.wow-item').forEach(el => {
    const id   = el.dataset.itemId;
    const data = ITEM_DATA[String(id)];
    if (!data) return;

    /* quality colour */
    el.classList.add(Q_CLASS[data.q] ?? 'q-common');

    /* mark if it has a real numeric item page */
    if (/^\d+$/.test(id)) data._hasLink = true;

    /* inject item icon before the text */
    if (data.icon) {
      const img = document.createElement('img');
      img.src   = ICON_BASE + data.icon + '.jpg';
      img.alt   = '';
      img.className = 'item-icon';
      img.onerror = () => { img.style.display = 'none'; };
      el.insertBefore(img, el.firstChild);
    }

    /* tooltip */
    el.addEventListener('mouseenter', e => showTip(id, e));
    el.addEventListener('mousemove',  moveTip);
    el.addEventListener('mouseleave', hideTip);
  });
});
