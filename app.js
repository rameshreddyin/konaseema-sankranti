/* Konaseema Sankranti 2027 · Gang Edition
   Everything you might want to change is in the DATA block. */

/* ======================= DATA (edit me) ======================= */

const ARRIVAL = new Date("2027-01-13T06:00:00+05:30"); // countdown target (IST)
const BONKER = "revanth";                             // who swings the sugarcane

// Background song: an audio file served with the site (no YouTube, no ads).
// Drop the song in as assets/song.mp3. Until it exists, a built-in dappu beat plays instead.
const SONG_FILE = "assets/song.mp3";
const SONG_START = 0;   // seconds to skip at the start, if the song has a long intro
const SONG_BPM = 140;   // how fast the gang dances while it plays

const FRIENDS = [
  {
    id: "revanth", name: "Revanth", te: "రేవంత్", banner: "YUVA SAMRAT",
    seen: "asking for coffee at Tenali station, 2nd cup", wearing: "white shirt, pancha, a sugarcane over the shoulder",
    from: "Tenali", color: "#a3142c", fans: "Tenali Filter Coffee Fans Association", entry: "Enters swinging a sugarcane. Clear the road.",
    skin: "#8d5a3b", prop: "sugarcane", dance: "a",
    outfit: { top: "shirt", topColor: "#fbfbf7", sleeve: "long", bottom: "pancha", bottomColor: "#fffdf4" },
    scribble: "hair has its own pincode",
    lines: ["Doga maa kodakallaara!", "Emundi ra ikkada? Deeni badulu maa Tenali best."],
    quote: "Meeru taagite nenu vellipotha.",
  },
  {
    id: "pradeep", name: "Pradeep", te: "ప్రదీప్", banner: "SELFIE STAR",
    seen: "taking a selfie with the train. Not boarding it.", wearing: "blue hoodie, kite, front camera ON",
    from: "Tenali", color: "#1c4a75", fans: "Tenali Front Camera Youth Wing", entry: "Enters in slow motion. Phone first, face second.",
    skin: "#a8714f", prop: "kite", dance: "b",
    outfit: { top: "hoodie", topColor: "#bcdcf2", sleeve: "long", bottom: "jeans", bottomColor: "#3d5a99" },
    scribble: "front camera ON since 2016",
    lines: ["Mature ga undandi raa.", "Dabbulu levu ra."],
    quote: "Mava, holidays evvadu raa?",
  },
  {
    id: "jagadish", name: "Jagadish", te: "జగదీష్", banner: "DILLI DHURANDHAR",
    seen: "checking the AQI app in Delhi", wearing: "a jacket. In January. In Andhra.",
    from: "Delhi", color: "#54276a", fans: "Karol Bagh Telugu Sangham (2 members)", entry: "Enters wearing a jacket. In 29°C. Respect.",
    skin: "#8f5d40", prop: "suitcase", dance: "c",
    outfit: { top: "shirt", pattern: "pat-stripe", topColor: "#27305c", sleeve: "long", bottom: "jeans", bottomColor: "#2a3d6e" },
    scribble: "packed a jacket. for 29°C.",
    lines: ["Manchi location, full bottle okati iste untadi mari...", "Randra, sitting veddam."],
    quote: "Group andagaadu nene.",
  },
  {
    id: "surendra", name: "Surendra", te: "సురేంద్ర", banner: "SILICON SIMHAM",
    seen: "in a 'quick 5 minute call' since Tuesday", wearing: "black tee, lungi, laptop under the lungi",
    from: "Bangalore", color: "#1c6236", fans: "Silk Board Signal Survivors Club", entry: "Enters on mute, camera off, still on a call.",
    skin: "#a46f4e", prop: "laptop", dance: "b",
    outfit: { top: "tee", topColor: "#2f2f35", sleeve: "short", bottom: "pancha", bottomColor: "url(#pat-check)" },
    scribble: "laptop hidden in the lungi",
    lines: ["Ravulapalem icon ra nenu.", "Jagadish gaadu taagite nenu taagutha.", "Tinnam ante plate dhaga dhaga merisipovali.", "Odiyamma, maa vaadu call chestunnadu."],
    quote: "Maa bavamaridi gaadiki phone chesta, station ki rammani.",
  },
  {
    id: "vasanth", name: "Vasanth Kala", te: "వసంత్ కళ", banner: "HYDERABADI HUNGAMA",
    seen: "counting his chicken mukkalu at Hyderabad", wearing: "his own clothes, for once (Jagadish has the rest)",
    from: "Hyderabad", color: "#a8480c", fans: "Elle Bey Youth Association, Hyderabad", entry: "Enters checking who is wearing his clothes.",
    skin: "#7a4c33", prop: "bag", dance: "a",
    outfit: { top: "jacket", topColor: "#26262b", sleeve: "long", bottom: "jeans", bottomColor: "#34497a" },
    scribble: "counts every mukka on his plate",
    lines: ["Elle bey, naaku adhe kaavali.", "Rey karroda, naa mukkalu enduku ra tintav?", "Orey Surao, enti bey nuvvu?"],
    quote: "Arre dula Jagadish, avi naa battalu raa!",
  },
];

const SUPPORTERS = [
  { kind: "ammamma", label: "Ammamma (Chief Guest)" },
  { kind: "thatha", label: "Thathayya" },
  { kind: "rooster", label: "Kodi Fan Club" },
  { kind: "bull", label: "Gangireddu" },
  { kind: "bajji", label: "Bajji Bandi Ramu" },
];
const SPONSORS = "Courtesy: Ammamma Pindi Vantala Kendram  ✦  Konaseema Coconut Board  ✦  Kodi Pandem Fan Club (spectators only)  ✦  Bajji Bandi Ramu, Main Road  ✦  Pakkinti Wi-Fi (password unknown)  ✦  Sponsored by: Gang's parents' patience  ✦  ";

const ARRIVAL_BOARD = [
  { who: "REVANTH+PRADEEP", from: "TENALI", via: "TRAIN VIA BZA", status: ["ON TIME (ISH)", "WINDOW SEAT FIGHT", "BOUGHT 3 SAMOSAS", "SELFIE AT EVERY STN"] },
  { who: "JAGADISH", from: "DELHI", via: "TRAIN, 30 HRS", status: ["JACKET PACKED", "JACKET REGRETTED", "CHAI AT EVERY STN", "SWEATING"] },
  { who: "SURENDRA", from: "BANGALORE", via: "OVERNIGHT BUS", status: ["BUS HONKING", "ON A CALL", "YOU'RE ON MUTE", "SEAT 1, NO SLEEP"] },
  { who: "VASANTH KALA", from: "HYDERABAD", via: "GODAVARI EXP", status: ["OVERNIGHT", "COUNTING MUKKALU", "SNORING IN S4", "ALMOST THERE"] },
];
const LED_SCROLL = "*** Prayaanikulaku vignapthi: Godavari Express carrying Vasanth Kala is arriving shortly on platform 1. Jagadish, please return his clothes. Revanth and Pradeep from Tenali are requested to stop fighting over the window seat. Jagadish, 30 hours from Delhi, please remove your jacket. Surendra, your bus is not a meeting room. All passengers, final stop: YANAM. ***";

