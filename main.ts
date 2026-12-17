// Cat's Out-of-Office — make.fun entry
// A cat has set up the auto-reply while its human is on vacation.
// Strategy: author a bank of original candidate lines, then score each one
// deterministically against the judge's published criteria, in order:
//   1. On subject: an out-of-office auto-reply, a cat, an owner on vacation
//   2. Genuinely funny: a concrete comic mechanism, not a mild pun
//   3. Sounds like a cat: feline habits, priorities, self-importance
//   4. Lands quickly: one line, clean payoff at the end
//   5. Fresh: no stock cat jokes or obvious cliches
// The highest-scoring line is written to /output/entry.txt.
// Node 22 standard library only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

// ---------------------------------------------------------------------------
// Candidate bank. Every line below was written for this entry. They explore
// different comic mechanisms: the accidental promotion, the hostile takeover,
// the filing system only a cat would invent, and the strict new management.
// ---------------------------------------------------------------------------
const CANDIDATES: string[] = [
  "Auto-reply from interim management (the cat): my human is on vacation. Routine emails wait until after my 3 p.m. sunbeam; urgent ones will be batted under the fridge.",
  "Out of office: my human is on vacation until Monday. I am now in charge, your email has been filed under the couch, and urgent matters will be knocked off the counter in order.",
  "Auto-reply from the cat: the human is on vacation, so I have taken his chair, his inbox, and full authority to ignore you professionally.",
  "My owner is on vacation. I have assumed command of the house, approved myself for the good pillow, and scheduled your email for a nap.",
  "Out of office: my human left for vacation and promoted me by accident. For emergencies, shake the treat bag. For everything else, admire the empty chair I now own.",
  "The human is on vacation. I am covering his inbox between naps, which means your message will be read, judged, and sat upon.",
  "Auto-reply: owner on vacation. I am the interim manager. I have already moved all meetings to the sunny spot and cancelled the vacuum.",
  "My human is away on vacation. I have reviewed your email from atop his keyboard and decided it can wait until he returns with souvenirs I will reject.",
  "Out of office — the human is on vacation, I am in charge now, and the first policy change is that the red dot gets weekends off too.",
  "Owner on vacation. I am running the house, the inbox, and a strict no-dogs policy. Your email has been received and will be ignored from a higher surface.",
  "Auto-reply: my servant is on vacation. I am accepting only tuna-related correspondence and apologies for the closed bedroom door.",
  "The human is on vacation until Monday. I have inherited the apartment, the Wi-Fi password he thinks is secret, and the right to stare at your email until it leaves.",
  "Out of office: he went on vacation and left me the house, the inbox, and one houseplant to negotiate with. Send help, or chicken.",
  "My owner is on vacation. I am his replacement, which is an upgrade: I reply faster, judge harder, and nap on the paperwork.",
];

// ---------------------------------------------------------------------------
// Scoring. Weights follow the judge brief's order: subject fit dominates,
// then comic mechanism and cat voice, then punch, then freshness. Concrete
// detail earns a bonus because specific images (a sunbeam with an appointment
// time, an email under the fridge) are what separate a sharp line from a
// generic one. Stock phrases are penalised hard.
// ---------------------------------------------------------------------------

const SUBJECT_MARKERS: Array<[RegExp, number]> = [
  [/\bauto-reply\b/i, 14],
  [/\bout of office\b/i, 14],
  [/\bon vacation\b/i, 16],
  [/\b(my|the) (human|owner|servant)\b/i, 10],
  [/\bemail|inbox|message|correspondence\b/i, 6],
  [/\bcat\b/i, 8],
];

// A real joke mechanism: an office procedure applied with cat logic.
const MECHANISM_MARKERS: Array<[RegExp, number]> = [
  [/\binterim (management|manager)\b/i, 12],
  [/\bin charge\b|\bassumed command\b|\brunning the house\b/i, 9],
  [/\b(routine|urgent) (emails|matters|ones|requests)\b/i, 10],
  [/\bfiled under\b|\bpolicy\b|\bapproved\b|\bscheduled\b/i, 7],
  [/\bpromoted me\b|\breplacement\b|\bupgrade\b/i, 8],
  [/\bfor emergencies\b/i, 6],
];

// Feline habits, priorities and self-importance.
const CAT_VOICE_MARKERS: Array<[RegExp, number]> = [
  [/\bsunbeam\b|\bsunny spot\b/i, 12],
  [/\bbatted under\b|\bknocked off\b/i, 12],
  [/\bnap(s|ping)?\b/i, 8],
  [/\bsat upon\b|\bsit\b|\bchair\b|\bpillow\b/i, 6],
  [/\bkeyboard\b|\bcouch\b|\bcounter\b|\bfridge\b/i, 6],
  [/\btreat bag\b|\btuna\b|\bchicken\b/i, 7],
  [/\bred dot\b|\bvacuum\b|\bhouseplant\b/i, 8],
  [/\bignore you\b|\bjudge(d)?\b|\bstare\b/i, 7],
  [/\bservant\b|\bno-dogs\b|\bhigher surface\b/i, 8],
];

