// Original chiptune soundtrack data. Each bar is 16 sixteenth-note steps:
// note names hold for one step, "-" ties the previous note, "." is a rest,
// chords join notes with "+", and drums use k s h o c t l r (joined with "+").
window.GameMusicTracks = (function () {
  const hold = (chord, steps = 16) => chord + " " + Array(Math.max(0, steps - 1)).fill("-").join(" ");
  const bar = (...lines) => lines.join(" | ");

  return {
    intro: {
      bpm: 128,
      echoSteps: 3,
      lead: bar(
        "D5 - - A4 D5 - F5 - E5 - D5 - A4 - - -",
        "Bb4 - D5 - F5 - - Bb5 - A5 - G5 - F5 - -",
        "F5 - - C5 F5 - A5 - G5 - F5 - C5 - - -",
        "E5 - G5 - C6 - - Bb5 - A5 - G5 - E5 - -",
        "D5 - F5 - A5 - - D6 - C6 - A5 - F5 - -",
        "Bb5 - A5 - F5 - D5 - F5 - G5 - A5 - - -",
        "G5 - Bb5 - D6 - - C6 - Bb5 - G5 - D5 - -",
        "E5 - A5 - C#6 - - B5 - A5 - E5 - C#5 - -"
      ),
      arp: bar(
        "D4 . F4 . A4 . D5 . F5 . D5 . A4 . F4 .",
        "Bb3 . D4 . F4 . Bb4 . D5 . Bb4 . F4 . D4 .",
        "F3 . A3 . C4 . F4 . A4 . F4 . C4 . A3 .",
        "C4 . E4 . G4 . C5 . E5 . C5 . G4 . E4 .",
        "D4 . F4 . A4 . D5 . F5 . D5 . A4 . F4 .",
        "Bb3 . D4 . F4 . Bb4 . D5 . Bb4 . F4 . D4 .",
        "G3 . Bb3 . D4 . G4 . Bb4 . G4 . D4 . Bb3 .",
        "A3 . C#4 . E4 . A4 . C#5 . A4 . E4 . C#4 ."
      ),
      bass: bar(
        "D2 . D3 . D2 . A2 . D2 . D3 . F3 . A2 .",
        "Bb2 . Bb3 . Bb2 . F3 . Bb2 . Bb3 . D4 . F3 .",
        "F2 . F3 . F2 . C3 . F2 . F3 . A3 . C3 .",
        "C2 . C3 . C2 . G2 . C2 . C3 . E3 . G2 .",
        "D2 . D3 . D2 . A2 . D2 . D3 . F3 . A2 .",
        "Bb2 . Bb3 . Bb2 . F3 . Bb2 . Bb3 . D4 . F3 .",
        "G2 . G3 . G2 . D3 . G2 . G3 . Bb3 . D3 .",
        "A2 . A3 . A2 . E3 . A2 . A3 . C#4 . E3 ."
      ),
      pad: [
        "D3+A3+D4", "Bb2+F3+Bb3", "F3+A3+C4", "C3+G3+C4",
        "D3+A3+D4", "Bb2+F3+Bb3", "G2+D3+G3", "A2+E3+A3"
      ].map((c) => hold(c)).join(" | "),
      drums: bar(
        "k+c+h . h . s+h . h . k+h . h . s+h . h h",
        "k+h . h . s+h . h . k+h . h k s+h . h h",
        "k+h . h . s+h . h . k+h . h . s+h . h h",
        "k+h . h . s+h . h . t t l l s s s s",
        "k+c+h . h . s+h . h . k+h . h . s+h . h h",
        "k+h . h . s+h . h . k+h . h k s+h . h h",
        "k+h . h . s+h . h . k+h . h . s+h . h h",
        "k+h . h . s+h . h . t t l l s s s s"
      ),
      mix: { lead: { vol: 0.145, echo: 0.28 }, arp: { vol: 0.062 }, pad: { vol: 0.038 } }
    },

    // "Title Screen" — transcribed from the Pokémon Red & Blue Super Music
    // Collection album arrangement (Junichi Masuda, 1996): 2 bars + 4-step
    // pickup intro, 16-bar A section (G / F), 8-bar B section (Bb → C → D → C# → B).
    // Everything is quantized to the recording's true 16th grid (~133 BPM).
    title: (() => {
      const seq = (parts) => parts.join(" | ");

      // ---- Intro: 36 steps (16 + 16 + 4) ----
      const introLead = [
        "G4+B4+D5 . G5 - G5 - - - G5 - - - - - G4+G5 G4+G5",
        "G4+G5 . . . G5 . . . G5 . . . F4+F5 F4+F5 . F4+F5",
        "F4+F5 F4+F5 . F4+F5"
      ];
      const introHarm = [
        "G3+B3+D4 . G4+B4+D5 . G3+B3+D4 - - - G3+B3+D4 - - - - - G3+B3+D4 G3+B3+D4",
        "G3+B3+D4 . . . G3+B3+D4 . . . G3+B3+D4 . . . F3+A3+C4 F3+A3+C4 . F3+A3+C4",
        "F3+A3+C4 F3+A3+C4 . F3+A3+C4"
      ];
      const introArp = [
        "G3 . B3 . D4 . G4 - - . B4 . D4 . G4 -",
        "G4 . . . B4 . . . D5 . . . F4 A4 . C5",
        "F4 A4 . C5"
      ];
      const introPad = [
        hold("G3+D4+G4", 16),
        hold("G3+D4+G4", 12) + " " + hold("F3+C4+F4", 4),
        hold("F3+C4+F4", 4)
      ];
      const introBass = [
        "G3 . D3 - G3 - - - G3 - - - - - G3 G3",
        "G3 . . . G3 . . . G3 . . . F3 F3 . F3",
        "F3 F3 . F3"
      ];
      const introDrums = [
        "k+c . k . k+h . . . k+h . . . . . s s",
        "k+c . . . k+h . . . k+h . . . k+s s . s+h",
        "k+s s+h . s+h"
      ];

      // ---- A section: 16 bars, G F G G ×4 (last bar turns G → F) ----
      const progA = ["G", "F", "G", "G", "G", "F", "G", "G", "G", "F", "G", "G", "G", "F", "G", "X"];
      const arpA = {
        G: "G3 . B3 . D4 . G4 . B4 . G4 . D4 . B3 .",
        F: "F3 . A3 . C4 . F4 . A4 . F4 . C4 . A3 .",
        X: "G3 . B3 . D4 . G4 . F3 . A3 . C4 . F4 ."
      };
      const padA = {
        G: hold("G3+D4+G4", 16),
        F: hold("F3+C4+F4", 16),
        X: hold("G3+D4+G4", 8) + " " + hold("F3+C4+F4", 8)
      };
      const bassA = {
        G: "G3 - - - D3 - G3 - - - D3 - G3 - D3 -",
        F: "F3 - - - C3 - F3 - - - C3 - F3 - C3 -",
        X: "G3 - - - D3 - A3 - - - F3 - A3 - F3 -"
      };
      const leadA = [
        "G4 - - - - - B4 - D5 - - - - - - -",
        ". . . . . . F5 - - - - - - - E5 D#5",
        "D5 - - - - - - - F5 - - - - - E5 D#5",
        "D5 - - - - - - - C5 - - B4 - - C5 -",
        "G4 - - - - - B4 - D5 - - - - - - -",
        ". . . . . . . . C5+C6 - - B4+B5 - - C5+C6 -",
        "D5 - - - - - - - F5 - - E5 - - C5 -",
        "D5 - - - - - - - - - . C5 - D5 - -",
        "G4 - - - - - B4 - D5 - - - - - - -",
        ". . . . . . F5 - - - - - - - E5 D#5",
        "D5 - - - - - - - F5 - - - - - E5 D#5",
        "D5 - - - - - - - C5 - - B4 - - C5 -",
        "G4 - - - - - B4 - D5 - - - - - - -",
        ". . . . . . . . F5 - - E5 - - F5 -",
        "G5 - - - - - Bb5 - G5 - - - - - - -",
        "G5 - - - - - A5 - - - - - - - - -"
      ];
      const harmA = [
        "D4 - - - - - B3 - F4+A4 - - - - - E4+E5 D#4+D#5",
        "C4+F4+A4 - - - - - F4+C5 - - - C4+F4 - C4+C5 - - -",
        "D4+G4 - - - - - - - F4+A4 - - - - - E4 D#4",
        "D4+G4 - - - - - - - C4+G4 - - B3+G4 - - C4+G4 D4+F#4",
        "D4 - - - - - B3 - F4+A4 - - - - - E4+E5 D#4+D#5",
        "C4+F4+A4 - - - C4+C5 - F4+C5 - C4+E4+E5 - - C4+E4+E5 - - C4+G4 -",
        "B3+G4+B4 - - - - - G4 - F4+A4 - - E4+G4 - - C4+G4 -",
        "D4+G4 - - - D4 - D4+G4 - - - B3+D4+G4 - C4+G4 - D4+F#4+A4 -",
        "D4 - - - - - B3 - F4+A4 - - - - - E4+E5 D#4+D#5",
        "C4+F4+A4 - - - - - F4+C5 - - - C4+F4 - C4+C5 - - -",
        "D4+G4 - - - - - - - F4+A4 - - - - - E4 D#4",
        "D4+G4 - - - - - - - C4+G4 - - B3+G4 - - C4+G4 D4+F#4",
        "D4 - - - - - B3 - F4+A4 - - - - - E4+E5 D#4+D#5",
        "C4+F4+C5 - - - F4+C5 - F4+A4+C5 - C4+F4+C5 - - E4+C4 - - E4+C4 -",
        "D4+G4 - - - - - F4+Bb4+D5 - G4+D4 - D4+G4 - - - - -",
        "G4+D5 - - - - - F4+A4 - A4+C5 - F4+A4 - A4+C5 - F4+A4+C5 -"
      ];
      const drA1 = "k+c+h . h . s+h . h . k+h . h . s+h . h .";
      const drA = "k+h . h . s+h . h . k+h . h . s+h . h .";
      const drAs = "k+h . h k s+h . h . k+h . h k s+h . h .";
      const drAo = "k+h . h . s+h . h . k+h . h . s+h . o .";
      const drumsA = [
        drA1, drA, drA, drAs, drA, drA, drAo, "k+h . h . s+h . h . k+h . h . t t l l",
        drA1, drA, drA, drAs, drA, drAo, drAs, "k+h . h . s+h . h . t t l l s s s s"
      ];

      // ---- B section: 8 bars (Bb | Bb→G7/B | C | C→C# | D riffs | C→C#→B) ----
      const leadB = [
        "Bb5 - - - - - F5 - - - - - - - E5 F5",
        "F5+D5 - - - D5 - - - Bb5 - - - B5 - - -",
        "C6 - - - - - G5 - - - - - - - - -",
        "G5 - - - - - - - C6 - - - C#6 - - -",
        "D5+D6 - . D5+D6 G5 D6 F#5 A4+D6 G4+D5 F4+E4 A4+F#5 D5+D6 F#5+D6 G5+D6 D4+A4+D5 D5+D6+F#5",
        "D5 - F#5 D5+D6 F#5 D5 G5 D5+D6 C6 - - - - C#6 - -",
        "D5 F#5 A5 D5+D6 G5 F#5 G5 D5+D6 D5 - F#5+D6 D5 F#5+D6 G5+D6 D5 D5+D6",
        "D5 - F#5 D5+D6 G5 D5 G5 D5+D6 C6 - - - - B5 - -"
      ];
      const harmB = [
        "Bb4+D5 - - - Bb4+D5 - Bb4 - - - F4+C5 - F4+E4 - F4+E4 -",
        "D5+F5+F4+Bb4 - - - F4+D4+D5 - F4+D5+Bb4 - G4+Bb4+D5 - - - F4+G4 - - -",
        "C4+E4+C5+E5 - - - - - C4+E4+C5 - - - - - F4+C5+F5 - F4+G4+F5 -",
        "C4+E4+G4+E5 - - - - - C4+C5+G5 - - - - - C#4+C#5+A4 - - -",
        "D4+A4 - D4 D4+A4 D4+F#4 D4+A4 D4+F#4 D4+A4 D4+A4 D4+F#4 D4+F#4+A4 - D4+A4+D5 D4+F#4+A4 D4+A4 D4+F#4+A4",
        "D4+A4 - D4 D4+A4 D4+F#4 D4+A4 D4+F#4 D4+A4 C4+C5+C6 - - - - C#4+C#5+C#6 - -",
        "D4+A4 - D4 D4+A4 D4+F#4 D4+A4 D4+F#4 D4+A4 D4+A4 - D4+F#4+A4 - - D4+A4 D4+F#4+A4 D4+A4",
        "D4+A4 - D4 D4+A4 D4+F#4 D4+A4 D4+F#4 D4+A4 C4+C5+C6 - - - - B3+D#4+F#4+B4 - -"
      ];
      const arpB = [
        "Bb3 . D4 . F4 . Bb4 . D5 . Bb4 . F4 . D4 .",
        "Bb3 . D4 . F4 . Bb4 . G3 . Bb3 . B3 . F4 .",
        "C4 . E4 . G4 . C5 . E4 . G4 . F4 . G4 .",
        "C4 . E4 . G4 . C5 . E4 . G4 . C#4 . G#4 .",
        "D4 . F#4 . A4 . D5 . F#4 . A4 . D5 . F#4 .",
        "D4 . F#4 . A4 . D5 . C4 . E4 . G4 . C#5 .",
        "D4 . F#4 . A4 . D5 . D4 . F#4 . A4 . G4 .",
        "D4 . F#4 . A4 . D5 . C4 . E4 . G4 . B4 ."
      ];
      const padB = [
        hold("Bb3+F4", 10) + " " + hold("F3+C4", 6),
        hold("Bb3+F4", 8) + " " + hold("G3+D4", 8),
        hold("C4+G4", 12) + " " + hold("F3+C4", 4),
        hold("C4+G4", 12) + " " + hold("C#4+G#4", 4),
        hold("D4+A4", 16),
        hold("D4+A4", 8) + " " + hold("C4+G4", 5) + " " + hold("C#4+G#4", 3),
        hold("D4+A4", 13) + " D4+G4 " + hold("D4+A4", 2),
        hold("D4+A4", 8) + " " + hold("C4+G4", 5) + " " + hold("B3+F#4", 3)
      ];
      const bassB = [
        "Bb3 - - - . . Bb3 - - - F3 - Bb3 - F3 -",
        "Bb3 - - - . . Bb3 - - - F3 - B3 - G3 -",
        "C4 - - - G3 - C4 - - - G3 - C4 - G3 -",
        "C4 - - - G3 - C4 - - - G3 - C#4 - A3 -",
        "D3 D4 D3 D4 D3 D4 D3 D4 D3 D4 D3 D4 D3 D4 D3 D4",
        "D3 D4 D3 D4 D3 D4 D3 D4 C4 - - - - C#4 - -",
        "D3 D4 D3 D4 D3 D4 D3 D4 D3 D4 D3 D4 D3 G3 D3 D4",
        "D3 D4 D3 D4 D3 D4 D3 D4 C4 - - - - B3 - -"
      ];
      const drumsB = [
        "k+c+h . h h s+h . h h k+h . h k s+h . h h",
        "k+h . h h s+h . h h k+h . h h s+h . h h",
        "k+h . h h s+h . h h k+h . h k s+h . h h",
        "k+h . h h s+h . h h k+h . h k s+h . k+h s",
        "k+c+h . h h s+h . h h k+h k h k s+h . h h",
        "k+h . h h s+h . h h k+h . h k s+h . k+h h",
        "k+h . h h s+h . h h k+h . h k t t l l",
        "k+h . h h s+h . h h k+h . h k s s s s"
      ];

      return {
        bpm: 133,
        echoSteps: 3,
        echoFeedback: 0.26,
        echoReturn: 0.5,
        echoTone: 3200,
        lead: seq([...introLead, ...leadA, ...leadB]),
        harmony: seq([...introHarm, ...harmA, ...harmB]),
        arp: seq([...introArp, ...progA.map((k) => arpA[k]), ...arpB]),
        pad: seq([...introPad, ...progA.map((k) => padA[k]), ...padB]),
        bass: seq([...introBass, ...progA.map((k) => bassA[k]), ...bassB]),
        drums: seq([...introDrums, ...drumsA, ...drumsB]),
        mix: {
          lead: { kind: "pulse", duty: 0.25, vol: 0.135, pan: 0.05, echo: 0.30, vib: 11, vibRate: 5.8 },
          harmony: { kind: "pulse", duty: 0.25, vol: 0.042, pan: 0.22, echo: 0.14, a: 0.006, d: 0.08, s: 0.46, r: 0.07, gate: 0.86, vib: 0 },
          arp: { kind: "pulse", duty: 0.125, vol: 0.044, pan: -0.26, echo: 0.22, a: 0.003, d: 0.05, s: 0.22, r: 0.04, gate: 0.80, vib: 0 },
          pad: { kind: "pad", vol: 0.030, echo: 0.16, cutoff: 850 },
          bass: { kind: "bass", vol: 0.235 },
          drums: { vol: 0.9 }
        }
      };
    })(),

    town: (() => {
      const prog = ["G", "Em", "C", "D", "G", "Em", "AmD", "G", "Em", "C", "G", "D", "Em", "C", "AmD", "G"];
      const arpMap = {
        G: "G3 . B3 . D4 . G4 . B4 . G4 . D4 . B3 .",
        Em: "E3 . G3 . B3 . E4 . G4 . E4 . B3 . G3 .",
        C: "C3 . E3 . G3 . C4 . E4 . C4 . G3 . E3 .",
        D: "D3 . F#3 . A3 . D4 . F#4 . D4 . A3 . F#3 .",
        AmD: "A2 . C3 . E3 . A3 . D3 . F#3 . A3 . D4 ."
      };
      const bassMap = {
        G: "G2 . G3 . D3 . G3 . G2 . G3 . D3 . B2 .",
        Em: "E2 . E3 . B2 . E3 . E2 . E3 . B2 . G2 .",
        C: "C2 . C3 . G3 . C3 . C2 . C3 . G3 . E3 .",
        D: "D2 . D3 . A3 . D3 . D2 . D3 . A3 . F#3 .",
        AmD: "A2 . A3 . E3 . A3 . D2 . D3 . A3 . D3 ."
      };
      const padMap = {
        G: hold("G2+D3+G3"), Em: hold("E2+B2+E3"), C: hold("C2+G2+C3"), D: hold("D2+A2+D3"),
        AmD: hold("A2+E3+A3", 8) + " " + hold("D2+A2+D3", 8)
      };
      const pick = (map) => prog.map((k) => map[k]).join(" | ");
      const dr1 = "k+h . h . r+h . h . k+h . h k r+h . h h";
      const dr2 = "k+h . h . r+h . h . k+h . h . r+h . h h";
      const fill = "k+h . h . r+h . h . t . t . r . r r";
      const drums = [dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill, dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill].join(" | ");
      return {
        bpm: 112,
        lead: bar(
          "D5 - B4 D5 G5 - - E5 D5 - B4 - A4 - - -",
          "B4 - G4 B4 E5 - - D5 B4 - G4 - F#4 - - -",
          "E5 - C5 E5 G5 - - E5 D5 - C5 - E5 - - -",
          "D5 - A4 D5 F#5 - - E5 D5 - - - A4 - - -",
          "G5 - D5 B4 D5 - G5 - F#5 - E5 - D5 - - -",
          "E5 - B4 G4 B4 - E5 - D5 - B4 - G4 - - -",
          "C5 - E5 - A5 - G5 - F#5 - D5 - A4 - - -",
          "G4 - B4 - D5 - G5 - - - D5 - B4 - G4 -",
          "B4 - E5 - G5 - - F#5 E5 - B4 - G4 - - -",
          "C5 - E5 - A5 - - G5 E5 - C5 - D5 - - -",
          "D5 - G5 - B5 - - A5 G5 - D5 - B4 - - -",
          "A4 - D5 - F#5 - - E5 D5 - A4 - C5 - - -",
          "E5 - G5 - B5 - - A5 G5 - E5 - B4 - - -",
          "A5 - G5 - E5 - C5 - D5 - E5 - G5 - - -",
          "A5 - G5 - E5 - C5 - D5 - F#5 - A5 - - -",
          "G5 - - D5 - B4 - D5 - - G4 - - - . ."
        ),
        arp: pick(arpMap),
        bass: pick(bassMap),
        pad: pick(padMap),
        drums,
        mix: { lead: { vol: 0.132, duty: 0.25, echo: 0.24 }, arp: { vol: 0.05 }, pad: { vol: 0.03 }, drums: { vol: 0.8 } }
      };
    })(),

    route: (() => {
      const prog = ["D", "G", "Bm", "A", "D", "G", "A", "D", "Bm", "G", "D", "A", "Bm", "G", "A", "D"];
      const arpMap = {
        D: "D4 . F#4 . A4 . D5 . F#5 . D5 . A4 . F#4 .",
        G: "G3 . B3 . D4 . G4 . B4 . G4 . D4 . B3 .",
        Bm: "B3 . D4 . F#4 . B4 . D5 . B4 . F#4 . D4 .",
        A: "A3 . C#4 . E4 . A4 . C#5 . A4 . E4 . C#4 ."
      };
      const bassMap = {
        D: "D2 . D3 . A2 . D3 . D2 . D3 . F#3 . A2 .",
        G: "G2 . G3 . D3 . G3 . G2 . G3 . B3 . D3 .",
        Bm: "B1 . B2 . F#2 . B2 . B1 . B2 . D3 . F#2 .",
        A: "A2 . A3 . E3 . A3 . A2 . A3 . C#4 . E3 ."
      };
      const padMap = {
        D: hold("D3+A3+D4"), G: hold("G2+D3+G3"), Bm: hold("B2+F#3+B3"), A: hold("A2+E3+A3")
      };
      const pick = (map) => prog.map((k) => map[k]).join(" | ");
      const dr1 = "k+c+h . h . s+h . h . k+h . h k s+h . h h";
      const dr2 = "k+h . h . s+h . h . k+h . h k s+h . h h";
      const fill = "k+h . h . s+h . h . t t l l s s s s";
      const drums = [dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill, dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill].join(" | ");
      return {
        bpm: 142,
        lead: bar(
          "F#5 - - E5 D5 - A4 - D5 - E5 - F#5 - - -",
          "G5 - - F#5 E5 - D5 - B4 - D5 - E5 - - -",
          "F#5 - D5 - B4 - D5 - F#5 - A5 - G5 - F#5 -",
          "E5 - - - C#5 - D5 - E5 - F#5 - E5 - - -",
          "A5 - - G5 F#5 - D5 - F#5 - A5 - B5 - A5 -",
          "G5 - - F#5 E5 - D5 - B4 - D5 - E5 - F#5 -",
          "A5 - G5 - E5 - C#5 - D5 - E5 - A5 - - -",
          "D5 - - - A4 - D5 - F#5 - - - D5 - - -",
          "B4 - D5 - F#5 - - A5 F#5 - D5 - B4 - - -",
          "G5 - - F#5 E5 - D5 - B4 - D5 - G5 - - -",
          "F#5 - A5 - D6 - - C#6 B5 - A5 - F#5 - - -",
          "E5 - A5 - C#6 - - B5 A5 - E5 - C#5 - - -",
          "D5 - F#5 - B5 - - A5 F#5 - D5 - F#5 - - -",
          "G5 - B5 - D6 - - C#6 B5 - G5 - E5 - - -",
          "E5 - A5 - C#6 - B5 - A5 - G5 - F#5 - E5 -",
          "D5 - - - F#5 - A5 - D6 - - - A5 - - -"
        ),
        arp: pick(arpMap),
        bass: pick(bassMap),
        pad: pick(padMap),
        drums,
        mix: { lead: { vol: 0.136, duty: 0.25, echo: 0.24 }, arp: { vol: 0.052 }, pad: { vol: 0.028 }, drums: { vol: 0.92 } }
      };
    })(),

    forest: (() => {
      const prog = ["Em", "C", "G", "D", "Em", "C", "Am", "B", "Am", "Em", "C", "D", "Am", "Em", "B", "Em"];
      const arpMap = {
        Em: "E3 . G3 . B3 . E4 . G4 . E4 . B3 . G3 .",
        C: "C3 . E3 . G3 . C4 . E4 . C4 . G3 . E3 .",
        G: "G3 . B3 . D4 . G4 . B4 . G4 . D4 . B3 .",
        D: "D3 . F#3 . A3 . D4 . F#4 . D4 . A3 . F#3 .",
        Am: "A2 . C3 . E3 . A3 . C4 . A3 . E3 . C3 .",
        B: "B2 . D#3 . F#3 . B3 . D#4 . B3 . F#3 . D#3 ."
      };
      const bassMap = {
        Em: "E2 . E3 . B2 . E3 . E2 . E3 . B2 . D3 .",
        C: "C2 . C3 . G2 . C3 . C2 . C3 . G2 . B2 .",
        G: "G2 . G3 . D3 . G3 . G2 . G3 . D3 . F#3 .",
        D: "D2 . D3 . A2 . D3 . D2 . D3 . A2 . C#3 .",
        Am: "A2 . A3 . E3 . A3 . A2 . A3 . E3 . G3 .",
        B: "B1 . B2 . F#2 . B2 . B1 . B2 . D#3 . F#2 ."
      };
      const padMap = {
        Em: hold("E2+B2+E3"), C: hold("C2+G2+C3"), G: hold("G2+D3+G3"), D: hold("D2+A2+D3"),
        Am: hold("A2+E3+A3"), B: hold("B1+F#2+B2")
      };
      const pick = (map) => prog.map((k) => map[k]).join(" | ");
      const dr1 = "k . h . r . h . k . h . r . h h";
      const dr2 = "k . h . r . h . k . h . r . h .";
      const fill = "k . h . r . h . t . t . r . h h";
      const drums = [dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill, dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill].join(" | ");
      return {
        bpm: 108,
        echoSteps: 3,
        lead: bar(
          "E5 - G5 - B4 - E5 - F#5 - G5 - E5 - - -",
          "D5 - E5 - G5 - - E5 D5 - C5 - D5 - - -",
          "B4 - D5 - G5 - - F#5 E5 - D5 - B4 - - -",
          "A4 - D5 - F#5 - - E5 D5 - A4 - F#4 - - -",
          "E5 - G5 - B5 - - A5 G5 - F#5 - E5 - - -",
          "C5 - E5 - G5 - - A5 G5 - E5 - C5 - - -",
          "A4 - C5 - E5 - - D5 C5 - B4 - A4 - - -",
          "B4 - D#5 - F#5 - - E5 D#5 - B4 - F#4 - - -",
          "A4 - E5 - A5 - - G5 E5 - C5 - E5 - - -",
          "B4 - E5 - G5 - - F#5 E5 - B4 - G4 - - -",
          "C5 - G5 - C6 - - B5 G5 - E5 - C5 - - -",
          "D5 - A5 - D6 - - A5 F#5 - D5 - A4 - - -",
          "E5 - C5 - A4 - C5 - E5 - A5 - G5 - E5 -",
          "B4 - G4 - E4 - G4 - B4 - E5 - D5 - B4 -",
          "B4 - D#5 - F#5 - A5 - G5 - F#5 - D#5 - B4 -",
          "E5 - - - B4 - G4 - E4 - - - . . . ."
        ),
        arp: pick(arpMap),
        bass: pick(bassMap),
        pad: pick(padMap),
        drums,
        mix: {
          lead: { kind: "triangle", vol: 0.155, echo: 0.34, a: 0.012, d: 0.10, s: 0.60, r: 0.10, gate: 0.94, vib: 8, pan: 0.02 },
          arp: { kind: "marimba", vol: 0.085, echo: 0.26, a: 0.002, d: 0.12, s: 0.06, r: 0.16, gate: 0.85 },
          pad: { vol: 0.026 }, drums: { vol: 0.72 }
        }
      };
    })(),

    gym: (() => {
      const prog = ["Cm", "Ab", "Bb", "G", "Cm", "Ab", "Fm", "G", "Ab", "Bb", "Cm", "Cm", "Ab", "Bb", "G", "G"];
      const arpMap = {
        Cm: "C4 . Eb4 . G4 . C5 . Eb5 . C5 . G4 . Eb4 .",
        Ab: "Ab3 . C4 . Eb4 . Ab4 . C5 . Ab4 . Eb4 . C4 .",
        Bb: "Bb3 . D4 . F4 . Bb4 . D5 . Bb4 . F4 . D4 .",
        G: "G3 . B3 . D4 . G4 . B4 . G4 . D4 . B3 .",
        Fm: "F3 . Ab3 . C4 . F4 . Ab4 . F4 . C4 . Ab3 ."
      };
      const bassMap = {
        Cm: "C2 . C2 C3 . C2 . C3 C2 . C2 C3 . C2 G2 B2",
        Ab: "Ab2 . Ab2 Ab3 . Ab2 . Ab3 Ab2 . Ab2 Ab3 . Ab2 Eb3 G3",
        Bb: "Bb2 . Bb2 Bb3 . Bb2 . Bb3 Bb2 . Bb2 Bb3 . Bb2 F3 A3",
        G: "G2 . G2 G3 . G2 . G3 G2 . G2 G3 . G2 D3 F3",
        Fm: "F2 . F2 F3 . F2 . F3 F2 . F2 F3 . F2 C3 Ab3"
      };
      const padMap = {
        Cm: hold("C3+G3+C4"), Ab: hold("Ab2+Eb3+Ab3"), Bb: hold("Bb2+F3+Bb3"), G: hold("G2+D3+G3"), Fm: hold("F2+C3+F3")
      };
      const pick = (map) => prog.map((k) => map[k]).join(" | ");
      const dr1 = "k+c+h . h k s+h . h . k+h . h k s+h . h h";
      const dr2 = "k+h . h k s+h . h . k+h . h k s+h . h h";
      const fill = "k+h . h k s+h . h . t t l l s s s s";
      const drums = [dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill, dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill].join(" | ");
      return {
        bpm: 148,
        lead: bar(
          "C5 - Eb5 - G5 - - F5 Eb5 - D5 - C5 - - -",
          "Ab4 - C5 - Eb5 - - Ab5 - G5 - Eb5 - C5 - -",
          "Bb4 - D5 - F5 - - Bb5 - Ab5 - F5 - D5 - -",
          "G4 - B4 - D5 - G5 - F5 - D5 - B4 - G4 -",
          "C5 - Eb5 - G5 - - C6 - Bb5 - G5 - Eb5 - -",
          "Ab5 - G5 - Eb5 - C5 - Eb5 - F5 - G5 - - -",
          "F5 - Ab5 - C6 - - Bb5 - Ab5 - F5 - C5 - -",
          "G5 - - - D5 - B4 - G4 - B4 - D5 - - -",
          "Ab5 - - G5 Eb5 - C5 - Eb5 - G5 - Ab5 - - -",
          "Bb5 - - Ab5 F5 - D5 - F5 - Ab5 - Bb5 - - -",
          "C6 - - Bb5 G5 - Eb5 - G5 - Bb5 - C6 - - -",
          "G5 - Eb5 - C5 - Eb5 - G5 - C6 - - - . .",
          "Ab5 - G5 - Eb5 - C5 - Eb5 - G5 - Ab5 - G5 -",
          "Bb5 - Ab5 - F5 - D5 - F5 - Ab5 - Bb5 - Ab5 -",
          "G5 - F5 - D5 - B4 - D5 - F5 - G5 - A5 -",
          "B5 - - - G5 - D5 - B4 - - - . . . ."
        ),
        arp: pick(arpMap),
        bass: pick(bassMap),
        pad: pick(padMap),
        drums,
        mix: { lead: { vol: 0.14, duty: 0.25, echo: 0.22 }, arp: { vol: 0.05 }, bass: { vol: 0.245 }, pad: { vol: 0.028 }, drums: { vol: 0.95 } }
      };
    })(),

    city: (() => {
      const prog = ["F", "Dm", "Bb", "C", "F", "Dm", "GmC", "F", "Bb", "C", "Am", "Dm", "Bb", "C", "F", "F"];
      const arpMap = {
        F: "F3 . A3 . C4 . F4 . A4 . F4 . C4 . A3 .",
        Dm: "D3 . F3 . A3 . D4 . F4 . D4 . A3 . F3 .",
        Bb: "Bb2 . D3 . F3 . Bb3 . D4 . Bb3 . F3 . D3 .",
        C: "C3 . E3 . G3 . C4 . E4 . C4 . G3 . E3 .",
        Gm: "G2 . Bb2 . D3 . G3 . Bb3 . G3 . D3 . Bb2 .",
        GmC: "G2 . Bb2 . D3 . G3 . C3 . E3 . G3 . C4 .",
        Am: "A2 . C3 . E3 . A3 . C4 . A3 . E3 . C3 ."
      };
      const bassMap = {
        F: "F2 . F3 . A2 . C3 . F2 . F3 . A3 . C3 .",
        Dm: "D2 . D3 . F2 . A2 . D2 . D3 . F3 . A3 .",
        Bb: "Bb2 . Bb3 . D3 . F3 . Bb2 . Bb3 . D4 . F3 .",
        C: "C2 . C3 . E3 . G3 . C2 . C3 . E3 . G3 .",
        Gm: "G2 . G3 . Bb2 . D3 . G2 . G3 . Bb3 . D3 .",
        GmC: "G2 . G3 . Bb2 . D3 . C2 . C3 . E3 . G3 .",
        Am: "A2 . A3 . C3 . E3 . A2 . A3 . C4 . E3 ."
      };
      const harmMap = {
        F: ". . F4+A4+C5 . . . F4+A4+C5 . . . F4+A4+C5 . . . F4+A4+C5 .",
        Dm: ". . F4+A4+D5 . . . F4+A4+D5 . . . F4+A4+D5 . . . F4+A4+D5 .",
        Bb: ". . F4+Bb4+D5 . . . F4+Bb4+D5 . . . F4+Bb4+D5 . . . F4+Bb4+D5 .",
        C: ". . E4+G4+C5 . . . E4+G4+C5 . . . E4+G4+C5 . . . E4+G4+C5 .",
        Gm: ". . G4+Bb4+D5 . . . G4+Bb4+D5 . . . G4+Bb4+D5 . . . G4+Bb4+D5 .",
        GmC: ". . G4+Bb4+D5 . . . G4+Bb4+D5 . . . E4+G4+C5 . . . E4+G4+C5 .",
        Am: ". . E4+A4+C5 . . . E4+A4+C5 . . . E4+A4+C5 . . . E4+A4+C5 ."
      };
      const pick = (map) => prog.map((k) => map[k]).join(" | ");
      const dr1 = "k+c+h . h . s+h . h . k+h . h . s+h . o .";
      const dr2 = "k+h . h . s+h . h . k+h . h . s+h . o .";
      const fill = "k+h . h . s+h . h . t t l l s . s s";
      const drums = [dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill, dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill].join(" | ");
      return {
        bpm: 122,
        lead: bar(
          "C5 - F5 - A5 - - G5 F5 - C5 - A4 - - -",
          "D5 - F5 - A5 - - C6 A5 - F5 - D5 - - -",
          "Bb4 - D5 - F5 - - Bb5 - A5 - F5 - D5 - -",
          "C5 - E5 - G5 - - C6 - Bb5 - G5 - E5 - -",
          "A5 - G5 - F5 - C5 - F5 - A5 - C6 - - -",
          "D6 - C6 - A5 - F5 - A5 - G5 - F5 - - -",
          "G5 - Bb5 - D6 - C6 - G5 - E5 - C5 - - -",
          "F5 - - - C5 - A4 - F4 - - - . . . .",
          "F5 - Bb5 - D6 - - C6 Bb5 - F5 - D5 - - -",
          "E5 - G5 - C6 - - Bb5 G5 - E5 - C5 - - -",
          "C5 - E5 - A5 - - G5 E5 - C5 - E5 - - -",
          "D5 - F5 - A5 - - D6 C6 - A5 - F5 - - -",
          "Bb5 - A5 - F5 - D5 - F5 - G5 - A5 - - -",
          "G5 - E5 - C5 - E5 - G5 - Bb5 - C6 - - -",
          "C6 - A5 - F5 - A5 - C6 - - - A5 - - -",
          "F5 - - - G5 - A5 - C6 - - - . . . ."
        ),
        arp: pick(arpMap),
        harmony: pick(harmMap),
        bass: pick(bassMap),
        drums,
        mix: {
          lead: { vol: 0.13, duty: 0.25, echo: 0.26 },
          arp: { vol: 0.05 },
          harmony: { kind: "saw", cutoff: 1600, vol: 0.052, gate: 0.55, a: 0.01, d: 0.08, s: 0.45, r: 0.08, echo: 0.12, pan: 0.22 },
          drums: { vol: 0.88 }
        }
      };
    })(),

    cave: (() => {
      const prog = ["Dm", "Dm", "Bb", "A", "Dm", "F", "Gm", "A", "Bb", "C", "Dm", "Dm", "Bb", "C", "A", "Dm"];
      const arpMap = {
        Dm: "D3 . F3 . A3 . D4 . F4 . D4 . A3 . F3 .",
        Bb: "Bb2 . D3 . F3 . Bb3 . D4 . Bb3 . F3 . D3 .",
        A: "A2 . C#3 . E3 . A3 . C#4 . A3 . E3 . C#3 .",
        F: "F3 . A3 . C4 . F4 . A4 . F4 . C4 . A3 .",
        Gm: "G2 . Bb2 . D3 . G3 . Bb3 . G3 . D3 . Bb2 .",
        C: "C3 . E3 . G3 . C4 . E4 . C4 . G3 . E3 ."
      };
      const bassBar = (a, b) => hold(a, 8) + " " + hold(b, 8);
      const bassMap = {
        Dm: bassBar("D2", "A2"), Bb: bassBar("Bb2", "F3"), A: bassBar("A2", "E3"),
        F: bassBar("F2", "C3"), Gm: bassBar("G2", "D3"), C: bassBar("C3", "G3")
      };
      const padMap = {
        Dm: hold("D3+A3+D4"), Bb: hold("Bb2+F3+Bb3"), A: hold("A2+E3+A3"), F: hold("F2+C3+F3"),
        Gm: hold("G2+D3+G3"), C: hold("C3+G3+C4")
      };
      const pick = (map) => prog.map((k) => map[k]).join(" | ");
      const dr1 = "k . . . . . r . . . . . k . . .";
      const dr2 = "k . . . . . r . . . . . . . r .";
      const drums = [dr1, dr2, dr2, dr2, dr2, dr2, dr1, dr2, dr1, dr2, dr2, dr2, dr2, dr2, dr2, dr2].join(" | ");
      return {
        bpm: 84,
        echoSteps: 6,
        echoFeedback: 0.34,
        echoReturn: 0.5,
        lead: bar(
          "D5 - - - A4 - - - F5 - - - E5 - D5 -",
          "A4 - - - . . . . D5 - - - F5 - - -",
          "Bb4 - - - F5 - - - D5 - - - Bb4 - - -",
          "A4 - - - E5 - - - C#5 - - - A4 - - -",
          "D5 - F5 - A5 - - - G5 - F5 - E5 - D5 -",
          "F5 - - - C5 - - - A4 - - - C5 - - -",
          "G4 - Bb4 - D5 - - - C5 - Bb4 - A4 - G4 -",
          "A4 - - - C#5 - - - E5 - - - A4 - - -",
          "Bb4 - D5 - F5 - - - E5 - D5 - C5 - Bb4 -",
          "C5 - E5 - G5 - - - F5 - E5 - D5 - C5 -",
          "D5 - - - A5 - - - F5 - - - D5 - - -",
          "E5 - - - F5 - - - D5 - - - . . . .",
          "Bb4 - D5 - F5 - - - D5 - F5 - Bb5 - - -",
          "C5 - E5 - G5 - - - E5 - G5 - C6 - - -",
          "A4 - C#5 - E5 - - - G5 - E5 - C#5 - - -",
          "D5 - - - A4 - - - D4 - - - . . . ."
        ),
        arp: pick(arpMap),
        bass: pick(bassMap),
        pad: pick(padMap),
        drums,
        mix: {
          lead: { kind: "bell", vol: 0.17, echo: 0.42, a: 0.004, d: 0.32, s: 0.16, r: 0.40, gate: 1.0, vib: 0 },
          arp: { vol: 0.042, echo: 0.36, pan: -0.2 },
          bass: { vol: 0.215, gate: 0.92 },
          pad: { vol: 0.036 },
          drums: { vol: 0.5 }
        }
      };
    })(),

    lavender: (() => {
      const prog = ["Em", "Em", "C", "B7", "Em", "Am", "B7", "Em", "C", "G", "Am", "B7", "Em", "C", "B7", "Em"];
      const arpMap = {
        Em: "E3 . G3 . B3 . E4 . G4 . E4 . B3 . G3 .",
        C: "C3 . E3 . G3 . C4 . E4 . C4 . G3 . E3 .",
        B7: "B2 . D#3 . F#3 . B3 . D#4 . B3 . F#3 . D#3 .",
        Am: "A2 . C3 . E3 . A3 . C4 . A3 . E3 . C3 .",
        G: "G2 . B2 . D3 . G3 . B3 . G3 . D3 . B2 ."
      };
      const bassBar = (a, b) => hold(a, 8) + " " + hold(b, 8);
      const bassMap = {
        Em: bassBar("E2", "B2"), C: bassBar("C2", "G2"), B7: bassBar("B1", "F#2"),
        Am: bassBar("A2", "E3"), G: bassBar("G2", "D3")
      };
      const padMap = {
        Em: hold("E3+B3+E4"), C: hold("C3+G3+C4"), B7: hold("B2+F#3+A3"),
        Am: hold("A2+E3+A3"), G: hold("G2+D3+G3")
      };
      const pick = (map) => prog.map((k) => map[k]).join(" | ");
      return {
        bpm: 76,
        echoSteps: 4,
        echoFeedback: 0.34,
        echoReturn: 0.55,
        lead: bar(
          "E5 - - - G5 - - - F#5 - - - E5 - - -",
          "B4 - - - E5 - - - D#5 - - - B4 - - -",
          "C5 - - - E5 - - - G5 - - - F#5 - E5 -",
          "D#5 - - - F#5 - - - B4 - - - A4 - - -",
          "G5 - - - F#5 - - - E5 - - - B4 - - -",
          "A4 - - - C5 - - - E5 - - - D5 - C5 -",
          "B4 - - - D#5 - - - F#5 - - - E5 - D#5 -",
          "E5 - - - - - - - . . . . . . . .",
          "G5 - - - E5 - - - C5 - - - E5 - - -",
          "D5 - - - G5 - - - F#5 - - - D5 - - -",
          "C5 - - - E5 - - - A5 - - - G5 - E5 -",
          "D#5 - - - F#5 - - - B5 - - - A5 - F#5 -",
          "E5 - - - G5 - - - B5 - - - A5 - G5 -",
          "E5 - - - G5 - - - C6 - - - B5 - G5 -",
          "F#5 - - - D#5 - - - B4 - - - D#5 - - -",
          "E5 - - - - - - - . . . . . . . ."
        ),
        arp: pick(arpMap),
        bass: pick(bassMap),
        pad: pick(padMap),
        mix: {
          lead: { kind: "bell", vol: 0.18, echo: 0.44, a: 0.003, d: 0.34, s: 0.17, r: 0.46, gate: 1.0, vib: 0, pan: 0.04 },
          arp: { vol: 0.045, echo: 0.30, pan: -0.24 },
          bass: { vol: 0.21, gate: 0.95 },
          pad: { vol: 0.038, cutoff: 820 }
        }
      };
    })(),

    surf: (() => {
      const prog = ["F", "Bb", "C", "F", "Dm", "Bb", "C", "F", "Bb", "C", "Am", "Dm", "Bb", "C", "F", "F"];
      const arpMap = {
        F: "F3 . A3 . C4 . F4 . A4 . F4 . C4 . A3 .",
        Bb: "Bb2 . D3 . F3 . Bb3 . D4 . Bb3 . F3 . D3 .",
        C: "C3 . E3 . G3 . C4 . E4 . C4 . G3 . E3 .",
        Dm: "D3 . F3 . A3 . D4 . F4 . D4 . A3 . F3 .",
        Am: "A2 . C3 . E3 . A3 . C4 . A3 . E3 . C3 ."
      };
      const bassMap = {
        F: "F2 . C3 F3 . F2 . C3 F2 . C3 F3 . A3 C3 .",
        Bb: "Bb2 . F3 Bb3 . Bb2 . F3 Bb2 . F3 Bb3 . D4 F3 .",
        C: "C2 . G2 C3 . C2 . G2 C2 . G2 C3 . E3 G2 .",
        Dm: "D2 . A2 D3 . D2 . A2 D2 . A2 D3 . F3 A2 .",
        Am: "A2 . E3 A3 . A2 . E3 A2 . E3 A3 . C4 E3 ."
      };
      const padMap = {
        F: hold("F2+C3+F3"), Bb: hold("Bb2+F3+Bb3"), C: hold("C2+G2+C3"),
        Dm: hold("D2+A2+D3"), Am: hold("A2+E3+A3")
      };
      const pick = (map) => prog.map((k) => map[k]).join(" | ");
      const dr1 = "k+c+h . h . r+h . h . k+h . h k r+h . h o";
      const dr2 = "k+h . h . r+h . h . k+h . h k r+h . h o";
      const fill = "k+h . h . r+h . h . t t l l r . r r";
      const drums = [dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill, dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill].join(" | ");
      return {
        bpm: 120,
        lead: bar(
          "C5 - - A4 C5 - F5 - - E5 D5 - C5 - - -",
          "D5 - - Bb4 D5 - F5 - - E5 D5 - Bb4 - - -",
          "C5 - E5 - G5 - - E5 F5 - G5 - E5 - - -",
          "F5 - - - A5 - - - G5 - F5 - C5 - - -",
          "D5 - F5 - A5 - - F5 G5 - A5 - F5 - - -",
          "Bb4 - D5 - F5 - - D5 E5 - F5 - D5 - - -",
          "C5 - E5 - G5 - - E5 G5 - Bb5 - G5 - E5 -",
          "F5 - - - C5 - A4 - F4 - - - . . . .",
          "F5 - - D5 F5 - Bb5 - - A5 G5 - F5 - - -",
          "E5 - - C5 E5 - G5 - - F5 E5 - C5 - - -",
          "C5 - E5 - A5 - - E5 F5 - E5 - C5 - - -",
          "D5 - F5 - A5 - - F5 G5 - A5 - D6 - - -",
          "Bb5 - A5 - F5 - D5 - F5 - G5 - A5 - - -",
          "G5 - F5 - E5 - C5 - E5 - G5 - C6 - - -",
          "A5 - G5 - F5 - C5 - F5 - A5 - C6 - - -",
          "F5 - - - C5 - A4 - F4 - - - . . . ."
        ),
        arp: pick(arpMap),
        bass: pick(bassMap),
        pad: pick(padMap),
        drums,
        mix: {
          lead: { kind: "marimba", vol: 0.17, echo: 0.30, a: 0.002, d: 0.16, s: 0.10, r: 0.14, gate: 0.93, vib: 0, pan: 0.05 },
          arp: { vol: 0.048, echo: 0.2 },
          pad: { vol: 0.026 },
          drums: { vol: 0.78 }
        }
      };
    })(),

    bike: (() => {
      const prog = ["D", "A", "Bm", "G", "D", "A", "G", "D", "G", "A", "F#m", "Bm", "G", "A", "D", "D"];
      const arpMap = {
        D: "D4 . F#4 . A4 . D5 . F#5 . D5 . A4 . F#4 .",
        A: "A3 . C#4 . E4 . A4 . C#5 . A4 . E4 . C#4 .",
        Bm: "B3 . D4 . F#4 . B4 . D5 . B4 . F#4 . D4 .",
        G: "G3 . B3 . D4 . G4 . B4 . G4 . D4 . B3 .",
        "F#m": "F#3 . A3 . C#4 . F#4 . A4 . F#4 . C#4 . A3 ."
      };
      const bassMap = {
        D: "D2 . D3 . A2 . D3 . D2 . D3 . F#3 . A2 .",
        A: "A2 . A3 . E3 . A3 . A2 . A3 . C#4 . E3 .",
        Bm: "B1 . B2 . F#2 . B2 . B1 . B2 . D3 . F#2 .",
        G: "G2 . G3 . D3 . G3 . G2 . G3 . B3 . D3 .",
        "F#m": "F#2 . F#3 . C#3 . F#3 . F#2 . F#3 . A3 . C#3 ."
      };
      const padMap = {
        D: hold("D3+A3+D4"), A: hold("A2+E3+A3"), Bm: hold("B2+F#3+B3"), G: hold("G2+D3+G3"),
        "F#m": hold("F#2+C#3+F#3")
      };
      const pick = (map) => prog.map((k) => map[k]).join(" | ");
      const dr1 = "k+c+h . h . s+h . h k k+h . h . s+h . h h";
      const dr2 = "k+h . h . s+h . h k k+h . h . s+h . h h";
      const fill = "k+h . h . s+h . h k k+h . h k t t l l";
      const drums = [dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill, dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill].join(" | ");
      return {
        bpm: 152,
        lead: bar(
          "F#5 - A5 - D6 - - A5 F#5 - D5 - F#5 - A5 -",
          "E5 - A5 - C#6 - - A5 E5 - C#5 - E5 - A5 -",
          "D5 - F#5 - B5 - - F#5 D5 - B4 - D5 - F#5 -",
          "G5 - B5 - D6 - - B5 G5 - D5 - B4 - G4 -",
          "A5 - - G5 F#5 - A5 - D6 - - C#6 B5 - A5 -",
          "E5 - - G5 A5 - C#6 - B5 - A5 - E5 - - -",
          "B5 - - A5 G5 - B5 - D6 - B5 - G5 - A5 -",
          "D5 - F#5 - A5 - D6 - - - A5 - F#5 - D5 -",
          "G5 - B5 - D6 - - B5 A5 - G5 - B5 - - -",
          "A5 - C#6 - E6 - - C#6 B5 - A5 - E5 - - -",
          "F#5 - A5 - C#6 - - A5 F#5 - A5 - C#6 - A5 -",
          "B5 - - A5 F#5 - D5 - B4 - D5 - F#5 - B5 -",
          "G5 - A5 - B5 - D6 - B5 - A5 - G5 - - -",
          "E5 - F#5 - A5 - C#6 - B5 - A5 - E5 - - -",
          "F#5 - A5 - D6 - - A5 F#5 - A5 - D6 - - -",
          "D6 - - - A5 - F#5 - D5 - - - . . . ."
        ),
        arp: pick(arpMap),
        bass: pick(bassMap),
        pad: pick(padMap),
        drums,
        mix: { lead: { vol: 0.134, duty: 0.25, echo: 0.22 }, arp: { vol: 0.048 }, pad: { vol: 0.025 }, drums: { vol: 0.94 } }
      };
    })(),

    battle: (() => {
      const prog = ["Am", "Am", "F", "G", "Am", "Am", "F", "E", "F", "G", "Am", "Am", "F", "G", "E", "E"];
      const arpMap = {
        Am: "A3 E4 A4 C5 E5 C5 A4 E4 A3 E4 A4 C5 E5 C5 A4 E4",
        F: "F3 C4 F4 A4 C5 A4 F4 C4 F3 C4 F4 A4 C5 A4 F4 C4",
        G: "G3 D4 G4 B4 D5 B4 G4 D4 G3 D4 G4 B4 D5 B4 G4 D4",
        E: "E3 B3 E4 G#4 B4 G#4 E4 B3 E3 B3 E4 G#4 B4 G#4 E4 B3"
      };
      const bassMap = {
        Am: "A2 . A3 . E3 . A3 . A2 . A3 . C4 . E3 .",
        F: "F2 . F3 . C3 . F3 . F2 . F3 . A3 . C3 .",
        G: "G2 . G3 . D3 . G3 . G2 . G3 . B3 . D3 .",
        E: "E2 . E3 . B2 . E3 . E2 . E3 . G#3 . B2 ."
      };
      const pick = (map) => prog.map((k) => map[k]).join(" | ");
      const dr1 = "k+c+h . h k s+h . h k k+h . h k s+h . h k";
      const dr2 = "k+h . h k s+h . h k k+h . h k s+h . h k";
      const fill = "k+h . h k s+h . h k t t l l s s s s";
      const drums = [dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill, dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill].join(" | ");
      return {
        bpm: 168,
        lead: bar(
          "A4 - C5 - E5 - - A5 - G5 E5 - C5 - - -",
          "E5 - D5 - C5 - D5 - E5 - - - A4 - - -",
          "F5 - - E5 D5 - C5 - A4 - C5 - F5 - - -",
          "G5 - - F5 E5 - D5 - B4 - D5 - G5 - - -",
          "A5 - - G5 E5 - C5 - A4 - C5 - E5 - - -",
          "A5 - G5 - E5 - D5 - C5 - D5 - E5 - - -",
          "F5 - A5 - C6 - - B5 A5 - G5 - F5 - - -",
          "E5 - - - G#5 - - - B5 - - - E5 - - -",
          "A5 - - G5 F5 - C5 - F5 - A5 - C6 - - -",
          "B5 - - A5 G5 - D5 - G5 - B5 - D6 - - -",
          "C6 - B5 - A5 - E5 - A5 - C6 - B5 - A5 -",
          "A5 - - - E5 - C5 - A4 - - - . . . .",
          "F5 - A5 - C6 - - A5 F5 - G5 - A5 - - -",
          "G5 - B5 - D6 - - B5 G5 - A5 - B5 - - -",
          "G#5 - - - B5 - - - E5 - - - G#5 - B5 -",
          "E5 - - - D5 - B4 - G#4 - - - . . . ."
        ),
        arp: pick(arpMap),
        bass: pick(bassMap),
        drums,
        mix: {
          lead: { vol: 0.14, duty: 0.25, echo: 0.24 },
          arp: { vol: 0.042, echo: 0.16 },
          bass: { vol: 0.24 },
          drums: { vol: 0.96 }
        }
      };
    })(),

    e4_battle: (() => {
      const prog = ["Dm", "Dm", "Bb", "C", "Dm", "F", "Gm", "A", "Bb", "C", "Dm", "A", "Bb", "C", "A", "A"];
      const arpMap = {
        Dm: "D4 F4 A4 D5 F5 D5 A4 F4 D4 F4 A4 D5 F5 D5 A4 F4",
        Bb: "Bb3 D4 F4 Bb4 D5 Bb4 F4 D4 Bb3 D4 F4 Bb4 D5 Bb4 F4 D4",
        C: "C4 E4 G4 C5 E5 C5 G4 E4 C4 E4 G4 C5 E5 C5 G4 E4",
        F: "F4 A4 C5 F5 A5 F5 C5 A4 F4 A4 C5 F5 A5 F5 C5 A4",
        Gm: "G3 Bb3 D4 G4 Bb4 G4 D4 Bb3 G3 Bb3 D4 G4 Bb4 G4 D4 Bb3",
        A: "A3 C#4 E4 A4 C#5 A4 E4 C#4 A3 C#4 E4 A4 C#5 A4 E4 C#4"
      };
      const bassMap = {
        Dm: "D2 . D3 . A2 . D3 . D2 . D3 . F3 . A2 .",
        Bb: "Bb2 . Bb3 . F3 . Bb3 . Bb2 . Bb3 . D4 . F3 .",
        C: "C2 . C3 . G2 . C3 . C2 . C3 . E3 . G2 .",
        F: "F2 . F3 . C3 . F3 . F2 . F3 . A3 . C3 .",
        Gm: "G2 . G3 . D3 . G3 . G2 . G3 . Bb3 . D3 .",
        A: "A2 . A3 . E3 . A3 . A2 . A3 . C#4 . E3 ."
      };
      const padMap = {
        Dm: hold("D3+A3+D4"), Bb: hold("Bb2+F3+Bb3"), C: hold("C3+G3+C4"), F: hold("F2+C3+F3"),
        Gm: hold("G2+D3+G3"), A: hold("A2+E3+A3")
      };
      const pick = (map) => prog.map((k) => map[k]).join(" | ");
      const dr1 = "k+c+h . h k s+h k h k k+h . h k s+h . h k";
      const dr2 = "k+h . h k s+h k h k k+h . h k s+h . h k";
      const fill = "k+h . h k s+h k h k t t l l s s s s";
      const drums = [dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill, dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill].join(" | ");
      return {
        bpm: 174,
        lead: bar(
          "D5 - F5 - A5 - - D6 - C6 A5 - F5 - - -",
          "A5 - G5 - F5 - E5 - D5 - E5 - F5 - - -",
          "Bb5 - - A5 G5 - F5 - D5 - F5 - Bb5 - - -",
          "C6 - - Bb5 A5 - G5 - E5 - G5 - C6 - - -",
          "D6 - - C6 A5 - F5 - D5 - F5 - A5 - - -",
          "C6 - A5 - F5 - A5 - C6 - Bb5 - A5 - - -",
          "G5 - Bb5 - D6 - - C6 Bb5 - A5 - G5 - - -",
          "A5 - - - E5 - C#5 - A4 - C#5 - E5 - - -",
          "Bb5 - A5 - F5 - D5 - F5 - Bb5 - D6 - - -",
          "C6 - Bb5 - G5 - E5 - G5 - Bb5 - C6 - - -",
          "D6 - - C6 A5 - F5 - A5 - C6 - D6 - - -",
          "E5 - A5 - C#6 - - B5 A5 - G5 - E5 - - -",
          "D6 - C6 - Bb5 - A5 - Bb5 - D6 - C6 - Bb5 -",
          "C6 - Bb5 - G5 - E5 - G5 - C6 - - - . .",
          "A5 - - - E5 - C#5 - A4 - C#5 - E5 - A5 -",
          "A5 - - - G5 - E5 - C#5 - - - . . . ."
        ),
        arp: pick(arpMap),
        bass: pick(bassMap),
        pad: pick(padMap),
        drums,
        mix: {
          lead: { vol: 0.142, duty: 0.25, echo: 0.22 },
          arp: { vol: 0.042, echo: 0.14 },
          bass: { vol: 0.24 },
          pad: { vol: 0.028 },
          drums: { vol: 0.98 }
        }
      };
    })(),

    champion_battle: (() => {
      const prog = ["Cm", "Cm", "Ab", "Bb", "Cm", "Fm", "Ab", "G", "Ab", "Bb", "Cm", "Cm", "Ab", "Fm", "G", "G"];
      const arpMap = {
        Cm: "C4 Eb4 G4 C5 Eb5 C5 G4 Eb4 C4 Eb4 G4 C5 Eb5 C5 G4 Eb4",
        Ab: "Ab3 C4 Eb4 Ab4 C5 Ab4 Eb4 C4 Ab3 C4 Eb4 Ab4 C5 Ab4 Eb4 C4",
        Bb: "Bb3 D4 F4 Bb4 D5 Bb4 F4 D4 Bb3 D4 F4 Bb4 D5 Bb4 F4 D4",
        Fm: "F3 Ab3 C4 F4 Ab4 F4 C4 Ab3 F3 Ab3 C4 F4 Ab4 F4 C4 Ab3",
        G: "G3 B3 D4 G4 B4 G4 D4 B3 G3 B3 D4 G4 B4 G4 D4 B3"
      };
      const bassMap = {
        Cm: "C2 . C3 . G2 . C3 . C2 . C3 . Eb3 . G2 .",
        Ab: "Ab2 . Ab3 . Eb3 . Ab3 . Ab2 . Ab3 . C4 . Eb3 .",
        Bb: "Bb2 . Bb3 . F3 . Bb3 . Bb2 . Bb3 . D4 . F3 .",
        Fm: "F2 . F3 . C3 . F3 . F2 . F3 . Ab3 . C3 .",
        G: "G2 . G3 . D3 . G3 . G2 . G3 . B3 . D3 ."
      };
      const padMap = {
        Cm: hold("C3+G3+C4"), Ab: hold("Ab2+Eb3+Ab3"), Bb: hold("Bb2+F3+Bb3"),
        Fm: hold("F2+C3+F3"), G: hold("G2+D3+G3")
      };
      const pick = (map) => prog.map((k) => map[k]).join(" | ");
      const dr1 = "k+c+h . h k s+h k h k k+h . h k s+h k h k";
      const dr2 = "k+h . h k s+h k h k k+h . h k s+h k h k";
      const fill = "k+h . h k s+h k h k t t l l s s s s";
      const drums = [dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill, dr1, dr2, dr2, dr2, dr2, dr2, dr2, fill].join(" | ");
      return {
        bpm: 180,
        lead: bar(
          "C5 - Eb5 - G5 - - C6 - Bb5 G5 - Eb5 - - -",
          "G5 - F5 - Eb5 - D5 - C5 - D5 - Eb5 - - -",
          "Ab5 - - G5 Eb5 - C5 - Ab4 - C5 - Eb5 - - -",
          "Bb5 - - Ab5 F5 - D5 - Bb4 - D5 - F5 - - -",
          "C6 - - Bb5 G5 - Eb5 - C5 - Eb5 - G5 - - -",
          "F5 - Ab5 - C6 - - Bb5 Ab5 - G5 - F5 - - -",
          "Ab5 - G5 - F5 - Eb5 - C5 - Eb5 - Ab5 - - -",
          "G5 - - - D5 - B4 - G4 - B4 - D5 - G5 -",
          "C6 - - Bb5 Ab5 - Eb5 - C5 - Eb5 - Ab5 - - -",
          "D6 - - C6 Bb5 - F5 - D5 - F5 - Bb5 - - -",
          "C6 - Bb5 - G5 - Eb5 - G5 - Bb5 - C6 - - -",
          "G5 - Eb5 - C5 - Eb5 - G5 - C6 - - - . .",
          "Ab5 - C6 - Ab5 - G5 - F5 - Eb5 - C5 - - -",
          "F5 - Ab5 - C6 - - Bb5 Ab5 - G5 - F5 - - -",
          "G5 - B5 - D6 - - C6 B5 - A5 - G5 - F5 -",
          "G5 - - - D5 - B4 - G4 - - - . . . ."
        ),
        arp: pick(arpMap),
        bass: pick(bassMap),
        pad: pick(padMap),
        drums,
        mix: {
          lead: { vol: 0.145, duty: 0.25, echo: 0.22 },
          arp: { vol: 0.044, echo: 0.14 },
          bass: { vol: 0.245 },
          pad: { vol: 0.034 },
          drums: { vol: 0.98 }
        }
      };
    })(),

    mew_lullaby: (() => {
      const prog = ["F", "Dm", "Bb", "C", "F", "Dm", "GmC", "F", "Bb", "Am", "Dm", "Gm", "Bb", "C", "F", "F"];
      const arpMap = {
        F: "F3 . A3 . C4 . F4 . A4 . F4 . C4 . A3 .",
        Dm: "D3 . F3 . A3 . D4 . F4 . D4 . A3 . F3 .",
        Bb: "Bb2 . D3 . F3 . Bb3 . D4 . Bb3 . F3 . D3 .",
        C: "C3 . E3 . G3 . C4 . E4 . C4 . G3 . E3 .",
        Gm: "G2 . Bb2 . D3 . G3 . Bb3 . G3 . D3 . Bb2 .",
        Am: "A2 . C3 . E3 . A3 . C4 . A3 . E3 . C3 .",
        GmC: "G2 . Bb2 . D3 . G3 . C3 . E3 . G3 . C4 ."
      };
      const bassBar = (a, b) => hold(a, 8) + " " + hold(b, 8);
      const bassMap = {
        F: bassBar("F2", "C3"), Dm: bassBar("D2", "A2"), Bb: bassBar("Bb2", "F3"),
        C: bassBar("C2", "G2"), Gm: bassBar("G2", "D3"), Am: bassBar("A2", "E3"),
        GmC: bassBar("G2", "C3")
      };
      const padMap = {
        F: hold("F2+C3+F3"), Dm: hold("D2+A2+D3"), Bb: hold("Bb2+F3+Bb3"), C: hold("C2+G2+C3"),
        Gm: hold("G2+D3+G3"), Am: hold("A2+E3+A3"),
        GmC: hold("G2+D3+G3", 8) + " " + hold("C3+G3+C4", 8)
      };
      const pick = (map) => prog.map((k) => map[k]).join(" | ");
      return {
        bpm: 80,
        echoSteps: 4,
        echoFeedback: 0.30,
        echoReturn: 0.5,
        lead: bar(
          "C5 - F5 - A5 - - G5 F5 - - - C5 - - -",
          "D5 - F5 - A5 - - G5 F5 - D5 - A4 - - -",
          "Bb4 - D5 - F5 - - E5 D5 - C5 - D5 - - -",
          "C5 - E5 - G5 - - F5 E5 - D5 - C5 - - -",
          "A5 - - G5 F5 - C5 - F5 - A5 - C6 - - -",
          "A5 - - G5 F5 - D5 - F5 - G5 - A5 - - -",
          "Bb5 - A5 - G5 - D5 - E5 - G5 - C6 - - -",
          "F5 - - - C5 - A4 - F4 - - - . . . .",
          "D5 - F5 - Bb5 - - A5 G5 - F5 - D5 - - -",
          "C5 - E5 - A5 - - G5 E5 - C5 - E5 - - -",
          "D5 - F5 - A5 - - D6 C6 - A5 - F5 - - -",
          "G5 - Bb5 - D6 - - C6 Bb5 - A5 - G5 - - -",
          "F5 - - D5 F5 - Bb5 - A5 - G5 - F5 - - -",
          "E5 - - C5 E5 - G5 - F5 - E5 - D5 - - -",
          "C5 - F5 - A5 - - G5 F5 - - - C5 - - -",
          "F5 - - - C5 - A4 - F4 - - - . . . ."
        ),
        arp: pick(arpMap),
        bass: pick(bassMap),
        pad: pick(padMap),
        mix: {
          lead: { kind: "bell", vol: 0.155, echo: 0.42, a: 0.004, d: 0.34, s: 0.17, r: 0.44, gate: 1.0, vib: 0, pan: 0.04 },
          arp: { kind: "triangle", vol: 0.06, echo: 0.26, a: 0.012, d: 0.22, s: 0.32, r: 0.22, gate: 0.95, pan: -0.22 },
          bass: { vol: 0.19, gate: 0.96 },
          pad: { vol: 0.032, cutoff: 760 }
        }
      };
    })()
  };
})();