const ITINERARY = [
  {
    day: "Day 1", art: "train", date: "Wed, 13 Jan", title: "Landing day", te: "వచ్చేశారు!",
    stops: [
      { time: "morning", place: "Rajamahendravaram station pickup", note: "Look for the guy with a 'WELCOME GANG' board and a tender coconut. Surendra's bus gets its own pickup.", lol: "Pradeep will want a selfie with the board" },
      { time: "evening", place: "Godavari sunset at Pushkar Ghat", note: "Old Havelock bridge, road-cum-rail bridge, mirchi bajji on the steps.", lol: "Jagadish removes jacket. Finally." },
      { time: "night", place: "Road trip to Yanam", note: "Along the Godavari, through tunnels of coconut trees. Dinner at home: Ammamma's first appetite test." },
    ],
    mission: "survive 'Baga chikkipoyav ra!' from every aunty",
  },
  {
    day: "Day 2", art: "fire", date: "Thu, 14 Jan", title: "Bhogi", te: "భోగి",
    stops: [
      { time: "4:00 AM", strike: "sleep till 9", place: "Bhogi mantalu (bonfire)", note: "Old stuff goes into the fire. New year, new us.", lol: "Surendra's laptop is NOT old stuff. Probably." },
      { time: "morning", place: "Haridasu & Gangireddulu", note: "Haridasu sings door to door, the decorated bull nods at you. Nod back." },
      { time: "noon", place: "Atreyapuram", note: "Pootharekulu made fresh on hot upturned pots. Eat them warm.", lol: "budget: 1 box each. reality: 4" },
      { time: "evening", place: "Kite fight on the terrace", note: "Loser buys evening tea for everyone." },
    ],
    mission: "be standing at the bonfire by 4:15 AM. photo proof needed.",
  },
  {
    day: "Day 3", art: "pot", date: "Fri, 15 Jan", title: "Sankranti", te: "సంక్రాంతి",
    stops: [
      { time: "early", place: "Muggulu walk", note: "The whole street becomes a rangoli gallery. We judge.", lol: "verdict: everyone wins. we want lunch later." },
      { time: "morning", place: "New clothes + pancha tying class", note: "Bava teaches. YouTube not allowed.", lol: "Jagadish's pancha will last 11 minutes" },
      { time: "noon", strike: "diet", place: "Pindi vantalu lunch on banana leaf", note: "Ariselu, bobbatlu, pulihora, garelu, payasam, everything." },
      { time: "afternoon", place: "Ainavilli Siddhi Vinayaka temple", note: "Blessings before the evening chaos." },
      { time: "evening", place: "Kodi pandem bayalu", note: "The crowds, the dappu, the bajji stalls. Pure Godavari Sankranti.", lol: "spectators only. wallets stay in pockets." },
    ],
    mission: "eat one of everything and still say 'konchem chalu' with a straight face",
  },
  {
    day: "Day 4", art: "bull", date: "Sat, 16 Jan", title: "Kanuma", te: "కనుమ",
    stops: [
      { time: "morning", place: "Kanuma cattle puja", note: "Cows and bulls washed, painted and garlanded. Thank the real heroes." },
      { time: "midday", place: "Antarvedi", note: "Lakshmi Narasimha Swamy temple, then the sangamam where the Godavari meets the sea. Lighthouse.", lol: "group photo here. Revanth's hair must fully fit." },
      { time: "evening", place: "Kanuma feast", note: "Kodi kura, garelu, Godavari royyala iguru.", lol: "Vasanth guards his mukkalu. Do not reach across." },
    ],
    mission: "official group photo at the sangamam",
  },
  {
    day: "Day 5", art: "boat", date: "Sun, 17 Jan", title: "Backwaters & bye", te: "ముక్కనుమ",
    stops: [
      { time: "morning", place: "Dindi backwaters boat ride", note: "Coconut lagoons. Kerala, minus the flight ticket.", lol: "Surendra: 0 bars. Surendra: finally happy." },
      { time: "noon", place: "Ryali temple + Kadiyam nurseries", note: "Jagan Mohini Kesava Swamy temple, then flowers on the way back." },
      { time: "evening", place: "Drop at Rajamahendravaram", note: "Bags 4 kg heavier with pootharekulu and ariselu." },
    ],
    mission: "do not cry at the station (everyone cries at the station)",
  },
];

const FOODS = [
  { id: "ariselu", m: [33, 20.5], name: "Ariselu", x: 19, y: 33, hit: 2, line: "jaggery rice discs fried in ghee. Your dentist's favourite festival." },
  { id: "sakinalu", m: [68, 20.5], name: "Sakinalu", x: 33, y: 27, hit: 1, line: "crunchy rice spirals with sesame. Made in circles, eaten in handfuls." },
  { id: "pootharekulu", m: [27, 37], name: "Pootharekulu", x: 50, y: 24, hit: 2, line: "Atreyapuram's paper-thin sweet. Thinner than Surendra's work-from-vacation excuses." },
  { id: "kajjikayalu", m: [73, 37], name: "Kajjikayalu", x: 67, y: 24, hit: 2, line: "half-moons stuffed with coconut and jaggery. Tiny suitcases of joy." },
  { id: "bobbatlu", m: [27, 69], name: "Bobbatlu", x: 84, y: 28, hit: 3, line: "sweet dal flatbread with a ghee waterfall on top." },
  { id: "pulihora", m: [73, 69], name: "Pulihora", x: 28, y: 70, hit: 2, line: "tamarind rice, peanuts, curry leaves. Temple-grade tang." },
  { id: "garelu", m: [27, 85], name: "Garelu", x: 71, y: 73, hit: 2, line: "crispy vadas with a hole so you can see the next one coming." },
  { id: "kodikura", m: [73, 85], name: "Kodi Kura", x: 88, y: 72, hit: 3, line: "Kanuma special chicken curry. Pairs with garelu and a long nap." },
];
const NAP_LEVELS = [[0, "fresh like a tender coconut"], [15, "slightly round"], [35, "lungi loosened"], [55, "talking only in burps"], [75, "horizontal on the charpai"], [95, "see you at Kanuma"]];
const REFILL = ["Ammamma refilled it before you finished chewing.", "'Inkoti tinu ra' (have one more). Refilled.", "You blinked. It's back on the leaf.", "Ammamma saw your plate empty. Unacceptable. Refilled."];

const MISSING_EXCUSES = [
  "office lo leave dorakaledu", "manager sick leave approve cheyaledu", "train miss ayyindi (alarm pettaledu)",
  "cousin pelli undi (no such cousin exists)", "client call, very urgent, no really", "ticket confirm avvaledu, RAC lo unna",
];
const RULES = [
  "The 4 AM Bhogi wake-up is compulsory. Snooze = one bucket of well water.",
  "Every elder is 'Andi'. Respect unlocks bonus ariselu.",
  "Lungi or pancha is the uniform. Jeans permitted only after sunset.",
  "The sentence 'I am full' is not recognised in this house.",
  "Kodi pandalu: eyes only. Wallets stay in pockets.",
  "Odomos before sunset. Godavari mosquitoes have stamina.",
  "No network under coconut trees. Talk to humans.",
  "Whoever eats someone else's mukkalu washes the big vessels.",
];
const EXCUSES = [
  "Aunty, first let me finish these ariselu.",
  "After my rooster wins the pandem, pakka.",
  "My horoscope is installing an update.",
  "Next Sankranti, guaranteed. (said every year since 2019)",
  "Waiting for someone who can tie a pancha better than me.",
  "First let Bangalore traffic clear, aunty.",
  "Aunty, have you tried the pootharekulu? (run)",
  "I'll decide after Kanuma. Big decisions need kodi kura.",
];
const PACKING = ["pancha / lungi", "one white shirt for Sankranti morning", "sunscreen (29°C, Jagadish)", "Odomos", "power bank (for Pradeep's selfies)", "chappals, not shoes", "empty stomach", "patience for 'pelli eppudu' x 30", "space for pootharekulu boxes", "cash for bajji, NOT pandem"];

const PANDEM_LINES = [
  "{W}'s rooster did one Teenmaar step and {L}'s rooster fainted from embarrassment.",
  "{L}'s rooster got distracted by a plate of ariselu. {W} wins!",
  "{W} flapped so hard the bajji stall lost its tent. Victory!",
  "{L}'s rooster checked Instagram mid-fight. {W} takes it!",
  "{L} offered a peace deal over one extra mukka. {W} refused and won.",
  "{W}'s 'Kokkorokko!' was so loud the Godavari reversed for a second. {L} retired.",
  "{L}'s rooster joined a stand-up call by mistake. {W} wins while {L} is on mute.",
  "{W} just stared. {L} ran back to Rajamahendravaram.",
];
const PANDEM_DRAWS = ["Both roosters made friends and went off to eat garelu. DRAW!", "Both sat down for pindi vantalu and refused to continue. DRAW!"];
const OUCH = ["Ayyo!", "Orey!", "Abba!", "Enti ra idi?!", "Amma!", "Bava, why?!"];
const BONKS = ["BONK!", "DHAM!", "THWACK!", "DISHUM!", "TONG!"];
const PARTY_SHOUTS = ["Teenmaar!", "Steppu esko!", "Ey ey ey!", "Mass!", "Whistle podu!", "Dappu kottu!"];

/* ======================= HELPERS ======================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const byId = (id) => FRIENDS.find((f) => f.id === id);
const face = (id) => `assets/faces/${id}.webp`;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const INK = "#2b1b12";

/* ======================= SOUND EFFECTS (Web Audio) ======================= */

