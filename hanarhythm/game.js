"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // <define:VERSION>
  var define_VERSION_default = { remix: "50d17165", second: "3dde678a", third: "da34dafc" };

  // src/chart.ts
  var BAR = 4;
  var BEAT = 60 / 128;
  var setTempo = (bpm) => {
    BEAT = 60 / bpm;
  };
  var LEAD = 2;
  var SWING = 2 / 3;
  var ch = (root, ...tones) => ({ root, tones });
  var C = {
    Bbs: ch(46, 58, 62, 65, 70),
    Fs: ch(41, 57, 60, 65, 69),
    Dmin: ch(38, 50, 57, 62, 65),
    Bbd: ch(34, 50, 58, 62, 65),
    Cd: ch(36, 48, 55, 60, 64),
    F: ch(41, 57, 60, 65, 69),
    Dm: ch(38, 57, 62, 65, 69),
    Gm: ch(43, 58, 62, 65, 70),
    C7: ch(36, 58, 60, 64, 70),
    Bb: ch(46, 58, 62, 65, 70),
    Cc: ch(36, 60, 64, 67, 72),
    Am: ch(45, 57, 60, 64, 69),
    Fj: ch(41, 57, 60, 64, 67),
    Gm9: ch(43, 58, 62, 65, 69),
    C9: ch(36, 58, 62, 64, 69),
    D7: ch(38, 60, 66, 69, 74),
    Bbm: ch(46, 58, 61, 65, 70),
    G: ch(43, 59, 62, 67, 71),
    Em: ch(40, 59, 64, 67, 71),
    Am2: ch(45, 60, 64, 69, 72),
    D7b: ch(38, 60, 66, 69, 72)
  };
  function remix() {
    const c2 = { bpm: 128, audio: "remix", draws: [], spins: [], foes: [], pushes: [], swings: [], begin: -LEAD, notes: [], scenes: [], marks: [], rolls: [], phrases: [], end: 0, finale: 0, lesson: null };
    let at2 = 8;
    const scene = (game, bars, fast = false) => c2.scenes.push({ game, from: c2.scenes.length ? at2 : -99, to: at2 + bars * BAR, bar: 0, fast });
    const note = (game, cue, tap, snd2, hop = false) => c2.notes.push({ id: c2.notes.length, game, cue: at2 + cue, tap: at2 + tap, snd: snd2, hop });
    const mark = (game, kind, b) => c2.marks.push({ game, kind, beat: at2 + b });
    const phrase = (game, from2, len, calls, cheer = false) => {
      const taps = c2.notes.filter((n) => n.tap >= at2 + from2 && n.tap < at2 + from2 + len).map((n) => n.tap), you = [];
      for (const t of taps) {
        const l = you[you.length - 1];
        if (l && t - l[1] < 1.2) l[1] = t + 0.4;
        else you.push([t - 0.6, t + 0.4]);
      }
      c2.phrases.push({ game, from: at2 + from2, to: at2 + from2 + len, calls: calls.map((q) => ({ b: at2 + q.b, m: q.m })), taps, you, cheer });
    };
    const echo = (game, r, call2, snd2, ans = call2) => {
      r.forEach((b, i) => note(game, b, BAR + b, `${snd2}:${ans[i]}`));
      mark(game, "hai", 3);
      phrase(game, 0, 8, r.map((b, i) => ({ b, m: call2[i] })), true);
      at2 += 8;
    };
    const march = (r, top2, own = true) => {
      r.forEach((b, i) => {
        mark("crown", "push", b);
        if (own) note("crown", b - 1, b, `clang:${top2[i]}`);
      });
      phrase("crown", 0, 4, own ? [] : r.map((b, i) => ({ b, m: top2[i] })));
      at2 += 4;
    };
    const talk = (cues, bars) => {
      for (const [b, m] of cues) note("phone", b, b + 2, `hai:${m}`);
      for (let i = 0; i < bars; i++) phrase("phone", i * 4, 4, cues.filter(([b]) => b >= i * 4 && b < i * 4 + 4).map(([b, m]) => ({ b, m })));
      at2 += bars * 4;
    };
    const roll = (game, st, gap, snd2, sleep = -1) => {
      c2.rolls.push({ game, at: at2 + st, gap, sleep });
      note(game, game === "all" ? st - gap : st, st + gap * 3, snd2, game === "all");
      return [0, 1, 2].filter((i) => i !== sleep).map((i) => ({ b: st + i * gap, m: 62 + i * 3 }));
    };
    scene("coco", 8);
    echo("coco", [0, 1, 2], [72, 72, 77], "boin", [77, 77, 81]);
    echo("coco", [0, 1, 1.5, 2], [74, 70, 74, 77], "boin", [76, 72, 76, 79]);
    echo("coco", [0, 0.5, 1, 2], [76, 76, 72, 76], "boin", [74, 74, 77, 81]);
    echo("coco", [0, 0.5, 1.5, 2], [77, 77, 74, 70], "boin", [76, 79, 76, 84]);
    scene("crown", 8);
    march([1, 3], [77, 74], false);
    march([1, 3], [77, 74]);
    march([1, 3], [74, 77]);
    mark("crown", "sore", -1);
    march([1, 2, 3], [76, 76, 79]);
    march([1, 3], [77, 74]);
    mark("crown", "sore", -1);
    march([1, 2, 3], [72, 77, 81]);
    march([1, 3], [74, 77]);
    mark("crown", "sore", -1);
    march([1, 2, 3], [79, 79, 82]);
    scene("phone", 8);
    mark("phone", "ring", 0);
    mark("phone", "ring", 2);
    talk([[4, 69], [8, 72], [12, 70], [12 + SWING, 74], [16, 70], [18, 69], [20, 72], [22, 70], [22 + SWING, 74], [24, 77], [26, 70], [26 + SWING, 74], [28, 76]], 8);
    scene("phoenix", 8);
    mark("phoenix", "ban", 0);
    at2 += 4;
    phrase("phoenix", 0, 4, roll("phoenix", 0, 1, "fire:69"));
    at2 += 4;
    phrase("phoenix", 0, 4, roll("phoenix", 0, 1, "fire:69"));
    at2 += 4;
    phrase("phoenix", 0, 4, [...roll("phoenix", 0, 0.5, "fire:70"), ...roll("phoenix", 2, 0.5, "fire:74")]);
    at2 += 4;
    phrase("phoenix", 0, 4, roll("phoenix", 0, 1, "fire:72", 1));
    at2 += 4;
    phrase("phoenix", 0, 4, [...roll("phoenix", 0, 0.5, "fire:70"), ...roll("phoenix", 2, 0.5, "fire:72")]);
    at2 += 4;
    phrase("phoenix", 0, 8, roll("phoenix", 0, 2, "fire:74"));
    at2 += 8;
    scene("coco", 2, true);
    echo("coco", [0, 0.5, 1, 2], [77, 77, 81, 84], "boin");
    scene("crown", 2, true);
    march([1, 3], [77, 74]);
    mark("crown", "sore", -1);
    march([1, 2, 3], [74, 77, 81]);
    scene("phone", 2, true);
    talk([[0, 70], [SWING, 74], [2, 72], [4, 70], [4 + SWING, 76]], 2);
    scene("phoenix", 2, true);
    phrase("phoenix", 0, 4, roll("phoenix", 0, 1, "fire:69"));
    at2 += 4;
    phrase("phoenix", 0, 4, [...roll("phoenix", 0, 0.5, "fire:70"), ...roll("phoenix", 2, 0.5, "fire:72")]);
    at2 += 4;
    scene("all", 8);
    for (const [g, a, b] of [[1, "joy:79", ""], [1, "joy:83", ""], [0.5, "joy:81", "joy:84"], [1, "joy:86", ""]]) {
      const k = roll("all", 0, g, a);
      if (b) k.push(...roll("all", 2, g, b));
      phrase("all", 0, 4, k);
      at2 += 4;
    }
    echo("all", [0, 0.5, 1, 2], [76, 76, 72, 76], "joy", [76, 79, 76, 81]);
    echo("all", [0, 0.5, 1, 1.5, 2], [78, 78, 74, 78, 81], "joy", [78, 81, 78, 81, 86]);
    c2.finale = at2;
    c2.scenes.push({ game: "end", from: at2, to: 9999, bar: 0, fast: false });
    at2 += 4;
    echo("end", [0], [77], "boin", [79]);
    at2 = c2.finale;
    c2.end = at2 + 13;
    c2.notes.sort((a, b) => a.tap - b.tap).forEach((n, i) => {
      n.id = i;
    });
    return c2;
  }
  var REMIX = remix();
  function second() {
    const c2 = { bpm: 140, audio: "second", draws: [], spins: [], foes: [], pushes: [], swings: [], begin: -LEAD, notes: [], scenes: [], marks: [], rolls: [], phrases: [], end: 0, finale: 0, lesson: null };
    let at2 = 8;
    const scene = (game, bars, fast = false) => c2.scenes.push({ game, from: c2.scenes.length ? at2 : -99, to: at2 + bars * BAR, bar: 0, fast });
    const note = (game, cue, tap, snd2) => c2.notes.push({ id: c2.notes.length, game, cue: at2 + cue, tap: at2 + tap, snd: snd2, hop: false });
    const phrase = (game, len, calls = [], cheer = false) => {
      const taps = c2.notes.filter((n) => n.tap >= at2 && n.tap < at2 + len).map((n) => n.tap), you = [];
      for (const t of taps) {
        const l = you[you.length - 1];
        if (l && t - l[1] < 1.2) l[1] = t + 0.4;
        else you.push([t - 0.6, t + 0.4]);
      }
      c2.phrases.push({ game, from: at2, to: at2 + len, calls: calls.map((q) => ({ b: at2 + q.b, m: q.m })), taps, you, cheer });
    };
    const jump = (r, top2, own = true) => {
      r.forEach((b, i) => {
        c2.swings.push(at2 + b);
        if (own) note("dragon", b - 1, b, `jump:${top2[i]}`);
      });
      phrase("dragon", 4, own ? [] : r.map((b, i) => ({ b, m: top2[i] })));
      at2 += 4;
    };
    const gao = () => c2.marks.push({ game: "dragon", kind: "gao", beat: at2 - 1 });
    const pose = (r, top2) => {
      r.forEach((b, i) => note("idol", b - 1, b, `pose:${top2[i]}`));
      phrase("idol", 4);
      at2 += 4;
    };
    const triple = (top2) => {
      [0, 0.5, 1].forEach((b) => c2.marks.push({ game: "idol", kind: "pose", beat: at2 + b }));
      [2, 2.5, 3].forEach((b, i) => note("idol", b - 2, b, `pose:${top2[i]}`));
      phrase("idol", 4, [0, 0.5, 1].map((b) => ({ b, m: 76 })));
      at2 += 4;
    };
    const line = (r, bars, m) => {
      for (const demo of [true, false]) {
        r.forEach(([p, q], i) => {
          c2.draws.push({ press: at2 + p, take: at2 + q, demo });
          if (!demo) {
            note("lot", p - 1, p, `push:${m[i]}`);
            note("lot", p, q, `take:${m[i] + 7}`);
          }
        });
        if (demo) c2.marks.push({ game: "lot", kind: "dozo", beat: at2 + bars * 4 - 1 });
        const all = r.flatMap(([p, q], i) => [{ b: p, m: m[i] }, { b: q, m: m[i] + 7 }]);
        for (let i = 0; i < bars; i++) {
          phrase("lot", 4, demo ? all.filter((q) => q.b >= i * 4 && q.b < i * 4 + 4).map((q) => ({ b: q.b - i * 4, m: q.m })) : []);
          at2 += 4;
        }
      }
    };
    const spin = (r, m) => {
      for (const demo of [true, false]) {
        for (let i = 0; i < r.length; i += 3) {
          const [a, b, d] = r.slice(i, i + 3);
          c2.spins.push({ bet: at2 + a, lever: at2 + b, slide: at2 + d, demo });
          if (!demo) {
            note("meoshi", a - 1, a, `bet:${m}`);
            note("meoshi", a, b, `lever:${m + 5}`);
            note("meoshi", b, d, `slide:${m + 7}`);
          }
        }
        if (demo && r.length < 6) c2.marks.push({ game: "meoshi", kind: "hai", beat: at2 + 3 });
        phrase("meoshi", 4, demo ? r.map((b) => ({ b, m })) : []);
        at2 += 4;
      }
    };
    scene("lot", 8);
    line([[0, 2], [4, 6]], 2, [72, 74]);
    line([[0, 1], [2, 3]], 1, [72, 76]);
    line([[0, 1.5], [2, 3.5]], 1, [74, 77]);
    scene("dragon", 8);
    jump([0, 2], [69, 72], false);
    c2.marks.push({ game: "dragon", kind: "seno", beat: at2 + 2 });
    phrase("dragon", 4);
    at2 += 4;
    jump([0, 2], [69, 72]);
    jump([0, 2], [67, 69]);
    gao();
    jump([0, 1, 2, 3], [69, 72, 74, 79]);
    jump([0, 2], [76, 72]);
    jump([0, 2], [74, 72]);
    gao();
    jump([0, 1, 2, 3], [76, 74, 72, 81]);
    scene("idol", 8);
    phrase("idol", 4);
    at2 += 4;
    pose([3], [79]);
    pose([3], [76]);
    pose([1, 3], [77, 81]);
    pose([1, 3], [79, 84]);
    triple([76, 79, 84]);
    pose([1, 3], [77, 81]);
    triple([79, 83, 86]);
    scene("meoshi", 10);
    spin([0, 1, 2], 64);
    spin([0, 1, 2], 64);
    spin([0, 0.5, 1], 67);
    for (const m of [64, 66]) spin([0, 0.5, 1, 2, 2.5, 3], m);
    scene("lot", 2, true);
    line([[0, 1], [2, 3]], 1, [72, 76]);
    scene("dragon", 2, true);
    jump([2], [72]);
    gao();
    jump([0, 1, 2, 3], [74, 76, 79, 81]);
    scene("idol", 2, true);
    pose([3], [77]);
    triple([79, 83, 86]);
    scene("meoshi", 2, true);
    spin([0, 0.5, 1, 2, 2.5, 3], 64);
    scene("all2", 8);
    const last = (o, gap, snd2, tap = o + gap * 3) => {
      c2.rolls.push({ game: "all2", at: at2 + o, gap, sleep: -1 });
      note("all2", o, tap, snd2);
      return [0, 1, 2].map((i) => ({ b: o + i * gap, m: 62 }));
    };
    for (const [g, a, b] of [[1, 74, 0], [1, 79, 0], [0.5, 74, 78], [1, 81, 0], [0.5, 78, 81], [1, 86, 0]]) {
      const k = last(0, g, `stop:${a}`);
      if (b) k.push(...last(2, g, `stop:${b}`));
      phrase("all2", 4, k);
      at2 += 4;
    }
    phrase("all2", 8, last(0, 2, "jack:74"));
    at2 += 8;
    c2.finale = at2;
    c2.scenes.push({ game: "end2", from: at2, to: 9999, bar: 0, fast: false });
    [5, 6, 7].forEach((b, i) => c2.marks.push({ game: "end2", kind: "count", beat: at2 + b, n: 3 - i }));
    note("end2", 7, 8, "pose:86");
    c2.end = at2 + 13;
    c2.notes.sort((a, b) => a.tap - b.tap).forEach((n, i) => {
      n.id = i;
    });
    return c2;
  }
  var SECOND = second();
  function third() {
    const c2 = { bpm: 150, audio: "third", draws: [], spins: [], foes: [], pushes: [], swings: [], begin: -LEAD, notes: [], scenes: [], marks: [], rolls: [], phrases: [], end: 0, finale: 0, lesson: null };
    let at2 = 8;
    const scene = (game, bars, fast = false) => c2.scenes.push({ game, from: c2.scenes.length ? at2 : -99, to: at2 + bars * BAR, bar: 0, fast });
    const note = (game, cue, tap, snd2) => c2.notes.push({ id: c2.notes.length, game, cue: at2 + cue, tap: at2 + tap, snd: snd2, hop: false });
    const phrase = (game, len, calls = [], cheer = false) => {
      const taps = c2.notes.filter((n) => n.tap >= at2 && n.tap < at2 + len).map((n) => n.tap), you = [];
      for (const t of taps) {
        const l = you[you.length - 1];
        if (l && t - l[1] < 1.2) l[1] = t + 0.4;
        else you.push([t - 0.6, t + 0.4]);
      }
      c2.phrases.push({ game, from: at2, to: at2 + len, calls: calls.map((q) => ({ b: at2 + q.b, m: q.m })), taps, you, cheer });
    };
    const wave = (game, r, pos, top2, gap = 4, demo = false) => {
      const last = r[r.length - 1], to = at2 + gap * 2;
      r.forEach((b, i) => {
        c2.foes.push({ game, from: at2, to, call: at2 + b, hit: at2 + (gap + b), pos: pos[i], n: i + 1, demo });
        if (!demo) note(game, b, gap + b, `pesi:${top2[i]}`);
      });
      if (!demo && gap === 4) c2.marks.push({ game, kind: "hai", beat: at2 + (last > 2 ? 3.5 : 3) });
      phrase(game, gap * 2, r.map((b, i) => ({ b: demo ? gap + b : b, m: top2[i] })), !demo && gap === 4 && game !== "end3");
      at2 = to;
    };
    const push = (r, gap, vals, top2, slash) => r.forEach((b, i) => {
      c2.pushes.push({ cue: at2 + b, beat: at2 + (gap + b), val: vals[i], slash });
      note("nose", b, gap + b, `nose:${top2[i]}`);
    });
    const pair = (r, vals, top2, slash = false) => {
      push(r, 2, vals, top2, slash);
      phrase("nose", 4, r.map((b, i) => ({ b, m: top2[i] })));
      at2 += 4;
    };
    const rush = (r, vals, top2) => {
      push(r, 4, vals, top2, true);
      phrase("nose", 4, r.map((b, i) => ({ b, m: top2[i] })));
      at2 += 4;
      phrase("nose", 4);
      at2 += 4;
    };
    const T1 = 2 / 3, T2 = 4 / 3;
    scene("zako", 12);
    wave("zako", [0, 1, 2], [0, 1, 2], [76, 79, 83], 4, true);
    wave("zako", [0, 1, 2], [0, 1, 2], [76, 79, 83]);
    wave("zako", [0, 0.5, 1], [1, 2, 0], [79, 83, 86]);
    wave("zako", [0.5, 1.5, 2.5], [2, 1, 0], [81, 85, 88]);
    wave("zako", [0, 0.75, 1.5, 2.5, 3], [0, 1, 2, 4, 3], [79, 79, 84, 79, 88]);
    wave("zako", [0, T1, T2, 2, 2.5, 3], [0, 1, 2, 5, 4, 3], [74, 78, 81, 78, 81, 86]);
    scene("nose", 12);
    at2 += 4;
    pair([0], [10], [78]);
    pair([0], [30], [81]);
    pair([0, 0.5, 1], [30, 50, 100], [78, 81, 86]);
    pair([0.5, 1], [50, 100], [79, 83]);
    pair([0, T1, T2], [50, 100, 200], [79, 83, 86]);
    pair([0.5, 1.5], [100, 200], [81, 85]);
    pair([0, 0.75, 1.5], [100, 200, 300], [81, 85, 88]);
    pair([0, T1, 1], [100, 200, 300], [78, 81, 86]);
    pair([0.5], [500], [86], true);
    rush([0, 0.75, 1.5, 2, 2.5, 3], [50, 100, 200, 300, 500, 1e3], [81, 81, 83, 85, 86, 88]);
    scene("zako", 2, true);
    wave("zako", [0, T1, 1, 1 + T1, 2], [1, 0, 2, 3, 5], [76, 76, 79, 79, 83]);
    scene("nose", 2, true);
    pair([0.5, 1, 1.5], [100, 200, 300], [79, 83, 86]);
    pair([0, T1, T2], [100, 200, 300], [83, 79, 86]);
    scene("zako", 1, true);
    wave("zako", [0, 0.5, 1], [0, 1, 2], [79, 83, 86], 2);
    scene("nose", 1, true);
    pair([0.5, 1], [200, 300], [79, 84]);
    scene("zako", 1, true);
    wave("zako", [0.5, 1.5], [2, 0], [81, 86], 2);
    scene("nose", 3, true);
    pair([0, 0.75, 1.5], [100, 200, 300], [81, 85, 88]);
    rush([0, 0.75, 1.5, 2.25, 3, 3.5], [100, 200, 300, 500, 700, 1e3], [81, 83, 85, 86, 88, 93]);
    scene("all3", 8);
    wave("all3", [0, 0.75, 1.5, 3], [0, 1, 2, 6], [78, 81, 86, 90]);
    wave("all3", [0.5, 1, 2.5, 3], [2, 0, 7, 6], [79, 83, 86, 91]);
    wave("all3", [0, T1, T2, 2, 3], [6, 0, 1, 2, 7], [81, 83, 85, 88, 93]);
    c2.rolls.push({ game: "all3", at: at2, gap: 2, sleep: -1 });
    note("all3", 4, 6, "boss:74");
    phrase("all3", 8, [0, 2, 4].map((b) => ({ b, m: 62 })));
    at2 += 8;
    c2.finale = at2;
    c2.scenes.push({ game: "end3", from: at2, to: 9999, bar: 0, fast: false });
    wave("end3", [0, 1.5, 3], [4, 5, 3], [79, 81, 86]);
    c2.end = c2.finale + 16;
    c2.notes.sort((a, b) => a.tap - b.tap).forEach((n, i) => {
      n.id = i;
    });
    return c2;
  }
  var THIRD = third();
  var SETS = [{ ver: 1, chart: REMIX, lessons: ["coco", "crown", "phone", "phoenix"] }, { ver: 1, chart: SECOND, lessons: ["lot", "dragon", "idol", "meoshi"] }, { ver: 2, chart: THIRD, lessons: ["zako", "nose"] }];
  var SOLO = ["phone", "phoenix", "idol", "nose"];
  function lesson(game) {
    const src = SETS.find((q) => q.lessons.includes(game)).chart, s = src.scenes.find((q) => q.game === game), from2 = Math.max(8, s.from), inn = (b) => b >= from2 && b < s.to;
    const notes = src.notes.filter((n) => inn(n.tap)).map((n, id) => ({ ...n, id, demo: id === 0 && SOLO.includes(game) })), shown3 = notes[0].demo ? notes[0].tap : -1;
    return { ...src, begin: from2 - 4, notes, scenes: [{ ...s, from: from2, to: 9999 }], marks: src.marks.filter((m) => inn(m.beat)), rolls: src.rolls.filter((q) => inn(q.at)), draws: src.draws.filter((q) => inn(q.press)), spins: src.spins.filter((q) => inn(q.bet)), foes: src.foes.filter((q) => inn(q.call)), pushes: src.pushes.filter((q) => inn(q.cue)), swings: src.swings.filter(inn), phrases: src.phrases.filter((p) => inn(p.from)).map((p) => shown3 >= p.from && shown3 < p.to ? { ...p, taps: [], you: [] } : p), end: s.to + 0.5, finale: Infinity, lesson: game };
  }

  // src/synth.ts
  var hz = (m) => 440 * 2 ** ((m - 69) / 12);
  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = s + 1831565813 | 0;
      let t = Math.imul(s ^ s >>> 15, 1 | s);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var TAU = Math.PI * 2;
  var make = (sr, sec, f) => {
    const n = Math.floor(sr * sec), b = new Float32Array(n), fade = Math.min(n, Math.floor(sr * 0.01));
    for (let i = 0; i < n; i++) b[i] = f(i / sr, i) * Math.min(1, (n - i) / fade);
    return b;
  };
  function pan(sr, midi, sec = 1.1) {
    const f = hz(midi), P = [[1, 1, 3.2], [2, 0.62, 4.4], [2.006, 0.3, 4], [3.01, 0.26, 7], [4.07, 0.16, 11], [5.4, 0.07, 18]];
    return make(sr, sec, (t) => {
      const bend = 1 + 0.012 * Math.exp(-t * 45);
      let s = 0;
      for (const [r, a, d] of P) if (f * r < sr / 2.2) s += a * Math.exp(-t * d) * Math.sin(TAU * f * r * bend * t);
      return s * Math.min(1, t * 500) * 0.42;
    });
  }
  function pop(sr, midi) {
    const f = hz(midi), r = rng(midi);
    let ph = 0, lp = 0;
    return make(sr, 0.32, (t) => {
      ph += TAU * f * (1 - 0.45 * Math.exp(-t * 60)) / sr;
      lp += 0.35 * (r() * 2 - 1 - lp);
      return (Math.sin(ph) * Math.exp(-t * 13) + 0.35 * Math.sin(ph * 2) * Math.exp(-t * 24)) * 0.7 * Math.min(1, t * 900) + lp * Math.exp(-t * 160) * 0.8;
    });
  }
  function slap(sr) {
    const r = rng(9);
    let a = 0;
    return make(sr, 0.12, (t) => {
      a += 0.45 * (r() * 2 - 1 - a);
      return a * Math.exp(-t * 55) * 0.8 + Math.sin(TAU * 190 * t) * Math.exp(-t * 40) * 0.3;
    });
  }
  function guitar(sr, midi, sec, seed = 1, bright = 0.5) {
    const f = hz(midi), N = sr / f, n = Math.floor(N), fr = N - n, d = new Float32Array(n + 2), r = rng(seed + midi * 31);
    let lp = 0;
    for (let i = 0; i < d.length; i++) {
      lp += bright * (r() * 2 - 1 - lp);
      d[i] = lp;
    }
    let p = 0, prev = 0;
    return make(sr, sec, (t) => {
      const i1 = (p + 1) % d.length, x = d[p] * fr + d[i1] * (1 - fr);
      const y = 0.5 * (x + prev) * 0.9965;
      prev = x;
      d[p] = y;
      p = i1;
      return y * Math.min(1, (sec - t) * 25) * 1.3;
    });
  }
  function rim(sr) {
    const r = rng(3);
    return make(sr, 0.09, (t) => (Math.sin(TAU * 1720 * t) * 0.55 + Math.sin(TAU * 830 * t) * 0.6 + (r() * 2 - 1) * 0.4 * Math.exp(-t * 300)) * Math.exp(-t * 75) * 0.6);
  }
  function kick(sr) {
    return make(sr, 0.24, (t) => Math.sin(TAU * (48 * t + 60 * (1 - Math.exp(-t * 34)) / 34)) * Math.exp(-t * 14) * Math.min(1, t * 600) * 0.95);
  }
  function clap(sr, seed = 2) {
    const r = rng(seed);
    let a = 0, b = 0;
    return make(sr, 0.2, (t) => {
      const x = r() * 2 - 1;
      a += 0.45 * (x - a);
      b += 0.1 * (a - b);
      const e = [0, 0.011, 0.023].reduce((s, d) => s + (t >= d ? Math.exp(-(t - d) * (d === 0.023 ? 26 : 170)) : 0), 0);
      return (a - b) * e * 0.75;
    });
  }
  function brass(sr, midi, sec) {
    const f = hz(midi);
    let l1 = 0, l2 = 0;
    const ph = [0, 0.3, 0.7];
    return make(sr, sec, (t) => {
      let s = 0;
      [1, 1.004, 0.9965].forEach((d, i) => {
        ph[i] = (ph[i] + f * d * (1 - 0.03 * Math.exp(-t * 40)) / sr) % 1;
        s += 2 * ph[i] - 1;
      });
      const c2 = Math.min(0.75, TAU * (500 + 3200 * Math.min(1, t * 22) * Math.exp(-t * 2.2)) / sr);
      l1 += c2 * (s / 3 - l1);
      l2 += c2 * (l1 - l2);
      return l2 * Math.min(1, t * 75) * Math.min(1, (sec - t) * 22) * 0.5;
    });
  }
  function cymbal(sr, sec) {
    const r = rng(77);
    let l = 0;
    return make(sr, sec, (t) => {
      const x = r() * 2 - 1;
      l += 0.4 * (x - l);
      return (x - l) * Math.exp(-t * 3.2) * Math.min(1, t * 300) * 0.4;
    });
  }
  var VOW = { a: [820, 1250, 2700], i: [310, 2350, 3100], u: [340, 1250, 2400], e: [520, 1950, 2700], o: [500, 880, 2600], n: [270, 1050, 2300] };
  function voice(sr, syl, size = 1, buzz = 1) {
    const sec = Math.max(...syl.map((s) => s.at + s.d)) + 0.05, r = rng(21), st = [[0, 0], [0, 0], [0, 0]];
    let ph = 0, dc = 0, F = [...VOW[syl[0].v]], nz = 0;
    return make(sr, sec, (t) => {
      let k = syl.findIndex((s2) => t < s2.at + s2.d);
      if (k < 0) k = syl.length - 1;
      const s = syl[k], x = (t - s.at) / s.d;
      const tgt = VOW[s.v];
      F = F.map((f, i) => f + (tgt[i] - f) * Math.min(1, 55 / sr));
      if (x < 0) return 0;
      const f0 = hz(s.m + ((s.to ?? s.m) - s.m) * Math.min(1, x)) * (1 + 0.012 * Math.sin(TAU * 6 * t));
      ph = (ph + f0 / sr) % 1;
      const gl = (ph < 0.6 ? 2.5 * ph * ph * (1 - ph / 0.6 * 0.66) : 0.3 * (1 - ph)) * 2 - 0.45;
      nz = r() * 2 - 1;
      const br = (s.h ?? 0) * Math.max(0, 1 - x * s.d / 0.055), ex = gl * buzz * (1 - br) + nz * (0.05 + br * 0.7);
      let y = 0;
      for (let i = 0; i < 3; i++) {
        const w = TAU * F[i] * size / sr, bw = Math.exp(-Math.PI * (70 + 45 * i) / sr), z = st[i], o = ex * (1 - bw) * 5 + 2 * bw * Math.cos(w) * z[0] - bw * bw * z[1];
        z[1] = z[0];
        z[0] = o;
        y += o * [1, 0.65, 0.3][i];
      }
      const env = Math.min(1, x * s.d * 90) * Math.min(1, (1 - x) * s.d * 40);
      const v = Math.tanh(y * env * (s.g ?? 1) * 0.75) * 0.6;
      dc += 0.012 * (v - dc);
      return v - dc;
    });
  }
  function boing(sr, midi) {
    let ph = 0;
    const f = hz(midi - 24);
    return make(sr, 0.42, (t) => {
      ph += TAU * f * (1 + 0.9 * Math.exp(-t * 16) + 0.16 * Math.sin(TAU * 13 * t) * Math.exp(-t * 5)) / sr;
      return (Math.sin(ph) + 0.5 * Math.sin(2 * ph) + 0.22 * Math.sin(3 * ph)) * Math.exp(-t * 8) * Math.min(1, t * 700) * 0.55;
    });
  }
  function snare(sr, seed = 4) {
    const r = rng(seed);
    let l = 0;
    return make(sr, 0.19, (t) => {
      const x = r() * 2 - 1;
      l += 0.5 * (x - l);
      return ((x - l * 0.6) * Math.exp(-t * 24) * 0.55 + Math.sin(TAU * (185 + 90 * Math.exp(-t * 70)) * t) * Math.exp(-t * 22) * 0.6) * 0.8;
    });
  }
  function agogo(sr, hi) {
    const f = hi ? 1180 : 790;
    return make(sr, 0.22, (t) => (Math.sin(TAU * f * t) + 0.6 * Math.sin(TAU * f * 2.41 * t) + 0.3 * Math.sin(TAU * f * 3.9 * t)) * Math.exp(-t * 19) * 0.3);
  }
  function surdo(sr, lo) {
    let ph = 0;
    return make(sr, 0.5, (t) => {
      ph += TAU * (lo ? 62 : 84) * (1 + 0.5 * Math.exp(-t * 40)) / sr;
      return Math.sin(ph) * Math.exp(-t * (lo ? 6 : 10)) * 0.9;
    });
  }
  function vibe(sr, midi, sec) {
    const f = hz(midi);
    return make(sr, sec, (t) => (Math.sin(TAU * f * t) * Math.exp(-t * 2.4) + 0.35 * Math.sin(TAU * f * 4 * t) * Math.exp(-t * 9)) * (1 + 0.25 * Math.sin(TAU * 5.5 * t)) * Math.min(1, t * 700) * 0.3);
  }
  function fall(sr, a, b, sec) {
    let ph = 0;
    return make(sr, sec, (t) => {
      ph += TAU * hz(a + (b - a) * (t / sec) ** 1.4) * (1 + 0.012 * Math.sin(TAU * 7 * t)) / sr;
      return Math.sin(ph) * Math.min(1, t * 20) * Math.min(1, (sec - t) * 25) * 0.25;
    });
  }
  function whoosh(sr, sec = 0.5) {
    const r = rng(61);
    let a = 0, b = 0;
    return make(sr, sec, (t) => {
      const c2 = 0.03 + 0.4 * Math.exp(-t * 9);
      a += c2 * (r() * 2 - 1 - a);
      b += c2 * (a - b);
      return b * Math.min(1, t * 120) * Math.exp(-t * 5) * 2.6 + Math.sin(TAU * (55 + 90 * Math.exp(-t * 30)) * t) * Math.exp(-t * 12) * 0.7;
    });
  }
  var sum = (...bs) => {
    const n = Math.max(...bs.map(([b, , o = 0]) => b.length + o)), out2 = new Float32Array(n);
    for (const [b, g, o = 0] of bs) for (let i = 0; i < b.length; i++) out2[i + o] += b[i] * g;
    return out2;
  };
  function marimba(sr, m) {
    const f = hz(m);
    return make(sr, 0.45, (t) => (Math.sin(TAU * f * t) * Math.exp(-t * 9) + 0.32 * Math.sin(TAU * f * 3.93 * t) * Math.exp(-t * 28) + 0.1 * Math.sin(TAU * f * 9.2 * t) * Math.exp(-t * 60)) * Math.min(1, t * 900) * 0.55);
  }
  function clang(sr, m) {
    const f = hz(m), P = [[1, 1, 5], [1.51, 0.35, 8], [2.76, 0.6, 9], [4.1, 0.3, 14], [5.43, 0.32, 17], [8.9, 0.16, 30]];
    return make(sr, 0.7, (t) => P.reduce((s, [r, a, d]) => s + (f * r < sr / 2.2 ? a * Math.sin(TAU * f * r * t) * Math.exp(-t * d) : 0), 0) * Math.min(1, t * 2e3) * 0.34);
  }
  function timp(sr, m) {
    const f = hz(m);
    return make(sr, 0.8, (t) => (Math.sin(TAU * f * (1 + 0.06 * Math.exp(-t * 25)) * t) + 0.45 * Math.sin(TAU * f * 1.5 * t) * Math.exp(-t * 4) + 0.25 * Math.sin(TAU * f * 1.99 * t) * Math.exp(-t * 7)) * Math.exp(-t * 4.5) * Math.min(1, t * 500) * 0.6);
  }
  function taiko(sr, big) {
    const r = rng(17);
    let ph = 0, l = 0;
    return make(sr, big ? 0.8 : 0.35, (t) => {
      ph += TAU * (big ? 68 : 150) * (1 + 0.7 * Math.exp(-t * 32)) / sr;
      l += 0.2 * (r() * 2 - 1 - l);
      return (Math.sin(ph) + 0.3 * Math.sin(1.59 * ph)) * Math.exp(-t * (big ? 5 : 13)) * 0.8 + l * Math.exp(-t * 70) * 0.9;
    });
  }
  function wah(sr, m, sec) {
    const f = hz(m);
    let ph = 0, y1 = 0, y2 = 0;
    return make(sr, sec, (t) => {
      ph = (ph + f * (1 + 0.01 * Math.sin(TAU * 6 * t)) / sr) % 1;
      const k = 2 * Math.sin(Math.PI * (450 + 1500 * Math.sin(Math.PI * Math.min(1, t / sec)) ** 2) / sr);
      y1 += k * (2 * ph - 1 - y2 - 0.3 * y1);
      y2 += k * y1;
      return y1 * Math.min(1, t * 60) * Math.min(1, (sec - t) * 25) * 0.26;
    });
  }
  function gliss(sr, m) {
    return sum(...[0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24].map((x, i) => [pan(sr, m + x, 0.5), 0.2 + i * 0.012, Math.round(sr * i * 0.032)]));
  }
  function choir(sr, v, m, to, d, h = 1) {
    return sum(...[[0, 0.9], [0.12, 1], [-12, 0.82], [7, 1.08]].map(([x, z], i) => [voice(sr, [{ v, at: 0, d, m: m + x, to: to + x, h }], z), 0.4, i * 190]));
  }
  function chip(sr, m, sec, duty = 0.3) {
    const f = hz(m);
    let ph = 0, l = 0;
    return make(sr, sec, (t) => {
      ph = (ph + f / sr) % 1;
      const w = Math.min(0.02, f / sr), x = ph < duty ? 1 : -duty / (1 - duty) * 1;
      l += Math.min(1, 9e3 * TAU / sr) * 0.6 * (x - l);
      void w;
      return l * Math.min(1, t * 400) * Math.min(1, (sec - t) * 80) * Math.exp(-t * 3) * 0.24;
    });
  }
  function gong(sr, m, sec) {
    const f = hz(m), P = [1, 1.48, 1.94, 2.37, 2.91, 3.62, 4.4, 5.3];
    return make(sr, sec, (t) => P.reduce((s, r, i) => s + Math.sin(TAU * f * r * t + i * 1.7) * Math.exp(-t * (1.6 + i * 0.5)) * (i > 3 ? Math.min(1, t * 9) : 1) / (1 + i * 0.5), 0) * Math.min(1, t * 700) * Math.min(1, (sec - t) * 12) * 0.26);
  }
  function sparkle(sr, m) {
    return sum(...[0, 7, 12, 14, 19, 24].map((x, i) => [vibe(sr, m + 12 + x, 0.5), 0.42 - i * 0.04, Math.round(sr * i * 0.028)]));
  }
  function clunk(sr) {
    const r = rng(55);
    let l = 0;
    return make(sr, 0.13, (t) => {
      l += 0.3 * (r() * 2 - 1 - l);
      const u = t > 0.035 ? t - 0.035 : 0;
      return (Math.sin(TAU * 240 * t) * Math.exp(-t * 60) + l * Math.exp(-t * 130) * 1.3 + (t > 0.035 ? (Math.sin(TAU * 520 * u) * 0.6 + l) * Math.exp(-u * 90) : 0)) * 0.7;
    });
  }
  function tear(sr) {
    const r = rng(66);
    let a = 0, b = 0;
    return make(sr, 0.12, (t) => {
      const k = 0.25 + 4 * t;
      a += k * (r() * 2 - 1 - a);
      b += 0.2 * (a - b);
      return (a - b) * (0.6 + 0.4 * Math.sign(Math.sin(TAU * 190 * t))) * Math.min(1, t * 200) * Math.min(1, (0.12 - t) * 60) * 0.8;
    });
  }

  // src/taps.ts
  var soft = (b) => b.map((x) => Math.tanh(x * 0.72));
  function tapSound(key, sr) {
    const [k, v] = key.split(":"), m = Number(v);
    if (k === "boin") return sum([boing(sr, m), 0.75], [pan(sr, m, 0.8), 0.85]);
    if (k === "joy") return sum([boing(sr, m), 0.5], [pan(sr, m, 0.9), 0.75], [brass(sr, m, 0.3), 0.4], [clap(sr, 3), 0.45]);
    if (k === "clang") return sum([clang(sr, m), 0.75], [timp(sr, m - 36), 0.65], [snare(sr), 0.5], [brass(sr, m - 12, 0.2), 0.45], [choir(sr, "o", 55, 50, 0.15), 0.42]);
    if (k === "hai") return sum([voice(sr, [{ v: "a", at: 0, d: 0.1, m: m - 12, h: 1 }, { v: "i", at: 0.1, d: 0.09, m: m - 12, to: m - 14 }], 1.12), 0.85], [vibe(sr, m + 12, 0.7), 0.6]);
    if (k === "fire") return soft(sum([whoosh(sr, 0.6), 0.85], [taiko(sr, true), 0.7], [cymbal(sr, 1), 0.4], [brass(sr, m, 0.5), 0.5], [brass(sr, m - 12, 0.5), 0.45], [brass(sr, m - 24, 0.45), 0.35], [gliss(sr, m), 0.75, Math.round(sr * 0.03)], [choir(sr, "a", m - 12, m - 12, 0.45, 0), 0.3]));
    if (k === "push") return soft(sum([boing(sr, m), 0.55], [marimba(sr, m), 0.85], [marimba(sr, m + 12), 0.4], [kick(sr), 0.55]));
    if (k === "jump") return soft(sum([gong(sr, m - 24, 0.7), 0.5], [taiko(sr, true), 0.65], [guitar(sr, m, 0.7, 3, 0.8), 1], [guitar(sr, m + 12, 0.6, 4, 0.9), 0.6], [boing(sr, m - 5), 0.35]));
    if (k === "pose") return soft(sum([brass(sr, m - 12, 0.34), 0.6], [brass(sr, m - 5, 0.34), 0.5], [brass(sr, m, 0.34), 0.5], [snare(sr), 0.6], [kick(sr), 0.7], [sparkle(sr, m), 0.8], [clang(sr, m + 12), 0.2]));
    if (k === "bet") return sum([kick(sr), 0.7], [chip(sr, m, 0.09), 0.8], [chip(sr, m + 7, 0.09), 0.8, Math.round(sr * 0.045)], [chip(sr, m + 12, 0.14), 0.8, Math.round(sr * 0.09)], [pop(sr, m), 0.6]);
    if (k === "lever") return soft(sum([clunk(sr), 1], [snare(sr, 8), 0.45], [chip(sr, m, 0.1), 0.6], [whoosh(sr, 0.35), 0.35]));
    if (k === "take") return sum([tear(sr), 0.8], [vibe(sr, m, 0.9), 0.9], [vibe(sr, m + 7, 0.9), 0.7, Math.round(sr * 0.05)], [clap(sr, 5), 0.4]);
    if (k === "stop") return soft(sum([clunk(sr), 0.7], [brass(sr, m, 0.36), 0.7], [brass(sr, m - 12, 0.36), 0.6], [marimba(sr, m), 0.7], [kick(sr), 0.7], [sparkle(sr, m), 0.6]));
    if (k === "slide" || k === "jack") {
      const up = k === "jack" ? [0, 4, 7] : [0, 5, 12], o = (i) => Math.round(sr * 0.05 * i), hits = [0, 1, 2].flatMap((i) => [[clunk(sr), 0.7, o(i)], [marimba(sr, m + up[i]), 0.8, o(i)], [chip(sr, m + up[i], i > 1 ? 0.3 : 0.07), 0.6, o(i)]]);
      return soft(sum(...hits, [brass(sr, m - 5, 0.3), 0.5, o(2)], [cymbal(sr, k === "jack" ? 2 : 0.6), 0.5, o(2)], ...k === "jack" ? [[gliss(sr, m), 0.8, o(2)], [gong(sr, 45, 2), 0.6, o(2)], [choir(sr, "a", m - 12, m - 12, 0.9, 0), 0.6, o(2)]] : []));
    }
    if (k === "pesi") return soft(sum([slap(sr), 1], [clap(sr, 7), 0.6], [marimba(sr, m), 0.9], [guitar(sr, m, 0.4, 5, 0.9), 0.6], [fall(sr, m + 5, m + 17, 0.1), 0.3], [kick(sr), 0.45]));
    if (k === "nose") return soft(sum([kick(sr), 0.8], [brass(sr, m, 0.3), 0.55], [brass(sr, m - 12, 0.3), 0.5], [sparkle(sr, m), 0.85], [chip(sr, m, 0.08), 0.5], [chip(sr, m + 12, 0.14), 0.45, Math.round(sr * 0.05)], [cymbal(sr, 0.5), 0.3]));
    if (k === "boss") return soft(sum([slap(sr), 1], [taiko(sr, true), 0.7], [gong(sr, 50, 2), 0.5], [cymbal(sr, 1.6), 0.45], [brass(sr, m, 0.6), 0.5], [brass(sr, m - 8, 0.6), 0.45], [gliss(sr, m), 0.7, Math.round(sr * 0.04)], [sparkle(sr, m), 0.8], [choir(sr, "a", m - 12, m - 12, 0.8, 0), 0.5, Math.round(sr * 0.05)]));
    throw new Error(key);
  }
  function missSound(kind, sr) {
    if (kind === "clang") return sum([agogo(sr, false), 0.9], [agogo(sr, true), 0.6, Math.round(sr * 0.07)], [agogo(sr, false), 0.5, Math.round(sr * 0.15)]);
    if (kind === "hai") return voice(sr, [{ v: "n", at: 0, d: 0.1, m: 50 }, { v: "a", at: 0.1, d: 0.25, m: 52, to: 64 }], 0.95);
    if (kind === "fire") return sum([fall(sr, 98, 108, 0.07), 1], [fall(sr, 100, 106, 0.08), 1, Math.round(sr * 0.12)]);
    if (kind === "take" || kind === "push") return sum([fall(sr, 84, 70, 0.3), 1], [tear(sr), 0.5]);
    if (kind === "jump") return sum([surdo(sr, true), 0.8], [boing(sr, 55), 0.7], [voice(sr, [{ v: "u", at: 0, d: 0.25, m: 52, to: 46 }], 0.9), 0.7, Math.round(sr * 0.04)]);
    if (kind === "pose") return sum([voice(sr, [{ v: "o", at: 0, d: 0.12, m: 64 }, { v: "o", at: 0.16, d: 0.2, m: 62, to: 58 }], 1.4), 0.9], [rim(sr), 0.7]);
    if (kind === "bet" || kind === "lever") return sum([chip(sr, 50, 0.12), 0.7], [chip(sr, 47, 0.2), 0.7, Math.round(sr * 0.12)]);
    if (kind === "slide" || kind === "stop" || kind === "jack") return sum(...[62, 58, 53].map((m, i) => [wah(sr, m, 0.2), 1.2, Math.round(sr * 0.13 * i)]));
    if (kind === "pesi" || kind === "boss") return sum([whoosh(sr, 0.25), 0.6], [voice(sr, [{ v: "e", at: 0, d: 0.12, m: 66 }, { v: "e", at: 0.13, d: 0.2, m: 70, to: 64 }], 1.35), 0.8, Math.round(sr * 0.05)]);
    if (kind === "nose") return sum([chip(sr, 52, 0.1), 0.6], [chip(sr, 47, 0.24), 0.6, Math.round(sr * 0.11)]);
    return sum([surdo(sr, false), 0.6], [voice(sr, [{ v: "u", at: 0, d: 0.3, m: 45, to: 52 }], 0.8), 0.7, Math.round(sr * 0.06)]);
  }

  // src/audio.ts
  var MARK = 0.1;
  function silentAudio() {
    const sr = 8e3, n = sr, b = new Uint8Array(44 + n), d = new DataView(b.buffer), w = (o, t) => {
      for (let i = 0; i < t.length; i++) b[o + i] = t.charCodeAt(i);
    };
    w(0, "RIFF");
    d.setUint32(4, 36 + n, true);
    w(8, "WAVEfmt ");
    d.setUint32(16, 16, true);
    d.setUint16(20, 1, true);
    d.setUint16(22, 1, true);
    d.setUint32(24, sr, true);
    d.setUint32(28, sr, true);
    d.setUint16(32, 1, true);
    d.setUint16(34, 8, true);
    w(36, "data");
    d.setUint32(40, n, true);
    b.fill(128, 44);
    const a = new Audio();
    a.src = URL.createObjectURL(new Blob([b], { type: "audio/wav" }));
    a.loop = true;
    a.preload = "auto";
    a.setAttribute("playsinline", "");
    a.setAttribute("x-webkit-airplay", "deny");
    a.title = "ハナリズム";
    return a;
  }
  var IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || navigator.userAgent.includes("Mac") && navigator.maxTouchPoints > 1;
  var wait = (ms) => new Promise((r) => setTimeout(r, ms));
  var Sound = class {
    constructor() {
      /** 電話の着信などで音が止められたとき */
      __publicField(this, "onCut", () => {
      });
      __publicField(this, "keep", null);
      __publicField(this, "ctx", null);
      __publicField(this, "raw", /* @__PURE__ */ new Map());
      __publicField(this, "clip", null);
      // 展開した曲は大きいので、今の1曲だけ持つ
      __publicField(this, "fx", /* @__PURE__ */ new Map());
      __publicField(this, "master");
      __publicField(this, "music", []);
      __publicField(this, "gap", -Infinity);
      __publicField(this, "last", 0);
      __publicField(this, "t0", 0);
    }
    // 拍0の時刻(AudioContextの秒)
    async load(f) {
      if (this.raw.has(f)) return;
      const r = await fetch(`audio/${f}.mp3?v=${define_VERSION_default[f]}`);
      if (!r.ok) throw new Error(`audio/${f}.mp3: ${r.status}`);
      this.raw.set(f, await r.arrayBuffer());
    }
    /** 必ず操作の中から呼ぶ */
    async open(ch2) {
      if (IOS) {
        this.keep ??= silentAudio();
        void this.keep.play().catch(() => {
        });
      }
      if (!this.ctx) {
        const nav = navigator;
        try {
          if (nav.audioSession) nav.audioSession.type = "playback";
        } catch {
        }
        const made = this.ctx = new AudioContext({ latencyHint: "interactive" });
        made.onstatechange = () => {
          if (made === this.ctx && made.state !== "running") this.onCut();
        };
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.8;
        this.master.connect(this.ctx.destination);
      }
      const ctx = this.ctx;
      void ctx.resume().catch(() => {
      });
      if (this.clip?.name !== ch2.audio) {
        this.clip = null;
        const buf = await ctx.decodeAudioData(this.raw.get(ch2.audio).slice(0));
        this.clip = { name: ch2.audio, clip: { buf, head: this.findHead(buf) } };
        const sr = ctx.sampleRate, put = (k, b) => {
          const a = ctx.createBuffer(1, b.length, sr);
          a.getChannelData(0).set(b);
          this.fx.set(k, a);
        };
        const keys = new Set(SETS.find((q) => q.chart.audio === ch2.audio).chart.notes.map((n) => n.snd));
        for (const k of keys) if (!this.fx.has(k)) put(k, tapSound(k, sr));
        for (const g of new Set([...keys].map((k) => k.split(":")[0]))) if (!this.fx.has(`miss:${g}`)) put(`miss:${g}`, missSound(g, sr));
        put("slap", slap(sr));
        put("clap", clap(sr));
        put("yay", sum([vibe(sr, 84, 0.7), 0.5], [vibe(sr, 91, 0.7), 0.45, Math.round(sr * 0.06)], [vibe(sr, 96, 0.8), 0.4, Math.round(sr * 0.12)]));
        put("click", pop(sr, 84));
      }
      const from2 = ctx.currentTime;
      for (let i = 0; i < 30 && !(ctx.state === "running" && ctx.currentTime > from2); i++) await wait(50);
      if (!(ctx.state === "running" && ctx.currentTime > from2)) {
        this.ctx = null;
        void ctx.close().catch(() => {
        });
        throw new Error("音の出口が開きませんでした");
      }
    }
    /** MP3は再生環境ごとに先頭の無音の長さが変わるため、目印の音から本編の頭を割り出す */
    findHead(b) {
      const d = b.getChannelData(0), n = Math.min(d.length, Math.floor(b.sampleRate * 0.09));
      let m = 0, at2 = 0;
      for (let i = 0; i < n; i++) if (Math.abs(d[i]) > m) {
        m = Math.abs(d[i]);
        at2 = i;
      }
      return Math.max(0, at2 / b.sampleRate - 44 / 44100 + MARK);
    }
    /** なめらかなAudioContextの現在時刻 */
    now(perf = performance.now()) {
      const c2 = this.ctx;
      if (c2.state !== "running") {
        this.gap = -Infinity;
        return this.last;
      }
      const p = performance.now() / 1e3, g = c2.currentTime - p;
      if (Math.abs(g - this.gap) > 0.08) this.gap = g;
      else this.gap += (g - this.gap) * (g > this.gap ? 0.2 : 0.01);
      this.last = perf / 1e3 + this.gap;
      return this.last;
    }
    /** 出力の遅れ。取れない環境は0(手動で合わせる) */
    latency() {
      const c2 = this.ctx;
      const l = c2.outputLatency || c2.baseLatency || 0;
      return l > 0 && l < 0.4 ? l : 0;
    }
    src(b, gain, at2 = 0, off = 0, rate = 1) {
      const c2 = this.ctx, s = c2.createBufferSource(), g = c2.createGain();
      s.buffer = b;
      s.playbackRate.value = rate;
      g.gain.value = gain;
      s.connect(g).connect(this.master);
      s.start(at2, off);
      return s;
    }
    /** 一時停止と再開。再開は操作の中から呼ぶ */
    suspend() {
      this.keep?.pause();
      void this.ctx?.suspend().catch(() => {
      });
    }
    async resume() {
      void this.keep?.play().catch(() => {
      });
      const c2 = this.ctx;
      if (!c2) return false;
      void c2.resume().catch(() => {
      });
      for (let i = 0; i < 30 && c2.state !== "running"; i++) await wait(50);
      return c2.state === "running";
    }
    hit(k, gain, rate = 1) {
      const b = this.fx.get(k);
      if (b) this.src(b, gain, 0, 0, rate);
    }
    /** 拍に合わせて「タタン」と手拍子と鈴 */
    cheer(beat) {
      const c2 = this.fx.get("clap"), v = this.fx.get("yay"), t = this.t0 + beat * BEAT;
      this.src(v, 0.34, t);
      for (const d of [0, 0.5]) this.src(c2, 0.42, t + d * BEAT);
    }
    click(at2) {
      this.src(this.fx.get("click"), 0.9, at2);
    }
    /** 本番は頭から。練習は、その遊びの4拍前から数えて、曲の途中へ入る */
    start(ch2) {
      this.stop();
      const c2 = this.ctx, at2 = c2.currentTime + 0.3, m = this.clip.clip;
      this.t0 = at2 - ch2.begin * BEAT;
      if (!ch2.lesson) {
        this.music.push(this.src(m.buf, 0.7, at2, m.head));
        return;
      }
      const from2 = ch2.begin + 4, s = this.src(m.buf, 0.7, this.t0 + from2 * BEAT, m.head + (from2 + LEAD) * BEAT);
      s.stop(this.t0 + ch2.end * BEAT);
      this.music.push(s);
      for (let i = 0; i < 4; i++) this.music.push(this.src(this.fx.get("click"), 0.7, this.t0 + (ch2.begin + i) * BEAT));
    }
    stop() {
      for (const s of this.music) try {
        s.stop();
      } catch {
      }
      this.music = [];
    }
  };

  // src/draw.ts
  var INK = "#2a2140";
  var clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
  var lerp = (a, b, t) => a + (b - a) * t;
  var mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  var ease = (x) => {
    x = clamp(x);
    return x * x * (3 - 2 * x);
  };
  var out = (x) => 1 - (1 - clamp(x)) ** 3;
  var spring = (t, f = 17, d = 7) => t <= 0 ? 0 : 1 - Math.exp(-d * t) * Math.cos(f * t);
  var jolt = (t, f = 20, d = 8) => t <= 0 ? 0 : Math.exp(-d * t) * Math.sin(f * t);
  function hex(a, b, t) {
    const n = (s, i) => parseInt(s.slice(i, i + 2), 16);
    t = clamp(t);
    return `rgb(${[1, 3, 5].map((i) => Math.round(lerp(n(a, i), n(b, i), t))).join(",")})`;
  }
  function shape(c2, fill3, w, path, ink = INK) {
    c2.beginPath();
    path();
    if (fill3) {
      c2.fillStyle = fill3;
      c2.fill();
    }
    if (w) {
      c2.lineWidth = w;
      c2.strokeStyle = ink;
      c2.lineJoin = "round";
      c2.lineCap = "round";
      c2.stroke();
    }
  }
  var oval = (c2, x, y, rx, ry, fill3, w = 7, rot = 0) => shape(c2, fill3, w, () => c2.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, 7));
  function joint(a, b, l1, l2, side) {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = clamp(Math.hypot(dx, dy), 1, l1 + l2 - 0.5);
    const k = (d * d + l1 * l1 - l2 * l2) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k));
    const ux = dx / Math.hypot(dx, dy || 1e-6), uy = dy / Math.hypot(dx, dy || 1e-6);
    return [a[0] + ux * k - uy * h * side, a[1] + uy * k + ux * h * side];
  }
  function limb(c2, a, j, b, w0, w1, fill3, shade = fill3) {
    const m = mix(a, b, 0.5), k = mix(m, j, 1.62), n = Math.max(26, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 9)), pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, p = mix(mix(a, k, t), mix(k, b, t), t), dx = lerp(k[0] - a[0], b[0] - k[0], t), dy = lerp(k[1] - a[1], b[1] - k[1], t), l = Math.hypot(dx, dy) || 1;
      pts.push([p[0], p[1], lerp(w0, w1, t) / 2, -dy / l, dx / l]);
    }
    const pass = (col, d, off) => {
      c2.fillStyle = col;
      c2.beginPath();
      for (const [x, y, r, nx, ny] of pts) {
        const q = Math.max(1, r * (1 - off) + d);
        c2.moveTo(x + nx * r * off + q, y + ny * r * off);
        c2.arc(x + nx * r * off, y + ny * r * off, q, 0, 7);
      }
      c2.fill();
    };
    pass(INK, 3.5, 0);
    pass(shade, -3.5, 0);
    if (shade !== fill3) pass(fill3, -3, 0.2);
  }
  function elbow(a, b, l1, l2, d) {
    return mix(joint(a, b, l1, l2, -d), joint(a, b, l1, l2, d), ease((a[1] + 40 - b[1]) / 90));
  }
  function hand(c2, p, rot, spread, flip, skin = "#f2b48a", s = 1) {
    c2.save();
    c2.translate(...p);
    c2.rotate(rot);
    c2.scale(s, s * flip);
    const fingers = [[-15, -0.5, 30], [-5, -0.16, 37], [6, 0.14, 36], [16, 0.45, 28]];
    const line = (w, col) => {
      c2.strokeStyle = col;
      c2.lineWidth = w;
      c2.lineCap = "round";
      for (const [y, a, l] of fingers) {
        const len = lerp(9, l, spread), an = a * spread;
        c2.beginPath();
        c2.moveTo(14, y);
        c2.quadraticCurveTo(20 + len * 0.5, y + Math.sin(an) * len * 0.3, 18 + Math.cos(an) * len, y + Math.sin(an) * len);
        c2.stroke();
      }
      c2.beginPath();
      c2.moveTo(4, -14);
      c2.quadraticCurveTo(10, -28, lerp(18, 16, spread), lerp(-22, -38, spread));
      c2.stroke();
    };
    line(25, INK);
    oval(c2, 6, 0, 23, 22, INK, 6);
    line(13, skin);
    oval(c2, 6, 0, 20, 19, skin, 0);
    c2.restore();
  }
  function petal(c2, L, W, ruffle, fill3, vein, w = 7, curl = 0) {
    c2.save();
    if (curl) c2.transform(1, curl, 0, 1, 0, 0);
    shape(c2, fill3, w, () => {
      c2.moveTo(0, -W * 0.13);
      c2.bezierCurveTo(L * 0.22, -W * 0.3, L * 0.35, -W * 0.66, L * 0.7, -W * 0.56);
      const n = 5;
      let px = L * 0.7, py = -W * 0.56;
      for (let i = 1; i <= n; i++) {
        const a = lerp(-1, 1, i / n), x = L * (0.7 + 0.27 * Math.cos(a * 1.45)), y = W * 0.56 * Math.sin(a * 1.5708), am = lerp(-1, 1, (i - 0.5) / n);
        const bump = 1.05 + ruffle * (i % 2 ? 0.13 : 0.05);
        c2.quadraticCurveTo(L * (0.7 + 0.3 * Math.cos(am * 1.4) * bump), W * 0.6 * Math.sin(am * 1.5708) * bump, x, y);
        px = x;
        py = y;
      }
      void px;
      void py;
      c2.bezierCurveTo(L * 0.35, W * 0.66, L * 0.22, W * 0.3, 0, W * 0.13);
      c2.closePath();
    });
    c2.strokeStyle = vein;
    c2.lineWidth = Math.max(2, w * 0.55);
    c2.lineCap = "round";
    for (const k of [-0.27, 0, 0.27]) {
      c2.beginPath();
      c2.moveTo(L * 0.3, W * k * 0.5);
      c2.quadraticCurveTo(L * 0.52, W * k, L * (k ? 0.68 : 0.78), W * k * 1.25);
      c2.stroke();
    }
    c2.restore();
  }

  // src/sim.ts
  var newSim = (chart) => ({ chart, judge: chart.notes.map(() => 0), at: chart.notes.map(() => Infinity), strays: [], whiff: /* @__PURE__ */ new Map(), last: -Infinity });
  var missAt = () => 0.15 / BEAT;
  function autoplay(s, beat) {
    for (const n of s.chart.notes) if (!s.judge[n.id] && beat >= n.tap) {
      s.judge[n.id] = 1;
      s.at[n.id] = n.tap;
    }
  }
  var hit = (s, n) => s.judge[n.id] === 1 || s.judge[n.id] === 2;
  var GOOD = 0.085;
  var OKAY = 0.15;
  var WHIFF = 0.3;
  var BOUNCE = 0.08;
  function tapAt(s, b) {
    const near = (ok) => s.chart.notes.filter((n2) => !n2.demo && ok(n2)).reduce((m, n2) => !m || Math.abs(b - n2.tap) < Math.abs(b - m.tap) ? n2 : m, void 0);
    const gap = (n2) => (b - n2.tap) * BEAT, bounce = (b - s.last) * BEAT < BOUNCE;
    const open = near((n2) => !s.judge[n2.id] && !s.whiff.has(n2.id));
    if (open && !bounce && Math.abs(gap(open)) <= OKAY) {
      const err = gap(open);
      s.judge[open.id] = Math.abs(err) <= GOOD ? 1 : 2;
      s.at[open.id] = b;
      s.last = b;
      return { kind: "hit", note: open, err };
    }
    if (s.chart.phrases.some((p) => p.cheer && p.calls.some((q) => Math.abs(q.b - b) * BEAT <= OKAY))) return { kind: "along" };
    if (s.chart.notes.some((q) => q.demo && Math.abs(gap(q)) <= OKAY)) return { kind: "along" };
    const n = near(() => true);
    if (!n || Math.abs(gap(n)) > WHIFF || s.judge[n.id] === 1 || s.judge[n.id] === 2 || s.whiff.has(n.id)) return { kind: "none" };
    s.whiff.set(n.id, b);
    s.strays.push(b);
    return { kind: "whiff" };
  }
  var score = (s) => s.judge.reduce((k, j) => k + (j === 1 ? 1 : j === 2 ? 0.6 : 0), 0) / s.chart.notes.length;
  var points = (good, okay) => good * 10 + okay * 5;

  // src/second.ts
  var TAU2 = Math.PI * 2;
  var FONT = 'HanaPop, "Hiragino Maru Gothic ProN", sans-serif';
  var text = (c2, s, x, y, size, col = INK, edge = 0, ec = INK) => {
    c2.font = `${size}px ${FONT}`;
    c2.textAlign = "center";
    c2.textBaseline = "middle";
    if (edge) {
      c2.lineJoin = "round";
      c2.lineWidth = edge;
      c2.strokeStyle = ec;
      c2.strokeText(s, x, y);
    }
    c2.fillStyle = col;
    c2.fillText(s, x, y);
  };
  var fill = (c2, v, col) => {
    c2.fillStyle = col;
    c2.fillRect(v.x0 - 5, v.y0 - 5, v.x1 - v.x0 + 10, v.y1 - v.y0 + 10);
  };
  var rays = (c2, v, x, y, rot, col, n = 16) => {
    const R = Math.hypot(v.x1 - v.x0, v.y1 - v.y0);
    c2.fillStyle = col;
    c2.beginPath();
    for (let i = 0; i < n; i++) {
      const a = rot + i / n * TAU2, d = Math.PI / n / 2;
      c2.moveTo(x, y);
      c2.lineTo(x + Math.cos(a - d) * R, y + Math.sin(a - d) * R);
      c2.lineTo(x + Math.cos(a + d) * R, y + Math.sin(a + d) * R);
    }
    c2.fill();
  };
  var star = (c2, x, y, r, col, rot = 0, w = 6) => shape(c2, col, w, () => {
    for (let j = 0; j < 10; j++) {
      const q = rot + j * TAU2 / 10 - Math.PI / 2, m = j & 1 ? r * 0.45 : r;
      c2.lineTo(x + Math.cos(q) * m, y + Math.sin(q) * m);
    }
    c2.closePath();
  });
  function act(t, tap, demo = false) {
    const n = demo ? void 0 : t.s.chart.notes.find((q) => Math.abs(q.tap - tap) < 0.01);
    if (!n) return t.b >= tap ? { tap, at: tap, ok: true, good: true, dead: Infinity } : { tap, at: Infinity, ok: false, good: false, dead: Infinity };
    const h = hit(t.s, n) && t.s.at[n.id] <= t.b;
    return { tap, n, at: h ? t.s.at[n.id] : Infinity, ok: h, good: t.s.judge[n.id] === 1, dead: h ? Infinity : Math.min(t.s.whiff.get(n.id) ?? Infinity, tap + missAt()) };
  }
  var soon = (t, a, w = 0.6) => a.ok || t.b > a.dead ? 0 : clamp(1 - (a.tap - t.b) / w);
  var dip = (d, w = 0.45) => d < 0 || d > w ? 0 : out(d / 0.08) * (1 - ease((d - 0.12) / (w - 0.12)));
  var JK = "#fffaf0";
  var JKS = "#dcd6cf";
  var PT = "#5f7f4c";
  var PTS = "#48643a";
  var GL = "#33507c";
  function bboy(c2, b, pose, crouch, open, r = 0) {
    const s2 = sway(b), h = crouch * 46, hip = [0, -118 + h], sh = [0, -236 + h * 1.2];
    c2.save();
    if (r) {
      c2.translate(0, -170);
      c2.rotate(r);
      c2.translate(0, 170);
    }
    const FT = [[[-50, 0], [50, 0]], [[-46, -56], [46, -56]], [[-128, -22], [128, -22]], [[-132, -44], [112, -6]], [[-46, 0], [50, 0]], [[-46, 0], [50, 0]]], [fa, fb] = FT[pose];
    for (const [d, f] of [[-1, fa], [1, fb]]) {
      const a = [hip[0] + d * 28, hip[1]];
      limb(c2, a, joint(a, f, 72, 72, -d), [f[0], f[1] - 22], 66, 56, PT, PTS);
      at(c2, f[0], f[1], 1, pose > 1 ? d * -0.4 : 0, () => {
        shape(c2, "#fffaf0", 8, () => {
          c2.moveTo(-34 * d, 8);
          c2.quadraticCurveTo(-40 * d, -38, 0, -40);
          c2.quadraticCurveTo(54 * d, -34, 52 * d, 8);
          c2.closePath();
        });
        shape(c2, null, 7, () => {
          c2.moveTo(-34 * d, 2);
          c2.lineTo(50 * d, 2);
        }, "#d99a5b");
      });
    }
    shape(c2, JK, 9, () => {
      c2.moveTo(-66, hip[1] + 14);
      c2.quadraticCurveTo(-84, sh[1] + 40, -52, sh[1] - 4);
      c2.lineTo(52, sh[1] - 4);
      c2.quadraticCurveTo(84, sh[1] + 40, 66, hip[1] + 14);
      c2.closePath();
    });
    shape(c2, "#e8a13c", 6, () => poly(c2, [[-18, sh[1]], [18, sh[1]], [24, hip[1] + 12], [-24, hip[1] + 12]]));
    shape(c2, "#fff", 0, () => poly(c2, [[-12, sh[1]], [12, sh[1]], [17, hip[1] + 9], [-17, hip[1] + 9]]));
    oval(c2, -44, sh[1] + 44, 11, 11, "#ef3b36", 4);
    const HD = [[[-104, -160 + 12 * s2], [104, -160 - 12 * s2]], [[-84, -110], [84, -110]], [[-154, -290], [154, -290]], [[-150, -176], [138, -300]], [[-100, -150], [150, -300]], [[-92, -120], [172, -178]]];
    for (const [d, p0] of [[-1, HD[pose][0]], [1, HD[pose][1]]]) {
      const a = [d * 56, sh[1] + 16], p = [p0[0], p0[1] + h];
      limb(c2, a, elbow(a, p, 70, 70, d), p, 52, 40, JK, JKS);
      hand(c2, p, d < 0 ? Math.PI + (pose > 1 ? 0.6 : -0.5) : pose > 1 ? -0.6 : 0.5, pose > 1 ? 1 : 0.2, d, GL, 0.85);
    }
    at(c2, 0, sh[1] - 86, 0.62, 0.07 * s2, () => flowerHead(c2, 1, b, open));
    c2.restore();
  }
  var GOLD = "#f6b92c";
  var GOLDS = "#e08f1c";
  var BELLY = "#ffe9a0";
  var MANE = "#ef5a2c";
  function dragonBody(c2, pts, w, b, legs = [0.3, 0.72]) {
    const n = pts.length - 1, nor = pts.map((p2, i) => {
      const a2 = pts[Math.max(0, i - 1)], q2 = pts[Math.min(n, i + 1)], l = Math.hypot(q2[0] - a2[0], q2[1] - a2[1]) || 1;
      return [(q2[1] - a2[1]) / l, -(q2[0] - a2[0]) / l];
    });
    const line = (col, k, d) => {
      c2.strokeStyle = col;
      c2.lineCap = "round";
      c2.lineJoin = "round";
      for (let i = 0; i < n; i++) {
        const r = w(i / n);
        c2.lineWidth = Math.max(1, r * k);
        c2.beginPath();
        c2.moveTo(pts[i][0] + nor[i][0] * r * d, pts[i][1] + nor[i][1] * r * d);
        c2.lineTo(pts[i + 1][0] + nor[i + 1][0] * r * d, pts[i + 1][1] + nor[i + 1][1] * r * d);
        c2.stroke();
      }
    };
    for (const u of legs) {
      const i = Math.round(u * n), p2 = pts[i], q2 = nor[i], r = w(u);
      for (const d of [-0.5, 0.6]) {
        const k = Math.sin(b * 6 + u * 9 + d * 5) * 14, a2 = [p2[0] - q2[0] * r * 0.3 + q2[1] * r * d, p2[1] - q2[1] * r * 0.3 - q2[0] * r * d], e = [a2[0] - q2[0] * r * 0.95 + k, a2[1] - q2[1] * r * 0.95 + 8];
        shape(c2, null, r * 0.42 + 9, () => {
          c2.moveTo(...a2);
          c2.lineTo(...e);
        });
        shape(c2, null, r * 0.42 - 8, () => {
          c2.moveTo(...a2);
          c2.lineTo(...e);
        }, GOLDS);
        for (const m of [-1, 0, 1]) oval(c2, e[0] + m * r * 0.17, e[1] + r * 0.14, r * 0.1, r * 0.16, "#fffaf0", 4);
      }
    }
    shape(c2, MANE, 6, () => {
      for (let i = 2; i < n - 1; i += 2) {
        const p2 = pts[i], q2 = nor[i], r = w(i / n), z = pts[i + 2] ?? pts[n], a2 = pts[i - 2] ?? pts[0];
        c2.moveTo(p2[0] + q2[0] * r * 0.3 + (a2[0] - p2[0]) * 0.55, p2[1] + q2[1] * r * 0.3 + (a2[1] - p2[1]) * 0.55);
        c2.lineTo(p2[0] + q2[0] * r * 0.95 + (a2[0] - p2[0]) * 0.4, p2[1] + q2[1] * r * 0.95 + (a2[1] - p2[1]) * 0.4);
        c2.lineTo(p2[0] + q2[0] * r * 0.3 + (z[0] - p2[0]) * 0.55, p2[1] + q2[1] * r * 0.3 + (z[1] - p2[1]) * 0.55);
      }
    });
    c2.save();
    c2.strokeStyle = INK;
    c2.lineCap = "round";
    for (let i = 0; i < n; i++) {
      c2.lineWidth = w(i / n) + 17;
      c2.beginPath();
      c2.moveTo(...pts[i]);
      c2.lineTo(...pts[i + 1]);
      c2.stroke();
    }
    c2.restore();
    line(GOLDS, 1, 0);
    line(GOLD, 0.82, 0.08);
    line(BELLY, 0.34, -0.3);
    c2.strokeStyle = GOLDS;
    c2.lineWidth = 5;
    for (let i = 2; i < n - 1; i++) {
      const p2 = pts[i], q2 = nor[i], r = w(i / n), a2 = Math.atan2(-q2[0], q2[1]);
      c2.beginPath();
      c2.arc(p2[0] + q2[0] * r * (i & 1 ? 0.3 : 0.1), p2[1] + q2[1] * r * (i & 1 ? 0.3 : 0.1), r * 0.15, a2 - 1.3, a2 + 1.3);
      c2.stroke();
      c2.beginPath();
      c2.moveTo(p2[0] - q2[0] * r * 0.18, p2[1] - q2[1] * r * 0.18);
      c2.lineTo(p2[0] - q2[0] * r * 0.45, p2[1] - q2[1] * r * 0.45);
      c2.stroke();
    }
    const p = pts[0], q = pts[2], a = Math.atan2(p[1] - q[1], p[0] - q[0]);
    at(c2, p[0], p[1], w(0) / 40, a + 0.15 * Math.sin(b * 5), () => shape(c2, MANE, 8, () => {
      c2.moveTo(-14, -20);
      c2.bezierCurveTo(30, -56, 70, -50, 120, -66);
      c2.bezierCurveTo(96, -34, 110, -22, 140, -10);
      c2.bezierCurveTo(108, -2, 104, 14, 118, 40);
      c2.bezierCurveTo(70, 26, 30, 48, -14, 20);
      c2.closePath();
    }));
  }
  function dragonHead(c2, b, jaw, dizzy = 0, shut = 0) {
    for (let i = 0; i < 11; i++) {
      const a = -Math.PI * 1.08 + i * Math.PI * 1.16 / 10 + 0.05 * sway(b + i);
      at(c2, Math.cos(a) * 62, Math.sin(a) * 56 + 6, 1, a, () => shape(c2, i & 1 ? MANE : "#ff7b3a", 7, () => {
        c2.moveTo(0, -30);
        c2.quadraticCurveTo(54, -22, 84, 6 * sway(b + i));
        c2.quadraticCurveTo(44, 22, 0, 30);
        c2.closePath();
      }));
    }
    for (const d of [-1, 1]) {
      shape(c2, null, 30, () => {
        c2.moveTo(d * 34, -70);
        c2.quadraticCurveTo(d * 50, -130, d * 104, -158);
        c2.moveTo(d * 54, -120);
        c2.lineTo(d * 48, -166);
      });
      shape(c2, null, 16, () => {
        c2.moveTo(d * 34, -70);
        c2.quadraticCurveTo(d * 50, -130, d * 104, -158);
        c2.moveTo(d * 54, -120);
        c2.lineTo(d * 48, -166);
      }, "#fff0bd");
    }
    const j = jaw * 34;
    shape(c2, "#8d2338", 8, () => {
      c2.moveTo(-48, 50);
      c2.quadraticCurveTo(-46, 98 + j, 0, 104 + j);
      c2.quadraticCurveTo(46, 98 + j, 48, 50);
      c2.closePath();
    });
    if (jaw > 0.1) oval(c2, 0, 84 + j * 0.7, 26, 12 + j * 0.2, "#ff8a80", 0);
    shape(c2, MANE, 7, () => {
      c2.moveTo(-26, 98 + j);
      c2.lineTo(0, 142 + j);
      c2.lineTo(26, 98 + j);
      c2.quadraticCurveTo(0, 108 + j, -26, 98 + j);
    });
    shape(c2, GOLD, 9, () => {
      c2.moveTo(-74, -34);
      c2.bezierCurveTo(-72, -96, 72, -96, 74, -34);
      c2.bezierCurveTo(78, 0, 60, 14, 66, 38);
      c2.bezierCurveTo(70, 74, 30, 70, 0, 66);
      c2.bezierCurveTo(-30, 70, -70, 74, -66, 38);
      c2.bezierCurveTo(-60, 14, -78, 0, -74, -34);
    });
    for (const d of [-1, 1]) {
      shape(c2, "#fffaf0", 5, () => poly(c2, [[d * 44, 60], [d * 24, 64], [d * 35, 84]]));
      oval(c2, d * 21, 30, 17, 14, "#ffd45e", 6);
      oval(c2, d * 20, 31, 6, 5, INK, 0);
      if (shut > 0.5) shape(c2, null, 8, () => {
        c2.moveTo(d * 16, -26);
        c2.quadraticCurveTo(d * 36, -12, d * 56, -28);
      });
      else {
        oval(c2, d * 36, -26, 22, 24, "#fffaf0", 7);
        if (dizzy > 0.5) shape(c2, null, 5, () => {
          for (let i = 0; i < 16; i++) {
            const g = i * 0.7 + b * 5, r = 2 + i;
            c2.lineTo(d * 36 + Math.cos(g) * r, -26 + Math.sin(g) * r);
          }
        });
        else oval(c2, d * 30, -24, 8, 10, INK, 0);
      }
      shape(c2, MANE, 6, () => {
        c2.moveTo(d * 10, -48);
        c2.quadraticCurveTo(d * 40, -78, d * 74, -56);
        c2.quadraticCurveTo(d * 42, -58, d * 14, -36);
        c2.closePath();
      });
      shape(c2, null, 14, () => {
        c2.moveTo(d * 52, 40);
        c2.bezierCurveTo(d * 100, 30, d * 116, 70, d * 150, 44 + 16 * sway(b));
      });
      shape(c2, null, 6, () => {
        c2.moveTo(d * 52, 40);
        c2.bezierCurveTo(d * 100, 30, d * 116, 70, d * 150, 44 + 16 * sway(b));
      }, "#ffd45e");
    }
  }
  function arm(c2, bend, w0, w1, col, shade) {
    const side = (d, k) => [[d * w1 / 2 * k, 40], [bend + d * w0 / 2 * k, 1200]], path = (k, off = 0) => {
      const [a, b] = side(-1, k), [e, f] = side(1, k);
      c2.moveTo(a[0] + off, a[1]);
      c2.quadraticCurveTo(a[0] + off - 4, 500, b[0] + off, b[1]);
      c2.lineTo(f[0] + off, f[1]);
      c2.quadraticCurveTo(e[0] + off + 4, 500, e[0] + off, e[1]);
      c2.closePath();
    };
    shape(c2, col, 9, () => path(1));
    shape(c2, shade, 0, () => path(0.24, -w1 * 0.3));
  }
  function reach(c2, bird, grab) {
    if (bird) {
      shape(c2, "#b8c0d6", 9, () => {
        c2.moveTo(-56, 1100);
        c2.bezierCurveTo(-80, 200, -76, 60, -40, -40);
        c2.quadraticCurveTo(-28, -72, -14, -40);
        c2.quadraticCurveTo(0, -90 + grab * 30, 14, -40);
        c2.quadraticCurveTo(30, -70, 42, -30);
        c2.bezierCurveTo(78, 60, 80, 200, 56, 1100);
        c2.closePath();
      });
      shape(c2, "#56607f", 9, () => c2.rect(-70, 210, 140, 900));
      return;
    }
    arm(c2, 0, 150, 92, JK, JKS);
    shape(c2, JK, 8, () => c2.roundRect(-54, 40, 108, 44, 16));
    hand(c2, [0, 0], -Math.PI / 2, 1 - grab, 1, GL, 1.9);
  }
  function guest(c2, bird, x, y, s, i, p, a, sp, tilt, joy, lampMan = false) {
    const cloth = lampMan ? "#34324a" : bird ? "#56607f" : JK, shade = lampMan ? "#24223a" : bird ? "#434b66" : JKS, X = (q) => [x + q[0] * s, y + q[1] * s];
    at(c2, x, y, s, 0, () => {
      shape(c2, cloth, 10, () => {
        c2.moveTo(-62, 98);
        c2.bezierCurveTo(-190, 112, -196, 210, -200, 420);
        c2.lineTo(-216, 1100);
        c2.lineTo(216, 1100);
        c2.lineTo(200, 420);
        c2.bezierCurveTo(196, 210, 190, 112, 62, 98);
        c2.closePath();
      });
      shape(c2, shade, 0, () => {
        c2.moveTo(196, 420);
        c2.lineTo(211, 1094);
        c2.lineTo(120, 1094);
        c2.quadraticCurveTo(170, 600, 150, 190);
        c2.quadraticCurveTo(192, 260, 196, 420);
      });
      shape(c2, null, 7, () => {
        c2.moveTo(0, bird || lampMan ? 420 : 130);
        c2.lineTo(0, 1100);
      }, shade);
      if (!bird && !lampMan) shape(c2, null, 9, () => {
        c2.moveTo(-150, 330);
        c2.quadraticCurveTo(0, 356, 150, 330);
      }, "#e8a13c");
    });
    const sh = X([-128, 190]), dx = p[0] - sh[0], dy = p[1] - sh[1], L = Math.hypot(dx, dy) || 1, bend = 46 * clamp(1.6 - L / 420);
    limb(c2, sh, [sh[0] + dx / 2 - dy / L * -bend, sh[1] + dy / 2 + dx / L * -bend], p, 104 * s, 74 * s, cloth, shade);
    if (bird) at(c2, p[0], p[1], 0.95, a + Math.PI / 2, () => {
      const g = 1 - sp;
      shape(c2, ["#b8c0d6", "#cfd6e6", "#a4aeca"][i % 3], 9, () => {
        c2.moveTo(-42, 34);
        c2.bezierCurveTo(-58, 0, -56, -40, -36, -72);
        c2.quadraticCurveTo(-26, -100 + g * 24, -13, -74);
        c2.quadraticCurveTo(0, -124 + g * 40, 13, -74);
        c2.quadraticCurveTo(28, -100 + g * 24, 38, -66);
        c2.bezierCurveTo(56, -36, 56, 0, 42, 34);
        c2.closePath();
      });
      shape(c2, cloth, 8, () => c2.roundRect(-48, 18, 96, 34, 12));
    });
    else {
      at(c2, p[0], p[1], 1, a + Math.PI / 2, () => shape(c2, lampMan ? "#fffaf0" : JK, 8, () => c2.roundRect(-46, 22, 92, 36, 14)));
      hand(c2, p, a, sp, 1, lampMan ? "#6a6690" : GL, 1.8);
    }
    at(c2, x, y, s, tilt, () => {
      if (bird) {
        shape(c2, "#6cc2a8", 9, () => c2.ellipse(0, 96, 74, 26, 0, 0, 7));
        oval(c2, 0, 0, 108, 108, ["#b8c0d6", "#cfd6e6", "#a4aeca"][i % 3], 10);
        shape(c2, null, 9, () => {
          c2.moveTo(-20, -106);
          c2.quadraticCurveTo(-14, -146, 14, -150);
          c2.moveTo(6, -108);
          c2.quadraticCurveTo(16, -134, 40, -134);
        });
        return;
      }
      if (lampMan) {
        shape(c2, "#fffaf0", 8, () => c2.roundRect(-58, 66, 116, 44, 18));
        at(c2, 0, 82, 1.9, 0, () => stamen(c2, i * 0.37, 0.15 + 0.6 * joy, 0));
        return;
      }
      flowerHead(c2, 0.92, i * 0.37, joy * 0.7);
    });
  }
  var NUMS = ["001", "007", "077", "002", "777", "003", "010", "111"];
  var BAD = ["998", "864", "999", "731"];
  function lot(c2, v, t) {
    const b = t.b, ds = t.s.chart.draws.filter((q) => q.press >= b - t.lb - 0.1 && q.press < b - t.lb + 41), swap = (i) => i > 0 && ds[i] ? Math.min(0.42, (ds[i].press - ds[i - 1].take) * 0.45) : 0.42, i0 = Math.max(0, ds.findIndex((q, i) => b < (ds[i + 1]?.press ?? Infinity) - swap(i + 1))), d = ds[i0], pr = act(t, d.press, d.demo), tk = act(t, d.take, d.demo);
    const g = c2.createLinearGradient(0, v.y0, 0, 760);
    g.addColorStop(0, "#8fd8f2");
    g.addColorStop(1, "#fff1c9");
    c2.fillStyle = g;
    c2.fillRect(v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0);
    rays(c2, v, 450, 430, b * 0.05, "rgba(255,255,255,.35)", 14);
    for (let x = Math.floor(v.x0 / 300) * 300 - 150; x < v.x1; x += 300) {
      shape(c2, "#d8ecee", 8, () => c2.rect(x + 20, 120, 260, 620));
      shape(c2, null, 12, () => {
        c2.moveTo(x + 60, 330);
        c2.lineTo(x + 130, 200);
        c2.moveTo(x + 90, 380);
        c2.lineTo(x + 180, 220);
      }, "#fff");
    }
    shape(c2, "#ef3b36", 9, () => c2.rect(v.x0 - 20, 40, v.x1 - v.x0 + 40, 96));
    for (let x = Math.floor(v.x0 / 90) * 90, i = 0; x < v.x1; x += 90, i++) shape(c2, i & 1 ? "#fffaf0" : "#ef3b36", 8, () => {
      c2.moveTo(x, 130);
      c2.lineTo(x + 90, 130);
      c2.lineTo(x + 90, 172);
      c2.arc(x + 45, 172, 45, 0, Math.PI);
      c2.closePath();
    });
    c2.fillStyle = "#e8c79a";
    c2.fillRect(v.x0, 740, v.x1 - v.x0, v.y1 - 740);
    c2.strokeStyle = "#d6ae7c";
    c2.lineWidth = 6;
    for (let y = 800; y < v.y1; y += 90) {
      c2.beginPath();
      c2.moveTo(v.x0, y);
      c2.lineTo(v.x1, y);
      c2.stroke();
    }
    for (let x = -14; x < 24; x++) {
      c2.beginPath();
      c2.moveTo(450 + (x * 150 - 450) * 0.7, 740);
      c2.lineTo(450 + (x * 150 - 450) * 1.5, v.y1);
      c2.stroke();
    }
    shape(c2, null, 9, () => {
      c2.moveTo(v.x0, 742);
      c2.lineTo(v.x1, 742);
    });
    const zo = t.s.chart.marks.filter((m) => m.kind === "dozo" && m.beat <= b).pop(), zd = zo ? b - zo.beat : 9, z = zd < 0.9 ? out(zd / 0.16) * (1 - ease((zd - 0.5) / 0.3)) : 0, joy = tk.ok ? dip(b - tk.at, 0.9) : 0;
    at(c2, 520, 700 - 5 * beatPulse(b) - joy * 26, 1.5, 0, () => {
      shape(c2, "#e23d3d", 8, () => {
        c2.moveTo(-92, 40);
        c2.bezierCurveTo(-104, -90, -70, -146, 0, -146);
        c2.bezierCurveTo(70, -146, 104, -90, 92, 40);
        c2.closePath();
      });
      shape(c2, "#fffaf0", 6, () => poly(c2, [[-26, -140], [26, -140], [0, -84]]));
      for (const y of [-60, -20]) oval(c2, 0, y, 8, 8, "#ffd84f", 4);
      at(c2, 0, -200, 1, 0.1 * Math.sin(b * Math.PI / 2) - z * 0.12, () => {
        oval(c2, 0, 0, 62, 62, "#cfd6e6", 8);
        shape(c2, "#e23d3d", 7, () => {
          c2.arc(0, -14, 62, Math.PI, 0);
          c2.quadraticCurveTo(0, -34, -62, -14);
        });
        shape(c2, "#b92c2c", 7, () => {
          c2.moveTo(-62, -14);
          c2.quadraticCurveTo(-110, -14, -104, 6);
          c2.quadraticCurveTo(-60, -10, 0, -26);
          c2.closePath();
        });
        const e = joy > 0.2 || z > 0.4;
        for (const q of [-1, 1]) if (e) shape(c2, null, 7, () => {
          c2.moveTo(q * 24 - 13, 6);
          c2.quadraticCurveTo(q * 24, -10, q * 24 + 13, 6);
        });
        else {
          oval(c2, q * 24, 2, 14, 15, "#fff", 5);
          oval(c2, q * 24 - 5, 5, 6, 8, INK, 0);
        }
        shape(c2, "#f6ad4a", 6, () => poly(c2, [[-15, 20], [15, 20], [0, 42]]));
        if (z > 0.2) shape(c2, "#8d2338", 5, () => c2.ellipse(0, 47, 11, 11 * z, 0, 0, 7));
      });
      const p = [lerp(-84, -188, z), lerp(-10, -46, z)];
      limb(c2, [-78, -100], elbow([-78, -100], p, 80, 80, -1), p, 54, 44, "#e23d3d", "#b92c2c");
      hand(c2, p, Math.PI + 0.35 * z - 0.2, z, -1, "#cfd6e6", 1);
      limb(c2, [78, -100], [120, -40], [92, 10], 54, 44, "#e23d3d", "#b92c2c");
    });
    if (zd < 0.9) bubble(c2, 716, 350, "どうぞ", spring(zd * BEAT, 26, 9) * (1 - ease((zd - 0.6) / 0.3)), 0.05, [-84, 60]);
    for (const x of [130, 790]) {
      shape(c2, null, 40, () => {
        c2.moveTo(x, 760);
        c2.lineTo(x, 1240);
      });
      shape(c2, null, 24, () => {
        c2.moveTo(x, 760);
        c2.lineTo(x, 1240);
      }, "#c3cad8");
    }
    shape(c2, "#4a4d66", 9, () => c2.roundRect(90, 1130, 740, 46, 18));
    shape(c2, "#4a4d66", 9, () => c2.roundRect(70, 880, 780, 70, 24));
    shape(c2, "#5d6180", 9, () => {
      c2.moveTo(130, 730);
      c2.lineTo(790, 730);
      c2.lineTo(850, 890);
      c2.lineTo(70, 890);
      c2.closePath();
    });
    const spinning = b >= pr.at && b < tk.at && b < tk.dead, digits = tk.ok || b <= tk.dead ? NUMS[i0 % 8] : BAD[i0 % 4], stopAt = (k) => k < 2 ? d.press + (d.take - d.press) * (k + 1) / 3 : 1e9, fixed = (k) => tk.ok || b > tk.dead || pr.ok && b >= stopAt(k), shown3 = b - (tk.ok ? tk.at : tk.dead);
    shape(c2, "#2f3350", 10, () => c2.roundRect(430, 520, 380, 270, 26));
    shape(c2, tk.ok ? "#ffc629" : "#3f8cf0", 7, () => c2.roundRect(454, 544, 332, 222, 14));
    if (tk.ok) {
      c2.save();
      c2.beginPath();
      c2.roundRect(454, 544, 332, 222, 14);
      c2.clip();
      c2.fillStyle = "#ffe98a";
      for (let i = 0; i < 12; i++) {
        const a = i * TAU2 / 12 + b * 0.5;
        c2.beginPath();
        c2.moveTo(620, 655);
        c2.arc(620, 655, 300, a, a + 0.26);
        c2.fill();
      }
      c2.restore();
    }
    for (let k = 0; k < 3; k++) {
      const x = 474 + k * 100, hop = tk.ok ? -26 * dip(shown3 - k * 0.08, 0.5) : fixed(k) && !(b > tk.dead) ? -18 * dip(b - stopAt(k), 0.3) : 0;
      shape(c2, fixed(k) && !tk.ok && b <= tk.dead ? "#ffe98a" : "#fffaf0", 7, () => c2.roundRect(x, 586 + hop, 92, 136, 12));
      c2.save();
      c2.beginPath();
      c2.roundRect(x + 4, 590 + hop, 84, 128, 10);
      c2.clip();
      if (fixed(k)) text(c2, digits[k], x + 46, 660 + hop, 104, tk.ok ? "#ef3b36" : "#5b6e9c");
      else if (spinning || pr.ok) {
        const q = (b * 9 + k * 3.3) % 10;
        for (const j of [-1, 0, 1]) text(c2, String((Math.floor(q) + j + 20) % 10), x + 46, 660 + (q % 1 - j) * -120, 104, "#7d86a8");
      } else text(c2, "−", x + 46, 660, 90, "#b9bfd2");
      c2.restore();
    }
    const len = d.take - d.press, run = pr.at < 99999 ? clamp((b - pr.at) / Math.max(0.2, d.take - pr.at)) : 0, step = Math.floor(run * len * 2 + 0.02), tick2 = pr.ok && run < 1 ? 1 - (b - d.press) * 2 % 1 : 0, gone = tk.ok;
    const paper = (x, y, h, r, s = 1) => at(c2, x, y, s, r, () => {
      shape(c2, "#fffdf6", 7, () => {
        c2.moveTo(-66, 0);
        c2.lineTo(-66, -h);
        for (let i = 0; i < 6; i++) c2.lineTo(-66 + (i + 0.5) * 22, -h - (i & 1 ? 0 : 9));
        c2.lineTo(66, -h);
        c2.lineTo(66, 0);
        c2.closePath();
      });
    });
    if (pr.ok && !gone) {
      const h = Math.min(230, (step + 1) / (len * 2) * 210), droop = b > tk.dead ? ease((b - tk.dead) / 0.4) : 0;
      paper(240, 610 + jolt(tick2 * 0.2, 30, 3) * 4, h, droop * 1.2 + 0.03 * Math.sin(b * 25) * (run < 1 ? 1 : 0));
      if (run > 0.75 && !droop) impact(c2, 240, 610 - h, (run - 0.75) * 0.4, "#ffe45c", 60, 8);
    }
    const sh = pr.ok && run < 1 ? 4 * Math.sin(b * 60) : 0;
    shape(c2, "#fffaf0", 10, () => c2.roundRect(130 + sh, 604, 220, 190, 20));
    shape(c2, INK, 0, () => c2.roundRect(152 + sh, 616, 176, 26, 13));
    for (let i = 0; i < 6; i++) oval(c2, 172 + i * 27 + sh, 629, 8, 8, pr.ok && !gone && i / 6 < run ? "#4fd0ff" : "#3a4a78", 0);
    at(c2, 240 + sh, 716, 0.5, 0.06 * sway(b), () => flowerHead(c2, 1, b, joy));
    shape(c2, null, 8, () => {
      c2.moveTo(196, 794);
      c2.bezierCurveTo(196, 830, 330, 800, 330, 850);
    });
    const push = pr.ok ? dip(b - pr.at, 0.4) : 0, s0 = soon(t, pr, 0.9);
    shape(c2, "#3a3d56", 9, () => c2.roundRect(246, 838, 168, 72, 16));
    oval(c2, 330, 842, 62, 24, "#22253c", 8);
    shape(c2, hex("#2f7bff", "#8fd8ff", s0 * beatPulse(b * 2)), 8, () => {
      const h = 40 + 16 * s0 - 36 * push;
      c2.moveTo(278, 842);
      c2.lineTo(278, 842 - h);
      c2.quadraticCurveTo(330, 804 - h, 382, 842 - h);
      c2.lineTo(382, 842);
      c2.quadraticCurveTo(330, 866, 278, 842);
    });
    if (pr.ok) impact(c2, 330, 800, (b - pr.at) * BEAT, "#fffaf0", 100, 10);
    const gap = (j) => j > 0 ? ds[j].press - ds[j - 1].take : 2, stepIn = (j) => {
      const w = Math.min(0.9, gap(j) * 0.7);
      return ease((b - ds[j].press + w) / (w * 0.7));
    }, n = ds.length;
    for (let j = Math.max(0, i0 - 4); j <= Math.min(n - 1, i0 + 2); j++) {
      const q = ds[j], P1 = act(t, q.press, q.demo), T1 = act(t, q.take, q.demo), into = stepIn(j), wait2 = j ? stepIn(j - 1) : 1, off = b - q.take - Math.min(0.55, (j + 1 < n ? gap(j + 1) : 2) * 0.25), go2 = Math.max(0, off), x = 670 + 150 * (1 - into) + 1e3 * go2 * Math.min(1, go2 / 0.35);
      if (wait2 <= 0 || x > v.x1 + 320) continue;
      const e = b - P1.at, f = b - T1.at, lost = !T1.ok && b > T1.dead, sulk = !P1.ok && b > P1.dead || lost, r = T1.ok ? 1 : P1.ok ? 0.35 * ease((e - 0.22) / 0.4) : 0, carry = ease(go2 / 0.3), lean = 60 * (P1.ok ? r : 0) * (1 - carry);
      const y = 930 + 290 * (1 - into) + 460 * (1 - wait2) + (sulk ? 26 : 0) - 26 * Math.abs(Math.sin(go2 * Math.PI * 2)) * (go2 > 0 ? 1 : 0) - 10 * dip(f, 0.4) - 5 * beatPulse(b), sc = lerp(1.2, 1, into);
      const rdy = soon(t, P1, 0.5), hold = [x - 150, y + 60];
      let p = into < 1 ? mix([x - 150, y + 230], [418 + 8 * rdy, 938 + 10 * rdy], into) : [418 + 8 * rdy, 938 + 10 * rdy], a = -2.2, sp = 1;
      if (P1.ok) {
        p = e < 0.24 ? [386, 892] : mix([386, 892], [388, 730], ease((e - 0.24) / 0.3));
        a = lerp(-2.2, -1.95, ease((e - 0.24) / 0.3));
      } else if (sulk) p = [420 + 18 * Math.sin(b * 34) * (1 - ease((b - P1.dead) / 0.5)), 960];
      if (T1.ok) {
        p = mix([286, 540], [286, 424], out(f / 0.25));
        a = -1.7;
        sp = 0;
      } else if (lost && P1.ok) p = mix([388, 730], [430, 930], ease((b - T1.dead) / 0.4));
      p = mix(p, hold, carry);
      a = lerp(a, -1.6, carry);
      if (carry > 0 && !T1.ok) p = [p[0], p[1] + 170 * carry];
      if (T1.ok) {
        const ps = lerp(1, 0.75, carry), px = p[0], py = p[1] - 46 * ps, num = NUMS[j % 8];
        at(c2, px, py, ps, 0.2 * (1 - spring(f * BEAT, 20, 7)), () => {
          paper(0, 0, 190, 0);
          text(c2, `${Number(num)}`, 0, -90, num[0] === "0" ? 100 : 70, T1.good ? "#ef3b36" : "#5b6e9c");
        });
        impact(c2, px, py - 90, f * BEAT, "#fffaf0", 150, 14);
      }
      guest(c2, q.demo, x - lean, y, sc, j, p, a, sp, sulk ? 0.16 : 0.03 * sway(b) + (go2 > 0 ? 0.08 : 0), T1.ok ? dip(f, 0.9) : 0);
    }
  }
  function swing(t) {
    const s = t.s.chart.swings.filter((q) => q >= t.b - t.lb - 0.1), i = s.findIndex((q) => q > t.b), next = i < 0 ? (s[s.length - 1] ?? t.b) + 2 : s[i], prev = i < 0 ? s[s.length - 1] ?? t.b : i ? s[i - 1] : next - 2, e = t.b - prev, left = next - t.b;
    return { k: i === 0 ? left < 1 ? 1 - left / 2 : 0.5 : next - prev > 4 ? e < 1 ? e / 2 : left < 1 ? 1 - left / 2 : 0.5 + 0.02 * Math.sin((e - 1) * Math.PI) : clamp(e / Math.min(4, next - prev)), prev, next };
  }
  function dragon(c2, v, t) {
    const b = t.b, { k, next } = swing(t), a = k * TAU2 + 0.62 * Math.sin(k * TAU2) - 0.2, side = -Math.sin(a);
    fill(c2, v, "#35b0ab");
    rays(c2, v, 450, 420, b * 0.04, "#46c0b8", 18);
    oval(c2, 450, 420, 210, 210, "#ff6a4d", 9);
    for (const [x, y, s] of [[60, 230, 1], [820, 150, 0.8], [1180, 300, 1.1], [-320, 180, 0.9], [330, -160, 0.9], [760, -260, 1]]) at(c2, x + 14 * sway(b / 4 + x), y, s, 0, () => {
      shape(c2, "#fffaf0", 8, () => {
        c2.moveTo(-120, 40);
        c2.bezierCurveTo(-170, 40, -160, -30, -100, -24);
        c2.bezierCurveTo(-90, -86, 10, -86, 20, -34);
        c2.bezierCurveTo(80, -70, 140, -10, 110, 40);
        c2.closePath();
      });
      for (const q of [-60, 40]) shape(c2, null, 7, () => {
        for (let i = 0; i < 14; i++) {
          const g = i * 0.5, r = 3 + i * 1.7;
          c2.lineTo(q + Math.cos(g) * r, 2 + Math.sin(g) * r * 0.8);
        }
      }, "#9ad9d2");
    });
    shape(c2, "#c9463c", 9, () => c2.rect(v.x0 - 20, 850, v.x1 - v.x0 + 40, v.y1 - 830));
    c2.strokeStyle = "#a83229";
    c2.lineWidth = 7;
    for (let i = -9; i < 20; i++) {
      c2.beginPath();
      c2.moveTo(i * 110, 856);
      c2.lineTo(450 + (i * 110 - 450) * 1.9, v.y1);
      c2.stroke();
    }
    for (const y of [920, 1030, 1200, 1400]) {
      c2.beginPath();
      c2.moveTo(v.x0, y);
      c2.lineTo(v.x1, y);
      c2.stroke();
    }
    for (let x = Math.floor(v.x0 / 260) * 260 + 60; x < v.x1; x += 260) {
      shape(c2, "#ffc629", 7, () => c2.rect(x - 6, v.y0 - 20, 12, 60 - v.y0));
      at(c2, x, 74 + 6 * sway(b + x), 1, 0.06 * sway(b / 2 + x), () => {
        oval(c2, 0, 0, 56, 46, "#ef3b36", 8);
        shape(c2, null, 5, () => {
          c2.ellipse(0, 0, 26, 45, 0, 0, 7);
        }, "#b92c2c");
        shape(c2, "#ffc629", 6, () => {
          c2.rect(-26, -54, 52, 14);
          c2.rect(-26, 40, 52, 14);
        });
      });
    }
    const HL = [150, 770 + 46 * Math.cos(a)], HR = [750, 770 + 46 * Math.cos(a)], A = [HL[0] - 10, HL[1]], B = [HR[0], HR[1]], midY = 640 + 392 * Math.cos(a), pts = [];
    for (let i = 0; i <= 26; i++) {
      const u = i / 26, w = Math.sin(Math.PI * u) ** 0.72;
      pts.push([lerp(A[0], B[0], u) + 10 * Math.sin(u * 14 + b * 5) * (1 - w), lerp(A[1], B[1], u) + (midY - HL[1]) * w]);
    }
    const gao = t.s.chart.marks.filter((m) => m.kind === "gao" && m.beat <= b && m.beat > b - 1.6).pop(), gd = gao ? b - gao.beat : 9;
    const rope = () => {
      dragonBody(c2, pts, (u) => (40 + 26 * Math.sin(Math.PI * clamp(u * 0.9 + 0.12))) * (1 + 0.24 * side * Math.sin(Math.PI * u)), b);
    };
    const PX = 480, mate = () => {
      const s = t.s.chart.swings.filter((q) => q <= b && q >= b - t.lb - 0.1), e = s.length ? b - s[s.length - 1] : 9, len = next - (s[s.length - 1] ?? -9) < 1.2 ? 0.72 : 1, up = e < len ? 4 * (e / len) * (1 - e / len) : 0;
      oval(c2, 284, 1012, 90 - 40 * up, 16 - 6 * up, "rgba(70,10,20,.35)", 0);
      at(c2, 284, 1010 - 214 * up + 12 * clamp(1 - (next - b) / 0.45), 1, 0, () => clerk(c2, 0, 0, 1.12, 1, t, 1, up * 0.5));
    };
    const player2 = () => {
      const ns = t.notes, last = ns.filter((n) => t.s.judge[n.id] && t.s.at[n.id] <= b).pop(), e = last ? b - t.s.at[last.id] : 99, ok = last ? hit(t.s, last) : false, fast = next - (last?.tap ?? -9) < 1.2, len = fast ? 0.72 : 1, up = ok && e < len ? 4 * (e / len) * (1 - e / len) : 0, s0 = t.acts.some((q) => q > b - 0.6 && !ns.some((n) => t.s.at[n.id] === q)), load = ns.reduce((m, n) => {
        const d = n.tap - b;
        return !t.s.judge[n.id] && d > 0 && d < 0.45 ? Math.max(m, 1 - d / 0.45) : m;
      }, 0);
      const walk = t.lb < 5 && !ns.some((n) => n.tap < b - t.lb + 5), x = walk ? lerp(1080, PX, ease((t.lb - 3) / 1.4)) : PX;
      oval(c2, x, 1012, 120 - 50 * up, 20 - 8 * up, "rgba(70,10,20,.35)", 0);
      if (last && !ok && e < 1.05) {
        const f = ease((e - 0.7) / 0.3);
        at(c2, x, 1010, 1, 0, () => {
          c2.scale(1 + 0.75 * (1 - f), 0.24 + 0.76 * f);
          bboy(c2, b, 0, 0, 0);
        });
        for (let i = 0; i < 3; i++) star(c2, x + Math.cos(b * 5 + i * 2.1) * 130, 860 + Math.sin(b * 5 + i * 2.1) * 26, 24, "#ffe45c", b);
        return;
      }
      at(c2, x, 1006 - 214 * up, 1.16, 0, () => bboy(c2, b, up > 0.12 ? 1 + (last?.id ?? 0) % 3 : 0, Math.max(load, s0 ? 0.6 : 0, ok ? dip(e - len, 0.3) * 0.7 : 0) + (walk ? 0.12 * Math.abs(Math.sin(b * 6)) : 0), up));
      if (ok) impact(c2, x, 1010, e * BEAT, "#fffaf0", 130, 12);
    };
    if (side < 0) rope();
    mate();
    player2();
    if (side >= 0) rope();
    for (const [p, d, i] of [[HL, -1, 0], [HR, 1, 2]]) {
      clerk(c2, p[0] + d * 66, 1030, 1.15, i, t, -d, 0.12 * Math.abs(Math.sin(a / 2)));
      limb(c2, [p[0] + d * 62, 880], [p[0] + d * 54, 820], [p[0] + d * 14, p[1] + 10], 46, 36, "#56607f");
    }
    const shout = gd < 1 ? Math.sin(Math.PI * clamp(gd / 1)) : 0;
    at(c2, HR[0] - 8, HR[1] - 62, 0.98 + shout * 0.36, 0.16 * Math.sin(a) - shout * 0.1, () => dragonHead(c2, b, Math.max(shout, 0.25 + 0.2 * Math.cos(a)), next - b > 2.2 ? 0 : next - swing(t).prev < 1.2 && t.lb > 4 ? 1 : 0, next - b > 2 && k > 0.2 ? 1 : 0));
    const sn = t.s.chart.marks.filter((m) => m.kind === "seno" && m.beat <= b && m.beat > b - 2).pop();
    if (sn) bubble(c2, 560, 420, "せーの", spring((b - sn.beat) * BEAT, 24, 9) * (1 - ease((b - sn.beat - 1.6) / 0.3)), 0.05, [110, 110], "#ffe45c");
    if (gd < 1.2) bubble(c2, 540, 440, "はやく！", spring(gd * BEAT, 24, 9) * (1 - ease((gd - 0.9) / 0.25)), 0.05, [120, 96], "#ffe45c");
  }
  var POSES = [
    { hl: [-150, -230], hr: [112, -470], fl: [-22, 0], fr: [24, 0], tilt: 0.14, lean: 0.05, up: 0 },
    { hl: [-118, -320], hr: [70, -214], fl: [-16, 0], fr: [22, 0], tilt: -0.12, lean: -0.04, up: 0 },
    { hl: [-176, -300], hr: [176, -300], fl: [-18, 0], fr: [20, 0], tilt: 0, lean: 0, up: 0 },
    { hl: [-128, -474], hr: [116, -300], fl: [-18, -22], fr: [36, -66], tilt: 0.1, lean: 0, up: 46 },
    { hl: [-178, -396], hr: [150, -206], fl: [-34, 0], fr: [16, -2], tilt: -0.16, lean: -0.08, up: 0, point: true },
    { hl: [-120, -186], hr: [170, -420], fl: [-12, 0], fr: [42, -56], tilt: 0.16, lean: 0.08, up: 0, point: true }
  ];
  function idolFig(c2, b, q, turn, lit, flat = "#3a2f7a") {
    const g = c2.createLinearGradient(0, -480, 0, 0);
    g.addColorStop(0, "#120616");
    g.addColorStop(0.36, "#4a0a4a");
    g.addColorStop(0.62, "#e0189a");
    g.addColorStop(1, "#ff9ed6");
    const col = lit > 0.02 ? g : flat, sx = Math.cos(turn), fl = Math.abs(Math.sin(turn));
    c2.save();
    c2.translate(0, -q.up);
    c2.rotate(q.lean);
    c2.fillStyle = col;
    c2.strokeStyle = col;
    c2.lineCap = c2.lineJoin = "round";
    const X = (p) => [p[0] * (Math.abs(sx) < 0.25 ? 0.25 : sx), p[1]];
    const stroke = (w2, ...p) => {
      c2.lineWidth = w2;
      c2.beginPath();
      c2.moveTo(...p[0]);
      if (p.length === 3) c2.quadraticCurveTo(...p[1], ...p[2]);
      else c2.lineTo(...p[1]);
      c2.stroke();
    };
    for (const [d, f0] of [[-1, q.fl], [1, q.fr]]) {
      const f = X(f0), h = X([d * 17, -186]), kn = [(h[0] + f[0]) / 2 - d * 5 * sx, lerp(h[1], f[1] - 22, 0.5)];
      stroke(32, h, kn);
      stroke(26, kn, [f[0], f[1] - 26]);
      c2.beginPath();
      c2.ellipse(f[0] + d * 5 * sx, f[1] - 11, 25, 16, 0, 0, 7);
      c2.fill();
      c2.beginPath();
      c2.roundRect(f[0] - 16, f[1] - 48, 32, 34, 10);
      c2.fill();
    }
    const W = 104 + 26 * fl + 4 * sway(b * 2), Y = -148 - 18 * fl;
    c2.beginPath();
    c2.moveTo(-32, -262);
    c2.bezierCurveTo(-60, -240, -W, -210, -W, Y);
    for (let i = 0; i < 6; i++) {
      const x0 = -W + i * W / 3, x1 = x0 + W / 3;
      c2.quadraticCurveTo((x0 + x1) / 2, Y + 32, x1, Y + (i === 5 ? 0 : 6));
    }
    c2.bezierCurveTo(W, -210, 60, -240, 32, -262);
    c2.closePath();
    c2.fill();
    c2.beginPath();
    c2.moveTo(-36, -254);
    c2.quadraticCurveTo(-50, -330, -30, -342);
    c2.lineTo(30, -342);
    c2.quadraticCurveTo(50, -330, 36, -254);
    c2.closePath();
    c2.fill();
    for (const [d, p0] of [[-1, q.hl], [1, q.hr]]) {
      const s = X([d * 40, -322]), p = X(p0), e = elbow(s, p, 74, 72, d);
      c2.beginPath();
      c2.arc(s[0], s[1] + 2, 25, 0, 7);
      c2.fill();
      stroke(23, s, e);
      stroke(19, e, p);
      c2.beginPath();
      c2.arc(p[0], p[1], 15, 0, 7);
      c2.fill();
      const a = Math.atan2(p[1] - e[1], p[0] - e[0]);
      for (const k of q.point && p0[1] < -380 ? [0] : [-0.6, -0.2, 0.2, 0.6]) stroke(9, p, [p[0] + Math.cos(a + k) * 32, p[1] + Math.sin(a + k) * 32]);
    }
    c2.save();
    if (lit > 0.02) c2.fillStyle = "#1d0822";
    c2.translate(0, -396);
    c2.rotate(q.tilt);
    const w = 12 * sway(b) + 30 * fl;
    c2.beginPath();
    c2.ellipse(0, 0, 50, 52, 0, 0, 7);
    c2.fill();
    c2.beginPath();
    c2.ellipse(0, -14, 57, 48, 0, 0, 7);
    c2.fill();
    for (const d of [-1, 1]) {
      c2.beginPath();
      c2.moveTo(d * 34, -20);
      c2.quadraticCurveTo(d * 72, 10, d * 58, 52);
      c2.quadraticCurveTo(d * 46, 40, d * 28, 34);
      c2.closePath();
      c2.fill();
    }
    c2.beginPath();
    c2.arc(30, -56, 27, 0, 7);
    c2.fill();
    c2.beginPath();
    c2.moveTo(22, -78);
    c2.bezierCurveTo(96, -92, 118 + w, -40, 98 + w, 4);
    c2.bezierCurveTo(120 + w, 10, 132 + w, -4, 130 + w, -18);
    c2.bezierCurveTo(152 + w, 26, 116 + w, 58, 80 + w, 44);
    c2.bezierCurveTo(92 + w, 34, 92, 24, 88, 16);
    c2.bezierCurveTo(74, 20, 60, 8, 64, -6);
    c2.bezierCurveTo(70, -26, 58, -36, 36, -34);
    c2.closePath();
    c2.fill();
    c2.restore();
    c2.restore();
  }
  function stamen(c2, b, lit, load) {
    const col = hex("#e8862a", "#fff3a8", Math.max(lit, load * 0.5)), br = (w, k) => {
      shape(c2, null, w, () => {
        c2.moveTo(0, 6);
        c2.lineTo(0, -92);
        for (const q of [-2, -1, 1, 2]) {
          c2.moveTo(0, -34 - 14 * (2 - Math.abs(q)));
          c2.quadraticCurveTo(q * 24, -44, q * 26, -78 - (2 - Math.abs(q)) * 14);
        }
      }, k);
    };
    br(26, INK);
    br(12, col);
    for (const [x, y] of [[0, -100], [-52, -84], [52, -84], [-26, -98], [26, -98]]) oval(c2, x, y, 13 + load * 4 * Math.abs(Math.sin(b * 30)), 13 + load * 4 * Math.abs(Math.sin(b * 30)), hex("#ffb62e", "#fffbe0", Math.max(lit, load * 0.7)), 5);
  }
  function lamp(c2, b, lit, load, aim = 0.7) {
    const h = load * 40 - lit * 24;
    oval(c2, 0, 4, 96, 16, "rgba(0,0,0,.3)", 0);
    for (const d of [-1, 1]) {
      const f = [d * (40 + lit * 26), 0], a = [d * 22, -120 + h];
      limb(c2, a, joint(a, f, 57, 57, -d), [f[0], f[1] - 12], 50, 40, "#34324a", "#24223a");
      oval(c2, f[0] + d * 10, f[1] - 8, 36, 17, "#24223a", 7);
    }
    shape(c2, "#34324a", 8, () => {
      c2.moveTo(-56, -106 + h);
      c2.quadraticCurveTo(-66, -210 + h, -40, -238 + h);
      c2.lineTo(40, -238 + h);
      c2.quadraticCurveTo(66, -210 + h, 56, -106 + h);
      c2.lineTo(76 + lit * 16, -46 + h);
      c2.lineTo(8, -84 + h);
      c2.lineTo(-76 - lit * 16, -46 + h);
      c2.closePath();
    });
    shape(c2, "#fffaf0", 5, () => poly(c2, [[-16, -238 + h], [16, -238 + h], [0, -176 + h]]));
    for (const d of [-1, 1]) {
      const a = [d * 44, -220 + h], p = [d * lerp(84, 140, lit), lerp(-140, -290, lit) + h - load * -12];
      limb(c2, a, elbow(a, p, 64, 62, d), p, 44, 34, "#34324a", "#24223a");
      hand(c2, p, d < 0 ? Math.PI + lit * 0.8 : -lit * 0.8, lit, d, "#24223a", 0.75);
    }
    at(c2, 0, -244 + h, 1 + lit * 0.12, 0.05 * sway(b) + aim * 0.16 * lit, () => {
      if (lit > 0.02) {
        oval(c2, 0, -86, 150 * lit, 150 * lit, "rgba(255,240,140,.4)", 0);
        oval(c2, 0, -86, 96 * lit, 96 * lit, "rgba(255,250,210,.7)", 0);
      }
      stamen(c2, b, lit, load);
      for (const d of [-1, 1]) oval(c2, d * 11, -8, 5, 8, INK, 0);
    });
  }
  function idolState(t, ns) {
    const past = ns.filter((n) => n.tap <= t.b), nx = ns.find((n) => n.tap > t.b), pv = past[past.length - 1], gap = nx ? nx.tap - (pv?.tap ?? -99) : 9, w = Math.min(1, gap * 0.8), d = nx ? nx.tap - t.b : 9, k = nx && d < w ? 1 - d / w : 0;
    return { pose: POSES[(k > 0.5 ? nx.id : pv?.id ?? 1) % 6], turn: k > 0 ? ease(k) * TAU2 * (gap > 0.8 ? 1 : 0.5) + (gap > 0.8 ? 0 : k > 0.5 ? Math.PI : 0) : 0, k, pv };
  }
  var flash = (t, ns) => {
    const n = ns.filter((q) => hit(t.s, q) && t.s.at[q.id] <= t.b).pop(), e = n ? t.b - t.s.at[n.id] : 99;
    return { n, e, lit: e < 0.86 ? 1 - ease((e - 0.6) / 0.24) : 0 };
  };
  function idol(c2, v, t) {
    const b = t.b, ns = t.notes, { pose, turn, k, pv } = idolState(t, ns), { n, e, lit } = flash(t, ns), bad = ns.filter((q) => t.s.judge[q.id] === 3 && t.s.at[q.id] <= b).pop(), be = bad ? b - t.s.at[bad.id] : 99, wrong2 = be < 1 && be < e ? 1 - ease((be - 0.75) / 0.2) : 0, L = [220, 1080], ID = [570, 850];
    const COL = [["#ffd23f", "#ffe98a"], ["#38c5e8", "#8fe6f5"], ["#ff8a5c", "#ffc29a"], ["#7be3a4", "#c4f5d4"], ["#b48cff", "#dcc8ff"]][(n?.id ?? 0) % 5];
    fill(c2, v, lit > 0.3 ? COL[0] : "#1e1846");
    if (lit > 0.3) rays(c2, v, ID[0], 620, b * 0.3, COL[1], 18);
    else {
      c2.fillStyle = "#2a2258";
      for (let x = Math.floor(v.x0 / 120) * 120; x < v.x1; x += 120) c2.fillRect(x, v.y0, 60, 900 - v.y0);
    }
    for (const [x, d] of [[v.x0, 1], [v.x1, -1]]) shape(c2, lit > 0.3 ? "#e8346a" : "#4c1c50", 9, () => {
      c2.moveTo(x - d * 20, v.y0 - 20);
      c2.lineTo(x + d * (110 + (v.x1 - v.x0) * 0.04), v.y0 - 20);
      c2.bezierCurveTo(x + d * 130, 200, x + d * 96, 420, x + d * 34, 560);
      c2.quadraticCurveTo(x + d * 70, 720, x + d * 62, 890);
      c2.lineTo(x - d * 20, 890);
      c2.closePath();
    });
    shape(c2, lit > 0.3 ? "#fff0c4" : "#3a2f6a", 9, () => c2.rect(v.x0 - 20, 850, v.x1 - v.x0 + 40, 70));
    fill2(c2, v, 912, lit > 0.3 ? "#a8408a" : "#17122f");
    if (lit > 0) {
      c2.save();
      c2.globalAlpha = 0.75 * lit;
      c2.fillStyle = "#fffbe0";
      c2.beginPath();
      c2.arc(ID[0], 610, 280, 0, 7);
      c2.moveTo(L[0], L[1] - 370);
      c2.lineTo(ID[0] - 130, 362);
      c2.lineTo(ID[0] - 30, 888);
      c2.lineTo(L[0], L[1] - 330);
      c2.fill();
      c2.restore();
      oval(c2, ID[0] + 10, 860, 220, 30, "#fffbe0", 0);
    }
    if (wrong2 > 0) {
      c2.save();
      c2.globalAlpha = 0.8 * wrong2;
      c2.fillStyle = "#fff3b0";
      c2.beginPath();
      c2.moveTo(L[0] - 10, L[1] - 350);
      c2.lineTo(700, 560);
      c2.lineTo(900, 860);
      c2.lineTo(700, 870);
      c2.lineTo(L[0] + 26, L[1] - 320);
      c2.fill();
      c2.restore();
      at(c2, 806, 866, 1, 0, () => clerk(c2, 0, 0, 1.15, 1, t, -1, 0.1));
      bubble(c2, 790, 480, "！", spring(be * BEAT, 26, 9) * wrong2, 0.1, [10, 80]);
    } else at(c2, 806 + 170 * clamp(1), 866, 1, 0, () => {
    });
    const cl = t.s.chart.marks.filter((m) => m.kind === "pose" && m.beat <= b && m.beat > b - 0.45).pop(), ce = cl ? b - cl.beat : 9;
    const step = Math.abs(Math.sin(b * Math.PI)) * 12 * (k > 0 || lit > 0 ? 0 : 1), P0 = cl ? { ...POSES[1], hl: [-26, -486], hr: [26, -486] } : lit > 0 || k > 0.5 || pv && b - pv.tap < 0.7 ? pose : { ...POSES[1], hl: [-84, -250 + step], hr: [84, -250 - step], fl: [-14, -step], fr: [18, step - 12] };
    at(c2, ID[0], ID[1] + 8 - step, 1.14 * (1 + 0.1 * (lit ? Math.exp(-e * 9) : 0)), 0, () => idolFig(c2, b, P0, turn, lit, wrong2 > 0 ? "#4a3c8a" : "#4b3d96"));
    if (cl) impact(c2, ID[0], 290, ce * BEAT, "#ff9ed6", 90, 10);
    if (lit > 0) {
      impact(c2, ID[0], 600, e * BEAT, "#fffaf0", 260, 18);
      for (let i = 0; i < 9; i++) star(c2, ID[0] + Math.cos(i * 0.7 + (n?.id ?? 0)) * (170 + 230 * out(e / 0.6)), 600 + Math.sin(i * 0.7 + (n?.id ?? 0)) * (180 + 200 * out(e / 0.6)), 24 * (1 - clamp(e / 0.85)), "#fffaf0", b);
    }
    if (k > 0 && k < 1) for (let i = 0; i < 4; i++) {
      const a = turn + i * 1.57;
      star(c2, ID[0] + Math.cos(a) * 170, 650 + Math.sin(a) * 40, 13, "#ff9ed6", a, 0);
    }
    for (let x = Math.floor(v.x0 / 110) * 110 + 30, i = 0; x < v.x1 + 60; x += 110, i++) {
      const y = Math.max(1130, v.y1 - 200) + 26 * rnd(i) - (lit > 0 ? 22 * Math.sin(Math.PI * clamp(e / 0.5)) : 5 * beatPulse(b)), a = 0.4 * sway(b + (i & 1)) * (lit ? 0.3 : 1);
      const front = Math.abs(x - L[0]) < 100;
      if (!front) at(c2, x + 30, y - 20, 1, a, () => shape(c2, ["#ff6fb0", "#5fe0ff", "#ffe45c"][i % 3], 6, () => c2.roundRect(-9, -124, 18, 104, 9)));
      c2.fillStyle = "#0f0b22";
      if (!front) {
        c2.beginPath();
        c2.arc(x, y, 42, 0, 7);
        c2.fill();
      }
      c2.fillRect(x - 56, y + 30, 112, 400);
    }
    const load = ns.reduce((m, q) => Math.max(m, t.s.judge[q.id] || t.s.whiff.has(q.id) ? 0 : clamp(1 - (q.tap - b) / 0.8) * (q.tap > b ? 1 : 0)), 0);
    at(c2, L[0], L[1] + 20, 1.36, 0, () => lamp(c2, b, Math.max(lit, wrong2 * 0.6), load));
  }
  var fill2 = (c2, v, y, col) => {
    c2.fillStyle = col;
    c2.fillRect(v.x0 - 5, y, v.x1 - v.x0 + 10, v.y1 - y + 5);
  };
  var SIGN = "ハナハナ";
  function symbol(c2, i, s = 1) {
    c2.save();
    c2.scale(s, s);
    if (i === 0) shape(c2, "#f0287a", 9, () => {
      c2.moveTo(-62, -50);
      c2.lineTo(66, -50);
      c2.lineTo(66, -24);
      c2.quadraticCurveTo(16, 6, 10, 52);
      c2.lineTo(-34, 52);
      c2.quadraticCurveTo(-26, 6, 14, -16);
      c2.lineTo(-30, -16);
      c2.lineTo(-36, 0);
      c2.lineTo(-66, 0);
      c2.closePath();
    });
    if (i === 1) {
      shape(c2, "#ffc629", 7, () => {
        c2.moveTo(-46, 24);
        c2.quadraticCurveTo(-30, 14, -28, -10);
        c2.bezierCurveTo(-26, -50, 26, -50, 28, -10);
        c2.quadraticCurveTo(30, 14, 46, 24);
        c2.closePath();
      });
      oval(c2, 0, 30, 13, 11, "#e08f1c", 6);
      shape(c2, "#3f6fd8", 5, () => {
        c2.moveTo(0, -40);
        c2.lineTo(-26, -54);
        c2.lineTo(-22, -30);
        c2.closePath();
        c2.moveTo(0, -40);
        c2.lineTo(26, -54);
        c2.lineTo(22, -30);
        c2.closePath();
      });
    }
    if (i === 2) {
      oval(c2, 0, 4, 42, 36, "#ff9d2e", 7);
      oval(c2, -14, -8, 11, 6, "#ffd08a", 0, -0.5);
      shape(c2, "#3c9e4b", 5, () => {
        c2.moveTo(0, -30);
        c2.quadraticCurveTo(24, -52, 40, -34);
        c2.quadraticCurveTo(20, -24, 0, -30);
      });
    }
    if (i === 3) {
      shape(c2, "#2f2b45", 7, () => c2.roundRect(-66, -30, 132, 60, 10));
      text(c2, "バー", 0, 3, 40, "#ff8fb8");
    }
    if (i === 4) {
      shape(c2, null, 7, () => {
        c2.moveTo(-20, 10);
        c2.quadraticCurveTo(-10, -34, 20, -44);
        c2.moveTo(22, 12);
        c2.quadraticCurveTo(24, -20, 20, -44);
      }, "#3c9e4b");
      oval(c2, -22, 20, 22, 21, "#ef3b36", 7);
      oval(c2, 24, 22, 22, 21, "#ef3b36", 7);
    }
    c2.restore();
  }
  function pachi(t, demo) {
    const all = t.s.chart.spins.filter((s) => s.demo === demo && s.bet >= t.b - t.lb - 0.1 && s.bet < t.b - t.lb + 41).map((s) => ({ s, a: [act(t, s.bet, demo), act(t, s.lever, demo), act(t, s.slide, demo)] })), go2 = (q) => Math.min(q.at, q.tap + missAt());
    let i = all.findIndex((q, j2) => t.b < (all[j2 + 1] ? go2(all[j2 + 1].a[1]) : Infinity));
    if (i < 0) i = 0;
    const cur = all[i], pos = [], stops = [], sl = cur.a[2], st = sl.ok ? sl.at : demo ? cur.s.slide : sl.dead, lv = go2(cur.a[1]), BADP = [[2, 1, 3], [4, 2, 1], [1, 4, 2]];
    for (let k = 0; k < 3; k++) {
      const lag = k * 0.05 / BEAT, stop = st + lag;
      stops.push(stop);
      const roll = (x) => (x - cur.s.slide - lag) * 5;
      if (t.b < lv) pos.push(i ? 0 : [2, 1, 3][k]);
      else if (t.b < stop) pos.push(roll(t.b));
      else {
        const tgt = sl.ok ? sl.good || k < 2 ? 0 : 3 : BADP[(cur.a[2].n?.id ?? 0) % 3][k];
        pos.push(tgt - 0.35 * jolt((t.b - stop) * BEAT, 38, 14));
      }
    }
    let j = all.findIndex((q) => !q.a[2].ok && t.b < q.a[2].dead);
    if (j < 0) j = all.length - 1;
    const res = t.b >= stops[2] ? sl.ok ? sl.good ? 1 : 2 : 3 : 0;
    return { stops, acts: all.flatMap((q) => q.a), spin: i, res, resAt: st, pos, now: all[j]?.a ?? cur.a };
  }
  var BETP = [246, 664];
  var LEVP = [104, 786];
  var STOPS = [[346, 798], [450, 798], [554, 798]];
  function cabinet(c2, t, q, near = 1, skin = ["#ff4f8f", "#ff86b2"]) {
    const b = t.b, [be, le, sl] = q.now, w = q.res === 1 ? clamp(1 - (b - q.resAt - 1.2) / 0.3) * clamp((b - q.resAt - 0.2) / 0.1) : 0, bounce = beatPulse(b) * 6, sad = q.res === 3 ? 1 : 0, bk = w > 0 ? Math.floor(b * 4) & 1 : 0;
    for (const x of [230, 670]) shape(c2, "#3a3d5c", 10, () => c2.roundRect(x - 60, 1120, 120, 60, 26));
    c2.save();
    c2.translate(450, 1150);
    c2.scale(1 + bounce * 12e-4, 1 - bounce * 16e-4);
    c2.translate(-450, -1150);
    for (const [x, r] of [[176, -0.3], [724, 0.3]]) at(c2, x, 116, 0.78 + w * 0.14, r + 0.08 * sway(b), () => {
      if (w > 0) oval(c2, 0, 0, 210, 210, bk ? "rgba(255,240,120,.75)" : "rgba(255,150,190,.5)", 0);
      flowerHead(c2, 1, b, w);
    });
    shape(c2, skin[0], 12, () => {
      c2.moveTo(110, 1130);
      c2.bezierCurveTo(70, 800, 70, 420, 130, 220);
      c2.bezierCurveTo(170, 60, 730, 60, 770, 220);
      c2.bezierCurveTo(830, 420, 830, 800, 790, 1130);
      c2.quadraticCurveTo(450, 1170, 110, 1130);
    });
    shape(c2, skin[1], 0, () => {
      c2.moveTo(142, 420);
      c2.quadraticCurveTo(140, 240, 190, 180);
      c2.quadraticCurveTo(168, 280, 172, 430);
      c2.closePath();
    });
    const load = Math.max(soon(t, sl, 0.7), 0), wide = q.res === 0 && b > Math.min(le.at, le.tap + 0.3) ? 1 : 0;
    for (const d of [-1, 1]) {
      const x = 450 + d * 118;
      if (w > 0) star(c2, x, 196, 50 + 8 * bk, "#ffe45c", b * 0.6 * d, 8);
      else if (sad) shape(c2, null, 11, () => {
        c2.moveTo(x - 30, 184);
        c2.lineTo(x + 26, 196);
        c2.lineTo(x - 30, 210);
      });
      else {
        oval(c2, x, 196, 44, 44, "#fffaf0", 9);
        const lid = wide ? 0 : 0.45;
        oval(c2, x + (near ? -10 : 0) * (1 - wide), 200 + 4 * wide, 17, 19 - 5 * load, INK, 0);
        if (lid) {
          c2.save();
          c2.beginPath();
          c2.arc(x, 196, 44, 0, 7);
          c2.clip();
          shape(c2, skin[0], 8, () => c2.rect(x - 60, 130, 120, 62));
          c2.restore();
        }
      }
      oval(c2, x + d * 86, 236, 28, 17, "#ff9dc0", 0);
    }
    shape(c2, w > 0 ? "#8d2338" : null, 9, () => {
      if (w > 0) {
        c2.moveTo(416, 212);
        c2.quadraticCurveTo(450, 268, 484, 212);
        c2.closePath();
      } else if (sad) {
        c2.moveTo(424, 236);
        c2.quadraticCurveTo(450, 212, 476, 236);
      } else {
        c2.moveTo(428, 220);
        c2.quadraticCurveTo(450, 236, 472, 220);
      }
    });
    shape(c2, w > 0 && bk ? "#fff3a8" : "#ffc629", 11, () => c2.roundRect(136, 268, 628, 330, 36));
    shape(c2, "#2a2747", 8, () => c2.roundRect(164, 294, 572, 278, 18));
    for (let k = 0; k < 3; k++) {
      const x = 174 + k * 186, cx = x + 90, mv = b < q.stops[k] && b >= Math.min(9e9, le.at) || b < q.stops[k] && q.pos[k] % 1 !== 0;
      c2.save();
      c2.beginPath();
      c2.roundRect(x, 302, 180, 262, 10);
      c2.clip();
      const g = c2.createLinearGradient(0, 302, 0, 564);
      g.addColorStop(0, "#b9bfd2");
      g.addColorStop(0.25, "#fffdf8");
      g.addColorStop(0.75, "#fffdf8");
      g.addColorStop(1, "#b9bfd2");
      c2.fillStyle = g;
      c2.fillRect(x, 302, 180, 262);
      const p = q.pos[k], f = Math.floor(p);
      for (let m = -2; m <= 2; m++) {
        const id = ((-m - f) % 5 + 5) % 5, y = 433 + (m + (p - f)) * 118;
        void id;
        const sy = ((f - m) % 5 + 5) % 5;
        if (sy === 0) {
          c2.fillStyle = "rgba(255,214,60,.55)";
          c2.fillRect(x, y - 58, 180, 116);
        }
        if (mv && sy) c2.globalAlpha = 0.45;
        at(c2, cx, y, 1, 0, () => {
          if (mv) c2.scale(1, 1.12);
          symbol(c2, sy, sy ? 0.92 : 1.12);
        });
        c2.globalAlpha = 1;
      }
      c2.restore();
    }
    if (w > 0) {
      shape(c2, null, 12, () => {
        c2.moveTo(150, 433);
        c2.lineTo(750, 433);
      }, bk ? "#ff4f8f" : "#ffe45c");
    }
    shape(c2, skin[0], 11, () => {
      c2.moveTo(58, 712);
      c2.lineTo(842, 712);
      c2.quadraticCurveTo(872, 716, 868, 752);
      c2.lineTo(846, 872);
      c2.quadraticCurveTo(450, 906, 54, 872);
      c2.lineTo(32, 752);
      c2.quadraticCurveTo(28, 716, 58, 712);
    });
    shape(c2, skin[1], 0, () => c2.roundRect(150, 846, 600, 12, 6));
    shape(c2, "#6a70a0", 11, () => {
      c2.moveTo(126, 614);
      c2.lineTo(774, 614);
      c2.quadraticCurveTo(800, 616, 812, 640);
      c2.lineTo(848, 706);
      c2.quadraticCurveTo(450, 736, 52, 706);
      c2.lineTo(88, 640);
      c2.quadraticCurveTo(100, 616, 126, 614);
    });
    shape(c2, "#24263f", 7, () => c2.roundRect(640, 648, 96, 20, 10));
    const sb = soon(t, be, 0.5), pb = be.ok ? dip(b - be.at, 0.4) : 0, sv = soon(t, le, 0.5), pv = le.ok ? dip(b - le.at, 0.5) : 0, ss = soon(t, sl, 0.5), glow = (x, y, r, k, f = 1) => {
      if (k > 0) oval(c2, x, y, r * (0.8 + 0.35 * k), r * f * (0.8 + 0.35 * k), `rgba(255,228,92,${0.8 * k})`, 0);
    };
    glow(BETP[0], BETP[1], 138, sb, 0.6);
    oval(c2, BETP[0], BETP[1] + 14, 104, 38, "#24263f", 8);
    shape(c2, hex("#ef3b36", "#ffb01f", sb), 9, () => {
      const h = 26 + 20 * sb - 22 * pb, y = BETP[1] + 10;
      c2.moveTo(BETP[0] - 82, y);
      c2.lineTo(BETP[0] - 82, y - h * 0.7);
      c2.bezierCurveTo(BETP[0] - 70, y - h - 34, BETP[0] + 70, y - h - 34, BETP[0] + 82, y - h * 0.7);
      c2.lineTo(BETP[0] + 82, y);
      c2.bezierCurveTo(BETP[0] + 60, y + 34, BETP[0] - 60, y + 34, BETP[0] - 82, y);
    });
    text(c2, "MAXBET", BETP[0], BETP[1] - 10 - 14 * sb + 16 * pb, 33, "#fffaf0", 9);
    if (ss > 0) shape(c2, `rgba(255,228,92,${0.8 * ss})`, 0, () => {
      const g = 16 * ss;
      c2.moveTo(262 - g, 736 - g);
      c2.lineTo(638 + g, 736 - g);
      c2.lineTo(606 + g, 862 + g);
      c2.lineTo(294 - g, 862 + g);
      c2.closePath();
    });
    shape(c2, "#24263f", 9, () => {
      c2.moveTo(262, 738);
      c2.lineTo(638, 738);
      c2.lineTo(608, 860);
      c2.lineTo(292, 860);
      c2.closePath();
    });
    STOPS.forEach((p, k) => {
      const dn = sl.ok ? dip(b - sl.at - k * 0.05 / BEAT, 0.45) : 0;
      oval(c2, p[0], p[1], 46, 46, "#c3cad8", 7);
      oval(c2, p[0], p[1], 34 + 4 * ss - 5 * dn, 34 + 4 * ss - 5 * dn, dn > 0.2 ? "#fff3a8" : hex(["#ef3b36", "#ff9d2e", "#ef3b36"][k], "#ffb01f", ss), 6);
      oval(c2, p[0] - 10, p[1] - 12, 9, 5, "#fff", 0, -0.4);
    });
    const bx = LEVP[0] + 6 * Math.sin(b * 28) * sv, by = LEVP[1] - 14 - 14 * sv + 52 * pv;
    glow(LEVP[0], LEVP[1] - 10, 104, sv);
    oval(c2, LEVP[0] + 34, LEVP[1] + 6, 40, 46, "#c3cad8", 8);
    shape(c2, null, 34, () => {
      c2.moveTo(LEVP[0] + 32, LEVP[1] + 6);
      c2.lineTo(bx, by);
    });
    shape(c2, null, 17, () => {
      c2.moveTo(LEVP[0] + 32, LEVP[1] + 6);
      c2.lineTo(bx, by);
    }, "#e8ecf4");
    oval(c2, bx, by, 50 + 6 * sv, 50 + 6 * sv, hex("#2b2946", "#ffb01f", sv), 9);
    oval(c2, bx - 15, by - 18, 13, 8, "#a9aacb", 0, -0.6);
    shape(c2, "#ffe45c", 10, () => {
      c2.moveTo(130, 926);
      c2.quadraticCurveTo(450, 950, 770, 926);
      c2.lineTo(756, 1094);
      c2.quadraticCurveTo(450, 1124, 144, 1094);
      c2.closePath();
    });
    [...SIGN].forEach((ch2, i) => {
      const n = SIGN.length, x = 450 + (i - (n - 1) / 2) * 560 / n;
      at(c2, x, 1018 + (i & 1 ? 10 : -8) - 14 * Math.max(0, Math.sin((b - i * 0.25) * Math.PI)) * (w > 0 ? 1.6 : 0.4), 1, [-0.12, 0.08, -0.05, 0.13][i % 4], () => text(c2, ch2, 0, 0, 128, ["#ef3b36", "#ff7a2e"][i & 1], 22, "#fffaf0"));
    });
    c2.restore();
  }
  var GRIP = [{ x: BETP[0] + 14, y: BETP[1] + 104, r: -0.06, dx: 24, dy: 118, g: 0 }, { x: LEVP[0] + 14, y: LEVP[1] + 96, r: 0.04, dx: 26, dy: 92, g: 0.75 }, { x: STOPS[0][0] + 92, y: STOPS[0][1] + 66, r: -1.02, dx: -40, dy: 96, g: 0.1 }];
  function player(c2, t, q, bird) {
    const b = t.b, A = q.acts, i = A.findIndex((a) => b < Math.min(a.at, bird ? a.tap : a.dead)), e = i < 0 ? A.length : i, last = A[e - 1], nx = A[i < 0 ? A.length - 1 : i], swipe = !!last && (e - 1) % 3 === 2, t0 = last ? Math.min(last.at, last.dead) : -99, d = b - t0, hold = swipe ? 0.34 : 0.14, room = Math.max(0.12, Math.min(0.45, (nx.tap - t0) * 0.55)), W = STOPS[2][0] - STOPS[0][0] + 40;
    const G = GRIP[i < 0 ? 0 : i % 3], F = last ? GRIP[(e - 1) % 3] : G, k = ease((d - hold) / room), s = i < 0 ? 0 : soon(t, nx, 0.4), fx = F.x + F.dx + (swipe && last.ok ? W : 0);
    let x = lerp(fx, G.x + G.dx, k), y = lerp(F.y + F.dy, G.y + G.dy, k) + 16 * s, r = lerp(F.r, G.r, k), g = lerp(F.g, G.g, k);
    if (last?.ok) {
      if (swipe && d < 0.5) {
        const u = out(clamp(d * BEAT / 0.12)), off = ease((d - 0.3) / 0.2);
        x = lerp(F.x - 20 + W * u, x, off);
        y = lerp(F.y, y, off);
        r = lerp(F.r, r, off);
        for (const m of [-1, 0, 1]) if (d < 0.36) shape(c2, null, 13 * (1 - d / 0.4), () => {
          c2.moveTo(STOPS[0][0] - 60, STOPS[0][1] + m * 30);
          c2.lineTo(STOPS[0][0] - 20 + W * u, STOPS[0][1] + m * 30);
        }, "#fffaf0");
      } else if (!swipe) {
        const u = dip(d, 0.36), l = (e - 1) % 3 === 1;
        x = lerp(x, F.x, u);
        y = lerp(y, F.y + (l ? 34 * dip(d, 0.3) : 0), u);
        r = lerp(r, F.r, u);
        g = lerp(g, F.g, u);
      }
    }
    if (last && !last.ok && d < 0.5) x += 16 * Math.sin(b * 40) * (1 - d / 0.5);
    at(c2, x, y, 1.05, r, () => reach(c2, bird, g));
  }
  function meoshi(c2, v, t) {
    const b = t.b, sp = t.s.chart.spins.filter((s) => s.bet >= b - t.lb - 0.1 && s.bet < b - t.lb + 41), cur = sp.filter((s) => b >= s.bet - 0.7).pop() ?? sp[0], prev = sp[sp.indexOf(cur) - 1], wide = v.x1 - v.x0 > 1750, side = (s) => s && !s.demo ? 1 : 0, k = prev ? lerp(side(prev), side(cur), ease((b - cur.bet + 0.7) / 0.45)) : side(cur), gap = 960, ox = wide ? -gap / 2 : -gap * k;
    fill(c2, v, "#4b2a86");
    c2.fillStyle = "#35205f";
    c2.fillRect(v.x0, 1140, v.x1 - v.x0, v.y1 - 1135);
    for (const s of [0, 1]) {
      const q = pachi(t, !s), on = s ? k : 1 - k, w = q.res === 1 ? clamp(1 - (b - q.resAt - 0.9) / 0.3) : 0, x0 = ox + s * gap;
      if (x0 > v.x1 || x0 + 900 < v.x0) continue;
      c2.save();
      c2.beginPath();
      c2.rect(s ? x0 - 30 : v.x0 - 10, v.y0 - 10, s ? v.x1 - x0 + 60 : x0 + gap - 30 - v.x0 + 10, v.y1 - v.y0 + 20);
      c2.clip();
      c2.fillStyle = s ? "#a02f7c" : "#2c4f9e";
      c2.fillRect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, v.y1 - v.y0 + 20);
      if (w > 0) {
        c2.globalAlpha = w;
        rays(c2, v, x0 + 450, 430, -b * 0.4, s ? "#ffd84f" : "#8fd0ff", 16);
        c2.globalAlpha = 1;
      }
      c2.fillStyle = s ? "#702058" : "#1f3a78";
      c2.fillRect(v.x0 - 10, 1140, v.x1 - v.x0 + 20, v.y1);
      at(c2, x0, q.res === 1 ? jolt((b - q.resAt) * BEAT, 50, 10) * 14 : 0, 1, 0, () => {
        cabinet(c2, t, q, 1, s ? void 0 : ["#4fa3ff", "#9accff"]);
        player(c2, t, q, !s);
        if (q.res === 1) {
          impact(c2, 450, 433, (b - q.resAt) * BEAT, "#fffaf0", 330, 20);
          if (s) coins(c2, b - q.resAt, 450, 430);
        }
        if (q.res === 3 && b - q.resAt < 1) bubble(c2, 690, 90, "あら", spring((b - q.resAt) * BEAT, 22, 8) * (1 - ease((b - q.resAt - 0.7) / 0.3)), 0.08, [-60, 84]);
      });
      c2.restore();
      if (wide && on < 0.99) {
        c2.fillStyle = `rgba(20,12,50,${0.45 * (1 - on)})`;
        c2.fillRect(s ? x0 - 30 : v.x0, v.y0, s ? v.x1 - x0 + 30 : x0 + gap - 30 - v.x0, v.y1 - v.y0);
      }
    }
    const h = t.s.chart.marks.filter((m) => m.kind === "hai" && m.game === "meoshi" && m.beat <= b && m.beat > b - 0.9).pop();
    if (h) bubble(c2, ox + 660, 130, "はい！", spring((b - h.beat) * BEAT, 26, 9) * (1 - ease((b - h.beat - 0.7) / 0.2)), 0.06, [-60, 90], "#ffe45c");
  }
  function coins(c2, e, x, y, n = 16) {
    if (e < 0 || e > 2) return;
    for (let i = 0; i < n; i++) {
      const a = rnd(i) * TAU2, r = (260 + 260 * rnd(i + 9)) * out(e / 1.1), px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * 0.9 + 240 * e * e, s = 1 - ease((e - 1.2) / 0.7);
      if (i & 1) star(c2, px, py, 26 * s, "#ffe45c", e * 4 + i, 6);
      else at(c2, px, py, s, e * 5 + i, () => shape(c2, "#ff5d73", 6, () => c2.ellipse(0, 0, 24, 14, 0, 0, 7)));
    }
  }
  function all2(c2, v, t) {
    const b = t.b, rs = t.s.chart.rolls.filter((r2) => r2.game === "all2"), i = Math.max(0, rs.findIndex((r2, j) => b < (rs[j + 1]?.at ?? Infinity))), r = rs[i], n = t.notes[i], a = act(t, n.tap), T3 = [r.at + r.gap, r.at + r.gap * 2, a.ok ? a.at : a.dead], started = b >= r.at, big = n.snd.startsWith("jack"), won = a.ok && a.good ? b - a.at : -1, w = won >= 0 ? clamp(1 - (won - (big ? 2.4 : 0.5)) / 0.25) : 0;
    const pos = [0, 1, 2].map((k) => !started ? i ? 0 : [2, 1, 3][k] : b < T3[k] ? (b - (k < 2 ? T3[k] : n.tap)) * 5 : k < 2 || a.ok && a.good ? -0.35 * jolt((b - T3[k]) * BEAT, 38, 14) : a.ok ? 3 : 2), idle = act(t, -9, true), q = { stops: started ? T3 : [0, 0, 0], acts: [], spin: 0, res: started && b >= T3[2] ? a.ok ? a.good ? 1 : 2 : 3 : 0, resAt: T3[2], pos, now: [idle, idle, idle] };
    fill(c2, v, big && started && !a.ok ? "#3a2470" : "#ff8fb0");
    if (!(big && started && !a.ok)) rays(c2, v, 450, 330, b * 0.1, w > 0 ? "#ffe45c" : "#ffa9c2", 18);
    c2.fillStyle = "#6a3aa8";
    c2.fillRect(v.x0, 1040, v.x1 - v.x0, v.y1 - 1035);
    shape(c2, null, 9, () => {
      c2.moveTo(v.x0, 1040);
      c2.lineTo(v.x1, 1040);
    });
    const ro = started ? b - r.at : 9, pts = [];
    for (let j = 0; j <= 34; j++) {
      const u = j / 34, g = lerp(2.5, -2.35, u);
      pts.push([450 + Math.cos(g) * (400 + 12 * Math.sin(u * 11 + b * 3)), 430 + Math.sin(g) * 380 + 12 * Math.sin(u * 14 + b * 3)]);
    }
    dragonBody(c2, pts, (u) => 30 + 28 * Math.sin(Math.PI * clamp(u * 0.86 + 0.14)), b, [0.42, 0.74]);
    at(c2, 117, 14, 0.74, 0, () => cabinet(c2, t, q));
    const hd = pts[34], ra = dip(ro, 0.45);
    at(c2, hd[0] - 10, hd[1] + 30, 0.86 + 0.25 * ra, -0.1, () => dragonHead(c2, b, 0.15 + ra + w * 0.6, 0, 0));
    const COLX = [205, 450, 695], REEL2 = [312, 450, 588], COL = ["#8fd0ff", "#ff9ed6", "#ffe45c"], near = soon(t, a, r.gap * 1.2);
    for (const k of [0, 1, 2]) {
      const d = b - T3[k], ok = started && d >= 0 && (k < 2 || a.ok);
      if (ok && d < 0.8) {
        c2.save();
        c2.globalAlpha = 0.6 * (1 - ease((d - 0.4) / 0.4));
        c2.fillStyle = COL[k];
        c2.beginPath();
        c2.moveTo(COLX[k] - 80, 1130);
        c2.lineTo(REEL2[k] - 60, 400);
        c2.lineTo(REEL2[k] + 60, 400);
        c2.lineTo(COLX[k] + 80, 1130);
        c2.fill();
        c2.restore();
        impact(c2, REEL2[k], 334, d * BEAT, "#fffaf0", 110, 12);
      }
      const pr = ok ? dip(d, 0.45) : 0;
      oval(c2, COLX[k], 1140, 128, 36, "#24263f", 9);
      shape(c2, k === 2 ? hex("#ffc629", "#fff3a8", near) : ["#2f7bff", "#f0287a"][k], 9, () => {
        const h = 40 - 32 * pr + (k === 2 ? 12 * near : 0);
        c2.moveTo(COLX[k] - 106, 1136);
        c2.lineTo(COLX[k] - 106, 1136 - h);
        c2.quadraticCurveTo(COLX[k], 1112 - h, COLX[k] + 106, 1136 - h);
        c2.lineTo(COLX[k] + 106, 1136);
        c2.quadraticCurveTo(COLX[k], 1168, COLX[k] - 106, 1136);
      });
    }
    const leap = (tap) => {
      const d = tap - b, L = Math.min(0.8, r.gap * 0.95);
      return d > 0 && d < L ? Math.sin(Math.PI * (1 - d / L)) ** 0.8 : 0;
    }, cheer = w > 0 ? Math.abs(sway(b * 2)) * 0.5 : 0, y = 1100;
    const u0 = started ? leap(T3[0]) : 0, u1 = started ? leap(T3[1]) : 0;
    at(c2, COLX[0], y - 130 * Math.max(u0, cheer), 1, 0, () => clerk(c2, 0, 0, 1.1, 0, t, started && b < T3[1] ? 0 : 1, u0 * 0.6));
    at(c2, COLX[1], y - 130 * Math.max(u1, cheer), 0.9, 0, () => idolFig(c2, b, u1 > 0.05 ? { ...POSES[3], up: 0 } : POSES[1], 0, 1));
    const dn = a.ok ? b - a.at : 9, up = a.ok ? 0 : b < a.dead && started && b > T3[1] ? 0.55 * near : 0, fallen = !a.ok && b > a.dead && b - a.dead < 0.8;
    at(c2, COLX[2], y - 130 * Math.max(up, cheer), 1.06, 0, () => {
      if (fallen) c2.scale(1.4, 0.4);
      bboy(c2, b, up > 0.25 || cheer > 0.2 ? 2 : 0, dn < 0.4 ? dip(dn, 0.4) : 0, w);
    });
    if (won >= 0) {
      impact(c2, 450, 334, won * BEAT, "#fffaf0", 240, 18);
      if (big) coins(c2, won, 450, 400, 28);
    }
  }
  function count(c2, t, x, y) {
    const m = t.s.chart.marks.filter((q) => q.kind === "count" && q.beat <= t.b && q.beat > t.b - 0.95).pop();
    if (!m) return;
    const d = t.b - m.beat;
    at(c2, x, y, spring(d * BEAT, 26, 9) * (1 - ease((d - 0.8) / 0.15)), 0.08, () => {
      oval(c2, 0, 0, 104, 104, ["#ef3b36", "#ff9d2e", "#28b5ae"][(m.n ?? 1) - 1], 10);
      text(c2, String(m.n), 0, 6, 140, "#fffaf0");
    });
  }
  function end2(c2, v, t) {
    const f = t.lb, b = t.b, n = t.s.chart.notes[t.s.chart.notes.length - 1], h = hit(t.s, n) && t.s.at[n.id] <= b, a = t.s.at[n.id], e = h ? b - a : -1, dead = !h && t.s.judge[n.id] === 3, snap = h ? 1 : 0, bb = h ? a : b;
    const pic = () => {
      fill(c2, v, h ? "#ffe98a" : "#5b3a9c");
      rays(c2, v, 450, 600, h ? 0.2 : b * 0.08, h ? "#fff6c8" : "#6a48b0", 18);
      fill2(c2, v, 1e3, h ? "#ffb65c" : "#402674");
      const pts = [];
      for (let i = 0; i <= 30; i++) {
        const u = i / 30;
        pts.push([lerp(-60, 720, u) + 30 * Math.sin(u * 9), 420 - 170 * Math.sin(u * Math.PI) + 60 * Math.sin(u * 12 + bb)]);
      }
      dragonBody(c2, pts, (u) => 36 + 36 * Math.sin(Math.PI * clamp(u * 0.86 + 0.14)), bb);
      at(c2, 740, 330, 1.05, 0.1, () => dragonHead(c2, bb, h ? 0.7 : 0.2, 0, snap));
      at(c2, 250, 380, 0.52, 0.03, () => {
        const st = { stops: [0, 0, 0], acts: [], spin: 0, res: h ? 1 : 0, resAt: bb - 0.7, pos: [0, 0, 0], now: [act(t, -9, true), act(t, -9, true), act(t, -9, true)] };
        cabinet(c2, { ...t, b: bb }, st, 0);
      });
      clerk(c2, 50, 1040, 1.1, 0, t, h ? 0 : 1, h ? 0.5 : 0);
      clerk(c2, 850, 1040, 1.1, 1, t, h ? 0 : -1);
      at(c2, 700, 1080, 1, 0, () => idolFig(c2, bb, POSES[h ? 0 : 1], 0, h ? 1 : 0, "#36256e"));
      at(c2, 230, 1100, 1, 0, () => bboy(c2, bb, h ? 2 : 0, 0, snap));
    };
    if (h && e > 0.3) {
      fill(c2, v, "#2a2140");
      const s = lerp(1, 0.8, spring((e - 0.3) * BEAT, 14, 7));
      at(c2, 450, 560, s, -0.05 * spring((e - 0.3) * BEAT, 14, 7), () => {
        c2.translate(-450, -560);
        shape(c2, "#fffdf6", 10, () => c2.rect(-20, 40, 940, 1130));
        c2.save();
        c2.beginPath();
        c2.rect(20, 80, 860, 960);
        c2.clip();
        pic();
        c2.restore();
        shape(c2, null, 8, () => c2.rect(20, 80, 860, 960));
        text(c2, "みんなそろった日", 450, 1106, 70);
      });
    } else pic();
    if (!h) {
      const load = clamp(1 - (n.tap - b) / 1.2) * (dead ? 0 : 1);
      at(c2, 450, Math.min(v.y1, 1290) + 40, 1.3, 0, () => lamp(c2, b, 0, f > 3 ? load : 0));
    }
    if (dead) bubble(c2, 450, 640, "…あれ？", spring((b - a) * BEAT, 20, 8), 0, [0, 90]);
    if (f > 3) count(c2, t, 450, 250);
    if (h && e < 0.5) {
      c2.save();
      c2.globalAlpha = 1 - ease(e / 0.5);
      fill(c2, v, "#fffdf0");
      c2.restore();
    }
    const R = Math.hypot(v.x1 - v.x0, v.y1 - v.y0) * 0.62, r = f < 1.7 ? lerp(R, 0, ease(f / 1.5)) : f < 3 ? 0 : lerp(0, R, ease((f - 3) / 0.9));
    if (r < R) {
      c2.fillStyle = "#17122a";
      c2.beginPath();
      c2.rect(v.x0 - 5, v.y0 - 5, v.x1 - v.x0 + 10, v.y1 - v.y0 + 10);
      if (r > 1) {
        c2.closePath();
        c2.moveTo(450 + r, 600);
        c2.arc(450, 600, r, 0, TAU2, true);
      }
      c2.fill("evenodd");
      if (r > 1) shape(c2, null, 14, () => c2.arc(450, 600, r, 0, 7), "#ffe45c");
    }
  }

  // src/third.ts
  var GREEN = "#68b53f";
  var DARK = "#3d8a34";
  var PALE = "#a5dc6b";
  function goya(c2, q) {
    const st = q.step ?? 0, up = q.arms ?? 0;
    for (const d of [-1, 1]) {
      const l = Math.max(0, Math.sin(st * Math.PI) * d) * 26;
      shape(c2, null, 26, () => {
        c2.moveTo(d * 34, -52);
        c2.lineTo(d * 42, -12 - l);
      });
      shape(c2, null, 13, () => {
        c2.moveTo(d * 34, -52);
        c2.lineTo(d * 42, -12 - l);
      }, DARK);
      oval(c2, d * 50, -8 - l, 32, 13, "#ff8a3c", 7);
    }
    for (const d of [-1, 1]) {
      const h = [d * lerp(118, 132, up), lerp(-112, -262, up)];
      limb(c2, [d * 78, -170], [d * 136, lerp(-168, -190, up)], h, 30, 24, GREEN, DARK);
      oval(c2, h[0], h[1], 21, 20, GREEN, 7);
    }
    const body = (w) => {
      for (let i = 0; i <= 72; i++) {
        const a = i / 72 * TAU2, s = Math.sin(a), k = 1 + 0.045 * Math.sin(i * 1.7), wide = (92 - 16 * s * s * (s < 0 ? 1.6 : 0.4)) * w;
        c2.lineTo(Math.cos(a) * wide * k, -188 + s * 146 * w * k);
      }
      c2.closePath();
    };
    shape(c2, GREEN, 9, () => body(1));
    c2.save();
    c2.beginPath();
    body(1);
    c2.clip();
    c2.fillStyle = DARK;
    c2.beginPath();
    c2.ellipse(96, -150, 52, 190, 0.05, 0, 7);
    c2.fill();
    c2.fillStyle = PALE;
    c2.beginPath();
    c2.ellipse(-58, -240, 15, 56, 0.2, 0, 7);
    c2.fill();
    for (let i = 0; i < 26; i++) {
      const x = -84 + rnd(i + 3) * 168, y = -70 - rnd(i + 41) * 240;
      if (Math.abs(x) < 62 && y < -112 && y > -312) continue;
      oval(c2, x, y, 9, 8, i % 3 ? DARK : PALE, 0);
    }
    c2.restore();
    shape(c2, DARK, 7, () => {
      c2.moveTo(-26, -322);
      c2.quadraticCurveTo(-8, -340, -6, -366);
      c2.quadraticCurveTo(12, -380, 22, -364);
      c2.quadraticCurveTo(10, -344, 28, -322);
      c2.quadraticCurveTo(0, -308, -26, -322);
    });
    for (const d of [-1, 1]) {
      if (q.dizzy) {
        shape(c2, null, 9, () => {
          c2.moveTo(d * 32 - 15, -212);
          c2.lineTo(d * 32 + 15, -184);
          c2.moveTo(d * 32 + 15, -212);
          c2.lineTo(d * 32 - 15, -184);
        });
        continue;
      }
      oval(c2, d * 32, -196, 22, 23, "#fffaf0", 7);
      oval(c2, d * 28, -193, 8, 10, INK, 0);
      shape(c2, null, 14, () => {
        c2.moveTo(d * 10, -210);
        c2.lineTo(d * 58, -236);
      });
    }
    const tg = q.tongue ?? 0;
    if (q.dizzy) oval(c2, 0, -142, 15, 19, "#8d2338", 7);
    else {
      shape(c2, "#8d2338", 7, () => {
        c2.moveTo(-34, -136);
        c2.quadraticCurveTo(0, -164 + tg * 10, 34, -136);
        c2.quadraticCurveTo(0, -122 + tg * 22, -34, -136);
      });
      if (tg > 0) shape(c2, "#ff7a86", 6, () => {
        c2.moveTo(-15, -140);
        c2.lineTo(-13, -140 + 48 * tg);
        c2.quadraticCurveTo(0, -122 + 52 * tg, 13, -140 + 48 * tg);
        c2.lineTo(15, -140);
        c2.closePath();
      });
    }
    if (q.n) at(c2, 0, -268, q.big ?? 1, 0, () => text(c2, String(q.n), 0, 0, 92, "#ffe45c", 18));
  }
  var zori = (c2, s = 1) => at(c2, 0, 0, s, 0, () => {
    shape(c2, "#fffaf0", 9, () => {
      c2.moveTo(-40, 30);
      c2.bezierCurveTo(-62, -40, -70, -190, 0, -196);
      c2.bezierCurveTo(70, -190, 62, -40, 40, 30);
      c2.quadraticCurveTo(0, 62, -40, 30);
    });
    shape(c2, null, 22, () => {
      c2.moveTo(-46, -40);
      c2.quadraticCurveTo(-30, -120, 0, -146);
      c2.quadraticCurveTo(30, -120, 46, -40);
    });
    shape(c2, null, 11, () => {
      c2.moveTo(-46, -40);
      c2.quadraticCurveTo(-30, -120, 0, -146);
      c2.quadraticCurveTo(30, -120, 46, -40);
    }, "#2f8fe0");
  });
  var ring = (c2, x, y, r, a) => at(c2, x, y, r / 60, a, () => {
    shape(c2, GREEN, 9, () => {
      for (let i = 0; i < 40; i++) {
        const q = i / 40 * TAU2, k = 60 + 5 * Math.sin(q * 11);
        c2.lineTo(Math.cos(q) * k, Math.sin(q) * k);
      }
      c2.closePath();
    });
    oval(c2, 0, 0, 44, 44, "#e6f5c0", 0);
    oval(c2, 0, 0, 24, 22, "#c98f4a", 6);
  });
  var SPOT = [[165, 900, 1], [450, 900, 1], [735, 900, 1], [165, 590, 0.82], [450, 590, 0.82], [735, 590, 0.82], [118, 600, 0.8], [782, 600, 0.8]];
  function waveOf(t) {
    const t0 = t.b - t.lb, all = t.s.chart.foes.filter((f) => f.game !== "end3" && f.from >= t0 - 0.1), froms = [...new Set(all.map((f) => f.from))], k = Math.max(0, froms.filter((q) => q <= t.b + 0.35).length - 1), pick2 = (i) => all.filter((f) => f.from === froms[i]);
    return { all, now: pick2(k), old: pick2(k - 1), t0 };
  }
  function foe(c2, t, f) {
    const b = t.b, [x, y, s] = SPOT[f.pos], d = b - f.call;
    if (d < -0.35) return;
    const a = act(t, f.hit, f.demo), side = f.pos % 3 === 0 || f.pos === 6 ? -1 : f.pos === 7 || f.pos % 3 === 2 ? 1 : f.n & 1 ? 1 : -1, land = d > 0 ? dip(d, 0.4) : 0;
    if (a.ok) {
      const e = b - a.at, k = Math.max(0, e - 0.1);
      if (e > 1.6) return;
      const flat = e < 0.1 ? 1 : 1 - ease((e - 0.1) / 0.2);
      c2.save();
      c2.translate(x + side * k * 760, y - 1500 * k + 620 * k * k);
      c2.translate(0, -170 * s);
      c2.rotate(side * k * 9);
      c2.translate(0, 170 * s);
      c2.scale(s * (1 + 0.4 * flat), s * (1 - 0.45 * flat));
      goya(c2, { n: f.n, dizzy: true, arms: 1 });
      c2.restore();
      return;
    }
    const near = soon(t, a, 0.5), lost = b > a.dead, go2 = lost ? ease((b - Math.max(a.dead + 0.35, f.to - 0.75)) / 0.4) : 0;
    if (go2 >= 1) return;
    const fallY = d < 0 ? -(y - 150) * (d / 0.35) ** 2 : 0, hop = d > 0.4 && !lost ? 12 * Math.abs(Math.sin(b * Math.PI)) : 0, laugh = lost ? 22 * Math.abs(Math.sin(b * TAU2)) : 0;
    c2.save();
    c2.translate(x + side * go2 * 620, y + fallY - hop - laugh);
    c2.scale(s * (1 + 0.24 * land), s * (1 - 0.3 * land));
    if (near > 0) c2.rotate(0.05 * Math.sin(b * 34) * near);
    goya(c2, { n: d >= 0 ? f.n : void 0, big: spring(d * BEAT, 26, 9) * (1 + 0.45 * near + 0.5 * dip(d, 0.35)), tongue: lost ? 1 : 0, step: lost ? b * 2 : 0, arms: d < 0 ? 1 : lost ? 0.8 : 0.1 });
    c2.restore();
  }
  function hitter(c2, t, mate, ox, fs, y = 1050, boss2) {
    const b = t.b, list = fs.filter((f) => f.demo === mate).map((f) => ({ f, a: act(t, f.hit, f.demo) })), sw = list.filter((q2) => q2.a.ok).map((q2) => ({ at: q2.a.at, p: [SPOT[q2.f.pos][0], SPOT[q2.f.pos][1] - 200 * SPOT[q2.f.pos][2]] })), rest = [215, 1085];
    if (!mate) {
      for (const s of t.s.strays) if (s <= b && s > b - 1) sw.push({ at: s, p: [rest[0] + 130, 820] });
    }
    if (boss2 && b >= boss2.at) sw.push({ at: boss2.at, p: [450, 480] });
    sw.sort((p2, q2) => p2.at - q2.at);
    const last = sw[sw.length - 1], e = last ? b - last.at : 9, nx = list.find((q2) => !q2.a.ok && b <= q2.a.dead && q2.f.hit - b < 0.9), ready = nx ? mix([SPOT[nx.f.pos][0], SPOT[nx.f.pos][1] - 200 * SPOT[nx.f.pos][2]], rest, 0.72) : boss2 && boss2.near > 0 ? [215 - 50 * boss2.near, 1085 - 40 * boss2.near] : rest;
    const p = mix(last && e < 1 ? last.p : ready, ready, ease((e - 0.14) / 0.24)), a = lerp(-1.5, -1.95, ease((e - 0.14) / 0.2)), big = boss2 ? 1 + 0.9 * Math.max(boss2.near, b >= boss2.at ? 1 - ease((b - boss2.at - 0.5) / 0.4) : 0) : 1;
    const x = 450 + ox, q = [p[0] + ox, p[1]];
    at(c2, q[0], q[1], big, a + Math.PI / 2, () => zori(c2, 1.05));
    guest(c2, false, x, y - 6 * beatPulse(b), 0.86, 1, q, a, 0, 0.03 * sway(b), e < 0.5 ? dip(e, 0.5) : 0, mate);
    if (last && e < 0.7) {
      impact(c2, last.p[0], last.p[1], e * BEAT, "#fffaf0", 150, 14);
      const k = clamp(e / 0.12) * (1 - ease((e - 0.42) / 0.2));
      if (k > 0 && !boss2) at(c2, clamp(last.p[0] + 110, 210, 690), last.p[1] - 190, k, -0.14, () => text(c2, "ペシッ", 0, 0, 120, "#fffaf0", 26));
    }
  }
  function trellis(c2, v, b) {
    shape(c2, "#b97a42", 8, () => c2.rect(v.x0 - 20, 96, v.x1 - v.x0 + 40, 26));
    for (let x = Math.floor(v.x0 / 200) * 200 + 50; x < v.x1; x += 200) shape(c2, null, 6, () => {
      c2.moveTo(x, v.y0);
      c2.lineTo(x, 110);
    }, "#8a5a30");
    for (let i = Math.floor(v.x0 / 74) - 1; i * 74 < v.x1 + 80; i++) for (const r of [0, 1, 2]) {
      const x = i * 74 + r * 34, y = 118 - r * 62 + 16 * rnd(i * 3 + r + 90);
      at(c2, x, y, 0.9 + 0.35 * rnd(i + r * 7 + 200), 0.12 * sway(b / 2 + i) + rnd(i + r) - 0.5, () => shape(c2, (i + r) % 2 ? "#3f9c48" : "#2f7f42", 7, () => {
        for (let k = 0; k < 10; k++) {
          const a = k * TAU2 / 10 - Math.PI / 2, m = k & 1 ? 26 : 52;
          c2.lineTo(Math.cos(a) * m, Math.sin(a) * m);
        }
        c2.closePath();
      }));
    }
  }
  function yell(c2, t, x, y) {
    const h = t.s.chart.marks.filter((m) => m.kind === "hai" && m.beat <= t.b && m.beat > t.b - 0.8).pop();
    if (h) bubble(c2, x, y, "はい！", spring((t.b - h.beat) * BEAT, 28, 9) * 1.2 * (1 - ease((t.b - h.beat - 0.55) / 0.22)), -0.05, [30, 96], "#ffe45c");
  }
  var lifted = (c2, v, t, f) => {
    if (!t.s.chart.lesson) {
      f(c2, v, t);
      return;
    }
    c2.save();
    c2.translate(0, -120);
    f(c2, { ...v, y0: v.y0 + 120, y1: v.y1 + 120 }, t);
    c2.restore();
  };
  var zako = (c2, v, t) => lifted(c2, v, t, zakoScene);
  function zakoScene(c2, v, t) {
    const b = t.b, { all, now, old, t0 } = waveOf(t), me = now.some((f) => !f.demo);
    fill(c2, v, "#ffb03b");
    rays(c2, v, 450, 640, b * 0.06, "#ffc65e", 18);
    fill2(c2, v, 800, "#d9784a");
    c2.fillStyle = "#c9683c";
    for (let i = 0; i < 26; i++) {
      c2.beginPath();
      c2.ellipse(lerp(v.x0, v.x1, rnd(i + 5)), 840 + rnd(i + 60) * (v.y1 - 850), 30, 8, 0, 0, 7);
      c2.fill();
    }
    trellis(c2, v, b);
    for (const f of [...old, ...now].sort((p, q) => SPOT[p.pos][1] - SPOT[q.pos][1])) {
      oval(c2, SPOT[f.pos][0], SPOT[f.pos][1] + 4, b >= f.call && !act(t, f.hit, f.demo).ok ? 86 * SPOT[f.pos][2] : 0, 15, "rgba(90,40,30,.3)", 0);
      foe(c2, t, f);
    }
    const first = all[0]?.demo, sw = first ? ease((b - t0 - 7.6) / 0.9) : 1;
    if (sw < 1) hitter(c2, t, true, 1e3 * sw, all.filter((f) => f.demo));
    if (sw > 0) hitter(c2, t, false, -1e3 * (1 - sw), me ? now : []);
    yell(c2, t, 640, 900);
  }
  var RAINBOW = ["#ff3b5c", "#ff9d2e", "#ffe45c", "#3fd17a", "#38b6ff", "#a85cff"];
  function plus(c2, v, x, y, size, b, plain = false) {
    const s = v ? `+${v}` : "+0";
    c2.save();
    c2.translate(x, y);
    const g = c2.createLinearGradient(-size, -size * 0.5, size, size * 0.5), o = b * 0.4 % 1;
    for (let i = 0; i <= 6; i++) g.addColorStop(i / 6, RAINBOW[(i + Math.floor(o * 6)) % 6]);
    text(c2, s, 0, 0, size, INK, size * 0.24);
    text(c2, s, 0, 0, size, INK, size * 0.13, "#ffd84f");
    text(c2, s, 0, 0, size, plain ? "#c9c2d8" : "#fffaf0", size * 0.05, INK);
    if (!plain) {
      c2.fillStyle = g;
      c2.fillText(s, 0, 0);
      c2.globalAlpha = 0.5;
      c2.fillStyle = "#fff";
      c2.save();
      c2.beginPath();
      c2.rect(-1e3, -size * 0.4, 2e3, size * 0.24);
      c2.clip();
      c2.fillText(s, 0, 0);
      c2.restore();
    }
    c2.restore();
  }
  var FULL = 19e3;
  var BOSS = 7777;
  function sums(t) {
    let n = 0, last = 0, boss2 = false;
    const s = t.s, ch2 = s.chart;
    for (const q of ch2.notes) if (hit(s, q) && s.at[q.id] <= t.b) {
      if (q.game === "end3") last++;
      else if (q.snd.startsWith("boss")) boss2 = true;
      else n += q.game === "nose" ? ch2.pushes.find((p) => p.beat === q.tap)?.val ?? 0 : 100;
    }
    const gain = boss2 ? Math.min(BOSS, FULL - 3 - n) : 0;
    return { all: n + gain + last, gain };
  }
  var sumUp = (t) => sums(t).all;
  function total(c2, t, y, x = 450) {
    const n = sumUp(t), a = t.acts.length ? t.b - t.acts[t.acts.length - 1] : 9;
    at(c2, x, y, 1 + 0.12 * dip(a, 0.3), 0, () => {
      shape(c2, INK, 8, () => c2.roundRect(-210, -44, 420, 88, 44));
      c2.save();
      c2.beginPath();
      c2.roundRect(-206, -40, 412, 80, 40);
      c2.clip();
      c2.fillStyle = n >= FULL ? "#e0342f" : "#8a4fd0";
      c2.fillRect(-206, -40, 412 * n / FULL, 80);
      c2.restore();
      c2.font = "1px sans-serif";
      text(c2, "合計", -132, 3, 40, "#ffe45c");
      text(c2, n.toLocaleString("en-US"), 56, 4, 62, "#fffaf0");
    });
  }
  var nose = (c2, v, t) => lifted(c2, v, t, noseScene);
  function slip(c2, x, y, a, off) {
    const m = c2.getTransform(), ux = Math.cos(a), uy = Math.sin(a), R = 4e3, D = (p, q) => [m.a * p + m.c * q + m.e, m.b * p + m.d * q + m.f], k = Math.hypot(m.a, m.b);
    c2.save();
    c2.setTransform(1, 0, 0, 1, 0, 0);
    c2.beginPath();
    for (const [p, q] of [[-R, 0], [R, 0], [R, R], [-R, R]]) c2.lineTo(...D(x + ux * p - uy * q, y + uy * p + ux * q));
    c2.closePath();
    c2.clip();
    c2.drawImage(c2.canvas, off * k * ux, off * k * uy);
    c2.restore();
  }
  var CUTS = [[450, 370, -0.42], [450, 370, 0.4], [450, 430, -0.08], [450, 270, 0.12], [450, 480, 0.55], [450, 340, -0.9]];
  var slab = (c2, w, h, y = 0) => {
    const k = h * 0.3;
    for (const [p, q] of [[-w + k, -h], [w - k, -h], [w, -h + k], [w, h - k], [w - k, h], [-w + k, h], [-w, h - k], [-w, -h + k]]) c2.lineTo(p, y + q);
    c2.closePath();
  };
  function pushKey(c2, w, dn, lit, b, fire = true) {
    const h = w * 0.42, line = Math.max(5, w * 0.04), u = h * (0.26 - 0.3 * dn);
    if (fire && lit > 0) for (const [d, s] of [[-0.78, 1], [0.78, 1], [-0.42, 1.35], [0.42, 1.3], [0, 1.6]]) flame(c2, d * w, h * 0.4, s * lit * (w / 230), b * 0.5 + d, 9);
    shape(c2, "#14102c", line, () => slab(c2, w * 1.13, h * 1.26, h * 0.12));
    shape(c2, hex("#8a90ad", "#ffcf3d", lit), line, () => slab(c2, w * 1.11, h * 1.24));
    shape(c2, hex("#4a4f70", "#a3152f", lit), line * 0.8, () => slab(c2, w * 0.98, h));
    shape(c2, hex("#737a9c", "#f5323f", lit), line, () => slab(c2, w * 0.95, h * 0.92, -u));
    shape(c2, hex("#868db0", "#ff6a5c", lit), 0, () => slab(c2, w * 0.82, h * 0.66, -u));
    c2.save();
    c2.globalAlpha = 0.5;
    shape(c2, "#fff", 0, () => c2.roundRect(-w * 0.74, -u - h * 0.72, w * 1.1, h * 0.13, h * 0.06));
    c2.restore();
    text(c2, "PUSH", 0, -u + h * 0.06, w * 0.52, hex("#c3c8dc", "#fffaf0", lit), w * 0.12);
  }
  var OSE = [["押", 200, 285, 270, -0.12], ["せ", 610, 625, 260, -0.06], ["！", 775, 560, 290, 0.14]];
  var WORDS = { 1: [OSE], 2: [[OSE[0]], [OSE[1], OSE[2]]], 3: OSE.map((g) => [g]), 6: [["ボ", 158, 290, 200, -0.14], ["タ", 350, 232, 200, -0.05], ["ン", 550, 232, 200, 0.05], ["を", 742, 295, 180, 0.14], ["押", 240, 632, 240, -0.08], ["せ", 660, 632, 235, 0.06]].map((g) => [g]) };
  var LCD = { x: 62, w: 776, bottom: 738 };
  var REEL = [[1, 2, 0, 4, 1, 3], [2, 1, 4, 0, 3, 1], [4, 1, 2, 1, 0, 3]];
  function slot(c2, v, b, q, screen) {
    const y0 = v.y0 < -140 ? -60 : 24;
    fill(c2, v, "#8f1638");
    rays(c2, v, 450, 500, 0.1, "#a11d43", 22);
    shape(c2, "#d3264f", 11, () => c2.roundRect(-14, y0 - 46, 928, 1500, 64));
    for (const d of [-1, 1]) for (let i = 0, n = 9, h = (LCD.bottom - y0) / n; i < n; i++) {
      const on = q.lamp > 0 && (i + Math.floor(b * 2)) % 3 === 0;
      shape(c2, on ? "#ffe45c" : q.lamp > 0 ? "#ff6f8f" : "#ff4a5e", 6, () => {
        const x = 450 + d * 424, y = y0 + i * h;
        c2.moveTo(x - 22, y + 10);
        c2.lineTo(x + 22, y + 4);
        c2.lineTo(x + 22, y + h - 10);
        c2.lineTo(x - 22, y + h - 4);
        c2.closePath();
      });
    }
    shape(c2, "#2a2747", 10, () => c2.roundRect(LCD.x - 12, y0 - 12, LCD.w + 24, 966 - y0, 30));
    c2.save();
    c2.beginPath();
    c2.roundRect(LCD.x, y0, LCD.w, LCD.bottom - y0, 22);
    c2.clip();
    screen(y0);
    c2.restore();
    for (let k = 0; k < 3; k++) {
      const x = 92 + k * 244, w = 228, y = 756, h = 178;
      c2.save();
      c2.beginPath();
      c2.roundRect(x, y, w, h, 8);
      c2.clip();
      const g = c2.createLinearGradient(0, y, 0, y + h);
      g.addColorStop(0, "#a9b0c8");
      g.addColorStop(0.3, "#fffdf8");
      g.addColorStop(0.7, "#fffdf8");
      g.addColorStop(1, "#a9b0c8");
      c2.fillStyle = g;
      c2.fillRect(x, y, w, h);
      const p = q.turns[k], f = Math.floor(p);
      for (let m = -2; m <= 2; m++) {
        const n = REEL[k];
        at(c2, x + w / 2, y + h / 2 + (m + p - f) * 84, 0.66, 0, () => symbol(c2, n[((f - m) % 6 + 6) % 6]));
      }
      c2.restore();
    }
    shape(c2, "#fff1ea", 10, () => {
      c2.moveTo(6, 966);
      c2.lineTo(894, 966);
      c2.lineTo(940, 1096);
      c2.lineTo(-40, 1096);
      c2.closePath();
    });
    shape(c2, "#ffd3cf", 0, () => {
      c2.moveTo(286, 972);
      c2.lineTo(614, 972);
      c2.lineTo(660, 1090);
      c2.lineTo(240, 1090);
      c2.closePath();
    });
    oval(c2, 142, 1036, 84, 36, "#2a2747", 8);
    oval(c2, 142, 1026, 68, 28, "#ef3b36", 7);
    text(c2, "MAXBET", 142, 1028, 26, "#fffaf0", 7);
    at(c2, 450, 1034, 1, 0, () => pushKey(c2, 128, q.dn, q.lit, b, false));
    shape(c2, "#2a2747", 8, () => c2.roundRect(664, 998, 186, 66, 12));
    text(c2, q.credit, 757, 1033, 46, "#5dff9c");
    shape(c2, "#d3264f", 10, () => {
      c2.moveTo(-40, 1096);
      c2.lineTo(940, 1096);
      c2.lineTo(900, 1300);
      c2.lineTo(0, 1300);
      c2.closePath();
    });
    [330, 450, 570].forEach((x, k) => {
      const dn = q.stops?.[k] ?? 0;
      oval(c2, x, 1156, 42, 40, "#c3cad8", 7);
      oval(c2, x, 1156 + 5 * dn, 30 - 4 * dn, 28 - 4 * dn, dn > 0.2 ? "#ffe45c" : "#ef3b36", 6);
    });
    shape(c2, null, 26, () => {
      c2.moveTo(120, 1140);
      c2.lineTo(96, 1158);
    });
    oval(c2, 90, 1162, 40, 40, "#2b2946", 8);
    oval(c2, 78, 1148, 10, 6, "#a9aacb", 0, -0.6);
  }
  function noseScene(c2, v, t) {
    const b = t.b, t0 = b - t.lb, mine2 = t.s.chart.pushes.filter((p) => p.cue >= t0 - 0.1 && p.cue < t0 + 49).map((p) => ({ p, a: act(t, p.beat) })), won = mine2.filter((q) => q.a.ok), last = won[won.length - 1], e = last ? b - last.a.at : 9, k = won.length, bad = mine2.filter((q) => b > q.a.dead).pop(), be = bad ? b - bad.a.dead : 9, hot = clamp(1 - (e - 0.8) / 0.6);
    const lc = mine2.filter((q) => b >= q.p.cue).pop(), g = lc ? mine2.findIndex((q) => q.p.beat > lc.p.cue) : -1, G = lc ? mine2.slice(g).filter((q) => q.p.cue < mine2[g].p.beat) : [], end = (q) => Math.min(q.a.at, q.a.dead), slash = !!G[0]?.p.slash, mono = slash ? clamp((b - G[0].p.cue) / 0.08) * (1 - clamp((b - end(G[0])) / 0.08)) : 0;
    const X0 = LCD.x, W = LCD.w, lu = won.length ? dip(e, 0.3) : 0, first = G[0], over = G.length ? b - end(G[G.length - 1]) : 9, lit = first ? clamp((b - first.p.beat + 0.9) / 0.3) * (1 - clamp(over / 0.25)) : 0;
    slot(c2, v, b, { dn: lu, lit, turns: [0, 1, 2].map(() => k ? k - 1 + out(e / 0.3) : 0), lamp: 1, credit: String(Math.min(50, 3 + k * 2)) }, (Y0) => {
      const H = LCD.bottom - Y0;
      const BG = [["#e8308a", "#ff6fb4"], ["#ff7a1e", "#ffb04a"], ["#1fa7a0", "#5fd8cc"], ["#6a3fd0", "#9a78f0"]][Math.floor(t.lb / 4) % 4];
      fill(c2, v, hot > 0 ? BG[0] : "#33205f");
      rays(c2, v, 450, 400, b * 0.12, hot > 0 ? BG[1] : "#402a75", 18);
      const intro = !t.fast && t.lb < 3.8;
      if (intro) for (const [i, s] of ["上乗せ", "チャンス！"].entries()) {
        const d = t.lb - i * 1, x = 1 - ease((t.lb - 3.4) / 0.35);
        if (d > 0) at(c2, 450, 290 + i * 190, (d < 0.12 ? lerp(2.4, 1, d / 0.12) : 1 + 0.06 * jolt((d - 0.12) * BEAT, 34, 9)) * x, -0.06, () => {
          text(c2, s, 0, 0, 170 - i * 34, INK, 46);
          text(c2, s, 0, 0, 170 - i * 34, i ? "#ffe45c" : "#ff6fb4", 20, "#fffaf0");
        });
      }
      const number = () => {
        const old = G.length && last && last.a.at < G[0].p.cue ? clamp((b - G[0].p.cue) / 0.15) : 0;
        if (!last || e >= 6 || old >= 1) return;
        const n = String(last.p.val).length, size = [0, 200, 200, 190, 165][n], fall2 = e < 0.12 ? lerp(2.4, 1, e / 0.12) : 1 + 0.1 * jolt((e - 0.12) * BEAT, 34, 9), shake = 14 * jolt(e * BEAT, 60, 7);
        coins(c2, e, 450, 340, 22);
        at(c2, 450 + shake, 196, fall2 * (1 - old), -0.05 + 0.02 * sway(b), () => plus(c2, last.p.val, 0, 0, size, b));
        if (e < 0.5) impact(c2, 450, 200, e * BEAT, "#fffaf0", 300, 24);
        for (let i = 0; i < 10; i++) {
          const a = i * 0.63 + k, r = 330 + 90 * out(e / 0.5);
          star(c2, 450 + Math.cos(a) * r * 1.1, 250 + Math.sin(a) * r * 0.7, 30 * hot * (0.7 + 0.3 * Math.sin(b * 9 + i)), i & 1 ? "#ffe45c" : "#fffaf0", b + i);
        }
      };
      if (mono > 0) number();
      if (mono > 0) {
        c2.save();
        c2.globalAlpha = mono;
        c2.globalCompositeOperation = "saturation";
        c2.fillStyle = "#000";
        c2.fillRect(X0, Y0, W, H);
        c2.globalCompositeOperation = "source-over";
        c2.fillStyle = "rgba(20,16,30,.28)";
        c2.fillRect(X0, Y0, W, H);
        c2.restore();
      }
      const cuts = !slash ? [] : G.map((q, i) => ({ s: CUTS[i % 6], d: b - q.p.cue, gone: end(q) })).filter((x) => x.d >= 0 && b < x.gone + 0.14);
      if (mono > 0) for (const { s, d, gone } of cuts.slice(-2)) slip(c2, s[0], s[1], s[2], 34 * out(d / 0.12) * (1 - clamp((b - gone) / 0.14)));
      for (const { s, d, gone } of cuts) at(c2, s[0], s[1], 1, s[2], () => {
        const w = (1 - clamp((b - gone) / 0.14)) * (7 + 34 * (1 - ease(d / 0.35))), L = 1500, x0 = lerp(-L, L, clamp(d / 0.1));
        shape(c2, "#fffaf0", 0, () => {
          c2.moveTo(-L, 0);
          c2.lineTo(0, -w);
          c2.lineTo(x0, 0);
          c2.lineTo(0, w);
          c2.closePath();
        });
        if (d < 0.5) at(c2, -150, -96, spring(d * BEAT, 30, 10) * (1 - ease((d - 0.3) / 0.2)), 0, () => text(c2, "ズバッ", 0, 0, 112, "#fffaf0", 26));
      });
      const Y = 455, R = 200, nx = G.find((q) => b <= end(q) && !q.a.ok), leave = 1 - ease((over - 0.35) / 0.25), close = (q) => soon(t, q.a, Math.min(1, q === G[0] ? 1 : q.p.beat - G[G.indexOf(q) - 1].p.beat));
      if (G.length && leave > 0) {
        const d0 = b - G[0].p.cue, u = G.filter((q) => q.a.ok).pop(), near = nx ? close(nx) : 0, words = WORDS[G.length] ?? G.map(() => OSE);
        if (near > 0) at(c2, 450, Y, 1, 0, () => {
          const q = 60 + 170 * (1 - near);
          shape(c2, null, 22, () => slab(c2, R + q, R * 0.42 + q));
          shape(c2, null, 11, () => slab(c2, R + q, R * 0.42 + q), "#ffe45c");
        });
        at(c2, 450, Y, (d0 < 0.12 ? lerp(2.2, 1, d0 / 0.12) : 1 + 0.07 * jolt((d0 - 0.12) * BEAT, 36, 10)) * (1 + 0.06 * near * near) * leave, 0, () => pushKey(c2, R, u ? dip(b - u.a.at, 0.3) : 0, lit, b));
        if (u) impact(c2, 450, Y, (b - u.a.at) * BEAT, "#ffe45c", 320, 18);
        G.forEach((q, i) => {
          const d = b - q.p.cue, n = q === nx ? close(q) : 0, gone = q.a.ok ? (b - q.a.at) / 0.4 : 0, drop = q.a.ok ? 0 : clamp((b - q.a.dead) / 0.4);
          if (d < 0 || gone >= 1 || drop >= 1) return;
          for (const [w, x, y, size, tilt] of words[i]) {
            const s = (d < 0.12 ? lerp(2.6, 1, d / 0.12) : 1 + 0.08 * jolt((d - 0.12) * BEAT, 36, 10)) * (1 + 0.14 * n * n + 0.7 * gone), g2 = out(gone);
            c2.save();
            c2.globalAlpha *= 1 - Math.max(gone, drop);
            at(c2, x + (x - 450) * 0.9 * g2, y + (y - Y) * 0.9 * g2 + 160 * drop * drop, s, tilt * (1 + 3 * g2) + 0.5 * drop, () => {
              text(c2, w, 0, 0, size, INK, size * 0.24);
              text(c2, w, 0, 0, size, hex("#c9cde2", "#ff3b3b", drop > 0 ? 0 : lit), size * 0.09, hex("#5a6088", "#ffe45c", drop > 0 ? 0 : lit));
            });
            c2.restore();
          }
        });
      }
      if (mono <= 0) number();
      if (be < 1 && be < e) at(c2, 450, 200 + 60 * ease((be - 0.5) / 0.5), 0.6 * spring(be * BEAT, 22, 9) * (1 - ease((be - 0.7) / 0.3)), 0.14, () => plus(c2, 0, 0, 0, 180, b, true));
      if (!intro) at(c2, 450, Y0 + 50, 0.82, 0, () => total(c2, t, 0, 0));
    });
  }
  function all3(c2, v, t) {
    const b = t.b, { now, old, t0 } = waveOf(t), r = t.s.chart.rolls.find((q) => q.game === "all3"), bn = t.notes.find((n2) => n2.snd.startsWith("boss")), a = act(t, bn.tap), fin = b >= r.at - 0.4, e = a.ok ? b - a.at : -1, near = b >= r.at + r.gap * 2 ? soon(t, a, 1.9) : 0, dark = fin && !a.ok && b < a.dead + 0.4;
    const sl = t.acts.filter((q) => q >= t0).pop(), se = sl === void 0 ? 9 : b - sl, hot = clamp(1 - (se - 0.5) / 0.4), n = t.acts.length;
    fill(c2, v, dark ? "#2b1a50" : hot > 0 ? ["#ff5d8a", "#ff9d2e", "#2fb8ae"][n % 3] : "#7b46c9");
    rays(c2, v, 450, 520, b * 0.1, dark ? "#352262" : hot > 0 ? "#ffd84f" : "#8f5cdc", 18);
    fill2(c2, v, 760, dark ? "#1c1138" : "#5a2fa0");
    trellis(c2, v, b);
    if (!(a.ok && e > 0.1)) {
      const cn = fin ? clamp(Math.floor((b - r.at) / r.gap) + 1, 0, 3) : 0, cd = cn ? b - (r.at + (cn - 1) * r.gap) : 9, stomp = fin ? dip(cd, 0.5) : now.reduce((m, f) => Math.max(m, dip(b - f.call, 0.35)), 0), lost = b > a.dead, s = 1.72 + (fin ? 0.13 * cn : 0), flat = a.ok ? 1 : 0;
      oval(c2, 450, 798, 190, 26, "rgba(20,10,40,.4)", 0);
      c2.save();
      c2.translate(450, 796 - (lost ? 30 * Math.abs(Math.sin(b * TAU2)) : 5 * beatPulse(b)));
      c2.scale(s * (1 + 0.12 * stomp + 0.3 * flat), s * (1 - 0.14 * stomp - 0.35 * flat));
      if (near > 0) c2.rotate(0.03 * Math.sin(b * 40) * near);
      goya(c2, { n: cn && !lost ? cn : void 0, big: 1.15 * spring(cd * BEAT, 24, 8), tongue: lost ? 1 : 0, arms: stomp * 0.6 + (lost ? 0.8 : 0.15), dizzy: a.ok });
      if (!a.ok) for (const d of [-1, 1]) shape(c2, "#fffaf0", 6, () => {
        c2.moveTo(0, -158);
        c2.bezierCurveTo(d * 20, -176, d * 60, -168, d * 84, -188);
        c2.bezierCurveTo(d * 74, -146, d * 30, -140, 0, -150);
        c2.closePath();
      });
      c2.restore();
    } else {
      for (let i = 0; i < 16; i++) {
        const q = i / 16 * TAU2 + rnd(i), sp = 420 + 420 * rnd(i + 20), x = 450 + Math.cos(q) * sp * e, y = 560 + Math.sin(q) * sp * e * 0.8 + 210 * e * e - 260 * e;
        ring(c2, x, y, 46 + 34 * rnd(i + 50), e * (i & 1 ? 4 : -4));
      }
      coins(c2, e, 450, 520, 26);
    }
    for (const f of [...old, ...now].sort((p, q) => SPOT[p.pos][1] - SPOT[q.pos][1])) foe(c2, t, f);
    hitter(c2, t, false, 0, fin ? [] : now, 1060, { at: a.at, near });
    if (a.ok) at(c2, 450, 330, e < 0.12 ? lerp(2.6, 1, e / 0.12) : 1 + 0.12 * jolt((e - 0.12) * BEAT, 30, 7), -0.05, () => plus(c2, sums(t).gain, 0, 0, 196, b));
    else if (se < 0.8 && !fin) at(c2, 450, 262 - 30 * out(se / 0.3), (se < 0.1 ? lerp(1.9, 1, se / 0.1) : 1) * (1 - ease((se - 0.6) / 0.2)), 0.04 * (n & 1 ? 1 : -1), () => plus(c2, 100, 0, 0, 210, b));
    total(c2, t, v.y0 < -140 ? -40 : 74, 400);
    yell(c2, t, 660, 960);
  }
  var plainText = (c2, s, x, y, size, col, w = 500, edge = 0) => {
    c2.font = `${w} ${size}px "Hiragino Sans", "Noto Sans JP", "Yu Gothic", sans-serif`;
    c2.textAlign = "center";
    c2.textBaseline = "middle";
    if (edge) {
      c2.lineJoin = "round";
      c2.lineWidth = edge;
      c2.strokeStyle = "#1a5a4a";
      c2.strokeText(s, x, y);
    }
    c2.fillStyle = col;
    c2.fillText(s, x, y);
  };
  var sheets = (n) => n < 1e3 ? String(n).padStart(3, "0") : n.toLocaleString("en-US");
  var LINE = [{ x: 450, y: 830, s: 1.75, reel: 1 }, { x: 715, y: 735, s: 1.2, reel: 2 }, { x: 185, y: 735, s: 1.2, reel: 0 }];
  function end3(c2, v, t) {
    const b = t.b, foes = t.s.chart.foes.filter((f) => f.game === "end3").map((f, i) => ({ f, a: act(t, f.hit), ...LINE[i] })), gone = (q) => Math.min(q.a.at, q.a.dead), last = foes[2], left = FULL - sumUp(t), over = b - gone(last) - (left ? 1 : 0.5), won = foes.filter((q) => q.a.ok).pop(), e = won ? b - won.a.at : 9;
    const turns = [0, 1, 2].map((r) => {
      const q = foes.find((o) => o.reel === r), z = Math.min(b, gone(q)) - t.s.chart.finale;
      return Math.max(0, Math.ceil(z * 7) * (b > gone(q) ? 1 : 0) + (b > gone(q) ? -0.3 * jolt((b - gone(q)) * BEAT, 38, 14) : z * 7));
    });
    slot(c2, v, b, { dn: 0, lit: 0, turns, stops: [0, 1, 2].map((r) => {
      const q = foes.find((o) => o.reel === r);
      return q.a.ok ? dip(b - q.a.at, 0.4) : 0;
    }), lamp: over < 0 ? 1 : 0, credit: "50" }, (y0) => {
      if (over >= 0) {
        const g = c2.createLinearGradient(0, y0, 0, LCD.bottom);
        g.addColorStop(0, "#0d0b18");
        g.addColorStop(0.65, "#10122c");
        g.addColorStop(1, "#1f3f9a");
        c2.fillStyle = g;
        c2.fillRect(LCD.x, y0, LCD.w, LCD.bottom - y0);
        plainText(c2, left ? "閉店のお時間です" : "コンプリートしました", 450, 170, 68, "#f4f4f8", 600);
        plainText(c2, left ? "つづきは、またのご来店で。" : "本日のリズムは、ここまでです。", 450, 256, 38, "#d9dbe6");
        plainText(c2, left ? `残り ${sheets(left)} 枚` : `${FULL.toLocaleString("en-US")} 枚`, 450, 440, 98, "#f4f4f8", 600);
        plainText(c2, left ? "お忘れもののないよう、お帰りください。" : "手を止めて、水分をおとりください。", 450, 600, 32, "#a9b0cc");
        return;
      }
      const hot = clamp(1 - (e - 0.4) / 0.4);
      fill(c2, v, hot > 0 ? "#ff7a1e" : "#4b2a86");
      rays(c2, v, 450, 420, b * 0.1, hot > 0 ? "#ffb04a" : "#5f3aa6", 18);
      for (const { f, a, x, y, s } of [...foes].reverse()) {
        const d = b - f.call;
        if (d < -0.35) continue;
        const side = x < 400 ? -1 : 1;
        if (a.ok) {
          const h = b - a.at, k = Math.max(0, h - 0.1), flat = h < 0.1 ? 1 : 1 - ease((h - 0.1) / 0.2);
          if (h < 1.6) {
            c2.save();
            c2.translate(x + side * k * 900, y - 1500 * k + 500 * k * k);
            c2.translate(0, -170 * s);
            c2.rotate(side * k * 9);
            c2.translate(0, 170 * s);
            c2.scale(s * (1 + 0.4 * flat), s * (1 - 0.45 * flat));
            goya(c2, { n: f.n, dizzy: true, arms: 1 });
            c2.restore();
          }
          continue;
        }
        const near = soon(t, a, 0.5), lost = b > a.dead, fall2 = d < 0 ? -900 * (d / 0.35) ** 2 : 0, land = dip(d, 0.4);
        c2.save();
        c2.translate(x, y + fall2 - (lost ? 22 * Math.abs(Math.sin(b * TAU2)) : 6 * beatPulse(b)));
        c2.scale(s * (1 + 0.2 * land), s * (1 - 0.25 * land));
        if (near > 0) c2.rotate(0.05 * Math.sin(b * 34) * near);
        goya(c2, { n: d >= 0 ? f.n : void 0, big: spring(d * BEAT, 26, 9) * (1 + 0.4 * near + 0.5 * dip(d, 0.35)), tongue: lost ? 1 : 0, arms: d < 0 ? 1 : lost ? 0.8 : 0.1 });
        c2.restore();
      }
      if (won && e < 0.6) {
        const [x, y] = [won.x, won.y - 200 * won.s], k = 1 - ease((e - 0.3) / 0.25);
        at(c2, x + 60 + 500 * (1 - k), y + 230 + 400 * (1 - k), 1.5, -0.5 + 0.25 * dip(e, 0.3), () => zori(c2));
        impact(c2, x, y, e * BEAT, "#fffaf0", 200, 16);
        at(c2, clamp(x + 60, 240, 660), 300, clamp(e / 0.12) * k, -0.14, () => text(c2, "ペシッ", 0, 0, 130, "#fffaf0", 28));
      }
      plainText(c2, left <= 3 ? "もうすぐコンプリートです" : "コンプリートまで", 450, 84, 56, "#d8fff2", 700, 12);
      plainText(c2, `残り${sheets(left)}枚`, 450, 158, 64 * (1 + 0.3 * dip(e, 0.3)), "#d8fff2", 700, 12);
    });
  }

  // src/scenes.ts
  function makeView(w, h) {
    const s = Math.min(w / 900, h / 1200), vw = w / s, vh = h / s, x0 = 450 - vw / 2, y0 = -(vh - 1200) * 0.62;
    return { w, h, s, x0, x1: x0 + vw, y0, y1: y0 + vh };
  }
  var wob = (t, f = 20, d = 8) => t.acts.reduce((k, a) => t.b > a && t.b - a < 4 ? k + jolt((t.b - a) * BEAT, f, d) : k, 0);
  var beatPulse = (b) => Math.exp(-((b % 1 + 1) % 1) * 5);
  var sway = (b) => Math.sin(b * Math.PI);
  var rnd = (i) => (Math.sin(i * 127.1) * 43758.5453 % 1 + 1) % 1;
  var poly = (c2, ps) => {
    ps.forEach((p, i) => i ? c2.lineTo(...p) : c2.moveTo(...p));
    c2.closePath();
  };
  var at = (c2, x, y, s, r, f) => {
    c2.save();
    c2.translate(x, y);
    c2.rotate(r);
    c2.scale(s, s);
    f();
    c2.restore();
  };
  function impact(c2, x, y, age, col = "#fff", r = 90, n = 9) {
    if (age < 0 || age > 0.24) return;
    const k = age / 0.24;
    c2.strokeStyle = col;
    c2.lineCap = "round";
    c2.lineWidth = 13 * (1 - k) + 1;
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.283 + 0.3, p = r * (0.55 + out(k) * 0.75), q = r * (0.75 + out(k) * 1.05);
      c2.beginPath();
      c2.moveTo(x + Math.cos(a) * p, y + Math.sin(a) * p);
      c2.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
      c2.stroke();
    }
  }
  function bubble(c2, x, y, txt, s, rot = 0, tail = [-40, 90], fill3 = "#fff") {
    if (s <= 0.02) return;
    at(c2, x, y, s, rot, () => {
      c2.font = '66px HanaPop, "Hiragino Maru Gothic ProN", sans-serif';
      const w = c2.measureText(txt).width / 2 + 38;
      shape(c2, fill3, 7, () => {
        c2.moveTo(-14, 40);
        c2.lineTo(...tail);
        c2.lineTo(28, 40);
      });
      shape(c2, fill3, 7, () => c2.ellipse(0, 0, w, 58, 0, 0, 7));
      c2.fillStyle = fill3;
      c2.beginPath();
      c2.ellipse(4, 36, 20, 16, 0, 0, 7);
      c2.fill();
      c2.fillStyle = INK;
      c2.textAlign = "center";
      c2.textBaseline = "middle";
      c2.fillText(txt, 0, 4);
    });
  }
  function nut(c2, x, y, r, rot) {
    at(c2, x, y, r / 46, rot, () => {
      oval(c2, 0, 0, 46, 43, "#8a5230", 7);
      shape(c2, null, 5, () => {
        for (const k of [-24, 0, 24]) {
          c2.moveTo(k, -30);
          c2.quadraticCurveTo(k * 1.5, 0, k, 30);
        }
      }, "#6b3b20");
      for (const [a, b] of [[-12, -14], [10, -16], [0, 4]]) oval(c2, a, b, 5.5, 6.5, INK, 0);
      oval(c2, -20, -26, 9, 5, "#c08a5c", 0, -0.6);
    });
  }
  var BUTT = [318, 742];
  function shisa(c2, b, sq, awake, load) {
    const br = Math.sin(b * Math.PI / 2) * 7, col = "#ee7f45", sh = "#d4622f", mane = "#1c9f97", by = BUTT[1] + sq * 34, bx = BUTT[0] - sq * 12;
    oval(c2, 500, 938, 410, 34, "rgba(120,70,40,.25)", 0);
    at(c2, bx - 82, by - 78, 1, -0.5 + 0.16 * sway(b) - sq * 0.9, () => {
      shape(c2, mane, 8, () => {
        c2.moveTo(16, 24);
        c2.bezierCurveTo(-60, 0, -96, -60, -52, -112);
        c2.bezierCurveTo(-52, -76, -34, -74, -22, -86);
        c2.bezierCurveTo(-30, -130, 4, -156, 26, -164);
        c2.bezierCurveTo(12, -128, 36, -112, 46, -84);
        c2.bezierCurveTo(60, -44, 46, 6, 16, 24);
      });
      shape(c2, null, 6, () => {
        c2.moveTo(8, 4);
        c2.bezierCurveTo(-24, -26, -18, -58, 6, -80);
      }, "#0f7a75");
    });
    at(c2, 190 - sq * 16, 900, 1, 0.1, () => {
      shape(c2, sh, 8, () => c2.ellipse(0, 0, 74, 40, -0.12, 0, 7));
    });
    const body = () => {
      c2.moveTo(150, 930);
      c2.bezierCurveTo(100, 850 + sq * 20, bx - 178 - sq * 26, by - 150, bx - 4, by - 146 + sq * 22);
      c2.bezierCurveTo(bx + 158 + sq * 22, by - 146, 500, 742 - br + load * 6, 600, 782 - br);
      c2.bezierCurveTo(720, 800, 760, 860, 740, 932);
      c2.closePath();
    };
    shape(c2, col, 0, body);
    c2.save();
    c2.beginPath();
    body();
    c2.clip();
    c2.fillStyle = sh;
    c2.beginPath();
    c2.ellipse(430, 985, 420, 96, 0, 0, 7);
    c2.fill();
    c2.fillStyle = "#ff9c62";
    c2.beginPath();
    c2.ellipse(bx - 18, by - 92, 74, 30, -0.35, 0, 7);
    c2.fill();
    c2.strokeStyle = sh;
    c2.lineWidth = 9;
    c2.lineCap = "round";
    c2.beginPath();
    c2.moveTo(bx + 26, by - 140 + sq * 20);
    c2.quadraticCurveTo(bx + 52 + sq * 16, by - 80, bx + 14, by - 22);
    c2.stroke();
    c2.strokeStyle = "#ffd08a";
    c2.lineWidth = 7;
    for (const k of [0, 1, 2]) {
      const x = 396 + k * 54;
      c2.beginPath();
      for (let i = 0; i <= 22; i++) {
        const g = i * 0.42 + k, q = 3 + i * 0.92;
        c2.lineTo(x + Math.cos(g) * q, 846 - br + Math.sin(g) * q);
      }
      c2.stroke();
    }
    c2.restore();
    shape(c2, null, 9, body);
    at(c2, 236 - sq * 20, 912, 1, -0.06 - sq * 0.3, () => {
      shape(c2, col, 8, () => c2.ellipse(0, 0, 82, 44, 0, 0, 7));
      shape(c2, "#ffc9a0", 0, () => {
        c2.ellipse(4, 4, 32, 20, 0, 0, 7);
      });
      for (let i = 0; i < 4; i++) oval(c2, -58 + Math.cos(i * 0.55 - 0.85) * 12, Math.sin(i * 0.55 - 0.85) * 38, 10, 10, "#ffc9a0", 0);
    });
    at(c2, 712, 818 - br * 0.6 - awake * 34, 1, 0.1 + sq * 0.05 - awake * 0.16, () => {
      for (let i = 0; i < 11; i++) {
        const a = 1.2 + i * 0.49, r = 128 + sq * 6;
        at(c2, Math.cos(a) * r, Math.sin(a) * r * 0.9, 1, a, () => {
          oval(c2, 0, 0, 44, 41, mane, 8);
          shape(c2, null, 6, () => {
            c2.arc(2, 0, 20, 0.3, 4.9);
          }, "#0f7a75");
        });
      }
      for (const d of [-1, 1]) shape(c2, col, 8, () => {
        c2.moveTo(d * 64, -84);
        c2.quadraticCurveTo(d * 122, -138, d * 116, -58);
        c2.closePath();
      });
      shape(c2, col, 9, () => {
        c2.moveTo(-122, -14);
        c2.bezierCurveTo(-122, -112, 122, -112, 122, -14);
        c2.bezierCurveTo(134, 70, 84, 112, 0, 112);
        c2.bezierCurveTo(-84, 112, -134, 70, -122, -14);
      });
      const mo = 14 + br * 1.4 + awake * 16;
      shape(c2, "#8d2338", 7, () => {
        c2.moveTo(-74, 46);
        c2.quadraticCurveTo(0, 74, 74, 46);
        c2.quadraticCurveTo(56, 62 + mo * 1.6, 0, 66 + mo * 1.7);
        c2.quadraticCurveTo(-56, 62 + mo * 1.6, -74, 46);
      });
      for (const d of [-1, 1]) shape(c2, "#fffaf0", 5, () => {
        c2.moveTo(d * 58, 50);
        c2.lineTo(d * 47, 82);
        c2.lineTo(d * 34, 56);
        c2.closePath();
      });
      shape(c2, "#d9483b", 8, () => {
        c2.moveTo(-42, -2);
        c2.bezierCurveTo(-30, -34, 30, -34, 42, -2);
        c2.bezierCurveTo(58, 34, 22, 40, 0, 32);
        c2.bezierCurveTo(-22, 40, -58, 34, -42, -2);
      });
      for (const d of [-1, 1]) oval(c2, d * 18, 12, 6, 7, INK, 0);
      for (const d of [-1, 1]) {
        shape(c2, null, 13, () => {
          c2.moveTo(d * 34, -58 - awake * 22);
          c2.quadraticCurveTo(d * 64, -84 - awake * 26, d * 94, -52 - awake * 14);
        }, "#0f7a75");
        if (awake > 0.05) {
          oval(c2, d * 60, -26, 27, 30 * awake, "#fffaf0", 7);
          oval(c2, d * 60 - 8, -28, 9, 11 * awake, INK, 0);
        } else shape(c2, null, 8, () => {
          c2.moveTo(d * 38, -28);
          c2.quadraticCurveTo(d * 60, -10, d * 82, -30);
        });
      }
      if (awake < 0.05) {
        const z = 26 + 17 * Math.sin(b * Math.PI / 2 + 0.5);
        oval(c2, 38 + z * 0.8, 20 - z * 0.3, z, z, "rgba(210,245,255,.8)", 5);
        oval(c2, 38 + z * 0.55, 20 - z * 0.75, z * 0.2, z * 0.13, "#fff", 0, -0.6);
      }
    });
    at(c2, 640, 924, 1, 0, () => {
      shape(c2, col, 8, () => c2.ellipse(0, 0, 80, 32, 0.03, 0, 7));
      for (const k of [-46, -20, 6]) shape(c2, null, 5, () => {
        c2.moveTo(k - 14, 4);
        c2.lineTo(k - 16, 22);
      }, sh);
    });
  }
  function crab(c2, x, y, thr, b) {
    at(c2, x, y + 4 * sway(b * 2) - thr * 14, 1, -thr * 0.12, () => {
      for (const d of [-1, 1]) for (const k of [0, 1, 2]) shape(c2, null, 9, () => {
        c2.moveTo(d * 40, 14 + k * 8);
        c2.lineTo(d * (74 + k * 5), 24 + k * 14 + 5 * sway(b * 2 + k));
        c2.lineTo(d * (80 + k * 5), 46 + k * 9);
      }, INK);
      const claw = (sx, sy, r, op) => at(c2, sx, sy, 1, r, () => {
        shape(c2, "#f0465a", 7, () => {
          c2.arc(0, 0, 32, -1.1 + op, -1.9 - op + 6.283);
          c2.lineTo(0, -6);
          c2.closePath();
        });
      });
      shape(c2, null, 17, () => {
        c2.moveTo(-46, -6);
        c2.quadraticCurveTo(-90, -20, -82, -62);
        c2.moveTo(46, -6);
        c2.quadraticCurveTo(92, -20 - thr * 20, 74 + thr * 22, -66 - thr * 58);
      }, INK);
      claw(-82, -72, -0.2, 0.25 + 0.1 * sway(b * 2));
      claw(76 + thr * 22, -76 - thr * 60, 0.2 + thr * 0.4, 0.2 + clamp(thr) * 0.4);
      shape(c2, "#f0465a", 8, () => {
        c2.ellipse(0, 0, 66, 46, 0, 0, 7);
      });
      shape(c2, "#ff7a86", 0, () => c2.ellipse(-18, -20, 26, 12, -0.3, 0, 7));
      for (const d of [-1, 1]) {
        shape(c2, null, 8, () => {
          c2.moveTo(d * 18, -36);
          c2.lineTo(d * 20, -58);
        });
        oval(c2, d * 20, -66, 13, 14, "#fffaf0", 6);
        oval(c2, d * 20 + 3, -68, 5, 6, INK, 0);
      }
      shape(c2, null, 6, () => {
        c2.moveTo(-14, 6);
        c2.quadraticCurveTo(0, 20, 16, 4);
      });
    });
  }
  function beach(c2, v, b, night = 0) {
    const g = c2.createLinearGradient(0, v.y0, 0, 430);
    g.addColorStop(0, hex("#3fc7ec", "#7b4bd1", night));
    g.addColorStop(1, hex("#d6fbf4", "#ffb35c", night));
    c2.fillStyle = g;
    c2.fillRect(v.x0, v.y0, v.x1 - v.x0, 440 - v.y0);
    if (!night) {
      oval(c2, 720, 110, 74, 74, "#fff3a8", 0);
      for (let i = -2; i < 4; i++) {
        const x = ((i * 430 + b * 5) % 2580 + 2580) % 2580 - 800;
        c2.fillStyle = "#fff";
        for (const [dx, dy, r] of [[0, 0, 44], [50, -24, 56], [108, 0, 46]]) {
          c2.beginPath();
          c2.arc(x + dx, 200 + (i & 1) * 70 + dy, r, 0, 7);
          c2.fill();
        }
      }
    }
    c2.fillStyle = hex("#1fb2c4", "#8a3f9e", night);
    c2.fillRect(v.x0, 430, v.x1 - v.x0, 230);
    c2.fillStyle = hex("#55d3cf", "#d9608f", night);
    c2.fillRect(v.x0, 540, v.x1 - v.x0, 120);
    c2.strokeStyle = "#ffffffcc";
    c2.lineWidth = 6;
    c2.lineCap = "round";
    for (let i = Math.floor(v.x0 / 130); i * 130 < v.x1; i++) for (const r of [0, 1]) {
      const x = i * 130 + r * 60 + 12 * sway(b / 2 + r), y = 470 + r * 74;
      c2.beginPath();
      c2.moveTo(x, y);
      c2.quadraticCurveTo(x + 20, y - 10, x + 44, y);
      c2.stroke();
    }
    shape(c2, hex("#ffe2a0", "#ffc27d", night), 0, () => {
      c2.moveTo(v.x0, 640);
      for (let x = v.x0; x <= v.x1 + 60; x += 60) c2.quadraticCurveTo(x + 30, 620 + 8 * Math.sin(b * 0.8 + x), x + 60, 640);
      c2.lineTo(v.x1 + 60, v.y1);
      c2.lineTo(v.x0, v.y1);
    });
    c2.fillStyle = hex("#f3c97b", "#e89a62", night);
    for (let i = 0; i < 40; i++) {
      c2.beginPath();
      c2.ellipse(lerp(v.x0, v.x1, rnd(i)), 690 + rnd(i + 50) * (v.y1 - 690), 11, 5, 0, 0, 7);
      c2.fill();
    }
  }
  function ship(c2, x, y, s, n, b) {
    at(c2, x, y + 5 * sway(b / 2) + n * 5, s, 0.03 * sway(b / 2 + 0.5), () => {
      shape(c2, null, 9, () => {
        c2.moveTo(-60, -20);
        c2.lineTo(-60, -190);
      });
      shape(c2, "#fffaf0", 7, () => {
        c2.moveTo(-52, -188);
        c2.quadraticCurveTo(24 + 12 * sway(b), -130, -52, -60);
        c2.closePath();
      });
      for (let i = 0; i < n; i++) {
        let r = 0, k = i;
        while (k >= 4 - r && r < 3) {
          k -= 4 - r;
          r++;
        }
        nut(c2, 2 + k * 44 + r * 22, -34 - r * 36, 24, i);
      }
      shape(c2, "#e8433f", 8, () => {
        c2.moveTo(-130, -16);
        c2.lineTo(196, -16);
        c2.quadraticCurveTo(170, 60, 126, 62);
        c2.lineTo(-80, 62);
        c2.quadraticCurveTo(-122, 50, -130, -16);
      });
      c2.fillStyle = "#fffaf0";
      c2.fillRect(-116, 6, 296, 13);
    });
    c2.fillStyle = "rgba(85,211,207,.85)";
    c2.beginPath();
    c2.ellipse(x + 30 * s, y + 72 * s, 200 * s, 24 * s, 0, 0, 7);
    c2.fill();
  }
  var brace = (t) => t.notes.reduce((k, n) => {
    const d = n.tap - t.b;
    return !t.s.judge[n.id] && d > 0 && d < 0.8 ? Math.max(k, 1 - d / 0.8) : k;
  }, 0);
  function nuts(c2, t, sx, sy, ship0, onShip, draw) {
    let n = 0, stuck = 0;
    const top2 = (sq = 0) => [BUTT[0], BUTT[1] - 188 + sq * 22];
    for (const q of t.notes) {
      if (t.b < q.cue) continue;
      const h = hit(t.s, q), a = t.s.at[q.id], T0 = q.tap;
      if (t.b < Math.min(a, T0 + 0.05) || !h && t.b < T0) {
        if (draw === "front") {
          const k = clamp((t.b - q.cue) / (T0 - q.cue)), p = mix([sx, sy], top2(), k);
          nut(c2, p[0], p[1] - 4 * k * (1 - k) * 375 * (T0 - q.cue), 46, t.b * 5);
        }
      } else if (h) {
        const k = (t.b - a) / 1.1;
        if (k >= 1) n++;
        else if (draw === (k > 0.4 ? "back" : "front")) {
          const p = mix(top2(), [ship0[0] + 40, ship0[1] - 60], k);
          nut(c2, p[0], p[1] - 4 * k * (1 - k) * 330, lerp(46, 17, k), t.b * 9);
        }
      } else {
        const k = clamp((t.b - T0) / 0.7), slot2 = stuck % 7, to = [430 + slot2 % 4 * 72 + (slot2 > 3 ? 36 : 0), 690 + slot2 % 4 * 15 - (slot2 > 3 ? 62 : 0)];
        stuck++;
        if (draw === "front") nut(c2, lerp(top2()[0], to[0], k), lerp(top2()[1], to[1], k) - Math.abs(Math.sin(k * 6.28)) * 40 * (1 - k), 42, k * 5);
      }
    }
    if (draw === "back") onShip(n);
    return stuck;
  }
  function toss(t) {
    let k = 0;
    for (const n of t.notes) {
      const d = t.b - n.cue;
      if (d >= -0.2 && d < 0) k = -0.5 * ease((d + 0.2) / 0.16);
      else if (d >= 0 && d < 0.6) k = (1 - ease((d - 0.08) / 0.4)) * 1.1;
    }
    return k;
  }
  function hai(c2, t, x, y) {
    for (const m of t.s.chart.marks) {
      const d = t.b - m.beat;
      if (d > 0 && d < 1) bubble(c2, x + 176, y - 152, "はい！", spring(d * BEAT, 24, 9) * 1.25 * (1 - ease((d - 0.7) / 0.25)), 0.06, [-104, 60], "#fff3a8");
    }
  }
  function coco(c2, v, t) {
    beach(c2, v, t.b);
    const sh = [660, 520];
    nuts(c2, t, 0, 0, sh, (n) => ship(c2, sh[0], sh[1], 0.92, Math.min(9, Math.ceil(n * 0.62)), t.b), "back");
    at(c2, Math.min(v.x0 + 40, 30), 700, 1.15, 0.03 * sway(t.b / 2), () => {
      shape(c2, "#b97a42", 9, () => {
        c2.moveTo(-34, 60);
        c2.bezierCurveTo(-10, -160, 20, -300, 60, -430);
        c2.lineTo(96, -418);
        c2.bezierCurveTo(60, -280, 40, -120, 34, 60);
      });
      for (let i = 0; i < 6; i++) at(c2, 78, -426, 1, -2.9 + i * 0.62 + 0.04 * sway(t.b + i), () => {
        shape(c2, i & 1 ? "#2f9d5c" : "#1f8355", 8, () => {
          c2.moveTo(0, 0);
          c2.quadraticCurveTo(110, -70, 236, 34);
          c2.lineTo(190, 26);
          c2.lineTo(176, 50);
          c2.lineTo(142, 24);
          c2.lineTo(118, 44);
          c2.lineTo(88, 14);
          c2.closePath();
        });
      });
    });
    const sq = -wob(t, 21, 6.5) * 1.15 + t.acts.reduce((k, a) => k + (t.b >= a && t.b < a + 0.12 ? 1 - (t.b - a) / 0.12 : 0), 0) * 0.9;
    const br = brace(t);
    shisa(c2, t.b, sq - br * 0.34, 0, 0);
    if (br > 0) oval(c2, BUTT[0], BUTT[1] - 128 - br * 6, 58 * br, 13 * br, "rgba(90,40,30,.45)", 0);
    crab(c2, 128, 1042, toss(t), t.b);
    hai(c2, t, 128, 1042);
    nuts(c2, t, 222, 850, sh, () => 0, "front");
    for (const a of t.acts) impact(c2, BUTT[0], BUTT[1] - 150, (t.b - a) * BEAT, "#fffaf0", 120);
  }
  function knight(c2, x, y, s, col, step, dr, up, crown2, fallR, look = 0) {
    at(c2, x, y, s, fallR, () => {
      const ph = step % 2, lift = (k) => {
        const u = ((ph + k) % 2 + 2) % 2;
        return u < 1 ? { x: lerp(52, -52, u), y: 0 } : { x: lerp(-52, 52, u - 1), y: -Math.sin((u - 1) * Math.PI) * 52 };
      };
      const bob = -Math.abs(Math.sin(step * Math.PI)) * 13, leg = (k, f) => {
        const l = lift(k), h = [0, -158 + bob], ft = [l.x, -20 + l.y];
        limb(c2, h, joint(h, ft, 74, 74, -1), ft, 50, 40, f, "#aeb8cc");
        shape(c2, f, 8, () => {
          c2.moveTo(ft[0] - 24, ft[1] + 20);
          c2.lineTo(ft[0] - 22, ft[1] - 14);
          c2.lineTo(ft[0] + 18, ft[1] - 14);
          c2.quadraticCurveTo(ft[0] + 54, ft[1], ft[0] + 50, ft[1] + 20);
          c2.closePath();
        });
      };
      oval(c2, 0, 4, 92, 15, "rgba(60,30,60,.25)", 0);
      leg(1, "#c6cede");
      const sw = Math.sin(step * Math.PI) * 26;
      limb(c2, [18, -286 + bob], [54, -226 + bob], [66 + sw * 0.4, -190 + bob], 42, 32, "#c6cede");
      shape(c2, "#8a5230", 6, () => c2.roundRect(62 + sw * 0.4, -420 + bob, 13, 330, 5));
      shape(c2, "#eef3fb", 7, () => poly(c2, [[50 + sw * 0.4, -418 + bob], [69 + sw * 0.4, -482 + bob], [88 + sw * 0.4, -418 + bob]]));
      leg(0, "#e6ecf6");
      shape(c2, "#e6ecf6", 9, () => {
        c2.moveTo(-68, -290 + bob);
        c2.quadraticCurveTo(0, -330 + bob, 68, -290 + bob);
        c2.quadraticCurveTo(78, -200 + bob, 56, -138 + bob);
        c2.lineTo(-56, -138 + bob);
        c2.quadraticCurveTo(-78, -200 + bob, -68, -290 + bob);
      });
      shape(c2, col, 7, () => {
        c2.moveTo(-46, -304 + bob);
        c2.lineTo(46, -304 + bob);
        c2.lineTo(54, -132 + bob);
        c2.lineTo(26 + sw * 0.3, -108 + bob);
        c2.lineTo(sw * 0.4, -128 + bob);
        c2.lineTo(-28 + sw * 0.3, -108 + bob);
        c2.lineTo(-54, -132 + bob);
        c2.closePath();
      });
      at(c2, 0, -216 + bob, 0.36, 0, () => {
        for (let i = 0; i < 5; i++) {
          c2.save();
          c2.rotate(-1.57 + i * 1.2566);
          petal(c2, 78, 66, 0.4, "#fffaf0", "#ffe39a", 0);
          c2.restore();
        }
        oval(c2, 0, 0, 18, 18, "#ffc629", 0);
      });
      const hy = -372 + bob;
      shape(c2, "#e6ecf6", 9, () => {
        c2.moveTo(-62, hy + 66);
        c2.lineTo(-66, hy - 26);
        c2.quadraticCurveTo(0, hy - 96, 66, hy - 26);
        c2.lineTo(62, hy + 66);
        c2.quadraticCurveTo(0, hy + 86, -62, hy + 66);
      });
      shape(c2, "#ffcfa3", 7, () => c2.roundRect(-30, hy - 26, 92, 66, 24));
      for (const e of [0, 1]) {
        oval(c2, 6 + e * 32 + look, hy - 2, 6.5, 10, INK, 0);
      }
      shape(c2, "#5a3a28", 5, () => {
        c2.moveTo(24, hy + 20);
        c2.bezierCurveTo(6, hy + 10, -8, hy + 22, -22, hy + 12);
        c2.bezierCurveTo(-14, hy + 40, 12, hy + 38, 24, hy + 26);
        c2.bezierCurveTo(38, hy + 38, 62, hy + 38, 68, hy + 12);
        c2.bezierCurveTo(52, hy + 22, 40, hy + 10, 24, hy + 20);
      });
      const cy = hy - 58 + dr * 62, w = 74 * crown2, H = 78 * crown2;
      c2.save();
      c2.translate(0, cy);
      c2.rotate(0.05 * Math.sin(step * Math.PI) + (dr - 0.5) * 0.05);
      shape(c2, "#ffc629", 9, () => {
        c2.moveTo(-w, 26);
        c2.lineTo(-w * 1.14, -H);
        c2.lineTo(-w * 0.52, -H * 0.42);
        c2.lineTo(0, -H * 1.24);
        c2.lineTo(w * 0.52, -H * 0.42);
        c2.lineTo(w * 1.14, -H);
        c2.lineTo(w, 26);
        c2.quadraticCurveTo(0, 46, -w, 26);
      });
      shape(c2, "#ff9d1e", 0, () => {
        c2.moveTo(-w + 6, 20);
        c2.quadraticCurveTo(0, 40, w - 6, 20);
        c2.lineTo(w - 5, 0);
        c2.quadraticCurveTo(0, 20, -w + 5, 0);
      });
      for (const k of [-1, 0, 1]) {
        oval(c2, k * w * 1.12, -H * (k ? 1 : 1.24), 11, 11, "#ff5d73", 6);
        oval(c2, k * w * 0.55, 4 - Math.abs(k) * 5, 10, 10, k ? "#28b5ae" : "#ff5d73", 5);
      }
      c2.restore();
      const sh = [-30, -282 + bob], tg = mix([-56 - sw, -186 + bob], [-54, cy + 34], up);
      limb(c2, sh, elbow(sh, tg, 74, 72, -1), tg, 46, 34, "#e6ecf6", "#aeb8cc");
      hand(c2, tg, up > 0.4 ? -1.2 : 1.6, up, 1, "#e6ecf6", 0.9);
    });
  }
  function crownState(b, list, strays = []) {
    let dr = 0, up = 0, bump = 0;
    for (const n of list) {
      const f = n.tap - 1;
      if (b < f || b > n.tap + 4) continue;
      if (b < n.push) {
        const k = clamp(b - f), late = b > n.tap + 0.3 ? 0.75 * out((b - n.tap - 0.3) / 0.2) : 0;
        dr = Math.max(dr > 0 && k < 0.3 ? dr : 0, k * k * 1.15) + late + 0.03 * Math.sin(b * 40) * k;
        up = Math.max(up * (k < 0.4 ? 1 : 0), 0.75 * ease((k - 0.45) / 0.45));
        if (n.miss) bump = Math.max(bump, 1 - (b - n.tap - 0.3) / 1.4);
      } else {
        dr = 1.15 - 1.15 * spring((b - n.push) * BEAT, 34, 13);
        up = 1 - ease((b - n.push - 0.22) / 0.3);
      }
    }
    for (const a of strays) if (b > a && b - a < 0.8) up = Math.max(up, 1 - ease((b - a - 0.2) / 0.5));
    return { dr, up, bump: clamp(bump) };
  }
  function castle(c2, v, t) {
    c2.fillStyle = "#ffd84f";
    c2.fillRect(v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0);
    c2.fillStyle = "#ffe787";
    for (let i = 0; i < 16; i++) {
      c2.beginPath();
      c2.moveTo(620, 330);
      c2.arc(620, 330, 2400, i * 0.3927 + t.b * 0.03, i * 0.3927 + 0.196 + t.b * 0.03);
      c2.fill();
    }
    const scr = t.b * 46;
    for (let i = -1; i < 9; i++) {
      const x = ((i * 300 - scr * 0.5) % 2700 + 2700) % 2700 - 900;
      shape(c2, "#ff9f5a", 0, () => {
        c2.moveTo(x, 760);
        c2.quadraticCurveTo(x + 170, 560 + i % 3 * 30, x + 340, 760);
      });
    }
    shape(c2, "#ff7f8e", 9, () => {
      c2.moveTo(430, 780);
      c2.lineTo(430, 300);
      for (let i = 0; i < 5; i++) {
        const x = 430 + i * 80;
        c2.lineTo(x, 262);
        c2.lineTo(x + 46, 262);
        c2.lineTo(x + 46, 300);
        c2.lineTo(x + 80, 300);
      }
      c2.lineTo(830, 780);
    });
    for (const [x, y] of [[470, 640], [600, 690], [760, 640], [480, 350], [742, 360]]) shape(c2, "#e8596d", 0, () => c2.roundRect(x, y, 54, 22, 6));
    shape(c2, "#6a2f6b", 9, () => {
      c2.moveTo(505, 610);
      c2.lineTo(505, 450);
      c2.arc(625, 450, 120, Math.PI, 0);
      c2.lineTo(745, 610);
      c2.closePath();
    });
    const call2 = t.s.chart.marks.filter((m) => m.kind === "sore" && t.b >= m.beat - 0.3 && t.b < m.beat + 0.85).pop(), o = call2 ? t.b < call2.beat ? -0.3 * ease((t.b - call2.beat + 0.3) / 0.25) : spring((t.b - call2.beat) * BEAT, 24, 8) * (1 - ease((t.b - call2.beat - 0.45) / 0.3)) : 0;
    c2.save();
    c2.beginPath();
    c2.rect(505, 200, 240, 408);
    c2.clip();
    at(c2, 625, 520 - o * 12 + 4 * sway(t.b), 1 + o * 0.12, -0.08 * o, () => {
      shape(c2, "#f2f2f8", 8, () => {
        c2.moveTo(-86, -20);
        c2.bezierCurveTo(-120, 110, 120, 110, 86, -20);
        c2.closePath();
      });
      shape(c2, "#ffcfa3", 8, () => c2.ellipse(0, -26, 80, 74, 0, 0, 7));
      for (const d of [-1, 1]) {
        oval(c2, d * 30, -44, 7, 11, INK, 0);
        shape(c2, null, 9, () => {
          c2.moveTo(d * 14, -66 - o * 8);
          c2.lineTo(d * 48, -74 + o * 6);
        }, "#b9b9cc");
      }
      oval(c2, 0, -18, 17, 14, "#ff8f7a", 6);
      shape(c2, "#f2f2f8", 7, () => {
        c2.moveTo(0, -4);
        c2.bezierCurveTo(-30, -14, -60, 0, -84, 18);
        c2.bezierCurveTo(-60, 34, -26, 28, 0, 10);
        c2.bezierCurveTo(26, 28, 60, 34, 84, 18);
        c2.bezierCurveTo(60, 0, 30, -14, 0, -4);
      });
      shape(c2, "#8d2338", 6, () => c2.ellipse(0, 34 + o * 8, 26 + 10 * o, 6 + 26 * clamp(o), 0, 0, 7));
      shape(c2, "#ffc629", 8, () => poly(c2, [[-62, -78], [-74, -136], [-34, -108], [0, -150], [34, -108], [74, -136], [62, -78]]));
    });
    c2.restore();
    if (call2 && t.b >= call2.beat) bubble(c2, 690, 268, "それ！", clamp(o, 0, 1.2) * 1.25, 0.05, [-50, 96], "#fff3a8");
    c2.fillStyle = "#5fc27e";
    c2.fillRect(v.x0, 760, v.x1 - v.x0, v.y1 - 760);
    c2.fillStyle = "#4bb06c";
    for (let i = -2; i < 14; i++) {
      const x = ((i * 220 - scr * 2) % 3080 + 3080) % 3080 - 1100;
      c2.beginPath();
      c2.moveTo(x, 760);
      c2.lineTo(x + 110, 760);
      c2.lineTo(x + 110 + (x - 450) * 0.5, v.y1);
      c2.lineTo(x + (x - 450) * 0.5 - 60, v.y1);
      c2.fill();
    }
  }
  function crown(c2, v, t) {
    castle(c2, v, t);
    const mate = crownState(t.b, t.s.chart.marks.filter((q) => q.kind === "push" && q.beat >= t.b - t.lb && q.beat < t.b + 1.1).map((q) => ({ tap: q.beat, push: q.beat, miss: false }))), m = crownState(t.b, t.notes.map((n) => ({ tap: n.tap, push: hit(t.s, n) ? t.s.at[n.id] : Infinity, miss: t.s.judge[n.id] === 3 })), t.s.strays), grow = 1 + (t.fast ? 0.7 : clamp(t.lb / 32) * 1.1), lead = t.b;
    const dom = (k) => m.bump > 0 ? 0.5 * Math.sin(clamp((1 - m.bump) * 1.5 - k * 0.12) * Math.PI) : 0;
    for (let i = 6; i >= 1; i--) {
      const x = 380 + i * 148, o = mate;
      if (x < v.x1 + 200) knight(c2, x, 960 - i * 12, 0.74, ["#4b7be0", "#9a62d8", "#f07ab0"][i % 3], lead + (i & 1), o.dr, o.up, grow, dom(i));
    }
    for (let i = 1; i <= 5; i++) {
      const x = 100 - i * 220, o = mate;
      if (x > v.x0 - 200) knight(c2, x, 960, 0.74, ["#4b7be0", "#9a62d8", "#f07ab0"][i % 3], lead + (i & 1), o.dr, o.up, grow, 0);
    }
    for (const q of t.s.chart.marks) if (q.kind === "push") impact(c2, 528, 590, (t.b - q.beat) * BEAT, "#fffaf0", 62, 7);
    knight(c2, 262, 1110, 1.22, "#ef3b36", lead, m.dr, m.up, grow, dom(0) * 0.7 + 0.02 * wob(t), !t.fast && t.lb < 3.6 ? 9 : 0);
    for (const a of t.acts) impact(c2, 262, 560, (t.b - a) * BEAT, "#ef3b36", 150 * grow, 10);
  }
  function flowerHead(c2, r, b, open) {
    at(c2, 0, 0, r, 0, () => {
      for (const i of [2, 3, 4, 1, 0]) {
        c2.save();
        c2.rotate((-90 + 72 * i) * Math.PI / 180);
        petal(c2, 128 + 34 * open, 122 + 14 * open, 0.5 + open * 0.4, hex("#ef3b36", "#ff6a4d", open), "#c4203a", 9, 0.05 * Math.sin(b * Math.PI + i * 2));
        c2.restore();
      }
      oval(c2, 0, 0, 25, 25, "#9d1433", 0);
      const p = -0.85 + 0.08 * sway(b), tip = [Math.cos(p) * 108, Math.sin(p) * 108], st = () => {
        c2.moveTo(0, 0);
        c2.quadraticCurveTo(44, -20, ...tip);
      };
      shape(c2, null, 26, st);
      shape(c2, null, 13, st, "#ffb62e");
      for (let i = -2; i <= 2; i++) oval(c2, tip[0] + Math.cos(p + i * 0.45) * 17, tip[1] + Math.sin(p + i * 0.45) * 17, 8, 8, "#ffd84f", 5);
    });
  }
  function toucan(c2, x, y, s, op, b, stare, ne) {
    at(c2, x, y, s, -0.05 - ne * 0.16 + stare * 0.05, () => {
      shape(c2, "#2c2747", 9, () => {
        c2.moveTo(-10, 330);
        c2.bezierCurveTo(-30, 120, -10, 90, 10, 40);
        c2.bezierCurveTo(-60, -130, 190, -170, 190, 10);
        c2.bezierCurveTo(250, 110, 260, 210, 250, 330);
        c2.closePath();
      });
      shape(c2, "#fffaf0", 0, () => {
        c2.moveTo(16, 40);
        c2.bezierCurveTo(-4, 120, 30, 160, 90, 150);
        c2.bezierCurveTo(150, 130, 130, 40, 100, 20);
        c2.closePath();
      });
      const e = 1 + stare * 0.45;
      oval(c2, 74, -38, 38 * e, 38 * e, "#35b6e8", 7);
      oval(c2, 72, -38, 24 * e, stare ? 26 * e : 24 - ne * 12, "#fffaf0", 6);
      oval(c2, 66 - stare * 4, -36 + stare * 4, 8, 10 - ne * 4, INK, 0);
      const jaw = op * 0.42;
      at(c2, 28, 22, 1, -jaw * 0.6, () => shape(c2, "#d9481f", 8, () => {
        c2.moveTo(20, 6);
        c2.bezierCurveTo(-60, 46, -150, 60, -196, 44);
        c2.bezierCurveTo(-150, 24, -70, 6, 10, -10);
        c2.closePath();
      }));
      at(c2, 28, 8, 1, jaw * 0.75, () => {
        shape(c2, "#ffb01f", 9, () => {
          c2.moveTo(20, 16);
          c2.bezierCurveTo(-90, 22, -170, 34, -214, 58);
          c2.bezierCurveTo(-232, -20, -130, -84, 14, -62);
          c2.closePath();
        });
        shape(c2, INK, 0, () => {
          c2.moveTo(-214, 56);
          c2.bezierCurveTo(-228, 6, -196, -28, -160, -44);
          c2.quadraticCurveTo(-190, 0, -184, 44);
          c2.closePath();
        });
        shape(c2, "#ffd76a", 0, () => c2.ellipse(-60, -36, 54, 11, -0.18, 0, 7));
      });
      shape(c2, null, 15, () => {
        c2.arc(98, -8, 96, -2.7, -0.5);
      }, "#ff5d73");
      oval(c2, 176, -20, 26, 38, "#ff5d73", 8);
      shape(c2, null, 9, () => {
        c2.moveTo(168, 14);
        c2.quadraticCurveTo(120, 118, 6, 96);
      });
      oval(c2, 0, 94, 17, 13, "#ff5d73", 6);
      limb(c2, [226, 170], [300, 230 - op * 20], [330 + 10 * sway(b), 150 - op * 46], 70, 38, "#2c2747");
    });
  }
  function chores(c2, v, t, bar) {
    const bg = ["#ffe3c2", "#bfe8ff", "#ffd3e4", "#2b2a63"][bar], fl = ["#e9a56b", "#8fcf7f", "#ff9cbf", "#c9c4e6"][bar];
    c2.fillStyle = bg;
    c2.fillRect(v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0);
    if (bar === 0) {
      for (let x = Math.floor(v.x0 / 90) * 90; x < v.x1; x += 90) for (let y = 620; y < 1010; y += 90) shape(c2, x / 90 + (y - 620) / 90 & 1 ? "#fff4e4" : "#ffcf9f", 0, () => c2.rect(x, y, 90, 90));
    }
    if (bar === 1) for (let i = 0; i < 9; i++) {
      const x = ((i * 260 - t.b * 60) % 2340 + 2340) % 2340 - 800;
      shape(c2, ["#ff9b7a", "#ffd76a", "#9ad0a0"][i % 3], 7, () => c2.rect(x, 760 - i % 3 * 50, 170, 300));
      shape(c2, "#c9473f", 7, () => poly(c2, [[x - 18, 764 - i % 3 * 50], [x + 85, 690 - i % 3 * 50], [x + 188, 764 - i % 3 * 50]]));
    }
    if (bar === 2) {
      for (let i = 0; i < 26; i++) at(c2, lerp(v.x0, v.x1, rnd(i)), 560 + (rnd(i + 9) * 560 + t.b * 60) % 560, 0.4, t.b + i, () => petal(c2, 60, 44, 0.4, i & 1 ? "#fff" : "#ff8fb0", "#e9527f", 5));
      shape(c2, "#fffaf0", 8, () => {
        c2.moveTo(40, 1080);
        c2.lineTo(40, 760);
        c2.arc(400, 760, 360, Math.PI, 0);
        c2.lineTo(760, 1080);
        c2.lineTo(716, 1080);
        c2.lineTo(716, 760);
        c2.arc(400, 760, 316, 0, Math.PI, true);
        c2.lineTo(84, 1080);
      });
    }
    if (bar === 3) {
      for (let i = 0; i < 40; i++) oval(c2, lerp(v.x0, v.x1, rnd(i)), 520 + rnd(i + 70) * 560, 4 + 3 * rnd(i + 3), 4 + 3 * rnd(i + 3), "#fff3a8", 0);
      oval(c2, 720, 740, 112, 112, "#3aa8e6", 9);
      shape(c2, "#66cf7c", 0, () => {
        c2.ellipse(690, 710, 44, 26, 0.5, 0, 7);
        c2.ellipse(752, 776, 34, 22, -0.4, 0, 7);
      });
    }
    c2.fillStyle = fl;
    if (bar === 3) {
      c2.beginPath();
      c2.ellipse(450, 1700, 1500, 640, 0, 0, 7);
      c2.fill();
      for (const [x, y, r] of [[120, 1150, 50], [640, 1120, 34], [500, 1210, 64]]) oval(c2, x, y, r, r * 0.34, "#aba5d0", 0);
    } else c2.fillRect(v.x0, 1060, v.x1 - v.x0, v.y1 - 1060);
  }
  function phone(c2, v, t) {
    const bar = t.fast ? 3 : Math.floor(clamp(t.lb / 8, 0, 99)) % 4, ringing = t.s.chart.marks.some((q) => q.kind === "ring" && t.b >= q.beat && t.b < q.beat + 1.35);
    chores(c2, v, t, bar);
    let nod = 0, lift = 0;
    for (const a of t.acts) if (t.b > a && t.b - a < 1.6) {
      const d = t.b - a;
      nod = Math.max(nod, out(d / 0.12) * (1 - ease((d - 0.3) / 0.4)));
      lift += jolt(d * BEAT, 24, 9);
    }
    for (const n of t.notes) {
      const d = n.tap - t.b;
      if (!t.s.judge[n.id] && d > 0 && d < 0.5) lift = Math.max(lift, 0.5 * (1 - d / 0.5));
    }
    const miss = t.notes.reduce((k, n) => t.s.judge[n.id] === 3 && t.b - n.tap < 1.7 ? Math.max(k, ease((t.b - n.tap - 0.3) / 0.12) * (1 - ease((t.b - n.tap - 1.3) / 0.4))) : k, 0), hy = 1120, hop = bar === 1 ? -Math.abs(sway(t.b)) * 16 : bar === 3 ? -34 - 18 * Math.sin(t.b * 0.8) : 0;
    at(c2, 340, hy + hop + nod * 10, 1.02, 0, () => {
      const lean = nod * 0.34 - lift * 0.08;
      if (bar !== 3) oval(c2, 0, 72 - hop / 1.22, 130, 18, "rgba(90,40,60,.22)", 0);
      for (const d of [-1, 1]) {
        const st = bar === 1 ? Math.sin(t.b * Math.PI) * d : 0, f = [d * 44 + st * 40, 50 - Math.max(0, st) * 26], h = [d * 30, -80];
        limb(c2, h, joint(h, f, 66, 66, -d * 0.4), f, 56, 42, "#fff0d2", "#f2d2a2");
        shape(c2, "#fffdf6", 7, () => {
          c2.moveTo(f[0] - 26, f[1] + 24);
          c2.quadraticCurveTo(f[0] - 26, f[1] - 14, f[0] + 6, f[1] - 14);
          c2.quadraticCurveTo(f[0] + 50, f[1] - 2, f[0] + 46, f[1] + 24);
          c2.closePath();
        });
      }
      c2.save();
      c2.translate(0, -76);
      c2.rotate(lean);
      const sR = [84, -158], sL = [-84, -158];
      const b = t.b, prop = bar === 0 ? [176, -96 + 10 * lift] : bar === 1 ? [120, -350] : bar === 2 ? [150, -100] : [186, -230 + 14 * sway(b / 2)];
      shape(c2, "#fff0d2", 9, () => {
        c2.moveTo(-30, -204);
        c2.bezierCurveTo(-100, -196, -116, -170, -112, -130);
        c2.bezierCurveTo(-104, -60, -92, -30, -84, 24);
        c2.quadraticCurveTo(0, 44, 84, 24);
        c2.bezierCurveTo(92, -30, 104, -60, 112, -130);
        c2.bezierCurveTo(116, -170, 100, -196, 30, -204);
        c2.closePath();
      });
      shape(c2, "#17a7a5", 6, () => poly(c2, [[-34, -204], [34, -204], [2, -50]]));
      shape(c2, "#f2b48a", 6, () => {
        c2.moveTo(-23, -244);
        c2.lineTo(23, -244);
        c2.lineTo(24, -200);
        c2.lineTo(0, -150);
        c2.lineTo(-24, -200);
        c2.closePath();
      });
      for (const d of [-1, 1]) shape(c2, "#fff8e6", 7, () => poly(c2, [[d * 30, -208], [d * 74, -164], [d * 52, -146], [d * 64, -124], [d * 4, -42]]));
      oval(c2, 2, -18, 7, 7, "#a9643a", 4);
      if (bar === 0) {
        shape(c2, "#ef3b7a", 7, () => {
          c2.moveTo(-70, -96);
          c2.quadraticCurveTo(0, -80, 70, -96);
          c2.lineTo(84, 30);
          c2.quadraticCurveTo(0, 52, -84, 30);
          c2.closePath();
        });
      }
      const hd = [nod * 8, -318 + nod * 26 - lift * 14];
      if (bar === 1) {
        limb(c2, sR, elbow(sR, prop, 120, 118, 1), prop, 62, 46, "#fff0d2", "#f2d2a2");
      }
      if (bar === 2) {
        shape(c2, "#ffffffd0", 6, () => {
          c2.moveTo(hd[0] - 60, hd[1] - 116);
          c2.bezierCurveTo(-190, -330, -200, -60, -170 + 14 * sway(b), 60);
          c2.quadraticCurveTo(0, 20, 170 + 14 * sway(b), 60);
          c2.bezierCurveTo(200, -60, 190, -330, hd[0] + 60, hd[1] - 116);
          c2.closePath();
        });
      }
      at(c2, hd[0], hd[1], 0.93, nod * 0.32 - lift * 0.14 + 0.04 * sway(b / 2), () => {
        flowerHead(c2, 1, b, clamp(nod + miss));
        if (bar === 3) {
          c2.globalAlpha = 0.32;
          oval(c2, 0, 0, 186, 182, "#bfe8ff", 0);
          c2.globalAlpha = 1;
          oval(c2, 0, 0, 186, 182, null, 9);
          shape(c2, null, 12, () => c2.arc(0, 0, 160, 3.6, 4.4), "#fff");
        }
      });
      const ph = [hd[0] - 116, hd[1] + 26 + nod * 12];
      limb(c2, sL, elbow(sL, [ph[0], ph[1] + 24], 112, 108, -1), [ph[0], ph[1] + 24], 62, 46, "#fff0d2", "#f2d2a2");
      at(c2, ph[0], ph[1], 1, -0.18 + nod * 0.2, () => {
        shape(c2, "#28b5ae", 8, () => c2.roundRect(-17, -70, 34, 142, 14));
        shape(c2, "#28b5ae", 8, () => c2.roundRect(-10, -80, 46, 40, 13));
        shape(c2, "#28b5ae", 8, () => c2.roundRect(-10, 40, 46, 40, 13));
      });
      hand(c2, [ph[0] - 6, ph[1] + 18], -0.5, 0.35, -1, "#f2b48a", 0.95);
      if (bar !== 1) limb(c2, sR, elbow(sR, prop, 112, 108, 1), prop, 62, 46, "#fff0d2", "#f2d2a2");
      if (bar === 0) {
        shape(c2, INK, 6, () => c2.roundRect(prop[0] - 6, prop[1] - 9, 80, 18, 8));
        oval(c2, prop[0] + 128, prop[1] + 2, 74, 20, "#4b4a68", 8);
        const fl = b % 2 / 2, y = prop[1] - 14 - 4 * fl * (1 - fl) * 210;
        at(c2, prop[0] + 128, y, 1, fl * 6.283, () => {
          oval(c2, 0, 0, 50, 13, "#fffaf0", 6);
          oval(c2, 4, -5, 17, 9, "#ffc629", 0);
        });
      }
      if (bar === 1) {
        at(c2, 110, -400 + 5 * sway(b * 2), 1, 0.05 * sway(b), () => {
          shape(c2, "#d99a5b", 9, () => c2.rect(-130, -150, 270, 160));
          shape(c2, "#f7d9a0", 0, () => c2.rect(-14, -146, 34, 152));
          shape(c2, "#7a4a9c", 8, () => {
            c2.moveTo(-90, -154);
            c2.lineTo(-76, -206);
            c2.lineTo(-14, -206);
            c2.lineTo(0, -154);
          });
          shape(c2, LEAF, 7, () => {
            c2.moveTo(80, -154);
            c2.quadraticCurveTo(20, -214, 60, -250);
            c2.quadraticCurveTo(84, -210, 80, -154);
            c2.quadraticCurveTo(140, -200, 124, -240);
            c2.quadraticCurveTo(84, -220, 80, -154);
          });
        });
      }
      if (bar === 2) for (let i = 0; i < 5; i++) at(c2, prop[0] + 14 + Math.cos(i * 1.26) * 26, prop[1] - 28 + Math.sin(i * 1.26) * 20, 0.34, i, () => {
        for (let k = 0; k < 5; k++) {
          c2.save();
          c2.rotate(k * 1.2566);
          petal(c2, 80, 66, 0.4, i & 1 ? "#fff" : "#ffc629", "#ffb0c8", 13);
          c2.restore();
        }
      });
      if (bar === 3) {
        shape(c2, "#8c87b0", 7, () => c2.rect(prop[0] - 7, prop[1] - 150, 13, 220));
        shape(c2, "#ff5d73", 7, () => {
          c2.moveTo(prop[0] + 6, prop[1] - 148);
          c2.quadraticCurveTo(prop[0] + 60, prop[1] - 170 + 14 * sway(b), prop[0] + 116, prop[1] - 146);
          c2.lineTo(prop[0] + 116, prop[1] - 78);
          c2.quadraticCurveTo(prop[0] + 60, prop[1] - 100 + 14 * sway(b), prop[0] + 6, prop[1] - 78);
        });
      }
      hand(c2, prop, bar === 1 ? -1.5 : 0, 0.3, 1, "#f2b48a", 0.95);
      c2.restore();
    });
    const dy = miss * 60;
    c2.save();
    c2.beginPath();
    c2.moveTo(v.x0, v.y0);
    c2.lineTo(v.x1, v.y0);
    c2.lineTo(v.x1, 392 + dy);
    c2.lineTo(v.x0, 482 + dy);
    c2.closePath();
    c2.fillStyle = "#ff9db4";
    c2.fill();
    c2.clip();
    c2.fillStyle = "#ffb4c5";
    for (let i = 0; i < 30; i++) for (let k = 0; k < 10; k++) {
      c2.beginPath();
      c2.arc(v.x0 + i * 90 + (k & 1) * 45, v.y0 + k * 90 + t.b * 12 % 90, 17, 0, 7);
      c2.fill();
    }
    let op = 0, ne = 0;
    for (const n of t.notes) {
      const d = t.b - n.cue;
      if (d < 0 || d > 0.9) continue;
      op = Math.max(op, d < 0.1 ? d / 0.1 : 1 - ease((d - 0.16) / 0.2));
      ne = Math.max(ne, out(d / 0.12) * (1 - ease((d - 0.5) / 0.35)));
    }
    const ts = clamp((430 - v.y0) / 430, 1, 1.5), ty = lerp(186, 80, (ts - 1) * 2);
    toucan(c2, 440 - miss * 40, ty + 8 * sway(t.b) + dy * 0.6, ts + miss * 0.24, miss ? 0 : op, t.b, miss, ne);
    c2.restore();
    shape(c2, null, 20, () => {
      c2.moveTo(v.x0 - 20, 484 + dy);
      c2.lineTo(v.x1 + 20, 390 + dy);
    }, "#fffaf0");
    shape(c2, null, 7, () => {
      c2.moveTo(v.x0 - 20, 474 + dy);
      c2.lineTo(v.x1 + 20, 380 + dy);
      c2.moveTo(v.x0 - 20, 494 + dy);
      c2.lineTo(v.x1 + 20, 400 + dy);
    });
    const edge = (x) => lerp(484, 390, (x - v.x0) / (v.x1 - v.x0)) + dy, A = [440 - 214 * ts, ty + 40 * ts], B = [128, edge(128) - 58], D = [214, 760 + hop];
    const live = t.notes.filter((n) => t.b >= n.cue && t.b < Math.min(t.s.at[n.id], n.tap + missAt()));
    if (ringing) for (const d of [-1, 1]) for (const k of [0, 1]) shape(c2, null, 9, () => c2.arc(222, 745, 92 + k * 34 + 5 * Math.sin(t.b * 60), d > 0 ? -0.5 : 2.64, d > 0 ? 0.5 : 3.64), "#ff5d73");
    for (const n of t.notes) impact(c2, B[0], B[1] + 44, (t.b - n.cue - 1) * BEAT, "#fffaf0", 60, 7);
    for (const n of live) {
      const q = clamp((t.b - n.cue) / 2) * 2, one = q < 1, f = one ? q : q - 1, m = one ? mix(A, B, f) : mix(B, D, f), p = [m[0], m[1] - 4 * f * (1 - f) * (one ? 130 : 170)], near = clamp((q - 1.4) / 0.6), z = (0.75 + 0.22 * q) * spring((t.b - n.cue) * BEAT, 26, 10), sq = Math.exp(-Math.abs(q - 1) * 14) * 0.35;
      if (near > 0) shape(c2, null, 9, () => c2.arc(222, 745 + hop, 118 - near * 46, 0, 7), "#ffe45c");
      at(c2, p[0], p[1] + sq * 30, z, 0.22 * Math.sin(t.b * 7), () => {
        c2.scale(1 + sq, 1 - sq);
        oval(c2, 0, 0, 72, 62, near > 0 ? hex("#fff3a8", "#ffc629", near) : "#fff3a8", 8);
        c2.font = "66px HanaPop, sans-serif";
        c2.fillStyle = INK;
        c2.textAlign = "center";
        c2.textBaseline = "middle";
        c2.fillText("ネ", 0, 4);
      });
    }
    for (const a of t.acts) impact(c2, 222, 745 + hop, (t.b - a) * BEAT, "#ffe45c", 110, 10);
    t.acts.forEach((a, i) => {
      const d = t.b - a;
      if (d > 0 && d < 1) bubble(c2, 640 + i % 3 * 60, 640 + i % 3 * 112, "はい", spring(d * BEAT, 24, 9) * 1.1 * (1 - ease((d - 0.6) / 0.3)), 0.07, [-116, 30]);
    });
  }
  var LEAF = "#3c9e4b";
  function flame(c2, x, y, s, b, line = 8) {
    at(c2, x, y, s, 0, () => {
      for (const [k, col] of [[1, "#ff5a2e"], [0.68, "#ff9d1e"], [0.38, "#ffe45c"]]) shape(c2, col, k === 1 ? line : 0, () => {
        const f = (n) => 16 * Math.sin(b * 17 + n * 2.1);
        c2.moveTo(-96 * k, 0);
        c2.bezierCurveTo(-150 * k, -120 * k, -80 * k, -150 * k, -84 * k + f(1), -250 * k);
        c2.quadraticCurveTo(-34 * k, -210 * k, -30 * k, -170 * k);
        c2.quadraticCurveTo(-16 * k, -280 * k, 18 * k + f(2), -350 * k);
        c2.quadraticCurveTo(34 * k, -240 * k, 48 * k, -190 * k);
        c2.quadraticCurveTo(76 * k, -220 * k, 82 * k + f(3), -262 * k);
        c2.bezierCurveTo(100 * k, -160 * k, 150 * k, -110 * k, 96 * k, 0);
        c2.closePath();
      });
    });
  }
  function suit(c2, w, h, tie, col = "#2f3f78") {
    shape(c2, col, 9, () => {
      c2.moveTo(-w * 0.62, -h);
      c2.bezierCurveTo(-w * 1.05, -h * 0.94, -w, -h * 0.4, -w * 0.86, 0);
      c2.quadraticCurveTo(0, h * 0.09, w * 0.86, 0);
      c2.bezierCurveTo(w, -h * 0.4, w * 1.05, -h * 0.94, w * 0.62, -h);
      c2.closePath();
    });
    shape(c2, "#fff", 6, () => poly(c2, [[-w * 0.3, -h], [w * 0.3, -h], [0, -h * 0.4]]));
    shape(c2, tie, 5, () => poly(c2, [[-w * 0.1, -h * 0.96], [w * 0.1, -h * 0.96], [w * 0.14, -h * 0.52], [0, -h * 0.38], [-w * 0.14, -h * 0.52]]));
  }
  function phoenixBird(c2, b, pow) {
    const w = clamp(pow);
    for (let i = -3; i <= 3; i++) at(c2, 0, -70, 1, i * (0.12 + w * 0.26) + 0.03 * sway(b + i), () => {
      shape(c2, i & 1 ? "#ff9d1e" : "#ff5a2e", 7, () => {
        c2.moveTo(-15, 0);
        c2.bezierCurveTo(-34, -150 - w * 80, -26, -210 - w * 110, 0, -250 - w * 130);
        c2.bezierCurveTo(26, -210 - w * 110, 34, -150 - w * 80, 15, 0);
      });
      oval(c2, 0, -206 - w * 116, 10, 16, "#ffe45c", 5);
    });
    for (const d of [-1, 1]) limb(c2, [d * 22, -40], [d * 26, -14], [d * 28, 4], 20, 18, "#ffb01f");
    for (const d of [-1, 1]) shape(c2, "#ffb01f", 7, () => poly(c2, [[d * 28 - 26, 16], [d * 28, -6], [d * 28 + 26, 16]]));
    at(c2, 0, -22, 1, 0, () => suit(c2, 80, 196, "#ff5a2e"));
    for (const d of [-1, 1]) at(c2, d * 68, -186, 1, d * lerp(0.16, -1.75, w) * 1, () => {
      shape(c2, "#2f3f78", 8, () => {
        c2.moveTo(-26, -6);
        c2.quadraticCurveTo(0, -28, 26, -6);
        c2.lineTo(20, 88);
        c2.lineTo(-20, 88);
        c2.closePath();
      });
      for (const k of [-1, 0, 1]) shape(c2, k ? "#ff9d1e" : "#ff5a2e", 7, () => {
        c2.moveTo(k * 11 - 12, 86);
        c2.quadraticCurveTo(k * 24 - 18, 128, k * 26 * (1 + w), 156 + w * 34);
        c2.quadraticCurveTo(k * 24 + 18, 128, k * 11 + 12, 86);
      });
    });
    at(c2, 0, -252 - w * 26, 1, 0.03 * sway(b), () => {
      for (let i = -1; i <= 1; i++) at(c2, 0, -44, 1, i * 0.5 + 0.05 * sway(b * 2 + i), () => shape(c2, i ? "#ff9d1e" : "#ffe45c", 7, () => {
        c2.moveTo(-16, 6);
        c2.quadraticCurveTo(-24, -56, 4, -90 - w * 40);
        c2.quadraticCurveTo(24, -44, 16, 6);
      }));
      oval(c2, 0, 0, 62, 60, "#ff5a2e", 9);
      shape(c2, "#ffe9c2", 0, () => c2.ellipse(0, 18, 42, 34, 0, 0, 7));
      for (const d of [-1, 1]) {
        oval(c2, d * 24, -8, 12, 14, "#fff", 5);
        oval(c2, d * 24, -7, 5.5, 8, INK, 0);
        shape(c2, null, 9, () => {
          c2.moveTo(d * 10, -24);
          c2.lineTo(d * 40, -34 - w * 6);
        });
      }
      shape(c2, "#ffb01f", 7, () => {
        c2.moveTo(-20, 12);
        c2.quadraticCurveTo(0, 0, 20, 12);
        c2.quadraticCurveTo(6, 32, 0, 46);
        c2.quadraticCurveTo(-6, 32, -20, 12);
      });
    });
  }
  function ash(c2, b, d, look = 0) {
    shape(c2, "#8d889c", 9, () => {
      c2.moveTo(-112, 12);
      c2.quadraticCurveTo(-70, -34, -34, -48);
      c2.quadraticCurveTo(0, -84, 34, -46);
      c2.quadraticCurveTo(80, -28, 112, 12);
      c2.closePath();
    });
    shape(c2, "#aaa5ba", 0, () => c2.ellipse(-20, -36, 28, 11, -0.4, 0, 7));
    for (const e of [-1, 1]) {
      const bl = d % 1.4 < 0.12 ? 0.1 : 1;
      oval(c2, e * 20, -18, 11, 13 * bl, "#fff", 5);
      oval(c2, e * 20 + look * 5, -17, 5, 6 * bl, INK, 0);
    }
    shape(c2, "#ff5a2e", 6, () => poly(c2, [[64, -18], [84, -26], [112, 20], [96, 34], [78, 24]]));
    c2.strokeStyle = "#c9c5d6";
    c2.lineWidth = 9;
    for (const k of [-1, 1]) {
      c2.beginPath();
      for (let i = 0; i < 9; i++) c2.lineTo(k * 34 + 13 * Math.sin(i * 0.9 + b * 5 + k), -92 - i * 13);
      c2.stroke();
    }
  }
  function wrong(c2, k, b) {
    if (k === 0) {
      at(c2, 0, 0, 1, 0.05 * sway(b * 2), () => {
        for (const d of [-1, 1]) shape(c2, null, 9, () => {
          c2.moveTo(d * 20, -16);
          c2.lineTo(d * 22, 12);
        }, "#ff9d1e");
        at(c2, 0, -10, 1, 0, () => suit(c2, 48, 60, "#ff5a2e"));
        oval(c2, 0, -112, 58, 55, "#ffe45c", 9);
        for (const e of [-1, 1]) oval(c2, e * 24, -118, 6, 9, INK, 0);
        shape(c2, "#ff9d1e", 6, () => poly(c2, [[-13, -104], [13, -104], [0, -86]]));
        shape(c2, null, 7, () => {
          c2.moveTo(0, -166);
          c2.quadraticCurveTo(10, -186, 22, -184);
        });
      });
    } else if (k === 1) {
      oval(c2, 0, 6, 128, 24, "#fff", 8);
      at(c2, 0, -46, 1, -0.32, () => {
        shape(c2, "#c98a4b", 6, () => c2.roundRect(-164, -7, 320, 14, 6));
        for (const q of [-72, 0, 72]) {
          shape(c2, "#b5602c", 8, () => c2.roundRect(q - 34, -36, 66, 72, 20));
          shape(c2, null, 7, () => {
            c2.moveTo(q - 16, -20);
            c2.lineTo(q - 4, 20);
            c2.moveTo(q + 6, -20);
            c2.lineTo(q + 18, 20);
          }, "#7a3a1c");
        }
      });
      shape(c2, "#ff5a2e", 5, () => poly(c2, [[-12, -60], [12, -60], [16, -14], [0, 2], [-16, -14]]));
    } else {
      for (const [r, l] of [[-0.9, 120], [-0.35, 170], [0.25, 180], [0.85, 126]]) at(c2, 0, -84, 1, r + 0.04 * sway(b + r), () => shape(c2, LEAF, 7, () => {
        c2.moveTo(0, 0);
        c2.quadraticCurveTo(-34, -l * 0.6, 0, -l);
        c2.quadraticCurveTo(34, -l * 0.6, 0, 0);
      }));
      shape(c2, "#d9703f", 9, () => poly(c2, [[-66, -92], [66, -92], [48, 12], [-48, 12]]));
      shape(c2, "#e98a57", 8, () => c2.roundRect(-76, -104, 152, 30, 8));
      shape(c2, "#ff5a2e", 5, () => poly(c2, [[-10, -72], [10, -72], [14, -28], [0, -12], [-14, -28]]));
    }
  }
  function lineBird(c2, t, x, y, s) {
    const b = t.b, rs = t.s.chart.rolls.filter((q) => q.game === "phoenix"), ban = t.s.chart.marks.find((m) => m.kind === "ban" && m.beat >= b - t.lb - 0.1);
    const cur = rs.filter((q) => q.at - 0.15 <= b).pop(), done = t.notes.filter((n) => t.s.judge[n.id] && t.s.at[n.id] <= b).pop();
    at(c2, x, y, s, 0, () => {
      oval(c2, 0, 14, 124, 18, "rgba(40,40,80,.25)", 0);
      if (ban && b < ban.beat + 2) {
        phoenixBird(c2, b, 0);
        return;
      }
      if (ban && b < ban.beat + 2.6) flame(c2, 0, 14, 1.35 * (1 - ease((b - ban.beat - 2.05) / 0.5)), b);
      const e = done ? b - t.s.at[done.id] : 99, used = done && (!cur || done.cue >= cur.at - 0.01);
      if (done && used && (e < 2.4 || t.lb > 27)) {
        if (!hit(t.s, done)) {
          at(c2, 0, 0, spring(e * BEAT, 24, 8), 0, () => wrong(c2, done.id % 3, b));
          return;
        }
        if (e < 0.4) flame(c2, 0, 10, 1.5 * (1 - out(e / 0.4)), b);
        at(c2, 0, -70 * Math.sin(clamp(e / 0.5) * Math.PI), 1 + 0.12 * Math.exp(-e * 5), 0, () => phoenixBird(c2, b, spring(e * BEAT, 20, 8) * (1 - ease((e - 0.9) / 0.4))));
        return;
      }
      const n = cur ? clamp((b - cur.at) / (cur.gap * 3)) : 0, who = cur ? Math.min(2, Math.floor((b - cur.at) / cur.gap)) : 0;
      if (n > 0) oval(c2, 0, -14, 100 + 40 * n, 34 + 76 * n, `rgba(255,120,40,${0.15 + 0.4 * n})`, 0);
      at(c2, 3 * Math.sin(b * 45) * n * n, 0, 1 + 0.22 * n, 0, () => ash(c2, b, 0.5 + b % 1.4, cur && n > 0 ? -1 + who * 0.2 : 0));
      if (n > 0.6) flame(c2, 0, 6, 0.42 * (n - 0.6) / 0.4 * (0.8 + 0.2 * Math.sin(b * 20)), b, 5);
    });
  }
  function clerk(c2, x, y, s, i, t, look, hop = 0, doze = false) {
    at(c2, x, y - 5 * beatPulse(t.b + 0.1) - hop * 74, s * (1 + hop * 0.08), 0, () => {
      if (hop > 0) for (const d of [-1, 1]) shape(c2, ["#b8c0d6", "#cfd6e6", "#a4aeca"][i % 3], 7, () => {
        c2.moveTo(d * 50, -140);
        c2.quadraticCurveTo(d * 150, -190 - hop * 70, d * 138, -96 - hop * 60);
        c2.quadraticCurveTo(d * 96, -76, d * 52, -86);
        c2.closePath();
      });
      for (const d of [-1, 1]) shape(c2, null, 9, () => {
        c2.moveTo(d * 22, -26);
        c2.lineTo(d * 24, 6);
      }, "#e88a7a");
      suit(c2, 66, 168, ["#28b5ae", "#9a62d8", "#ffc629"][i % 3], "#56607f");
      at(c2, 0, -210 + (doze ? 16 + 6 * sway(t.b / 2) : 0), 1, doze ? 0.3 : look * 0.08, () => {
        oval(c2, 0, 0, 50, 50, ["#b8c0d6", "#cfd6e6", "#a4aeca"][i % 3], 8);
        shape(c2, "#6cc2a8", 0, () => {
          c2.ellipse(0, 40, 34, 8, 0, 0, 7);
        });
        for (const e of [-1, 1]) {
          if (doze) {
            shape(c2, null, 6, () => {
              c2.moveTo(e * 20 - 11, -6);
              c2.quadraticCurveTo(e * 20, 4, e * 20 + 11, -6);
            });
            continue;
          }
          oval(c2, e * 20, -6, 12, 13, "#fff", 5);
          oval(c2, e * 20 + look * 6, -5, 5, 7, INK, 0);
        }
        if (hop > 0.1) shape(c2, "#8d2338", 5, () => c2.ellipse(0, 24, 10, 12 * hop, 0, 0, 7));
        shape(c2, "#f6ad4a", 6, () => poly(c2, [[-12, 10], [12, 10], [0, 30 - hop * 8]]));
      });
    });
  }
  function office(c2, v, t) {
    c2.fillStyle = "#bfe3d6";
    c2.fillRect(v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0);
    c2.fillStyle = "#a9d5c6";
    for (let x = Math.floor(v.x0 / 120) * 120; x < v.x1; x += 120) c2.fillRect(x, v.y0, 10, 800 - v.y0);
    for (const x of [-560, -60, 1010, 1420]) {
      shape(c2, "#eefaff", 9, () => c2.rect(x, 190, 300, 270));
      shape(c2, "#9ed8ee", 0, () => c2.rect(x + 8, 330, 284, 122));
      for (let k = 0; k < 5; k++) shape(c2, "#7ab6d4", 0, () => c2.rect(x + 16 + k * 56, 330 - k * 37 % 80, 44, 130 + k * 37 % 80));
      shape(c2, null, 9, () => {
        c2.moveTo(x + 150, 190);
        c2.lineTo(x + 150, 460);
      });
    }
    shape(c2, "#fffaf0", 8, () => c2.roundRect(300, 170, 250, 90, 10));
    c2.fillStyle = "#ef3b36";
    c2.font = "50px HanaPop, sans-serif";
    c2.textAlign = "center";
    c2.textBaseline = "middle";
    c2.fillText("安全第一", 425, 218);
    oval(c2, 700, 210, 66, 66, "#fffaf0", 9);
    const tk = Math.floor(t.b) + spring(t.b % 1 * BEAT, 40, 16);
    for (let i = 0; i < 12; i += 3) at(c2, 700, 210, 1, i * 0.5236, () => shape(c2, INK, 0, () => c2.rect(-3, -56, 6, 12)));
    at(c2, 700, 210, 1, tk * 0.5236, () => shape(c2, null, 8, () => {
      c2.moveTo(0, 8);
      c2.lineTo(0, -44);
    }));
    at(c2, 700, 210, 1, 2.2, () => shape(c2, null, 9, () => {
      c2.moveTo(0, 0);
      c2.lineTo(0, -28);
    }));
    c2.fillStyle = "#e9cf9e";
    c2.fillRect(v.x0, 800, v.x1 - v.x0, v.y1 - 800);
    c2.fillStyle = "#d7b880";
    c2.fillRect(v.x0, 800, v.x1 - v.x0, 14);
    for (let i = -9; i < 12; i++) shape(c2, null, 5, () => {
      c2.moveTo(450 + i * 120, 814);
      c2.lineTo(450 + i * 300, 2e3);
    }, "#d7b880");
  }
  function boss(c2, x, y, s, b, stare) {
    const talk = Math.abs(Math.sin(b * 9)) * (Math.sin(b * 2.3) > -0.6 ? 1 : 0.2) * (1 - stare);
    at(c2, x, y, s, 0.03 * sway(b / 2), () => {
      suit(c2, 130, 230, "#ef3b36", "#4a3a5e");
      at(c2, 0, -292 - talk * 6, 1, 0.03 * Math.sin(b * 4.5), () => {
        oval(c2, 0, 0, 108, 98, "#a9794f", 9);
        for (const e of [-1, 1]) {
          oval(c2, e * 40, -28, 7, 10, INK, 0);
          shape(c2, null, 9, () => {
            c2.moveTo(e * 26, -52);
            c2.lineTo(e * 58, -56);
          });
        }
        shape(c2, "#7d2440", 6, () => c2.ellipse(0, 58, 30, 6 + 20 * talk, 0, 0, 7));
        for (const e of [-1, 1]) {
          shape(c2, "#fffaf0", 7, () => {
            c2.moveTo(e * 24, 40);
            c2.quadraticCurveTo(e * 34, 100, e * 18, 132);
            c2.quadraticCurveTo(e * 54, 90, e * 50, 40);
          });
          oval(c2, e * 33, 22 - talk * 4, 42, 32, "#d9ab7c", 8);
          for (const k of [0, 1, 2]) oval(c2, e * (22 + k * 12), 20 + (k & 1) * 10, 3, 3, INK, 0);
        }
        oval(c2, 0, -4, 24, 16, INK, 0);
      });
      const w = [-150, -170 - 60 * Math.abs(Math.sin(b * Math.PI / 2))];
      limb(c2, [-96, -178], [-136, -96], w, 60, 42, "#4a3a5e");
      hand(c2, w, -1.7, 0.7, -1, "#a9794f");
    });
  }
  var callOut = (t, q, i) => {
    const d = t.b - q.at - i * q.gap, w = Math.max(0.5, Math.min(1, q.gap));
    return d > 0 && d < 0.75 * w && i !== q.sleep ? Math.sin(clamp(d / (0.7 * w)) * Math.PI) : 0;
  };
  function phoenix(c2, v, t) {
    office(c2, v, t);
    const rs = t.s.chart.rolls.filter((q) => q.game === "phoenix"), cur = rs.filter((q) => q.at - 0.3 <= t.b && t.b < q.at + q.gap * 3 + 0.4).pop(), ban = t.s.chart.marks.find((m) => m.kind === "ban");
    at(c2, -470, -40, 1, 0, () => {
      boss(c2, 748, 860, 0.98, t.b, 0);
      shape(c2, "#b9793f", 9, () => {
        c2.rect(630, 790, 240, 100);
      });
      shape(c2, "#cf9152", 9, () => c2.roundRect(612, 768, 276, 36, 8));
      shape(c2, null, 9, () => {
        c2.moveTo(690, 768);
        c2.quadraticCurveTo(670, 720, 690, 690);
      });
      oval(c2, 692, 682, 13, 17, "#3d3a52", 6);
    });
    for (const [x, i] of [[-520, 2], [-330, 0], [-140, 1], [1060, 1], [1240, 2], [1420, 0]]) if (x > v.x0 - 90 && x < v.x1 + 90) clerk(c2, x, 960, 0.9, i, t, Math.sign(450 - x));
    const X = [104, 282, 460], now = cur ? Math.floor((t.b - cur.at) / cur.gap) : -1;
    [...X, 706].forEach((x, i) => {
      oval(c2, x, 1082, i > 2 ? 150 : 82, 25, i === now ? "#ffe45c" : "#f7e4bd", 6);
    });
    X.forEach((x, i) => {
      const h = cur ? callOut(t, cur, i) : 0, nap = !!cur && cur.sleep === i && t.b > cur.at - 0.2;
      clerk(c2, x, 1072, 1.12, i, t, cur && now >= i ? 1 : cur && now >= 0 ? -1 : 0, h, nap);
    });
    lineBird(c2, t, 706, 1078, 1.2);
    for (const q of rs) for (const i of [0, 1, 2]) {
      const d = t.b - q.at - i * q.gap, len = Math.max(0.9, q.gap * 1.1);
      if (d > 0 && d < len) bubble(c2, X[i] + 14, i === q.sleep ? 730 : 640, i === q.sleep ? "ぐう" : String(i + 1), spring(d * BEAT, 24, 9) * (i === q.sleep ? 0.85 : 1.05) * (1 - ease((d - len + 0.2) / 0.2)), 0, [0, 92], i === q.sleep ? "#d9e6f2" : "#fff");
    }
    if (ban) for (const k of [0, 1]) {
      const d = t.b - ban.beat - k;
      if (d > 0 && d < (k ? 1.2 : 0.95)) bubble(c2, 610, 470, k ? "番号！" : "番…", spring(d * BEAT, 24, 9) * (k ? 1.6 : 1) * (1 - ease((d - (k ? 1 : 0.75)) / 0.2)), 0.05, [-120, 76], "#fff3a8");
    }
    for (const a of t.acts) {
      impact(c2, 706, 820, (t.b - a) * BEAT, "#ffe45c", 270, 14);
      const d = t.b - a;
      if (d > 0 && d < 1) bubble(c2, 706, 440, "4！", spring(d * BEAT, 24, 9) * 1.7 * (1 - ease((d - 0.75) / 0.2)), 0.05, [0, 90], "#ffe45c");
    }
  }
  function passing(c2, t, rs) {
    const way = [[222, 940], [410, 224], [790, 436], [104, 440], [BUTT[0], BUTT[1] - 98]];
    rs.forEach((q, j) => {
      const n = t.notes.find((x) => x.hop && Math.abs(x.tap - q.at - q.gap * 3) < 0.01);
      if (!n) return;
      const k = (t.b - q.at) / q.gap + 1, a = t.s.at[n.id], h = hit(t.s, n);
      if (k < 0 || t.b > n.tap + 3) return;
      if (h && t.b >= a) {
        const e = t.b - a;
        nut(c2, way[4][0] + e * 330, way[4][1] - e * 1150 + e * e * 240, 44, e * 9);
        return;
      }
      if (k >= 4 && t.b > n.tap + 0.1) {
        const e = clamp((t.b - n.tap) / 0.8);
        nut(c2, lerp(way[4][0], 560 + j % 3 * 60, e), lerp(way[4][1], 940, e * e), 40, e * 8);
        return;
      }
      const i = Math.min(3, Math.floor(k)), f = Math.min(1, k - i), p = mix(way[i], way[i + 1], f);
      nut(c2, p[0], p[1] - 4 * f * (1 - f) * (90 + 130 * q.gap), 44, t.b * 6);
    });
    rs.forEach((q) => [0, 1, 2].forEach((i) => impact(c2, way[i + 1][0], way[i + 1][1] + 40, (t.b - q.at - i * q.gap) * BEAT, "#fffaf0", 70, 8)));
  }
  function together(c2, v, t) {
    beach(c2, v, t.b, 1);
    c2.save();
    c2.translate(450, 520);
    c2.rotate(t.b * 0.04);
    c2.fillStyle = "rgba(255,240,150,.35)";
    for (let i = 0; i < 12; i++) {
      c2.rotate(Math.PI / 6);
      c2.beginPath();
      c2.moveTo(0, 0);
      c2.lineTo(2200, -230);
      c2.lineTo(2200, 230);
      c2.fill();
    }
    c2.restore();
    const rs = t.s.chart.rolls.filter((q) => q.game === "all"), own = t.notes.filter((n) => !n.hop && hit(t.s, n)).map((n) => t.s.at[n.id]), w = wob(t, 22, 7);
    const act2 = (i) => [...rs.map((q) => q.at + i * q.gap), ...own].reduce((k, a) => t.b >= a && t.b - a < 0.6 ? Math.max(k, 1 - ease((t.b - a - 0.2) / 0.35)) : k, 0), pushed = act2(0), dr = 0.9 * (1 - pushed), pb = act2(2);
    at(c2, 470, 560 + 7 * sway(t.b / 2), 1, 0.02 * sway(t.b / 2), () => {
      for (let i = 0; i < 4; i++) knight(c2, -210 + i * 150, -30, 0.56, ["#ef3b36", "#4b7be0", "#9a62d8", "#f07ab0"][i], t.b + (i & 1), dr, pushed, 1.7, 0);
      shape(c2, "#e8433f", 9, () => {
        c2.moveTo(-370, -40);
        c2.lineTo(390, -40);
        c2.quadraticCurveTo(350, 90, 290, 92);
        c2.lineTo(-280, 92);
        c2.quadraticCurveTo(-350, 80, -370, -40);
      });
      c2.fillStyle = "#fffaf0";
      c2.fillRect(-350, -8, 716, 18);
    });
    c2.fillStyle = "rgba(217,96,143,.9)";
    c2.beginPath();
    c2.ellipse(470, 664, 440, 34, 0, 0, 7);
    c2.fill();
    at(c2, 104, 736, 0.72, 0, () => {
      oval(c2, 0, 14, 124, 18, "rgba(40,40,80,.25)", 0);
      at(c2, 0, -50 * pb, 1, 0, () => phoenixBird(c2, t.b, pb));
      if (pb > 0.75) flame(c2, 0, 10, 1.1 * pb, t.b);
    });
    const nod = act2(1);
    at(c2, 790, 742 - Math.abs(w) * 30, 0.82, nod * 0.16, () => {
      limb(c2, [-20, -50], [-22, -20], [-24, 10], 40, 32, "#fff0d2");
      limb(c2, [24, -50], [24, -20], [26, 10], 40, 32, "#fff0d2");
      at(c2, 0, -30, 1, 0, () => suit(c2, 74, 160, "#17a7a5", "#fff0d2"));
      const a = [100, -330 - 40 * nod];
      limb(c2, [60, -166], [112, -230], a, 48, 36, "#fff0d2");
      hand(c2, a, -1.4, 1, 1, "#f2b48a", 0.8);
      at(c2, 0, -262, 0.82, nod * 0.3, () => flowerHead(c2, 1, t.b, 0.3 + nod * 0.7));
      at(c2, -98, -240, 0.9, -0.15, () => {
        shape(c2, "#28b5ae", 8, () => c2.roundRect(-15, -62, 30, 124, 13));
      });
      limb(c2, [-60, -166], [-120, -150], [-100, -226], 48, 36, "#fff0d2");
    });
    at(c2, v.x0 < -200 ? -60 : 170, (v.y0 < -200 ? 20 : 150) + 18 * sway(t.b), 0.6, -0.06, () => {
      toucan(c2, 0, 0, 1, t.notes.reduce((k, n) => {
        const d = t.b - n.cue;
        return n.hop || d < 0 || d > 0.45 ? k : 1 - ease((d - 0.15) / 0.3);
      }, 0), t.b, 0, nod);
      for (const [dx, dy, rr] of [[-60, 320, 60], [20, 300, 74], [120, 296, 86], [220, 306, 76], [296, 326, 56]]) oval(c2, dx, dy, rr, rr * 0.8, "#fff", 0);
    });
    const sq = -w * 1.15 + t.acts.reduce((k, a) => k + (t.b >= a && t.b < a + 0.12 ? 1 - (t.b - a) / 0.12 : 0), 0) * 0.9;
    at(c2, 0, 90, 1, 0, () => {
      const br = brace(t);
      shisa(c2, t.b, sq - br * 0.34, 0, 0);
      if (br > 0) oval(c2, BUTT[0], BUTT[1] - 128 - br * 6, 58 * br, 13 * br, "rgba(90,40,30,.45)", 0);
      crab(c2, 128, 1052, toss(t), t.b);
      hai(c2, t, 128, 1040);
      nuts(c2, { ...t, notes: t.notes.filter((n) => !n.hop) }, 222, 850, [520, 250], () => 0, "front");
    });
    passing(c2, t, rs);
    for (let i = 0; i < 40; i++) {
      const k = (t.lb * 0.11 * (0.7 + rnd(i) * 0.7) + rnd(i + 30)) % 1;
      at(c2, lerp(v.x0, v.x1, rnd(i + 60)) + 40 * Math.sin(t.b + i), v.y0 + k * (v.y1 - v.y0), 0.7, t.b * (rnd(i) - 0.5) * 2 + i, () => shape(c2, ["#ff5d73", "#ffe45c", "#28b5ae", "#fff"][i % 4], 4, () => c2.rect(-13, -8, 26, 16)));
    }
    for (const a of t.acts) impact(c2, BUTT[0], BUTT[1] - 60, (t.b - a) * BEAT, "#fffaf0", 170, 12);
  }
  function ending(c2, v, t) {
    const f = t.lb, n = t.s.chart.notes[t.s.chart.notes.length - 1], h = hit(t.s, n), a = t.s.at[n.id], aw = h ? spring((t.b - a - 0.9) * BEAT, 16, 6) : 0;
    beach(c2, v, t.b, 1);
    at(c2, 0, 90, 1, 0, () => {
      const sq = h ? -jolt((t.b - a) * BEAT, 21, 5) * 1.5 : 0;
      shisa(c2, t.b, sq, clamp(aw, 0, 1.15), 0);
      if (f < 9) crab(c2, 128, 1052, toss(t), t.b);
      nuts(c2, t, 222, 850, [520, 250], () => 0, "front");
      if (f > 3) hai(c2, t, 128, 1040);
    });
    if (h) impact(c2, BUTT[0], BUTT[1] - 60, (t.b - a) * BEAT, "#fffaf0", 200, 14);
    const big = Math.hypot(v.x1 - v.x0, v.y1 - v.y0) * 0.62, r = f < 1.7 ? lerp(big, 0, ease(f / 1.5)) : f < 3 ? 0 : t.b < (h ? a : Infinity) + 0.1 ? 430 * spring((f - 3) * BEAT, 14, 7) : lerp(430, big, ease((t.b - a - 0.1) / 0.7)), cx = f < 2 ? 712 : 300, cy = f < 2 ? 900 : 900;
    if (r < big) {
      c2.fillStyle = "#17122a";
      c2.beginPath();
      c2.rect(v.x0 - 5, v.y0 - 5, v.x1 - v.x0 + 10, v.y1 - v.y0 + 10);
      if (r > 1) {
        c2.closePath();
        c2.moveTo(lerp(cx, 450, clamp((r - 520) / big)) + r, lerp(cy, 600, clamp((r - 520) / big)));
        c2.arc(lerp(cx, 450, clamp((r - 520) / big)), lerp(cy, 600, clamp((r - 520) / big)), r, 0, 6.2832, true);
      }
      c2.fill("evenodd");
      if (r > 1) shape(c2, null, 14, () => c2.arc(lerp(cx, 450, clamp((r - 520) / big)), lerp(cy, 600, clamp((r - 520) / big)), r, 0, 7), "#ffe45c");
    }
  }
  var DRAW = { coco, crown, phone, phoenix, all: together, end: ending, lot, dragon, idol, meoshi, all2, end2, zako, nose, all3, end3 };
  function info(s, sc, b) {
    const from2 = sc.from < 0 ? 0 : sc.from, notes = s.chart.notes.filter((n) => n.tap >= from2 && n.tap < sc.to), acts = notes.filter((n) => hit(s, n) && s.at[n.id] <= b).map((n) => s.at[n.id]).concat(s.strays.filter((a) => a >= from2 - 0.2 && a < sc.to && a <= b)).sort((p, q) => p - q);
    return { b, lb: b - from2, notes, acts, s, bar: sc.bar, fast: sc.fast, party: sc.game === "all" };
  }
  var sceneAt = (ch2, b) => Math.max(0, ch2.scenes.findIndex((x) => b >= x.from && b < x.to));
  function frame(c2, v, s, b, o) {
    const dpr = c2.canvas.width / v.w, sc = s.chart.scenes, i = sceneAt(s.chart, b), S = sc[i], nx = sc[i + 1], put = (dx = 0, dy = 0, z2 = 1, r2 = 0, cx = 450, cy = 600) => {
      c2.setTransform(dpr, 0, 0, dpr, 0, 0);
      c2.scale(v.s, v.s);
      c2.translate(-v.x0 + dx, -v.y0 + dy);
      c2.translate(cx, cy);
      c2.rotate(r2);
      c2.scale(z2, z2);
      c2.translate(-cx, -cy);
    };
    const e = b - S.from, left = S.to - b, W = v.x1 - v.x0, H = v.y1 - v.y0, big = Math.hypot(W, H) * 0.62;
    const pv = sc[i - 1];
    let z = 1, r = 0;
    if (pv && !o.calm) {
      if (S.fast || S.game === "all") {
        z = 1 + 0.2 * Math.exp(-e * 7);
        r = (i & 1 ? 0.05 : -0.05) * Math.exp(-e * 7);
      } else if (S.game === "phoenix") z = 1 + 0.25 * Math.exp(-e * 8);
    }
    if (pv && S.game === "phone" && !S.fast && e < 0.4 && !o.calm) {
      const k = out(e / 0.4);
      put(0, -H * k);
      DRAW[pv.game](c2, v, info(s, pv, b));
      put(0, H * (1 - k));
      c2.save();
      c2.beginPath();
      c2.rect(v.x0, v.y0, W, H);
      c2.clip();
      DRAW.phone(c2, v, info(s, S, b));
      c2.restore();
    } else {
      put(0, 0, z, r);
      DRAW[S.game](c2, v, info(s, S, b));
      put();
      if (nx && nx.game === "crown" && !nx.fast && left < 0.42) {
        const k = 1 - left / 0.42;
        nut(c2, lerp(620, 450, k), lerp(300, 600, k), lerp(46, big * 1.25, k * k * k), k * 2);
      }
      if (S.game === "crown" && pv?.game === "coco" && !S.fast && e < 0.45) {
        c2.fillStyle = "#8a5230";
        c2.beginPath();
        c2.rect(v.x0 - 5, v.y0 - 5, W + 10, H + 10);
        c2.moveTo(450 + big * out(e / 0.45), 600);
        c2.arc(450, 600, big * out(e / 0.45), 0, 6.2832, true);
        c2.fill("evenodd");
      }
      if (S.game === "phoenix" && !S.fast && nx && left < 0.3 && nx.fast) {
        for (let k = -3; k < 8; k++) flame(c2, k * 190, v.y1 + 40, 6.4 * ease(1 - left / 0.3), b + k, 2);
      }
      if (S.game === "coco" && S.fast && e < 0.35) for (let k = -3; k < 8; k++) flame(c2, k * 190, v.y1 + 40 + H * 1.4 * ease(e / 0.35), 6.4, b + k, 2);
    }
    const me = { coco: [318, 470], crown: [262, 420], phone: [340, 540], phoenix: [706, 640], lot: [330, 690], dragon: [480, 440], idol: [220, 590], meoshi: [v.x1 - v.x0 > 1750 ? 726 : 246, 520], all: [], end: [], all2: [695, 610], end2: [], zako: [450, 900], nose: [], all3: [], end3: [] }[S.game], wait2 = S.fast ? { lot: 3, meoshi: 3.2 }[S.game] ?? 0 : { lot: 6.8, dragon: 4, meoshi: 3.4, zako: 8, nose: 4 }[S.game] ?? 0, from2 = Math.max(8, S.from) + wait2, show = S.game === "meoshi" || S.game === "lot" ? 1.1 : S.game === "dragon" && !S.fast ? 1.9 : S.fast ? 1.8 : 4;
    if (me.length && b > from2 + 0.3 && b < from2 + show) {
      put();
      at(c2, me[0], me[1] - 26 * Math.abs(sway(b)), clamp((b - from2 - 0.3) / 0.2) * clamp((from2 + show - b) / 0.2), 0, () => shape(c2, "#ef3b36", 9, () => {
        c2.moveTo(0, 46);
        c2.lineTo(-48, -8);
        c2.lineTo(-20, -8);
        c2.lineTo(-20, -56);
        c2.lineTo(20, -56);
        c2.lineTo(20, -8);
        c2.lineTo(48, -8);
        c2.closePath();
      }));
    }
    const dz = { coco: [318, 560], crown: [262, 560], phone: [340, 690], phoenix: [706, 800], all: [400, 800], end: [400, 800], lot: [670, 840], dragon: [480, 640], idol: [220, 780], meoshi: [450, 230], all2: [695, 720], end2: [450, 900], zako: [450, 900], nose: [450, 460], all3: [450, 960], end3: [690, 700] }[S.game], sl = s.strays[s.strays.length - 1] ?? -9, d = b - sl;
    if (d >= 0 && d < 0.9 && sl >= S.from - 0.2) {
      put();
      const k = spring(d * BEAT, 26, 10) * (1 - ease((d - 0.64) / 0.26));
      for (let i2 = 0; i2 < 4; i2++) {
        const a = i2 * 1.571 + b * 5;
        at(c2, dz[0] + Math.cos(a) * 120, dz[1] + Math.sin(a) * 34, k * (0.85 + 0.25 * Math.sin(a)), a, () => shape(c2, "#ffe45c", 7, () => {
          for (let j = 0; j < 10; j++) {
            const q = j * 0.6283 - 1.571, m = j & 1 ? 13 : 30;
            c2.lineTo(Math.cos(q) * m, Math.sin(q) * m);
          }
          c2.closePath();
        }));
      }
    }
    if (o.guide) {
      put();
      hud(c2, v, s, b);
    }
  }
  var NAME = { coco: "カニのお手本", crown: "前の騎士を見る", phone: "言葉が届くまで待つ", phoenix: "1、2、3を聞く", all: "", end: "", lot: "前の人を見る", dragon: "鳩と一緒に跳ぶ", idol: "回って、止まった所を照らす", meoshi: "隣の台を見る", all2: "", end2: "", zako: "名乗った順に、たたく", nose: "文字が出たリズムで、押す", all3: "", end3: "" };
  function hud(c2, v, s, b) {
    const ch2 = s.chart, wide = v.x1 - v.x0 > 1500, W = wide ? 1e3 : 860, x0 = wide ? clamp(v.x1 - 60 - W, 450 - W / 2, 1240) : 450 - W / 2, H = 88, gap = 12;
    const you = v.y1 - (wide ? 78 : Math.max(96, Math.min(180, (v.y1 - 1130) * 0.5))), demo = you - H - gap, line = x0 + 232, step = 92, x = (q) => line + (q - b) * step, seen = (q) => q > b - 1.6 && q < b + 9;
    const near = (q) => Math.max(0, 1 - Math.abs(b - q - 0.08) * 4), on = ch2.phrases.some((p2) => p2.you.some(([f, e]) => b >= f && b < e)), show = shown(ch2).filter((q) => seen(q.b)), notes = ch2.notes.filter((n) => !n.demo && seen(n.tap)), model = ch2.notes.find((n) => n.demo), solo = !!model && b > model.tap + 0.7;
    const lane = (y, back, draw) => {
      shape(c2, back, 8, () => c2.roundRect(x0, y - H / 2, W, H, 26));
      c2.save();
      c2.beginPath();
      c2.roundRect(x0 + 4, y - H / 2 + 4, W - 8, H - 8, 22);
      c2.clip();
      draw();
      c2.restore();
    };
    const label = (y, txt2, fill3) => {
      shape(c2, fill3, 8, () => c2.roundRect(x0, y - H / 2, 158, H, 26));
      c2.font = '38px HanaPop, "Hiragino Maru Gothic ProN", sans-serif';
      c2.fillStyle = INK;
      c2.textAlign = "center";
      c2.textBaseline = "middle";
      c2.fillText(txt2, x0 + 79, y + 2);
    };
    const ring2 = (y, r) => {
      c2.lineWidth = 7;
      c2.strokeStyle = "#fffaf0";
      c2.beginPath();
      c2.arc(line, y, r, 0, 7);
      c2.stroke();
    };
    lane(demo, "#4a4168", () => {
      ring2(demo, 25);
      for (const q of show) {
        const r = (q.cue ? 11 : 19) + 10 * near(q.b);
        oval(c2, x(q.b), demo, r, r, q.cue ? "#b9b0dc" : "#fffaf0", q.cue ? 5 : 6);
      }
    });
    label(demo, solo ? "合図" : "手本", "#fffaf0");
    lane(you, "#2a2140", () => {
      for (const p2 of ch2.phrases) for (const [f, e] of p2.you) if (x(e) > x0 && x(f) < x0 + W) shape(c2, "#ffe45c", 0, () => c2.roundRect(x(f + 0.6) - 36, you - 33, (e - f - 1) * step + 72, 66, 33));
      ring2(you, 31);
      for (const n of notes) {
        const j = s.judge[n.id], hitNow = j === 1 || j === 2, R = 24 + 9 * near(hitNow ? s.at[n.id] : n.tap), px = x(n.tap);
        oval(c2, px, you, R, R, j === 3 ? "#8d86a8" : hitNow ? "#7be3a4" : "#ef3b36", 6);
        if (hitNow) shape(c2, null, 7, () => {
          c2.moveTo(px - 11, you);
          c2.lineTo(px - 2, you + 9);
          c2.lineTo(px + 12, you - 10);
        });
        else if (j === 3) shape(c2, null, 6, () => {
          c2.moveTo(px - 8, you - 8);
          c2.lineTo(px + 8, you + 8);
          c2.moveTo(px + 8, you - 8);
          c2.lineTo(px - 8, you + 8);
        });
      }
    });
    label(you, "あなた", on ? "#ffe45c" : "#c9b95a");
    const p = ch2.phrases.find((q) => b >= q.from - 0.02 && b < q.to), done = p ? ch2.notes.filter((n) => n.tap >= p.from && n.tap < p.to) : [], good = done.length > 0 && done.every((n) => hit(s, n)) && b - Math.max(...done.map((n) => s.at[n.id])) > 0.15;
    const txt = good ? "いいね！" : NAME[(p ?? ch2.phrases[0]).game];
    at(c2, wide ? x0 + W / 2 : 450, demo - H / 2 - 48, 1, 0, () => {
      c2.font = `${good ? 46 : 38}px HanaPop, "Hiragino Maru Gothic ProN", sans-serif`;
      const tw = c2.measureText(txt).width / 2 + 30;
      shape(c2, good ? "#7be3a4" : "#fffaf0", 8, () => c2.roundRect(-tw, -33, tw * 2, 66, 33));
      c2.fillStyle = INK;
      c2.textAlign = "center";
      c2.textBaseline = "middle";
      c2.fillText(txt, 0, 3);
    });
    const mine2 = ch2.notes.filter((n) => !n.demo), point = (t, y) => {
      const d = b - t;
      if (d > -0.7 && d < 0.45) finger(c2, line, y + 44, d < 0 ? ease((d + 0.16) / 0.16) : 1 - ease((d - 0.1) / 0.25));
    };
    if (model) point(model.tap, demo);
    if (b < mine2[0].tap + 9) {
      const t = mine2.find((n) => b < n.tap + 0.45);
      if (t) point(t.tap, you);
    }
  }
  function shown(ch2) {
    const wait2 = ch2.lesson === "phone" || ch2.lesson === "phoenix", all = ch2.phrases.flatMap((p) => p.calls.map((q) => ({ b: q.b, cue: wait2 })));
    for (const n of ch2.notes) {
      if (n.demo) all.push({ b: n.tap, cue: false });
      if (ch2.lesson === "idol" && n.tap - n.cue === 1) all.push({ b: n.cue, cue: true });
    }
    for (const b of [...ch2.swings, ...ch2.marks.filter((m) => m.game === "crown" && m.kind === "push").map((m) => m.beat)]) if (!all.some((q) => q.b === b)) all.push({ b, cue: false });
    return all;
  }
  function finger(c2, x, y, press2) {
    at(c2, x, y + (1 - press2) * -50, 1.25, 0, () => {
      if (press2 > 0.5) {
        shape(c2, null, 10, () => c2.ellipse(0, 0, 74 * press2, 34 * press2, 0, 0, 7), "#fffaf0");
        shape(c2, null, 5, () => c2.ellipse(0, 0, 80 * press2, 38 * press2, 0, 0, 7));
      }
      c2.rotate(-0.35);
      shape(c2, "#fffaf0", 9, () => {
        c2.moveTo(-17, 6);
        c2.arc(0, 6, 17, Math.PI, 0);
        c2.lineTo(17, 58);
        c2.lineTo(52, 66);
        c2.quadraticCurveTo(62, 74, 58, 100);
        c2.lineTo(50, 138);
        c2.lineTo(-20, 138);
        c2.quadraticCurveTo(-44, 104, -44, 84);
        c2.lineTo(-17, 88);
        c2.closePath();
      });
    });
  }

  // src/ranking.ts
  var URL_ = "https://pyzgeadtvpjjgoqvihuw.supabase.co/rest/v1/scores_rhythm";
  var KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB5emdlYWR0dnBqamdvcXZpaHV3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODg1MjA3MDksImV4cCI6MjEwNDA5NjcwOX0.O8tBN6MtQy5_liMFJnGesJZLtzCB6CdkPBFMR1LmJOk";
  var TOP = 20;
  var head = { apikey: KEY, Authorization: `Bearer ${KEY}` };
  async function call(url, init = {}) {
    const stop = new AbortController(), id = setTimeout(() => stop.abort(), 8e3);
    try {
      const r = await fetch(url, { ...init, signal: stop.signal });
      if (!r.ok) throw new Error(`ランキングの通信に失敗しました（${r.status}）`);
      return r;
    } finally {
      clearTimeout(id);
    }
  }
  async function top(song, chart) {
    const q = new URLSearchParams({ select: "name,score,good,okay,avg_ms", song: `eq.${song}`, chart: `eq.${chart}`, order: "score.desc,avg_ms.asc,created_at.asc", limit: String(TOP) });
    return (await call(`${URL_}?${q}`, { headers: head })).json();
  }
  var ranksIn = (rows2, e) => {
    const z = rows2[TOP - 1];
    return e.score > 0 && (!z || e.score > z.score || e.score === z.score && e.avg_ms < z.avg_ms);
  };
  async function add(e) {
    await call(URL_, { method: "POST", headers: { ...head, "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(e) });
  }
  function cleanName(raw) {
    const s = raw.trim(), n = [...s].length;
    return n >= 1 && n <= 12 ? s : null;
  }

  // src/main.ts
  var $ = (id) => document.getElementById(id);
  var cv = $("cv");
  var c = cv.getContext("2d", { alpha: false });
  var snd = new Sound();
  var AUTO = new URLSearchParams(location.search).has("auto");
  var CALM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var set = 0;
  var state = "title";
  var sim = newSim(SETS[0].chart);
  var errs = [];
  var offset = 0;
  var busy = false;
  try {
    offset = Number(localStorage.getItem("tatatan-offset")) || 0;
  } catch {
  }
  var save = (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch {
    }
  };
  var go = (s) => {
    state = s;
    document.body.dataset.s = s;
  };
  var view;
  var quality = 1;
  function resize() {
    const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2) * quality;
    view = makeView(w, h);
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
  }
  addEventListener("resize", resize);
  resize();
  var beatAt = (perf) => (snd.now(perf) - snd.latency() - offset / 1e3 - snd.t0) / BEAT;
  var slow = 0;
  var prevT = 0;
  function tick(t) {
    requestAnimationFrame(tick);
    const dt = t - prevT;
    prevT = t;
    if (state === "play" && dt < 200) {
      slow = slow * 0.97 + (dt > 27 ? 0.03 : 0);
      if (slow > 0.6 && quality > 0.55) {
        quality *= 0.8;
        slow = 0;
        resize();
      }
    }
    if (state === "title" || state === "calib" || state === "menu" || state === "rank" && from === "title") {
      const ch3 = SETS[set].chart;
      setTempo(ch3.bpm);
      const b2 = 8 + t / 1e3 / BEAT % (set ? 31.4 : 15.4), s = newSim(ch3);
      autoplay(s, b2);
      if (state === "calib") calibTick();
      frame(c, view, s, b2, { calm: CALM, guide: false });
      return;
    }
    const b = beatAt(), ch2 = sim.chart;
    if (state === "play") {
      for (const n of ch2.notes) if (!sim.judge[n.id]) {
        if ((AUTO || n.demo) && b >= n.tap) {
          sim.judge[n.id] = 1;
          sim.at[n.id] = n.tap;
          snd.hit(n.snd, 0.62);
          praise(b);
        } else if (b > n.tap + missAt()) {
          sim.judge[n.id] = 3;
          sim.at[n.id] = n.tap + missAt();
          snd.hit(`miss:${n.snd.split(":")[0]}`, 0.26);
        }
      }
      if (b > ch2.end) {
        if (ch2.lesson) finishLesson(ch2.lesson);
        else finish();
      }
    }
    frame(c, view, sim, b, { calm: CALM, guide: !!sim.chart.lesson });
  }
  function press(stamp) {
    if (state !== "play") return;
    const perf = stamp > 0 && Math.abs(performance.now() - stamp) < 500 ? stamp : performance.now(), b = beatAt(perf), ch2 = sim.chart;
    if (b < ch2.begin + 1) return;
    if (b > ch2.finale && b < ch2.finale + 4) {
      snd.hit("clap", 0.6);
      return;
    }
    const q = tapAt(sim, b);
    if (q.kind === "hit") {
      errs.push(q.err);
      snd.hit(q.note.snd, sim.judge[q.note.id] === 1 ? 0.62 : 0.52);
      praise(b);
    } else if (q.kind === "along") snd.hit("clap", 0.2);
    else if (q.kind === "whiff") snd.hit("slap", 0.35);
  }
  function praise(b) {
    const p = sim.chart.phrases.find((q) => b >= q.from && b < q.to);
    if (p?.cheer && p.game !== "end" && sim.chart.notes.every((n) => n.tap < p.from || n.tap >= p.to || sim.judge[n.id] === 1 || sim.judge[n.id] === 2)) snd.cheer(p.to - 1);
  }
  cv.addEventListener("pointerdown", (e) => {
    if (e.button === 0) {
      e.preventDefault();
      press(e.timeStamp);
    }
  });
  addEventListener("keydown", (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape") {
      if (state === "play") pause();
      else if (state === "pause") void resume();
      return;
    }
    if (state === "play" && (e.code === "Space" || e.key === "Enter")) {
      e.preventDefault();
      press(e.timeStamp);
    }
  });
  for (const t of ["contextmenu", "dblclick", "selectstart"]) document.addEventListener(t, (e) => {
    if (!(e.target instanceof HTMLInputElement)) e.preventDefault();
  });
  var unfocus = () => document.activeElement?.blur();
  function startChart(ch2) {
    setTempo(ch2.bpm);
    sim = newSim(ch2);
    errs = [];
    snd.start(ch2);
    unfocus();
    go("play");
  }
  async function play(ch2) {
    if (busy) return;
    busy = true;
    try {
      await snd.open(ch2);
      startChart(ch2);
    } catch (e) {
      console.error(e);
      $("start").textContent = "もう一度押してください";
    } finally {
      busy = false;
    }
  }
  function pause() {
    if (state !== "play") return;
    go("pause");
    snd.suspend();
  }
  async function resume() {
    if (await snd.resume() && state === "pause") go("play");
    unfocus();
  }
  async function home() {
    snd.stop();
    go(sim.chart.lesson && state !== "result" ? "menu" : "title");
  }
  snd.onCut = pause;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  var TEACH = { coco: ["ココナッツ", "カニが打ち上げた実が、同じリズムで落ちてきます。お尻で返します。"], crown: ["王冠", "王冠が目まで落ちたら、隊のみんなと一緒に押し上げます。"], phone: ["電話", "飛んできた「ネ」が受話器に届いた瞬間に、返事をします。"], phoenix: ["点呼", "1、2、3と同じ間隔で、4番目に名乗ります。"], lot: ["抽選", "前の人と同じリズムで、ボタンを押し、出てきた紙を取ります。"], dragon: ["大縄", "隣の鳩と一緒に、龍の大縄を跳びます。"], idol: ["照明", "1拍回って、ポーズが決まった瞬間に照らします。"], meoshi: ["目押し", "隣の台と同じリズムで、MAXBET、レバー、スライド打ちの3回です。"], zako: ["ゴーヤ", "名乗って飛び降りたリズムで、1、2、3の順にたたきます。"], nose: ["上乗せ", "「押せ！」の文字が現れます。ボタンが燃えたら、同じリズムで押します。"] };
  var lessons = () => SETS[set].lessons;
  function pick(g) {
    for (const i of [0, 1, 2, 3]) $(`l${i}`).hidden = i >= lessons().length;
    lessons().forEach((q, i) => {
      const e = $(`l${i}`);
      e.textContent = TEACH[q][0];
      e.setAttribute("aria-pressed", String(q === g));
    });
    $("teach").textContent = TEACH[g][1];
  }
  for (const i of [0, 1, 2, 3]) $(`l${i}`).onclick = () => {
    const g = lessons()[i];
    pick(g);
    void play(lesson(g));
  };
  $("toMenu").onclick = () => {
    pick(lessons()[0]);
    go("menu");
  };
  $("menuBack").onclick = () => go("title");
  $("menuGo").onclick = () => play(SETS[set].chart);
  function finishLesson(g) {
    const mine2 = sim.chart.notes.filter((x) => !x.demo), n = mine2.filter((x) => hit(sim, x)).length, all = mine2.length, i = lessons().indexOf(g);
    snd.stop();
    pick(lessons()[Math.min(lessons().length - 1, i + 1)]);
    $("teach").textContent = `${TEACH[g][0]}は、${all}回のうち${n}回返せました。`;
    go("menu");
  }
  var WORST = { coco: "シーサーの背中に、実がたまりました。", crown: "騎士の行列が、順に倒れました。", phone: "電話の相手が、まだ怒っています。", phoenix: "不死鳥が、違うものになりました。", all: "最後の合奏が、少し乱れました。", end: "最後の1個だけ、のがしました。", lot: "抽選の列が、つまってしまいました。", dragon: "龍に、何度も踏まれました。", idol: "照明が、間に合いませんでした。", meoshi: "筐体が、ずっと眠そうです。", all2: "最後の合奏が、少し乱れました。", end2: "記念写真を、撮りそこねました。", zako: "ゴーヤに、舌を出されました。", nose: "ボタンが、押されるのを待っています。", all3: "親分ゴーヤが、まだ笑っています。", end3: "残り数枚で、閉店しました。" };
  function finish() {
    const ns = sim.chart.notes, n = (k) => sim.judge.filter((x) => x === k).length, good = n(1), ok = n(2), miss = n(3) - sim.whiff.size, r = score(sim);
    const bad = /* @__PURE__ */ new Map();
    for (const x of ns) if (sim.judge[x.id] === 3) bad.set(x.game, (bad.get(x.game) || 0) + 1);
    const w = [...bad].sort((a, b) => b[1] - a[1])[0];
    $("rank").textContent = r >= 0.92 ? "お見事" : r >= 0.65 ? "いい調子" : "もう一声";
    $("line").textContent = sim.whiff.size > 25 ? "合図とずれて、みんな目を回しました。よく聞いて、1回ずつ。" : w ? WORST[w[0]] : ["シーサーを、起こしてしまいました。", "いい写真が撮れました。龍の目以外は。", "全部、おいしくいただきました。"][set];
    for (const [k, v] of [["rGood", good], ["rOk", ok], ["rMiss", miss], ["rStray", sim.whiff.size]]) $(k).textContent = String(v);
    const pts = points(good, ok);
    $("rPts").textContent = String(pts);
    offer({ song: set + 1, chart: SETS[set].ver, score: pts, good, okay: ok, miss, whiff: sim.whiff.size, avg_ms: errs.length ? Math.min(150, Math.round(errs.reduce((a, e) => a + Math.abs(e), 0) / errs.length * 1e3)) : 0 });
    const s = [...errs].sort((a, b) => a - b), med = Math.round((s[s.length >> 1] || 0) * 1e3), fix = $("fix");
    fix.hidden = errs.length < 15 || errs.length < sim.whiff.size || Math.abs(med) < 28;
    fix.textContent = `音とのずれを直す（${med > 0 ? "+" : ""}${med}ミリ秒）`;
    fix.onclick = () => {
      setOffset(offset + med);
      fix.hidden = true;
    };
    go("result");
  }
  var from = "title";
  var shown2 = 0;
  var ask = 0;
  var mine = null;
  var sent = null;
  var TO = "ランキング";
  async function offer(e) {
    mine = null;
    sent = null;
    const b = $("toBoard"), run = sim;
    b.textContent = TO;
    b.classList.remove("in");
    if (AUTO || e.score <= 0) return;
    try {
      const rows2 = await top(e.song, e.chart);
      if (sim !== run || !ranksIn(rows2, e)) return;
      mine = e;
      b.textContent = "名前を登録";
      b.classList.add("in");
      if (state === "rank") entry();
    } catch (x) {
      console.error(x);
    }
  }
  function entry() {
    const on = !!mine && from === "result" && shown2 === mine.song - 1;
    $("entry").hidden = !on;
    if (!on || !mine) return;
    $("mine").textContent = `${mine.score}点でランクイン！`;
    $("say").textContent = sent ? "登録しました" : "";
    for (const k of ["name", "send"]) $(k).disabled = !!sent;
    $("send").textContent = sent ? "登録済み" : "登録";
  }
  function rows(list) {
    const box = $("list");
    if (!list.length) {
      say("まだ記録がありません");
      return;
    }
    const tb = document.createElement("table"), line = (cells, tag) => {
      const tr = document.createElement("tr");
      for (const x of cells) {
        const q = document.createElement(tag);
        q.textContent = x;
        tr.append(q);
      }
      tb.append(tr);
      return tr;
    };
    line(["順位", "名前", "点", "ずれ（ミリ秒）"], "th");
    list.forEach((r, i) => {
      const tr = line([String(i + 1), r.name, String(r.score), String(r.avg_ms)], "td");
      if (sent && shown2 === sent.song - 1 && r.name === sent.name && r.score === sent.score && r.good === sent.good && r.avg_ms === sent.avg_ms) tr.className = "me";
    });
    box.replaceChildren(tb);
    box.querySelector(".me")?.scrollIntoView({ block: "nearest" });
  }
  function say(s) {
    const p = document.createElement("p");
    p.textContent = s;
    $("list").replaceChildren(p);
  }
  async function board(i) {
    shown2 = i;
    const id = ++ask;
    for (const k of [0, 1, 2]) $(`b${k}`).setAttribute("aria-pressed", String(k === i));
    entry();
    say("読み込み中");
    try {
      const list = await top(i + 1, SETS[i].ver);
      if (id === ask) rows(list);
    } catch (e) {
      console.error(e);
      if (id === ask) say("ランキングを読めませんでした。通信環境を確かめて、もう一度開いてください。");
    }
  }
  function openBoard(f) {
    from = f;
    unfocus();
    go("rank");
    void board(set);
  }
  $("toBoard").onclick = () => openBoard("result");
  $("toBoard0").onclick = () => openBoard("title");
  $("boardBack").onclick = () => {
    unfocus();
    go(from);
  };
  for (const k of [0, 1, 2]) $(`b${k}`).onclick = () => void board(k);
  $("name").addEventListener("blur", () => scrollTo(0, 0));
  $("form").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const e = mine, box = $("name"), b = $("send"), name = cleanName(box.value);
    if (!e || sent || b.disabled) return;
    if (!name) {
      $("say").textContent = "名前を1〜12文字で入れてください";
      return;
    }
    b.disabled = box.disabled = true;
    $("say").textContent = "送信中";
    box.blur();
    try {
      await add({ ...e, name });
      if (mine !== e) return;
      sent = { ...e, name };
      save("hanarhythm-name", name);
      $("toBoard").textContent = TO;
      $("toBoard").classList.remove("in");
      await board(e.song - 1);
    } catch (x) {
      console.error(x);
      if (mine !== e) return;
      $("say").textContent = "登録できませんでした。通信環境を確かめて、もう一度押してください。";
      b.disabled = box.disabled = false;
    }
  });
  try {
    $("name").value = localStorage.getItem("hanarhythm-name") || "";
  } catch {
  }
  var calNext = 0;
  var calTimes = [];
  var calTaps = [];
  var STEP = 0.6;
  function setOffset(v) {
    offset = Math.max(-150, Math.min(400, Math.round(v)));
    $("off").textContent = `${offset > 0 ? "+" : ""}${offset}ミリ秒`;
    save("tatatan-offset", String(offset));
  }
  function calibTick() {
    const t = snd.now();
    while (calNext < snd.ctx.currentTime + 0.25) {
      snd.click(calNext);
      calTimes.push(calNext);
      if (calTimes.length > 12) calTimes.shift();
      calNext += STEP;
    }
    const h = t - snd.latency() - offset / 1e3;
    $("lamp").classList.toggle("on", calTimes.some((x) => h >= x && h < x + 0.12));
  }
  $("toCalib").onclick = async () => {
    if (busy) return;
    busy = true;
    try {
      await snd.open(SETS[set].chart);
      snd.stop();
      calNext = snd.ctx.currentTime + 0.5;
      calTimes = [];
      calTaps = [];
      $("calNote").textContent = "聞こえないときは、音量と消音モードを確かめてください。";
      setOffset(offset);
      go("calib");
    } catch (e) {
      console.error(e);
    } finally {
      busy = false;
    }
  };
  $("tapHere").addEventListener("pointerdown", (e) => calTap(e.timeStamp));
  $("tapHere").addEventListener("keydown", (e) => {
    if (!e.repeat && (e.code === "Space" || e.key === "Enter")) {
      e.preventDefault();
      calTap(e.timeStamp);
    }
  });
  function calTap(stamp) {
    const t = snd.now(stamp) - snd.latency();
    let d = Infinity;
    for (const x of calTimes) if (Math.abs(t - x - 0.12) < Math.abs(d - 0.12)) d = t - x;
    if (Math.abs(d) > 0.45) return;
    calTaps.push(d);
    const left = 8 - calTaps.length;
    if (left > 0) $("calNote").textContent = `あと${left}回`;
    else {
      const s = calTaps.slice(2).sort((a, b) => a - b);
      setOffset((s[2] + s[3]) / 2 * 1e3);
      calTaps = [];
      $("calNote").textContent = "合わせました。もう一度押すと測り直します。";
    }
  }
  $("minus").onclick = () => setOffset(offset - 5);
  $("plus").onclick = () => setOffset(offset + 5);
  $("calDone").onclick = () => go("title");
  $("start").onclick = () => play(SETS[set].chart);
  $("again").onclick = () => play(SETS[set].chart);
  $("home").onclick = home;
  $("quit").onclick = home;
  $("resume").onclick = resume;
  $("pauseBtn").onclick = pause;
  async function choose(i) {
    set = i;
    for (const k of [0, 1, 2]) $(`set${k}`).setAttribute("aria-pressed", String(k === i));
    $("about").textContent = ["シーサー、王冠、電話、点呼", "抽選、龍の大縄、照明係、高速目押し", "ゴーヤをペシペシ、大量上乗せ"][i];
    const b = $("start"), use = (ok, txt) => {
      if (set !== i) return;
      for (const q of ["start", "toMenu", "toCalib"]) $(q).disabled = !ok;
      b.textContent = txt;
    };
    use(false, "読み込み中");
    try {
      await snd.load(SETS[i].chart.audio);
      use(true, "はじめる");
    } catch (e) {
      console.error(e);
      use(false, "音を読めませんでした");
    }
  }
  for (const k of [0, 1, 2]) $(`set${k}`).onclick = () => void choose(k);
  void choose(Math.max(0, ["1", "2", "3"].indexOf(new URLSearchParams(location.search).get("set") ?? "1")));
  if (new URLSearchParams(location.search).has("debug")) Object.assign(window, { dbg: { snd, beat: beatAt, sim: () => sim, state: () => state, errs: () => errs } });
  requestAnimationFrame(tick);
})();
