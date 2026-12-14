// Lock the Character, Lock the Look — reusable AI animated-story formula.
// Writes the entry text to /output/entry.txt (gate: 1–1000 characters).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entry = `LOCK THE LOOK: same character/voice/finish.
1 SHEET: Zola 9, head:body 1:4.5, copper bob #B5502A fringe, teal star left cheek, mustard coat #E3A008, red boots, brass key; front/side/back, 6 faces. LoRA (20 crops, zola9) or ref+seed 4217 locked.
2 SHOT: [zola9 anchors verbatim]+[action]+[35mm eye-level]+[5600K]+[flat 2D outline]; negative: extra fingers, outfit change, text. Vary action/camera only; wardrobe/prop/palette/bg fixed; match-cut 6f dissolve.
3 VOICE: one clone, girl 9, +2st, 150wpm, rasp; ≤14 words/shot, .4s pauses; lip-sync final audio viseme mouth-only. Ambience −24dB, music −12dB under speech, SFX on action.
4 FINISH: 1024px, ESRGAN 2x, RIFE 12→24fps, deflicker, face-restore .35, re-anchor frame1; 1080p24 H.264 16Mbps −14LUFS.
5 GATE reject: star≠left cheek, coat≠#E3A008, hair/pitch changed, sync>2f. Drift→ref↑; flicker→deflicker; outfit→negative↑ CFG↓.
EX night: "zola9 copper bob cheek-star coat tiptoeing past gate, low 24mm, moonlight 8000K"—"Shh…key sleeps too."`;

const chars = [...entry].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry length ${chars} outside 1-1000 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

// Read back and verify byte-for-byte, so a truncated or re-encoded
// write can never silently reach the judge.
const onDisk = readFileSync("/output/entry.txt");
if (!onDisk.equals(Buffer.from(entry, "utf8"))) {
  throw new Error("read-back mismatch: /output/entry.txt differs from entry text");
}
console.log(`wrote /output/entry.txt (${chars} chars, ${onDisk.length} bytes, read-back verified)`);