const Sound = {
  ctx: null, master: null, on: true, beatTimer: null,
  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  },
  noise(dur) {
    const c = this.ctx, b = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(); s.buffer = b; return s;
  },
  env(g, t, peak, dur) { g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); },
  dappu(t) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(55, t + 0.18);
    this.env(g, t, 0.9, 0.3); o.connect(g).connect(this.master); o.start(t); o.stop(t + 0.32);
    const n = this.noise(0.08), f = c.createBiquadFilter(), ng = c.createGain();
    f.type = "bandpass"; f.frequency.value = 900; this.env(ng, t, 0.45, 0.07);
    n.connect(f).connect(ng).connect(this.master); n.start(t);
  },
  tak(t) {
    const c = this.ctx, n = this.noise(0.06), f = c.createBiquadFilter(), g = c.createGain();
    f.type = "highpass"; f.frequency.value = 2200; this.env(g, t, 0.35, 0.05);
    n.connect(f).connect(g).connect(this.master); n.start(t);
  },
  bonk() {
    if (!this.on || !this.init()) return;
    const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = "triangle"; o.frequency.setValueAtTime(720, t); o.frequency.exponentialRampToValueAtTime(110, t + 0.2);
    this.env(g, t, 0.6, 0.25); o.connect(g).connect(this.master); o.start(t); o.stop(t + 0.3);
  },
  crow() {
    if (!this.on || !this.init()) return;
    const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
    o.type = "sawtooth"; f.type = "bandpass"; f.frequency.value = 1400; f.Q.value = 2;
    [[0, 500], [0.12, 900], [0.3, 1000], [0.55, 1150], [0.85, 700]].forEach(([dt, fr]) => o.frequency.linearRampToValueAtTime(fr, t + dt));
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.3, t + 0.05); g.gain.setValueAtTime(0.3, t + 0.75); g.gain.exponentialRampToValueAtTime(0.001, t + 0.95);
    o.connect(f).connect(g).connect(this.master); o.start(t); o.stop(t + 1);
  },
  // whoosh, slam and cymbal for the guest list grand entries. Only after the visitor has tapped once.
  entry() {
    if (!this.on || !this.ctx) return;
    const c = this.ctx, t = c.currentTime;
    const n = this.noise(0.6), f = c.createBiquadFilter(), g = c.createGain();
    f.type = "bandpass"; f.Q.value = 1.2; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(3200, t + 0.5);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.3, t + 0.45); g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
    n.connect(f).connect(g).connect(this.master); n.start(t);
    const o = c.createOscillator(), og = c.createGain();
    o.frequency.setValueAtTime(120, t + 0.55); o.frequency.exponentialRampToValueAtTime(38, t + 1.1);
    og.gain.setValueAtTime(0, t); this.env(og, t + 0.55, 0.9, 0.7); o.connect(og).connect(this.master); o.start(t + 0.55); o.stop(t + 1.3);
    this.dappu(t + 1.1);
    const cn = this.noise(1.2), cf = c.createBiquadFilter(), cg = c.createGain();
    cf.type = "highpass"; cf.frequency.value = 5000; cg.gain.setValueAtTime(0, t); this.env(cg, t + 1.1, 0.22, 1.1);
    cn.connect(cf).connect(cg).connect(this.master); cn.start(t + 1.1);
  },
  siren() {
    if (!this.on || !this.init()) return;
    const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = "square";
    for (let i = 0; i < 4; i++) { o.frequency.setValueAtTime(760, t + i * 0.5); o.frequency.linearRampToValueAtTime(1080, t + i * 0.5 + 0.25); o.frequency.linearRampToValueAtTime(760, t + i * 0.5 + 0.5); }
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.09, t + 0.05); g.gain.setValueAtTime(0.09, t + 1.9); g.gain.exponentialRampToValueAtTime(0.001, t + 2.05);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + 2.1);
  },
  // fallback beat, used only if assets/song.mp3 is missing or cannot play
  startBeat() {
    if (!this.init() || this.beatTimer) return;
    const step = 60 / SONG_BPM / 4, D = new Set([0, 3, 6, 8, 11, 14]), T = new Set([2, 4, 7, 10, 12, 15]);
    let i = 0, next = this.ctx.currentTime + 0.05;
    this.beatTimer = setInterval(() => {
      while (next < this.ctx.currentTime + 0.12) {
        if (this.on) { if (D.has(i % 16)) this.dappu(next); if (T.has(i % 16)) this.tak(next); }
        next += step; i++;
      }
    }, 25);
  },
  stopBeat() { clearInterval(this.beatTimer); this.beatTimer = null; },
};

/* ======================= THE SONG (local audio file) ======================= */

let partyOn = false, heroVisible = true, petalTimer = null, shoutTimer = null;

const Song = {
  el: null, missing: false, userStopped: false,
  load() {
    const el = (this.el = new Audio());
    el.loop = true; el.preload = "auto"; el.setAttribute("playsinline", "");
    el.addEventListener("playing", () => setParty(true));
    el.addEventListener("error", () => { this.missing = true; if (partyOn || this.wanted) startFallback(); });
    el.src = SONG_FILE;
    if (SONG_START) el.addEventListener("loadedmetadata", () => { el.currentTime = SONG_START; }, { once: true });
  },
  // must be called from a tap: phones only allow sound after the visitor touches the page
  play() {
    this.wanted = true;
    Sound.init();
    if (this.missing) return startFallback();
    this.el.muted = !Sound.on;
    const p = this.el.play();
    if (p) p.catch(() => startFallback());
  },
  pause() { this.wanted = false; this.el.pause(); Sound.stopBeat(); },
};

function startFallback() { Sound.startBeat(); setParty(true); }

const soundBtn = $("#soundToggle");
function setSound(on) {
  Sound.on = on;
  $("span", soundBtn).textContent = on ? "Sound on" : "Sound off";
  soundBtn.setAttribute("aria-pressed", String(on));
  if (Song.el) Song.el.muted = !on;
  updateSign();
}
soundBtn.addEventListener("click", () => setSound(!Sound.on));
setSound(true);

/* ======================= DOODLE BUILDER ======================= */

function limb(d, color, w) {
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 5}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
}

