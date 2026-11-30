// Home Quest tiles + hero — pixel-learning-game + pxl-pixel-art
// Build: node $HOME/.hermes/skills/creative/pxl-pixel-art/bin/pxl.js build art.px.js --out ./out

pal({
  k: "#1b1630",
  w: "#fff6e0",
  n: "#3d2914",
  b: "#6d4c41",
  B: "#c4a574",
  f: "#d7c4a0",
  F: "#c4b49a",
  p: "#4c3f8a",
  P: "#2a2450",
  g: "#2e7d32",
  G: "#66bb6a",
  r: "#c62828",
  R: "#ef9a9a",
  y: "#ffeb3b",
  Y: "#f9a825",
  s: "#f0c8a0",
  h: "#3e2723",
  t: "#1565c0",
  u: "#90caf9",
  o: "#8d6e63",
  m: "#efebe9",
  d: "#5c3a21",
  C: "#f6e7b2",
  c: "#efe4c0",
  L: "#e67e22",
  A: "#5dade2",
  z: "#ffffff",
})
ramps("kPpbB", "ngG", "nrR", "nYy", "kCc")

sprite("tile_wall", { w: 16, h: 16 },
  rect(0, 0, 16, 16, "p"),
  rect(0, 0, 16, 3, "P"),
  hline(0, 8, 16, "P"),
  vline(8, 0, 16, "P"))

sprite("tile_wood", { w: 16, h: 16 },
  rect(0, 0, 16, 16, "B"),
  hline(0, 4, 16, "b"),
  hline(0, 10, 16, "b"),
  vline(5, 0, 4, "n"),
  vline(12, 4, 6, "n"))

sprite("tile_rug", { w: 16, h: 16 },
  rect(0, 0, 16, 16, "f"),
  rect(2, 2, 12, 12, "F"))

sprite("tile_empty", { w: 16, h: 16 },
  rect(0, 0, 16, 16, "F"))

sprite("tile_plant", { w: 16, h: 16 },
  rect(0, 0, 16, 16, "f"),
  rect(5, 10, 6, 5, "o"),
  rect(6, 3, 4, 8, "g"),
  px(7, 2, "G"), px(8, 2, "G"),
  px(5, 5, "G"), px(10, 6, "G"))

sprite("tile_desk", { w: 16, h: 16 },
  rect(0, 0, 16, 16, "B"),
  rect(1, 4, 14, 8, "n"),
  rect(3, 5, 10, 4, "u"),
  px(5, 6, "w"),
  rect(2, 12, 3, 3, "d"),
  rect(11, 12, 3, 3, "d"))

sprite("tile_sofa", { w: 16, h: 16 },
  rect(0, 0, 16, 16, "f"),
  rect(1, 5, 14, 9, "r"),
  rect(1, 5, 14, 3, "R"),
  rect(1, 5, 2, 9, "d"),
  rect(13, 5, 2, 9, "d"))

sprite("tile_table", { w: 16, h: 16 },
  rect(0, 0, 16, 16, "f"),
  rect(2, 6, 12, 6, "n"),
  rect(3, 7, 10, 3, "B"),
  rect(3, 12, 2, 3, "d"),
  rect(11, 12, 2, 3, "d"))

sprite("hero_base", { mx: true, outline: "k" }, `
  ...hhh
  ..hssh
  ..hsws
  ...sss
  ..tttt
  .t.ttt
  ...bb.
  ...b.b`)

sprite("hero", { base: "hero_base" },
  px(6, 3, "w"),
  px(9, 3, "w"))

sprite("spark", { mx: true, outline: "k" }, `
  ...y
  ..Yy
  .Yyy
  yyyy`)

sprite("tile_cream", { w: 16, h: 16 },
  rect(0, 0, 16, 16, "c"))

sprite("tile_cwall", { w: 16, h: 16 },
  rect(0, 0, 16, 16, "C"),
  hline(0, 0, 16, "k"),
  hline(0, 15, 16, "k"))

sprite("tile_sofa_y", { w: 16, h: 16 },
  rect(0, 0, 16, 16, "c"),
  rect(1, 4, 14, 11, "Y"),
  rect(1, 4, 14, 4, "y"),
  rect(1, 4, 2, 11, "k"),
  rect(13, 4, 2, 11, "k"))

sprite("tile_lamp", { w: 16, h: 16 },
  rect(0, 0, 16, 16, "c"),
  rect(6, 8, 4, 7, "k"),
  circ(8, 5, 5, "L"),
  circ(8, 5, 3, "y"))

sprite("tile_sidetable", { w: 16, h: 16 },
  rect(0, 0, 16, 16, "c"),
  rect(3, 10, 10, 4, "n"),
  rect(6, 7, 4, 4, "L"),
  px(8, 2, "k"), px(7, 3, "k"), px(9, 3, "k"),
  px(6, 5, "k"), px(10, 5, "k"), px(8, 4, "k"))

sprite("tile_clock", { w: 16, h: 16 },
  rect(0, 0, 16, 16, "C"),
  circ(8, 8, 6, "z"),
  circ(8, 8, 5, "k"),
  circ(8, 8, 4, "z"),
  px(8, 3, "k"), px(8, 12, "k"), px(3, 8, "k"), px(12, 8, "k"))

sprite("tile_frame", { w: 16, h: 16 },
  rect(0, 0, 16, 16, "C"),
  rect(3, 3, 10, 10, "k"),
  rect(4, 4, 8, 8, "A"),
  px(6, 6, "y"), px(9, 8, "w"))

sheet("home", ["hero", "spark", "tile_*"], { pad: 1 })