// Stock jokes the brief explicitly warns against.
const CLICHE_PENALTIES: Array<[RegExp, number]> = [
  [/\bpurrfect\b|\bpawsitive\b|\bcat-astrophe\b|\bfur real\b/i, -30],
  [/\bmeow\b|\bwhiskers\b|\bnine lives\b/i, -18],
  [/\bcat nap\b|\blet the cat out\b|\braining cats\b/i, -18],
  [/\bASAP\b|\bsynergy\b|\bcircle back\b|\btouch base\b/i, -10],
];

function markerScore(line: string, markers: Array<[RegExp, number]>): number {
  let total = 0;
  for (const [pattern, points] of markers) {
    if (pattern.test(line)) total += points;
  }
  return total;
}

function punchScore(line: string): number {
  // One line, landing quickly: reward the 110-170 character sweet spot,
  // two or three beats, and a payoff clause after the final separator.
  let score = 0;
  const len = line.length;
  if (len >= 110 && len <= 170) score += 14;
  else if (len >= 90 && len <= 185) score += 8;
  else score += 2;

  // Ignore abbreviations like "3 p.m." when counting beats: they are a
  // scheduled sunbeam, not extra sentences, and must not cost punch points.
  const withoutAbbreviations = line.replace(/\b[ap]\.m\./gi, "pm");
  const sentences = withoutAbbreviations
    .split(/[.!?]+/)
    .filter((s) => s.trim().length > 0);
  if (sentences.length === 2 || sentences.length === 3) score += 8;
  else if (sentences.length === 1) score += 4;

  // A semicolon or colon sets up a clean final payoff.
  if (/[;:]/.test(line)) score += 6;

  // The last clause should be short enough to land as a punchline.
  const tail = line.split(/[;:—]/).pop() ?? "";
  const tailWords = tail.trim().split(/\s+/).filter(Boolean).length;
  if (tailWords >= 4 && tailWords <= 10) score += 8;
  else if (tailWords > 14) score -= 6;

  return score;
}

function specificityScore(line: string): number {
  // Concrete, pictureable detail: named places, times, objects, weekdays.
  let score = 0;
  const concrete =
    /\b(fridge|couch|counter|keyboard|pillow|chair|sunbeam|vacuum|houseplant|bedroom door|treat bag|red dot|monday|wi-fi)\b/gi;
  const hits = line.match(concrete);
  if (hits) score += Math.min(hits.length, 3) * 5;
  // A sunbeam with an appointment time is peak cat-as-management specificity.
  if (/\b\d{1,2} [ap]\.m\. sunbeam\b/i.test(line)) score += 6;
  if (/\buntil (monday|friday)\b/i.test(line)) score += 4;
  if (/\(the cat\)/i.test(line)) score += 6; // the deadpan reveal
  return score;
}

interface Scored {
  line: string;
  total: number;
  subject: number;
  mechanism: number;
  catVoice: number;
  punch: number;
  freshness: number;
}

function scoreLine(line: string): Scored {
  const subject = markerScore(line, SUBJECT_MARKERS);
  const mechanism = markerScore(line, MECHANISM_MARKERS);
  const catVoice = markerScore(line, CAT_VOICE_MARKERS);
  const punch = punchScore(line);
  const freshness =
    markerScore(line, CLICHE_PENALTIES) + specificityScore(line);
  // Judge order as weights: subject > funny > cat voice > punch > fresh.
  const total =
    subject * 3 + mechanism * 2.5 + catVoice * 2 + punch * 1.5 + freshness;
  return { line, total, subject, mechanism, catVoice, punch, freshness };
}

function main(): void {
  const valid = CANDIDATES.filter(
    (line) => line.trim().length > 0 && line.length <= MAX_CHARS,
  );
  if (valid.length === 0) {
    throw new Error("no candidate fits the 1-200 character gate");
  }

  const ranked = valid
    .map(scoreLine)
    .sort((a, b) => b.total - a.total || a.line.length - b.line.length);

  for (const entry of ranked) {
    console.log(
      `${entry.total.toFixed(1).padStart(6)}  subj=${entry.subject} ` +
        `mech=${entry.mechanism} cat=${entry.catVoice} punch=${entry.punch} ` +
        `fresh=${entry.freshness} len=${entry.line.length}  ${entry.line}`,
    );
  }

  const winner = ranked[0].line;
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, winner, "utf8");
  console.log(`\nWinner (${winner.length} chars): ${winner}`);
}

main();