function propSVG(kind) {
  switch (kind) {
    case "sugarcane": {
      const x1 = 134, y1 = 206, x2 = 226, y2 = 330;
      let nodes = "";
      for (let i = 1; i < 7; i++) {
        const t = i / 7, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t;
        nodes += `<path d="M${x - 6} ${y + 4} L${x + 6} ${y - 4}" stroke="#e7c6e0" stroke-width="2.5" stroke-linecap="round"/>`;
      }
      return `<path d="M${x1} ${y1} Q${x1 - 24} ${y1 - 32} ${x1 - 16} ${y1 - 58}" stroke="#3f8f2e" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M${x1} ${y1} Q${x1 + 10} ${y1 - 40} ${x1 + 32} ${y1 - 52}" stroke="#56a83a" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M${x1} ${y1} Q${x1 - 34} ${y1 - 12} ${x1 - 48} ${y1 - 26}" stroke="#3f8f2e" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>
        <path d="M${x1} ${y1} L${x2} ${y2}" stroke="#6b2d5c" stroke-width="9" stroke-linecap="round"/>${nodes}`;
    }
    case "kite":
      return `<path d="M146 228 Q196 150 200 96" stroke="${INK}" stroke-width="1.6" fill="none"/>
        <g class="kite-prop">
          <path d="M200 30 L226 62 L200 98 L174 62Z" fill="#ff4f8b" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M200 30 L226 62 L200 62Z" fill="#ffd23f" stroke="${INK}" stroke-width="2"/>
          <path d="M200 30 L200 98 M174 62 L226 62" stroke="${INK}" stroke-width="2"/>
          <path d="M200 98 Q190 110 202 120 Q212 130 198 142" stroke="${INK}" stroke-width="2" fill="none"/>
        </g>`;
    case "suitcase":
      return `<path d="M152 236 L152 228 L168 228 L168 236" stroke="${INK}" stroke-width="4" fill="none"/>
        <rect x="134" y="234" width="52" height="40" rx="6" fill="#c2452d" stroke="${INK}" stroke-width="3.5"/>
        <path d="M134 248 L186 248" stroke="${INK}" stroke-width="2"/>
        <circle cx="170" cy="261" r="8" fill="#ffd23f" stroke="${INK}" stroke-width="2"/>
        <text x="170" y="264" font-size="7" font-weight="800" text-anchor="middle" fill="${INK}">DEL</text>`;
    case "laptop":
      return `<rect x="130" y="192" width="54" height="36" rx="4" fill="#3b3b44" stroke="${INK}" stroke-width="3.5"/>
        <rect x="135" y="197" width="44" height="26" rx="2" fill="#0e1a12"/>
        <text x="157" y="207" font-size="6.5" font-weight="700" text-anchor="middle" fill="#7CFC9a">STANDUP</text>
        <text x="157" y="217" font-size="6.5" font-weight="700" text-anchor="middle" fill="#ff8c8c">10:00 AM</text>
        <path d="M124 228 L190 228 L196 237 L118 237Z" fill="#b8b8c2" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    case "bag":
      return `<path d="M140 238 Q157 204 174 238" stroke="${INK}" stroke-width="3.5" fill="none"/>
        <path d="M140 238 q3 -11 12 -8 q6 -11 14 -2 q9 -4 10 10" fill="#ffd23f" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M131 238 L183 238 L178 281 L136 281Z" fill="#2f7d5b" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
        <text x="157" y="256" font-size="7" font-weight="800" text-anchor="middle" fill="#fff7e8">NAA</text>
        <text x="157" y="267" font-size="7" font-weight="800" text-anchor="middle" fill="#fff7e8">BATTALU</text>`;
    default: return "";
  }
}

function doodleSVG(f, dance = f.dance) {
  const S = f.skin, o = f.outfit;
  const topFill = o.pattern ? `url(#${o.pattern})` : o.topColor;
  const pants = o.bottom === "jeans";
  const legL = "M88 238 L84 304", legR = "M112 238 L116 304";
  const shoe = (cx) => `<ellipse cx="${cx}" cy="310" rx="14" ry="6.5" fill="#6b3e1f" stroke="${INK}" stroke-width="3"/>`;
  const legs = `<g class="legL">${pants ? limb(legL, o.bottomColor, 20) : limb(legL, S, 10)}${shoe(81)}</g>
    <g class="legR">${pants ? limb(legR, o.bottomColor, 20) : limb(legR, S, 10)}${shoe(119)}</g>`;
  const bottom = pants
    ? `<path d="M63 230 L137 230 L138 252 L62 252Z" fill="${o.bottomColor}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M100 236 L100 252" stroke="${INK}" stroke-width="2"/>`
    : `<path d="M63 234 L137 234 L144 296 Q100 304 56 296Z" fill="${o.bottomColor}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
       <path d="M59 286 Q100 294 141 286" stroke="#e2a400" stroke-width="5" fill="none"/>
       <path d="M102 238 L95 298" stroke="${INK}" stroke-width="2" opacity=".45"/>`;
  const torsoD = "M66 160 Q100 150 134 160 Q141 200 137 244 Q100 252 63 244 Q59 200 66 160Z";
  let deco = "", hood = "";
  if (o.top === "shirt") {
    deco = `<path d="M86 156 L100 178 L114 156" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M86 156 L94 172 L80 166Z M114 156 L106 172 L120 166Z" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
      <g fill="${INK}"><circle cx="100" cy="192" r="2.3"/><circle cx="100" cy="210" r="2.3"/><circle cx="100" cy="228" r="2.3"/></g>`;
  } else if (o.top === "tee") {
    deco = `<path d="M86 156 Q100 170 114 156" fill="none" stroke="${INK}" stroke-width="3"/><text x="100" y="212" font-size="13" font-weight="800" text-anchor="middle" fill="#ffd23f">&lt;/&gt;</text>`;
  } else if (o.top === "hoodie") {
    hood = `<path d="M70 166 Q100 128 130 166" fill="${o.topColor}" stroke="${INK}" stroke-width="3.5"/>`;
    deco = `<path d="M94 160 L92 196 M106 160 L108 196" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M78 214 L122 214 L126 240 L74 240Z" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M86 166 Q100 176 114 166 L112 186 Q100 190 88 186Z" fill="#c63c3c" stroke="${INK}" stroke-width="2"/>`;
  } else if (o.top === "jacket") {
    deco = `<path d="M100 160 L100 246" stroke="#9aa0a6" stroke-width="2.5" stroke-dasharray="3 3"/>
      <path d="M84 154 L100 170 L116 154 L114 146 L86 146Z" fill="${o.topColor}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  }
  const aL = "M72 166 Q58 196 54 226", aR = "M128 166 Q142 196 146 226";
  const sL = o.sleeve === "short" ? "M72 166 Q66 180 63 192" : aL;
  const sR = o.sleeve === "short" ? "M128 166 Q134 180 137 192" : aR;
  const hand = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="8.5" fill="${S}" stroke="${INK}" stroke-width="3"/>`;
  return `<svg class="doodle dance-${dance}" viewBox="0 0 200 330" role="img" aria-label="${f.name} doodle">
    <g class="rig">
      <g filter="url(#wobble)">
        ${legs}${bottom}${hood}
        <g class="armL">${limb(aL, S, 10)}${limb(sL, topFill, 17)}${hand(54, 229)}</g>
        ${limb("M100 138 L100 162", S, 14)}
        <path d="${torsoD}" fill="${topFill}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>${deco}
      </g>
      <g class="armR" filter="url(#wobble)">${limb(aR, S, 10)}${limb(sR, topFill, 17)}${propSVG(f.prop)}${hand(146, 229)}</g>
      <g class="head"><image href="${face(f.id)}" x="34" y="-12" width="132" height="166" preserveAspectRatio="xMidYMax meet" filter="url(#sticker)"/></g>
    </g>
  </svg>`;
}

// a proper fighting kodi: sickle tail, layered wing, gold hackles, and a friend's face
function roosterSVG(f) {
  const [body, dark, wing] = { revanth: ["#f3eee2", "#d5cbb4", "#b9552a"], pradeep: ["#5f93b8", "#3f6f94", "#1f4e79"], jagadish: ["#5a4a86", "#40336a", "#c9862b"], surendra: ["#3b3634", "#241f1e", "#1f6b3a"], vasanth: ["#c0602a", "#96441a", "#6d2412"] }[f.id];
  const st = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
  const tail = [[2, 128, "#7a2412"], [-10, 92, "#123f2a"], [-4, 54, "#1b5e3a"], [18, 20, "#102f45"], [50, 0, "#1b5e3a"], [82, 6, "#b9552a"]]
    .map(([x, y, c]) => `<path d="M96 150 Q${x * 0.35 + 50} ${y - 6} ${x} ${y + 26} Q${x - 4} ${y + 2} ${x + 14} ${y - 6} Q${x * 0.5 + 72} ${y + 4} 112 128Z" fill="${c}" ${st}/>`).join("");
  const wings = [[0, wing], [13, dark], [26, wing], [39, dark]].map(([o, c]) => `<path d="M${152 - o * 0.5} ${126 + o * 0.9} Q${104 - o} ${118 + o} ${66 + o * 0.5} ${152 + o * 0.7} Q${104} ${166 + o * 0.6} ${150 - o * 0.5} ${146 + o * 0.6}Z" fill="${c}" ${st}/>`).join("");
  const hackle = Array.from({ length: 9 }, (_, i) => { const t = i / 8, x = 140 + t * 62, y = 128 + Math.sin(Math.PI * t) * 26; return `<path d="M${148 + t * 46} 84 Q${x - 9} ${y - 18} ${x} ${y} Q${x + 10} ${y - 18} ${156 + t * 42} 84Z" fill="${i % 2 ? "#f2b01e" : "#d9822a"}" ${st}/>`; }).join("");
  const leg = (x) => `<path d="M${x} 194 L${x + 2} 226" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M${x} 194 L${x + 2} 226" stroke="#e6a92c" stroke-width="5" stroke-linecap="round"/><path d="M${x - 12} 232 L${x + 2} 226 L${x + 18} 233 M${x + 2} 226 L${x + 5} 236 M${x} 212 L${x - 10} 208" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  return `<svg class="rooster" viewBox="0 0 240 240" role="img" aria-label="${f.name} as a rooster">
    <g class="r-tail">${tail}</g>${leg(118)}${leg(146)}
    <path d="M78 150 Q84 96 146 96 Q206 104 200 150 Q190 204 134 204 Q88 200 78 150Z" fill="${body}" ${st}/>
    <path d="M112 200 Q150 200 184 172 Q166 204 134 204Z" fill="${dark}"/>${wings}${hackle}
    <g class="r-head">
      <path d="M150 34 Q146 8 162 16 Q166 -8 178 12 Q190 -10 196 14 Q210 4 208 38Z" fill="#c8202f" ${st}/>
      <image href="${face(f.id)}" x="136" y="16" width="82" height="104" preserveAspectRatio="xMidYMax meet" filter="url(#sticker)"/>
      <path d="M210 62 L236 71 L211 82Z" fill="#f2b01e" ${st}/>
      <path d="M190 112 Q200 138 187 138 Q175 134 181 112Z" fill="#c8202f" ${st}/>
    </g>
  </svg>`;
}

/* ======================= MUGGU (rangoli that draws itself) ======================= */

function mugguSVG() {
  const ring = (n, fn) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${(i * 360) / n})">${fn(i)}</g>`).join("");
  const ln = (d, w = 4) => `<path class="ln" pathLength="1" d="${d}" stroke-width="${w}"/>`;
  const petal = (r0, r1, w) => `M0 ${-r0} C${w} ${-(r0 + (r1 - r0) * 0.3)} ${w} ${-(r0 + (r1 - r0) * 0.7)} 0 ${-r1} C${-w} ${-(r0 + (r1 - r0) * 0.7)} ${-w} ${-(r0 + (r1 - r0) * 0.3)} 0 ${-r0}Z`;
  const pow = (d, c) => `<path class="powder" d="${d}" fill="${c}"/>`;
  const dot = (y, r = 5, x = 0) => `<circle class="dot" cx="${x}" cy="${y}" r="${r}"/>`;
  return `<svg viewBox="-300 -300 600 600" fill="none" stroke="#fffaf0" stroke-linecap="round" stroke-linejoin="round">
    ${ring(8, (i) => pow(petal(120, 214, 40), i % 2 ? "#d6336c" : "#f2b01e"))}${ring(8, () => pow(petal(14, 76, 24), "#e8590c"))}
    ${ring(8, () => ln(petal(14, 76, 24)) + ln(petal(30, 64, 9), 2.5))}
    <circle class="ln" pathLength="1" r="88" stroke-width="4"/><circle class="ln" pathLength="1" r="100" stroke-width="3"/>
    ${ring(16, () => ln("M-19 -100 Q0 -136 19 -100", 3.5) + dot(-108, 3.5))}
    ${ring(8, () => ln(petal(120, 214, 40), 4.5) + ln(petal(140, 196, 20), 2.6) + dot(-168, 6))}
    ${ring(8, () => `<g transform="rotate(22.5)">${ln("M0 -138 C34 -176 30 -214 0 -226 C-30 -214 -34 -176 0 -138Z M0 -226 C16 -240 16 -256 0 -268 C-16 -256 -16 -240 0 -226Z", 3.5)}${dot(-196, 5)}${dot(-282, 5)}</g>`)}
    ${ring(8, () => ln("M-60 -232 Q-34 -276 0 -238 Q34 -276 60 -232", 3.5) + dot(-256, 5) + dot(-228, 3.5, 24) + dot(-228, 3.5, -24))}
  </svg>`;
}
function buildMuggu() {
  $$("[data-muggu]").forEach((el) => { el.innerHTML = mugguSVG(); });
  const live = $$('[data-muggu=""]');
  if (reduceMotion || !("IntersectionObserver" in window)) return live.forEach((el) => el.classList.add("drawn"));
  const io = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); e.target.classList.add("drawn"); } }), { threshold: 0.2 });
  live.forEach((el) => io.observe(el));
}

function supporterSVG(kind) {
  const s = `stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"`;
  switch (kind) {
    case "ammamma": return `<svg viewBox="0 0 60 60"><circle cx="30" cy="14" r="9" fill="#cfcfcf" ${s}/><circle cx="30" cy="32" r="16" fill="#b97c54" ${s}/><path d="M14 30 Q30 12 46 30" fill="#d9d9d9" ${s}/><circle cx="30" cy="26" r="2.5" fill="#d62839"/><circle cx="24" cy="33" r="4" fill="none" ${s}/><circle cx="36" cy="33" r="4" fill="none" ${s}/><path d="M28 33 L32 33" ${s}/><path d="M25 41 Q30 45 35 41" fill="none" ${s}/><path d="M8 60 Q30 46 52 60" fill="#2e7d32" ${s}/></svg>`;
    case "thatha": return `<svg viewBox="0 0 60 60"><circle cx="30" cy="28" r="17" fill="#a8714f" ${s}/><path d="M14 24 Q16 14 22 16 M46 24 Q44 14 38 16" fill="none" stroke="#eee" stroke-width="3"/><rect x="19" y="24" width="9" height="6" rx="2" fill="none" ${s}/><rect x="32" y="24" width="9" height="6" rx="2" fill="none" ${s}/><path d="M22 38 Q30 33 38 38 Q30 36 22 38Z" fill="#eee" ${s}/><path d="M24 18 L36 18" stroke="#c63c3c" stroke-width="3"/><path d="M8 60 Q30 46 52 60" fill="#fff" ${s}/></svg>`;
    case "rooster": return `<svg viewBox="0 0 60 60"><path d="M18 46 Q12 26 28 22 Q44 20 46 36 Q46 50 30 52 Q22 52 18 46Z" fill="#e85d04" ${s}/><path d="M26 20 Q26 10 31 14 Q34 6 38 14 Q42 10 40 20Z" fill="#e63946" ${s}/><circle cx="36" cy="26" r="2" fill="${INK}"/><path d="M44 26 L52 28 L44 31Z" fill="#ffb703" ${s}/><path d="M14 40 Q4 30 8 20 Q12 32 20 36Z" fill="#1b5e20" ${s}/></svg>`;
    case "bull": return `<svg viewBox="0 0 60 60"><ellipse cx="30" cy="34" rx="15" ry="13" fill="#f3ecdc" ${s}/><path d="M18 26 Q10 12 16 6" fill="none" stroke="#d62839" stroke-width="4" stroke-linecap="round"/><path d="M42 26 Q50 12 44 6" fill="none" stroke="#1e88e5" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="32" r="2" fill="${INK}"/><circle cx="36" cy="32" r="2" fill="${INK}"/><ellipse cx="30" cy="42" rx="7" ry="4" fill="#e8b4a0" ${s}/><path d="M16 50 Q30 58 44 50" fill="none" stroke="#ff8c1a" stroke-width="4"/></svg>`;
    case "bajji": return `<svg viewBox="0 0 60 60"><circle cx="30" cy="24" r="13" fill="#8d5a3b" ${s}/><path d="M17 20 Q30 6 43 20Z" fill="#fff" ${s}/><path d="M23 30 Q30 34 37 30" fill="none" ${s}/><path d="M22 28 Q30 24 38 28" fill="none" stroke="${INK}" stroke-width="3"/><ellipse cx="30" cy="50" rx="18" ry="6" fill="#9aa0a6" ${s}/><g fill="#e0a030" ${s}><ellipse cx="22" cy="46" rx="5" ry="3"/><ellipse cx="32" cy="45" rx="5" ry="3"/><ellipse cx="40" cy="47" rx="4" ry="3"/></g></svg>`;
  }
  return "";
}

/* ======================= HERO ======================= */

const stage = $("#stage");
function buildHero() {
  const order = [byId(BONKER), ...FRIENDS.filter((f) => f.id !== BONKER)];
  stage.innerHTML = order.map((f) => `
    <div class="slot" data-id="${f.id}">
      <div class="fall">${doodleSVG(f)}</div>
      <span class="tag">${f.name.split(" ")[0]}</span>
    </div>`).join("");
  $$(".slot", stage).forEach((slot) => slot.addEventListener("click", () => say(slot, pick([byId(slot.dataset.id).quote, "Happy Sankranti!", "Pindi vantalu ekkada?", "Kokkorokko!"]), 1800)));

  $("#bHeroes").innerHTML = FRIENDS.map((f, i) => `
    <figure class="bh" style="--fc:${f.color};--i:${i}">
      <img src="${face(f.id)}" alt="${f.name}">
      <figcaption>${f.name.split(" ")[0]}<small>${f.from}</small></figcaption>
    </figure>`).join("");
  $("#supporters").innerHTML = SUPPORTERS.map((s) => `<div class="sup">${supporterSVG(s.kind)}<span>${s.label}</span></div>`).join("");
  $("#sponsorText").textContent = SPONSORS;
  $("#sponsorText2").textContent = SPONSORS;

}

function say(slot, text, ms = 1500) {
  $(".bubble", slot)?.remove();
  const b = document.createElement("div");
  b.className = "bubble";
  b.textContent = text;
  slot.appendChild(b);
  setTimeout(() => b.remove(), ms);
}

function startCountdown() {
  const tick = () => {
    const diff = ARRIVAL - new Date();
    if (diff <= 0) { $("#cdD").textContent = "0"; $("#cdHMS").textContent = "they are here"; return; }
    const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
    $("#cdD").textContent = d;
    $("#cdHMS").textContent = [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
  };
  tick(); setInterval(tick, 1000);
}

/* ======================= PARTY (song + dance) ======================= */

function setParty(on) {
  if (on === partyOn) return;
  partyOn = on;
  document.body.classList.toggle("party", on);
  document.documentElement.style.setProperty("--spd", on ? String(60 / SONG_BPM / 0.8) : "1");
  updateSign();
  clearInterval(petalTimer); clearInterval(shoutTimer);
  if (on) {
    petalTimer = setInterval(() => heroVisible && spawnPetal(), 320);
    shoutTimer = setInterval(() => { const s = pick($$(".slot", stage)); say(s, pick(PARTY_SHOUTS), 1200); }, 1600);
  } else {
    Sound.stopBeat();
  }
}
function updateSign() {
  $("#partyBtn span").textContent = partyOn ? "Stop the song" : "Teenmaar";
  $("#partyBtn small").textContent = partyOn ? "breathe, gang" : "press to play the song";
}
function toggleSong() {
  Sound.init();
  if (partyOn) { Song.userStopped = true; Song.pause(); setParty(false); }
  else { Song.userStopped = false; Song.play(); }
}

function spawnPetal() {
  const p = document.createElement("span");
  p.className = "petal";
  p.style.left = Math.random() * 100 + "%";
  p.style.background = pick(["#f07a13", "#ffb01f", "#ffd65a", "#f07a13", "#b3122e"]);
  p.style.setProperty("--sway", (Math.random() * 160 - 80) + "px");
  p.style.setProperty("--spin", (Math.random() * 720 - 360) + "deg");
  p.style.animationDuration = 3 + Math.random() * 3 + "s";
  $("#petals").appendChild(p);
  p.addEventListener("animationend", () => p.remove());
}

/* ======================= SUGARCANE BONK ======================= */

let bonking = false;
async function bonkRun() {
  if (bonking) return;
  bonking = true;
  $("#bonkBtn").disabled = true;
  const slots = $$(".slot", stage);
  const bonker = slots.find((s) => s.dataset.id === BONKER);
  const victims = slots.filter((s) => s !== bonker);
  const svg = $(".doodle", bonker), arm = $(".armR", svg), rig = $(".rig", svg);
  const base = bonker.getBoundingClientRect(), w = base.width;
  bonker.classList.add("is-bonker");
  say(bonker, "Sankranti special!", 1300);
  await sleep(900);

  let cur = 0;
  const walk = async (to) => {
    svg.classList.add("walking");
    await bonker.animate([{ transform: `translateX(${cur}px)` }, { transform: `translateX(${to}px)` }], { duration: Math.max(350, Math.abs(to - cur) * 2.4), easing: "ease-in-out", fill: "forwards" }).finished;
    cur = to;
    svg.classList.remove("walking");
  };
  for (const v of victims) {
    await walk(v.getBoundingClientRect().left - base.left - w * 1.0);
    await arm.animate([{ transform: "rotate(-10deg)" }, { transform: "rotate(-200deg)" }], { duration: 340, easing: "ease-out", fill: "forwards" }).finished;
    rig.animate([{ transform: "rotate(0)" }, { transform: "rotate(7deg)" }, { transform: "rotate(0)" }], { duration: 300 });
    await arm.animate([{ transform: "rotate(-200deg)" }, { transform: "rotate(-94deg)" }], { duration: 130, easing: "ease-in", fill: "forwards" }).finished;
    hit(v);
    await arm.animate([{ transform: "rotate(-94deg)" }, { transform: "rotate(-10deg)" }], { duration: 300, easing: "ease-out" }).finished;
    arm.getAnimations().forEach((a) => a.cancel());
    await sleep(220);
  }
  await walk(0);
  bonker.getAnimations().forEach((a) => a.cancel());
  say(bonker, "Happy Sankranti!", 1700);
  bonker.classList.remove("is-bonker");
  await sleep(1200);
  bonking = false;
  $("#bonkBtn").disabled = false;
}

function hit(v) {
  Sound.bonk();
  const fall = $(".fall", v);
  fall.animate([
    { transform: "rotate(0)" }, { transform: "rotate(78deg)", offset: 0.16 }, { transform: "rotate(70deg)", offset: 0.24 },
    { transform: "rotate(78deg)", offset: 0.32 }, { transform: "rotate(78deg)", offset: 0.68 }, { transform: "rotate(-12deg)", offset: 0.84 },
    { transform: "rotate(6deg)", offset: 0.92 }, { transform: "rotate(0)" },
  ], { duration: 2300, easing: "ease-out" });
  $(".head", v).animate([{ transform: "scale(1,1)" }, { transform: "scale(1.18,.78)", offset: 0.08 }, { transform: "scale(.94,1.08)", offset: 0.18 }, { transform: "scale(1,1)", offset: 0.3 }], { duration: 900 });
  const burst = document.createElement("div");
  burst.className = "burst";
  burst.textContent = pick(BONKS);
  v.appendChild(burst);
  const stars = document.createElement("div");
  stars.className = "stars";
  stars.innerHTML = "<i></i><i></i><i></i><i></i>";
  setTimeout(() => fall.appendChild(stars), 250);
  setTimeout(() => say(v, pick(OUCH), 1400), 700);
  setTimeout(() => { burst.remove(); stars.remove(); }, 2100);
}

/* ======================= NOTEBOOK: GANG + PLAN ======================= */

// etched line drawings, the way old palm leaf manuscripts have them
const ETCH = {
  train: "M6 44 H94 M10 44 V22 H58 V44 M58 28 H78 L88 36 V44 M16 28 H26 V36 H16Z M32 28 H42 V36 H32Z M48 28 H54 M66 28 V18 H72 V28 M69 14 q6 -8 14 -5 q8 -8 14 0 M20 50 a5 5 0 1 0 .1 0 M44 50 a5 5 0 1 0 .1 0 M76 50 a5 5 0 1 0 .1 0 M2 62 H98 M12 62 V67 M32 62 V67 M52 62 V67 M72 62 V67",
  fire: "M50 6 Q56 22 66 28 Q82 40 74 56 M50 6 Q48 24 36 32 Q20 44 28 56 M50 26 Q58 38 58 46 Q58 54 50 56 Q42 54 42 46 Q42 38 50 26 M16 66 L84 54 M16 54 L84 66 M28 20 v4 M78 16 v4 M20 34 v3",
  pot: "M30 26 Q14 36 18 50 Q24 66 50 66 Q76 66 82 50 Q86 36 70 26 M32 20 H68 V26 H32Z M22 40 Q50 48 78 40 M22 46 Q50 54 78 46 M36 20 Q34 10 44 12 Q50 4 57 12 Q66 10 64 20 M32 24 Q18 20 12 10 Q26 10 34 18 M68 24 Q82 20 88 10 Q74 10 66 18 M30 57 h.1 M40 60 h.1 M50 61 h.1 M60 60 h.1 M70 57 h.1",
  bull: "M14 34 Q18 24 40 24 Q50 24 56 16 Q64 16 66 26 L76 22 Q86 22 94 34 Q94 40 86 40 Q76 44 72 52 L70 66 M62 66 L62 54 H34 L32 66 M24 66 L22 50 Q14 44 14 34 Q6 44 10 56 M76 22 Q70 12 76 4 M80 22 Q88 14 86 5 M84 30 h.1 M28 25 V53 M58 20 V53 M28 32 H60 M28 46 H60 M36 39 h.1 M44 39 h.1 M52 39 h.1 M74 32 Q70 42 66 46",
  boat: "M8 46 Q50 60 92 46 Q86 58 74 60 H26 Q14 58 8 46Z M28 50 V34 Q50 18 72 34 V51 M36 31 V52 M50 26 V54 M64 31 V52 M28 40 H72 M86 50 L96 22 M4 66 q7 -5 14 0 t14 0 t14 0 t14 0 t14 0 t14 0 t8 0 M14 30 V12 M14 12 q-8 -4 -11 3 M14 12 q8 -4 11 3 M14 12 q-5 -8 -9 -6 M14 12 q5 -8 9 -6",
};
const etch = (k) => `<svg class="etch" viewBox="0 0 100 70" aria-hidden="true"><path d="${ETCH[k]}"/></svg>`;

function buildNotebook() {
  $("#entries").innerHTML = FRIENDS.map((f, i) => `
    <article class="guest ${i % 2 ? "rev" : ""}" data-id="${f.id}" style="--fc:${f.color}">
      <div class="fan-banner">
        <div class="fb-fig">
          <img class="fb-prabha" src="assets/art/prabha.svg" alt="">
          <div class="fb-man">${doodleSVG(f, i % 2 ? "c" : "a")}</div>
          <span class="fb-sparks">${Array.from({ length: 10 }, (_, k) => `<i style="--a:${k * 36 + 8}deg"></i>`).join("")}</span>
        </div>
        <div class="fb-text">
          <p class="fb-kicker">ఘన స్వాగతం</p>
          <h3 class="fb-name"><span class="te">${f.te}</span><span class="en">${f.name}</span></h3>
          <p class="fb-title">${f.banner.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase())}<span class="fb-from">${f.from} to Yanam</span></p>
          <ul class="fb-lines">${f.lines.map((l) => `<li>${l}</li>`).join("")}</ul>
          <p class="fb-quote">${f.quote}</p>
          <dl class="fb-facts"><div><dt>Entry style</dt><dd>${f.entry.replace(/^Enters /, "").replace(/^./, (c) => c.toUpperCase())}</dd></div><div><dt>Known for</dt><dd>${f.scribble.replace(/^./, (c) => c.toUpperCase())}</dd></div></dl>
        </div>
        <div class="fb-fans">శుభాకాంక్షలతో: ${f.fans}</div>
        <span class="fb-flash"></span>
        <span class="fb-smoke"><i></i><i></i><i></i><i></i><i></i><i></i></span>
        <button class="fb-again" type="button">Once more!</button>
      </div>
    </article>`).join("");

  // grand entry: plays once when each guest scrolls in, "once more!" replays it
  const enter = (g) => { g.classList.remove("enter"); void g.offsetWidth; g.classList.add("enter"); Sound.entry(); };
  $$(".guest").forEach((g) => $(".fb-again", g).addEventListener("click", () => { Sound.init(); enter(g); }));
  if (!reduceMotion && "IntersectionObserver" in window) {
    $("#entries").classList.add("armed");
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) { io.unobserve(e.target); enter(e.target); }
    }), { rootMargin: "0px 0px -35% 0px" });
    $$(".guest").forEach((g) => io.observe(g)); // the banner is clipped while hidden, so watch the whole block
  }

  $("#days").innerHTML = ITINERARY.map((d, i) => `
    <article class="leaf" style="--tilt:${i % 2 ? .35 : -.35}deg">
      <span class="hole h1" aria-hidden="true"></span><span class="hole h2" aria-hidden="true"></span>
      <header class="leaf-head">
        ${etch(d.art)}
        <span class="leaf-te">${d.te}</span>
        <b class="leaf-day">${d.day}</b>
        <span class="leaf-title">${d.title}</span>
        <span class="leaf-date">${d.date}</span>
      </header>
      <ul class="leaf-stops">${d.stops.map((s) => `
        <li><span class="time">${s.time}</span><span>
          ${s.strike ? `<s>${s.strike}</s> ` : ""}<span class="place">${s.place}</span>. ${s.note}
          ${s.lol ? `<span class="lol">${s.lol}</span>` : ""}
        </span></li>`).join("")}</ul>
      <span class="leaf-mission">Mission: ${d.mission}</span>
    </article>`).join("");
}

/* ======================= MISSING CASE (newspaper ad) ======================= */

function buildMissing() {
  const chips = $("#suspects"), ad = $("#missingAd");
  chips.innerHTML = FRIENDS.map((f) => `<button type="button" class="suspect" data-id="${f.id}"><img src="${face(f.id)}" alt=""><span>${f.name.split(" ")[0]}</span></button>`).join("");
  const show = (id, loud) => {
    const f = byId(id);
    $$(".suspect", chips).forEach((b) => b.classList.toggle("on", b.dataset.id === id));
    ad.innerHTML = `
      <div class="ad-lights" aria-hidden="true"><i></i><i></i></div>
      <div class="ad-head"><span class="te">తప్పిపోయారు</span><b>MISSING</b></div>
      <div class="ad-body">
        <figure class="ad-photo"><img src="${face(f.id)}" alt="${f.name}"></figure>
        <dl>
          <dt>Name</dt><dd>${f.name} (${f.te}), from ${f.from}</dd>
          <dt>Last seen</dt><dd>${f.seen}</dd>
          <dt>Wearing</dt><dd>${f.wearing}</dd>
          <dt>Excuse given</dt><dd>"${pick(MISSING_EXCUSES)}"</dd>
          <dt>Status</dt><dd class="red">Did not reach Yanam by 13 Jan. Complaint filed by Ammamma, with this photo.</dd>
        </dl>
      </div>
      <p class="ad-reward">REWARD: one (1) box of Atreyapuram pootharekulu to whoever drags him to Yanam.</p>
      <span class="ad-stamp">COMPLAINT<br>FILED</span>`;
    ad.classList.remove("slam"); void ad.offsetWidth; ad.classList.add("slam");
    if (loud) { Sound.init(); Sound.siren(); }
  };
  chips.addEventListener("click", (e) => { const b = e.target.closest(".suspect"); if (b) show(b.dataset.id, true); });
  show("surendra", false);
}

/* ======================= STATION ======================= */

function buildStation() {
  $("#ledRows").innerHTML = ARRIVAL_BOARD.map((r, i) => `
    <div class="led-row" role="row"><span>${r.who}</span><span>${r.from}</span><span>${r.via}</span><span><span class="flap" data-row="${i}">${r.status[0]}</span></span></div>`).join("");
  $("#ledScroll").textContent = LED_SCROLL;
  const idx = ARRIVAL_BOARD.map(() => 0);
  setInterval(() => {
    const i = Math.floor(Math.random() * ARRIVAL_BOARD.length);
    idx[i] = (idx[i] + 1) % ARRIVAL_BOARD[i].status.length;
    const el = $(`.flap[data-row="${i}"]`);
    el.classList.remove("flip"); void el.offsetWidth; el.classList.add("flip");
    setTimeout(() => (el.textContent = ARRIVAL_BOARD[i].status[idx[i]]), 250);
  }, 2600);
  const clock = () => ($("#ledClock").textContent = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }));
  clock(); setInterval(clock, 15000);
}

/* ======================= KODI PANDEM ======================= */

const pandem = { red: "revanth", blue: "jagadish", busy: false };
const loadWins = () => { try { return JSON.parse(localStorage.getItem("pandem-wins")) || {}; } catch { return {}; } };
const saveWins = (w) => { try { localStorage.setItem("pandem-wins", JSON.stringify(w)); } catch {} };

function tally(n) {
  if (!n) return `<span style="opacity:.5">-</span>`;
  let out = "", x = 2;
  for (let g = 0; g < Math.ceil(n / 5); g++) {
    const k = Math.min(5, n - g * 5);
    for (let i = 0; i < Math.min(k, 4); i++) out += `<path d="M${x + i * 6} 3 L${x + i * 6 + 1} 20"/>`;
    if (k === 5) out += `<path d="M${x - 3} 17 L${x + 22} 6"/>`;
    x += 32;
  }
  return `<svg viewBox="0 0 ${x} 24" width="${x}" stroke="#f4f1e8" stroke-width="2.6" stroke-linecap="round" fill="none">${out}</svg>`;
}

function buildPandem() {
  $("#chips").innerHTML = FRIENDS.map((f) => `<button class="chip" data-id="${f.id}" aria-label="Pick ${f.name}"><img src="${face(f.id)}" alt=""></button>`).join("");
  $$(".chip").forEach((c) => c.addEventListener("click", () => {
    if (pandem.busy) return;
    const id = c.dataset.id;
    if (pandem.red === id) pandem.red = null;
    else if (pandem.blue === id) pandem.blue = null;
    else if (!pandem.red) pandem.red = id;
    else if (!pandem.blue) pandem.blue = id;
    else { pandem.red = pandem.blue; pandem.blue = id; }
    renderCorners();
  }));
  $("#fightBtn").addEventListener("click", fight);
  $("#randomBtn").addEventListener("click", () => {
    if (pandem.busy) return;
    const ids = FRIENDS.map((f) => f.id).sort(() => Math.random() - 0.5);
    pandem.red = ids[0]; pandem.blue = ids[1]; renderCorners();
  });
  $("#resetBoard").addEventListener("click", () => { saveWins({}); renderScores(); });
  renderCorners(); renderScores();
}
function renderCorners() {
  $$(".chip").forEach((c) => { c.classList.toggle("sel-red", c.dataset.id === pandem.red); c.classList.toggle("sel-blue", c.dataset.id === pandem.blue); });
  const fill = (el, id) => (el.innerHTML = id ? `<span class="label">${byId(id).name}</span><div class="rooster-wrap">${roosterSVG(byId(id))}</div>` : `<span class="label">Pick someone</span>`);
  fill($("#cornerRed"), pandem.red); fill($("#cornerBlue"), pandem.blue);
}
function renderScores() {
  const w = loadWins();
  $("#leaderboard").innerHTML = FRIENDS.map((f) => `<li><span class="nm">${f.name.split(" ")[0]}</span>${tally(w[f.id] || 0)}</li>`).join("");
}
async function fight() {
  if (pandem.busy) return;
  const c = $("#commentary");
  if (!pandem.red || !pandem.blue) { c.textContent = "Two roosters needed, bava. Pick both corners first!"; return; }
  pandem.busy = true; $("#fightBtn").disabled = true;
  Sound.init(); Sound.crow();
  const red = $("#cornerRed .rooster-wrap"), blue = $("#cornerBlue .rooster-wrap"), ring = $(".ring");
  $$(".crown").forEach((x) => x.remove());
  const gap = ($("#cornerBlue").getBoundingClientRect().left - $("#cornerRed").getBoundingClientRect().right) / 2 + 10;
  const hype = ["Dappu rolling...", "Both roosters staring. Intense.", "Feathers everywhere!"];
  for (let r = 0; r < 3; r++) {
    c.textContent = hype[r];
    const o = { duration: 520, easing: "cubic-bezier(.5,0,.5,1)" };
    red.animate([{ transform: "translate(0,0)" }, { transform: `translate(${gap}px,-30px) rotate(10deg)`, offset: .5 }, { transform: "translate(0,0)" }], o);
    blue.animate([{ transform: "scaleX(-1) translate(0,0)" }, { transform: `scaleX(-1) translate(${gap}px,-30px) rotate(10deg)`, offset: .5 }, { transform: "scaleX(-1) translate(0,0)" }], o);
    await sleep(260); feathers(ring); Sound.bonk(); await sleep(420);
  }
  if (Math.random() < 0.12) c.textContent = pick(PANDEM_DRAWS);
  else {
    const [W, L] = Math.random() < 0.5 ? [pandem.red, pandem.blue] : [pandem.blue, pandem.red];
    c.textContent = pick(PANDEM_LINES).replaceAll("{W}", byId(W).name).replaceAll("{L}", byId(L).name);
    const wEl = W === pandem.red ? red : blue, lEl = W === pandem.red ? blue : red;
    const wf = wEl === blue ? "scaleX(-1) " : "", lf = lEl === blue ? "scaleX(-1) " : "";
    wEl.insertAdjacentHTML("beforeend", `<span class="crown"></span>`);
    wEl.animate([{ transform: `${wf}translateY(0)` }, { transform: `${wf}translateY(-40px)` }, { transform: `${wf}translateY(0)` }], { duration: 450, iterations: 3 });
    lEl.animate([{ transform: `${lf}rotate(0)` }, { transform: `${lf}rotate(-720deg) scale(.5)`, offset: .5 }, { transform: `${lf}rotate(-720deg) scale(.5) translateX(-400px)`, offset: .7, opacity: 0 }, { transform: `${lf}rotate(0)`, opacity: 0, offset: .85 }, { transform: `${lf}rotate(0)`, opacity: 1 }], { duration: 2400 });
    const w = loadWins(); w[W] = (w[W] || 0) + 1; saveWins(w); renderScores();
    Sound.crow();
  }
  await sleep(1200);
  pandem.busy = false; $("#fightBtn").disabled = false;
}
function feathers(ring) {
  const r = ring.getBoundingClientRect();
  for (let i = 0; i < 8; i++) {
    const f = document.createElement("span");
    f.className = "feather";
    f.style.left = r.width / 2 + "px"; f.style.top = r.height * 0.55 + "px";
    f.style.setProperty("--dx", (Math.random() * 300 - 150) + "px");
    f.style.setProperty("--dy", (Math.random() * -180 - 20) + "px");
    f.style.setProperty("--rot", (Math.random() * 540 - 270) + "deg");
    ring.appendChild(f);
    setTimeout(() => f.remove(), 1300);
  }
}

/* ======================= FOOD: banana leaf ======================= */

function foodIcon(id) {
  const s = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
  const dots = (n, cx, cy, r, color) => Array.from({ length: n }, (_, i) => {
    const a = i * 2.4, d = r * Math.sqrt((i + 0.5) / n), x = (cx + Math.cos(a) * d).toFixed(1), y = (cy + Math.sin(a) * d).toFixed(1);
    return `<ellipse cx="${x}" cy="${y}" rx="2.2" ry="1.3" fill="${color}" transform="rotate(${i * 40} ${x} ${y})"/>`;
  }).join("");
  switch (id) {
    case "ariselu": return `<circle cx="50" cy="54" r="36" fill="#8b4a1c" ${s}/><circle cx="50" cy="54" r="26" fill="#a35a24" opacity=".7"/>${dots(22, 50, 54, 30, "#f5e6c8")}`;
    case "sakinalu": {
      let d = "M50 52";
      for (let t = 0; t < 6 * Math.PI; t += 0.25) { const r = 3 + t * 2.1; d += ` L${(50 + Math.cos(t) * r).toFixed(1)} ${(52 + Math.sin(t) * r).toFixed(1)}`; }
      return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#efc27d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${dots(14, 50, 52, 38, INK)}`;
    }
    case "pootharekulu": return `<rect x="14" y="56" width="72" height="22" rx="10" fill="#f6ead2" ${s}/><rect x="18" y="38" width="66" height="22" rx="10" fill="#fff8ea" ${s}/><rect x="22" y="20" width="60" height="22" rx="10" fill="#fffdf6" ${s}/><path d="M30 31 q8 -5 16 0 t16 0 t14 0 M26 49 q8 -5 16 0 t16 0 t16 0 M22 67 q8 -5 16 0 t16 0 t18 0" stroke="#c9a46a" stroke-width="2" fill="none"/>`;
    case "kajjikayalu": {
      let crimp = "";
      for (let i = 0; i <= 12; i++) { const a = Math.PI + (i / 12) * Math.PI; crimp += `<circle cx="${(50 + Math.cos(a) * 38).toFixed(1)}" cy="${(66 + Math.sin(a) * 38).toFixed(1)}" r="4" fill="#d9952f" stroke="${INK}" stroke-width="2"/>`; }
      return `${crimp}<path d="M12 66 A38 38 0 0 1 88 66Z" fill="#e8b04a" ${s}/>`;
    }
    case "bobbatlu": return `<circle cx="50" cy="52" r="38" fill="#f0b030" ${s}/>${dots(10, 50, 52, 30, "#9a5a14")}<path d="M38 30 q12 -6 26 2" stroke="#fff6c8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`;
    case "pulihora": return `<path d="M14 72 Q18 30 50 28 Q82 30 86 72Z" fill="#f2c230" ${s}/>${dots(9, 50, 54, 24, "#c78a3c")}<path d="M40 40 q6 -8 12 0 q-6 4 -12 0Z M56 48 q6 -8 12 0 q-6 4 -12 0Z" fill="#2e7d32" stroke="${INK}" stroke-width="1.5"/><circle cx="34" cy="58" r="3" fill="#d62839"/>`;
    case "garelu": return `<circle cx="50" cy="52" r="36" fill="#c97a2b" ${s}/><circle cx="50" cy="52" r="26" fill="#d98f3d" opacity=".8"/><circle cx="50" cy="52" r="10" fill="#3f9a35" ${s}/>${dots(12, 50, 52, 32, "#8a4a14")}`;
    case "kodikura": return `<g class="steam" stroke="#e8f0e0" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M40 26 q-5 -8 0 -14 q5 -6 0 -12"/><path d="M58 26 q-5 -8 0 -14 q5 -6 0 -12"/></g><path d="M10 50 Q14 90 50 90 Q86 90 90 50Z" fill="#c9ced6" ${s}/><ellipse cx="50" cy="50" rx="40" ry="11" fill="#c0392b" ${s}/><circle cx="38" cy="49" r="5" fill="#8e2a1e"/><circle cx="58" cy="47" r="6" fill="#8e2a1e"/><circle cx="66" cy="53" r="3" fill="#2e7d32"/>`;
  }
  return "";
}

let nap = 0;
const eaten = {};
function buildFood() {
  let veins = "";
  for (let x = 90; x < 980; x += 26) veins += `<path d="M${x} 262 Q${x + 26} 150 ${x + 52} 24"/><path d="M${x} 264 Q${x + 26} 380 ${x + 52} 500"/>`;
  $("#leafVeins").innerHTML = veins;
  $("#leafItems").innerHTML =
    `<svg class="rice" viewBox="0 0 100 64" aria-hidden="true"><path d="M4 56 Q8 40 22 34 Q30 16 50 14 Q72 14 80 34 Q94 40 96 56 Q50 64 4 56Z" fill="#fffdf6" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M34 26 Q50 12 68 26 Q62 36 58 32 Q56 44 50 34 Q42 40 34 26Z" fill="#f2b01e" stroke="${INK}" stroke-width="2"/><g stroke="#d8cba8" stroke-width="1.8" stroke-linecap="round"><path d="M24 44l4 -2"/><path d="M32 36l3 3"/><path d="M40 46l4 1"/><path d="M36 28l4 -1"/><path d="M48 38l3 3"/><path d="M58 46l4 -2"/><path d="M66 38l3 3"/><path d="M74 46l4 1"/><path d="M80 40l3 3"/><path d="M18 50l4 1"/><path d="M52 52l4 -1"/><path d="M30 53l4 1"/><path d="M70 54l4 -2"/><path d="M84 52l3 1"/></g></svg>` +
    FOODS.map((f) => `<button class="food-item" data-id="${f.id}" style="left:${f.x}%;top:${f.y}%;--mx:${f.m[0]}%;--my:${f.m[1]}%" aria-label="Eat ${f.name}">
      <svg class="food-ic" viewBox="0 0 100 100">${foodIcon(f.id)}</svg><span class="cnt"></span><span class="fname">${f.name}</span></button>`).join("");
  $$(".food-item").forEach((el) => el.addEventListener("click", () => {
    const f = FOODS.find((x) => x.id === el.dataset.id);
    eaten[f.id] = (eaten[f.id] || 0) + 1;
    nap = Math.min(100, nap + f.hit * 3.4);
    $(".cnt", el).textContent = eaten[f.id];
    el.classList.remove("eat"); void el.offsetWidth; el.classList.add("eat");
    const total = Object.values(eaten).reduce((a, b) => a + b, 0);
    $("#nowEating").innerHTML = `<b>${f.name}</b>: ${f.line}<br>${pick(REFILL)} <span style="opacity:.7">(total eaten: ${total})</span>`;
    renderNap();
  }));
  $("#napReset").addEventListener("click", () => {
    nap = 0; Object.keys(eaten).forEach((k) => delete eaten[k]);
    $$(".food-item .cnt").forEach((c) => (c.textContent = ""));
    $("#nowEating").textContent = "Hands washed. Leaf is full again. Ammamma is pleased.";
    renderNap();
  });
}
function renderNap() {
  $("#napFill").style.width = nap + "%";
  $("#napLabel").textContent = NAP_LEVELS.filter(([m]) => nap >= m).pop()[1];
}

/* ======================= RULES ======================= */

function buildRules() {
  $("#rulesList").innerHTML = RULES.map((r) => `<li>${r}</li>`).join("");
  let last = -1;
  $("#excuseBtn").addEventListener("click", () => {
    let i; do { i = Math.floor(Math.random() * EXCUSES.length); } while (i === last);
    last = i;
    const out = $("#excuseOut");
    out.textContent = EXCUSES[i];
    out.classList.remove("pop"); void out.offsetWidth; out.classList.add("pop");
  });
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem("packing")) || {}; } catch {}
  $("#packList").innerHTML = PACKING.map((p, i) => `<li><label><input type="checkbox" data-i="${i}" ${saved[i] ? "checked" : ""}><span>${p}</span></label></li>`).join("");
  $$("#packList input").forEach((b) => b.addEventListener("change", () => {
    saved[b.dataset.i] = b.checked;
    try { localStorage.setItem("packing", JSON.stringify(saved)); } catch {}
  }));
}

/* ======================= BOOT ======================= */

buildHero();
startCountdown();
buildMuggu();
buildNotebook();
buildStation();
buildPandem();
buildFood();
buildRules();
buildMissing();
Song.load();

const gate = $("#gate");
document.body.classList.add("gated");
function openGate() {
  if (gate.classList.contains("open")) return;
  Song.play();
  Sound.crow();
  gate.classList.add("open");
  document.body.classList.remove("gated");
  setTimeout(() => gate.remove(), 2300);
}
gate.addEventListener("click", openGate);
addEventListener("keydown", (e) => { if (gate.isConnected && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openGate(); } });

$("#partyBtn").addEventListener("click", toggleSong);
$("#bonkBtn").addEventListener("click", () => { Sound.init(); bonkRun(); });

new IntersectionObserver(([e]) => (heroVisible = e.isIntersecting), { threshold: 0.4 }).observe($("#welcome"));
if (!reduceMotion) {
  setTimeout(() => heroVisible && !gate.isConnected && bonkRun(), 6000);
  setInterval(() => { if (heroVisible && !gate.isConnected && !document.hidden) bonkRun(); }, 25000);
}
