const expressions = [
  {
    id: "wiggle",
    name: "Wiggle",
    category: "Gerak & Noise",
    description:
      "Menambahkan gerakan acak halus pada properti. Ideal untuk posisi kamera, opacity, atau rotasi yang dinamis.",
    template: ({ frequency, amplitude, octaves, decay }) => `// KuhyaKuyaTools\n// Wiggle dinamis\nseedRandom(index, true);\nwiggle(${frequency}, ${amplitude}, ${octaves}, ${decay});`,
    params: [
      {
        key: "frequency",
        label: "Frekuensi",
        type: "range",
        min: 0,
        max: 12,
        step: 0.1,
        default: 3,
        suffix: "Hz",
      },
      {
        key: "amplitude",
        label: "Amplitudo",
        type: "range",
        min: 0,
        max: 200,
        step: 1,
        default: 45,
        suffix: "px",
      },
      {
        key: "octaves",
        label: "Octave",
        type: "range",
        min: 1,
        max: 8,
        step: 1,
        default: 3,
      },
      {
        key: "decay",
        label: "Decay",
        type: "range",
        min: 0,
        max: 5,
        step: 0.1,
        default: 0.35,
      },
    ],
    tags: ["random", "noise", "shake", "seedRandom"],
  },
  {
    id: "loopOut",
    name: "loopOut()",
    category: "Looping",
    description:
      "Mengulang keyframe setelah keyframe terakhir. Cocok untuk animasi karakter berjalan atau efek berulang.",
    template: ({ type, cycles }) => `// KuhyaKuyaTools\n// LoopOut otomatis\nloopOut("${type}", ${cycles});`,
    params: [
      {
        key: "type",
        label: "Tipe",
        type: "select",
        options: ["cycle", "pingpong", "offset", "continue"],
        default: "cycle",
      },
      {
        key: "cycles",
        label: "Jumlah Cycle",
        type: "range",
        min: 0,
        max: 10,
        step: 1,
        default: 0,
        helper: "0 berarti tak terbatas",
      },
    ],
    tags: ["loop", "repeat", "animasi"],
  },
  {
    id: "loopIn",
    name: "loopIn()",
    category: "Looping",
    description:
      "Mengulang keyframe sebelum keyframe pertama. Bermanfaat untuk animasi yang harus berjalan terus sebelum titik tertentu.",
    template: ({ type, cycles }) => `// KuhyaKuyaTools\nloopIn("${type}", ${cycles});`,
    params: [
      {
        key: "type",
        label: "Tipe",
        type: "select",
        options: ["cycle", "pingpong", "offset", "continue"],
        default: "cycle",
      },
      {
        key: "cycles",
        label: "Jumlah Cycle",
        type: "range",
        min: 0,
        max: 10,
        step: 1,
        default: 0,
      },
    ],
    tags: ["loop", "repeat", "pre"],
  },
  {
    id: "time",
    name: "time",
    category: "Dasar",
    description:
      "Mengambil nilai waktu komposisi saat ini dalam detik. Umum dipakai untuk animasi berbasis waktu seperti rotasi kontinu.",
    template: ({ multiplier }) => `// KuhyaKuyaTools\n// Rotasi berdasarkan waktu\ntime * ${multiplier};`,
    params: [
      {
        key: "multiplier",
        label: "Pengali",
        type: "range",
        min: -20,
        max: 20,
        step: 0.5,
        default: 1,
        suffix: "x",
      },
    ],
    tags: ["waktu", "basic", "continuous"],
  },
  {
    id: "valueAtTime",
    name: "valueAtTime()",
    category: "Sampling",
    description:
      "Mengambil nilai properti di waktu tertentu. Cocok untuk membuat delay, follow-through, atau efek offset antar layer.",
    template: ({ delay }) => `// KuhyaKuyaTools\n// Delay mengikuti layer lain\nvar t = time - ${delay};\nvalueAtTime(t);`,
    params: [
      {
        key: "delay",
        label: "Delay (detik)",
        type: "range",
        min: 0,
        max: 5,
        step: 0.05,
        default: 0.2,
      },
    ],
    tags: ["delay", "offset", "sample"],
  },
  {
    id: "posterize",
    name: "posterizeTime()",
    category: "Sampling",
    description:
      "Mengurangi frame rate properti untuk efek stop-motion atau glitch.",
    template: ({ fps, expression }) => `// KuhyaKuyaTools\nposterizeTime(${fps});\n${expression};`,
    params: [
      {
        key: "fps",
        label: "Frame Rate",
        type: "range",
        min: 1,
        max: 60,
        step: 1,
        default: 12,
        suffix: "fps",
      },
      {
        key: "expression",
        label: "Isi Expression",
        type: "textarea",
        default: "value",
        helper: "Ekspresi yang ingin diposterize",
      },
    ],
    tags: ["frame", "stopmotion"],
  },
  {
    id: "linear",
    name: "linear()",
    category: "Remapping",
    description:
      "Memetakan rentang nilai ke rentang lain. Sangat berguna untuk menghubungkan slider kontrol ke properti lain.",
    template: ({ inMin, inMax, outMin, outMax }) => `// KuhyaKuyaTools\nlinear(effect("Control")("Slider"), ${inMin}, ${inMax}, ${outMin}, ${outMax});`,
    params: [
      {
        key: "inMin",
        label: "Input Min",
        type: "range",
        min: -100,
        max: 100,
        step: 1,
        default: 0,
      },
      {
        key: "inMax",
        label: "Input Max",
        type: "range",
        min: -100,
        max: 100,
        step: 1,
        default: 100,
      },
      {
        key: "outMin",
        label: "Output Min",
        type: "range",
        min: -1000,
        max: 1000,
        step: 10,
        default: 0,
      },
      {
        key: "outMax",
        label: "Output Max",
        type: "range",
        min: -1000,
        max: 1000,
        step: 10,
        default: 500,
      },
    ],
    tags: ["map", "remap", "slider"],
  },
  {
    id: "ease",
    name: "ease()",
    category: "Remapping",
    description:
      "Memberikan easing custom berdasarkan nilai slider. Membuat transisi lebih organik.",
    template: ({ inMin, inMax, outMin, outMax }) => `// KuhyaKuyaTools\nease(time, ${inMin}, ${inMax}, ${outMin}, ${outMax});`,
    params: [
      { key: "inMin", label: "Input Min", type: "range", min: 0, max: 10, step: 0.1, default: 0 },
      { key: "inMax", label: "Input Max", type: "range", min: 0, max: 10, step: 0.1, default: 1 },
      { key: "outMin", label: "Output Min", type: "range", min: -100, max: 100, step: 1, default: 0 },
      { key: "outMax", label: "Output Max", type: "range", min: -100, max: 100, step: 1, default: 100 },
    ],
    tags: ["ease", "transisi"],
  },
  {
    id: "clamp",
    name: "clamp()",
    category: "Remapping",
    description:
      "Membatasi nilai agar tetap berada dalam rentang aman. Berguna untuk menghindari nilai ekstrem.",
    template: ({ min, max }) => `// KuhyaKuyaTools\nclamp(value, ${min}, ${max});`,
    params: [
      { key: "min", label: "Nilai Minimum", type: "range", min: -1000, max: 1000, step: 10, default: 0 },
      { key: "max", label: "Nilai Maksimum", type: "range", min: -1000, max: 1000, step: 10, default: 100 },
    ],
    tags: ["limit", "range"],
  },
  {
    id: "bounce",
    name: "Bounce Back",
    category: "Fisika",
    description:
      "Menciptakan efek pantulan otomatis setelah keyframe terakhir dengan kontrol fleksibel.",
    template: ({ amplitude, frequency, decay }) => `// KuhyaKuyaTools\n// Bounce expression\namp = ${amplitude};\nfreq = ${frequency};\ndecay = ${decay};\nif (numKeys > 0){\n  n = nearestKey(time);\n  if (n.time > time) n = n.previousKey();\n  if (n.time > 0){\n    t = time - n.time;\n    v = n.value - n.previousValue;\n    value + v * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t) * amp;\n  } else value;\n} else value;`,
    params: [
      { key: "amplitude", label: "Amplitudo", type: "range", min: 0, max: 5, step: 0.1, default: 1 },
      { key: "frequency", label: "Frekuensi", type: "range", min: 0, max: 10, step: 0.1, default: 2 },
      { key: "decay", label: "Decay", type: "range", min: 0, max: 5, step: 0.1, default: 2.5 },
    ],
    tags: ["bounce", "overshoot"],
  },
  {
    id: "inertial",
    name: "Inertial Bounce",
    category: "Fisika",
    description:
      "Memberi efek inertia realistik pada layer berdasarkan kecepatan keyframe.",
    template: ({ amplitude, frequency, decay }) => `// KuhyaKuyaTools\namplitude = ${amplitude};\nfrequency = ${frequency};\ndecay = ${decay};\nif (numKeys == 0) value;\nn = nearestKey(time);\nif (n.time > time) n = n.previousKey();\nif (n.time == 0) value;\nt = time - n.time;\nif (n.time > 0){\n  v = (value - valueAtTime(n.time - thisComp.frameDuration)) / thisComp.frameDuration;\n  value + (v / frequency) * Math.sin(frequency * t * 2 * Math.PI) / Math.exp(decay * t) * amplitude;\n} else value;`,
    params: [
      { key: "amplitude", label: "Amplitudo", type: "range", min: 0, max: 10, step: 0.1, default: 1.2 },
      { key: "frequency", label: "Frekuensi", type: "range", min: 0, max: 10, step: 0.1, default: 3 },
      { key: "decay", label: "Decay", type: "range", min: 0, max: 10, step: 0.1, default: 4 },
    ],
    tags: ["motion", "physics"],
  },
  {
    id: "lookAt",
    name: "lookAt()",
    category: "3D & Kamera",
    description:
      "Mengarahkan layer 3D untuk melihat target lain. Berguna untuk rig kamera otomatis.",
    template: ({ target }) => `// KuhyaKuyaTools\ntarget = thisComp.layer("${target}").toWorld(anchorPoint);\nlookAt(position, target);`,
    params: [
      {
        key: "target",
        label: "Nama Layer Target",
        type: "text",
        default: "Null 1",
      },
    ],
    tags: ["3d", "kamera", "orient"],
  },
  {
    id: "distance",
    name: "length()",
    category: "Vektor",
    description:
      "Menghitung jarak antar dua titik. Berguna untuk efek koneksi garis atau UI.",
    template: ({ layer }) => `// KuhyaKuyaTools\npt1 = position;\npt2 = thisComp.layer("${layer}").position;\nlength(pt1, pt2);`,
    params: [
      { key: "layer", label: "Layer Referensi", type: "text", default: "Null 2" },
    ],
    tags: ["vector", "distance", "line"],
  },
  {
    id: "normalize",
    name: "normalize()",
    category: "Vektor",
    description:
      "Menormalkan vektor sehingga panjangnya 1. Berguna untuk arah gerak konstan.",
    template: ({ layer }) => `// KuhyaKuyaTools\ndir = thisComp.layer("${layer}").transform.position - transform.position;\nnormalize(dir);`,
    params: [
      { key: "layer", label: "Layer Referensi", type: "text", default: "Null 1" },
    ],
    tags: ["unit", "direction"],
  },
  {
    id: "noise",
    name: "Perlin Noise Custom",
    category: "Gerak & Noise",
    description:
      "Menggunakan noise sederhana berbasis waktu untuk properti scalar.",
    template: ({ speed, scale }) => `// KuhyaKuyaTools\nspeed = ${speed};\nscale = ${scale};\nseedRandom(index, true);\nnoise(time * speed) * scale;`,
    params: [
      { key: "speed", label: "Kecepatan", type: "range", min: 0, max: 10, step: 0.1, default: 1.5 },
      { key: "scale", label: "Skala", type: "range", min: 0, max: 500, step: 1, default: 100 },
    ],
    tags: ["noise", "perlin"],
  },
  {
    id: "seed",
    name: "seedRandom()",
    category: "Gerak & Noise",
    description:
      "Mengatur ulang seed random agar hasil acak dapat dikontrol.",
    template: ({ seed, timeless }) => `// KuhyaKuyaTools\nseedRandom(${seed}, ${timeless});\nrandom();`,
    params: [
      { key: "seed", label: "Seed", type: "range", min: 0, max: 9999, step: 1, default: 1 },
      { key: "timeless", label: "Timeless", type: "select", options: ["true", "false"], default: "true" },
    ],
    tags: ["random", "seed"],
  },
  {
    id: "smooth",
    name: "smooth()",
    category: "Sampling",
    description:
      "Meratakan animasi untuk mengurangi jitter atau noise.",
    template: ({ width, samples }) => `// KuhyaKuyaTools\nsmooth(${width}, ${samples});`,
    params: [
      { key: "width", label: "Lebar Sampling", type: "range", min: 0, max: 1, step: 0.01, default: 0.2 },
      { key: "samples", label: "Jumlah Sampel", type: "range", min: 2, max: 30, step: 1, default: 5 },
    ],
    tags: ["smoothing", "stabilize"],
  },
  {
    id: "blink",
    name: "Blink",
    category: "Utilitas",
    description:
      "Membuat layer berkedip berdasarkan interval waktu.",
    template: ({ interval }) => `// KuhyaKuyaTools\nblink = Math.floor(time / ${interval}) % 2;\nblink ? value : 0;`,
    params: [
      { key: "interval", label: "Interval (detik)", type: "range", min: 0.1, max: 5, step: 0.1, default: 0.5 },
    ],
    tags: ["opacity", "blink"],
  },
  {
    id: "counter",
    name: "Counter",
    category: "Utilitas",
    description:
      "Menghitung angka naik berdasarkan waktu, cocok untuk infografis.",
    template: ({ start, end }) => `// KuhyaKuyaTools\nstartVal = ${start};\nendVal = ${end};\nprogress = clamp(linear(time, inPoint, outPoint, 0, 1), 0, 1);\nMath.round(linear(progress, 0, 1, startVal, endVal));`,
    params: [
      { key: "start", label: "Mulai", type: "range", min: -10000, max: 10000, step: 10, default: 0 },
      { key: "end", label: "Selesai", type: "range", min: -10000, max: 10000, step: 10, default: 100 },
    ],
    tags: ["number", "text", "count"],
  },
  {
    id: "overshoot",
    name: "Overshoot",
    category: "Fisika",
    description:
      "Menambahkan efek overshoot ringan untuk transisi UI.",
    template: ({ intensity }) => `// KuhyaKuyaTools\namp = ${intensity};\novershoot = easeOut(time - inPoint, 0, 0.4, 0, 1);\nvalue + (value - valueAtTime(time - thisComp.frameDuration)) * amp * overshoot;`,
    params: [
      { key: "intensity", label: "Intensitas", type: "range", min: 0, max: 2, step: 0.05, default: 0.35 },
    ],
    tags: ["ui", "overshoot"],
  },
  {
    id: "lookUp",
    name: "Layer Index Offset",
    category: "Utilitas",
    description:
      "Menggunakan index layer untuk membuat delay terurut, cocok untuk motion grafik berulang.",
    template: ({ delay }) => `// KuhyaKuyaTools\ndelay = ${delay};\nthisComp.layer(index - 1).transform.position.valueAtTime(time - index * delay);`,
    params: [
      { key: "delay", label: "Delay Per Layer", type: "range", min: 0, max: 1, step: 0.01, default: 0.05 },
    ],
    tags: ["index", "offset", "chain"],
  },
  {
    id: "randomColor",
    name: "Random Color",
    category: "Warna",
    description:
      "Memberi warna acak yang konsisten antar frame.",
    template: ({ seed }) => `// KuhyaKuyaTools\nseedRandom(${seed}, true);\n[random(), random(), random(), 1];`,
    params: [
      { key: "seed", label: "Seed", type: "range", min: 0, max: 9999, step: 1, default: 1 },
    ],
    tags: ["color", "random"],
  },
  {
    id: "colorLerp",
    name: "Color Lerp",
    category: "Warna",
    description:
      "Menginterpolasi dua warna berdasarkan slider kontrol.",
    template: ({ startColor, endColor }) => `// KuhyaKuyaTools\nctrl = effect("Control")("Slider");\nstart = ${startColor};\nend = ${endColor};\nlinear(ctrl, 0, 100, start, end);`,
    params: [
      { key: "startColor", label: "Warna Awal", type: "color", default: "[1,0,0,1]" },
      { key: "endColor", label: "Warna Akhir", type: "color", default: "[0,0,1,1]" },
    ],
    tags: ["color", "lerp", "gradient"],
  },
  {
    id: "sine",
    name: "Gelombang Sine",
    category: "Gerak & Noise",
    description:
      "Animasi berulang berbasis gelombang sine untuk gerakan halus.",
    template: ({ amplitude, speed, phase }) => `// KuhyaKuyaTools\namp = ${amplitude};\nspeed = ${speed};\nphase = ${phase};\namp * Math.sin(time * speed * 2 * Math.PI + degreesToRadians(phase));`,
    params: [
      { key: "amplitude", label: "Amplitudo", type: "range", min: 0, max: 500, step: 1, default: 120 },
      { key: "speed", label: "Kecepatan", type: "range", min: 0, max: 10, step: 0.1, default: 1 },
      { key: "phase", label: "Fase (°)", type: "range", min: -180, max: 180, step: 1, default: 0 },
    ],
    tags: ["wave", "loop"],
  },
  {
    id: "saw",
    name: "Gelombang Saw",
    category: "Gerak & Noise",
    description:
      "Membuat gerakan naik turun linear yang diulang.",
    template: ({ duration }) => `// KuhyaKuyaTools\ndur = ${duration};\n(time % dur) / dur;`,
    params: [
      { key: "duration", label: "Durasi", type: "range", min: 0.1, max: 10, step: 0.1, default: 2 },
    ],
    tags: ["wave", "loop", "saw"],
  },
  {
    id: "lookUpTable",
    name: "Lookup Table",
    category: "Utilitas",
    description:
      "Mengambil nilai dari array custom berdasarkan waktu.",
    template: ({ values, duration }) => `// KuhyaKuyaTools\nvalues = [${values}];\ndur = ${duration};\nidx = Math.floor(linear(time % dur, 0, dur, 0, values.length));\nvalues[Math.min(idx, values.length - 1)];`,
    params: [
      { key: "values", label: "Nilai Array", type: "text", default: "0,20,60,20" },
      { key: "duration", label: "Durasi", type: "range", min: 0.1, max: 10, step: 0.1, default: 2 },
    ],
    tags: ["array", "lookup"],
  },
  {
    id: "orbit",
    name: "Orbit 3D",
    category: "3D & Kamera",
    description:
      "Membuat layer mengorbit di sekitar titik tertentu dengan kontrol radius dan kecepatan.",
    template: ({ radius, speed }) => `// KuhyaKuyaTools\ncenter = [0,0,0];\nradius = ${radius};\nspeed = ${speed};\n[center[0] + Math.cos(time * speed) * radius, center[1] + Math.sin(time * speed) * radius, value[2]];`,
    params: [
      { key: "radius", label: "Radius", type: "range", min: 0, max: 2000, step: 10, default: 600 },
      { key: "speed", label: "Kecepatan", type: "range", min: 0, max: 10, step: 0.1, default: 1.2 },
    ],
    tags: ["orbit", "3d", "path"],
  },
  {
    id: "tracking",
    name: "Tracking Null",
    category: "Utilitas",
    description:
      "Menghubungkan posisi layer ke Null dengan offset.",
    template: ({ target, offsetX, offsetY }) => `// KuhyaKuyaTools\ntarget = thisComp.layer("${target}");\noffset = [${offsetX}, ${offsetY}];\ntarget.toComp([0,0,0]) + offset;`,
    params: [
      { key: "target", label: "Nama Null", type: "text", default: "Null 1" },
      { key: "offsetX", label: "Offset X", type: "range", min: -500, max: 500, step: 1, default: 0 },
      { key: "offsetY", label: "Offset Y", type: "range", min: -500, max: 500, step: 1, default: 0 },
    ],
    tags: ["parent", "tracking"],
  },
  {
    id: "shadow",
    name: "Drop Shadow Otomatis",
    category: "Utilitas",
    description:
      "Menambahkan bayangan dinamis berdasarkan posisi cahaya.",
    template: ({ lightX, lightY, softness }) => `// KuhyaKuyaTools\nlight = [${lightX}, ${lightY}];\nvec = position - light;\ndistance = length(vec);\n[distance * 0.6, distance * 0.6, 0, ${softness}];`,
    params: [
      { key: "lightX", label: "Posisi Cahaya X", type: "range", min: -2000, max: 2000, step: 10, default: 960 },
      { key: "lightY", label: "Posisi Cahaya Y", type: "range", min: -2000, max: 2000, step: 10, default: 540 },
      { key: "softness", label: "Softness", type: "range", min: 0, max: 500, step: 1, default: 100 },
    ],
    tags: ["shadow", "style"],
  },
];

const state = {
  filtered: expressions,
  selected: null,
};

const els = {
  list: document.getElementById("expression-list"),
  category: document.getElementById("category"),
  search: document.getElementById("search"),
  detailPanel: document.getElementById("detail-panel"),
  detailPlaceholder: document.getElementById("detail-placeholder"),
  expressionName: document.getElementById("expression-name"),
  expressionCategory: document.getElementById("expression-category"),
  expressionDescription: document.getElementById("expression-description"),
  parameterForm: document.getElementById("parameter-form"),
  generate: document.getElementById("generate"),
  outputWrapper: document.querySelector(".generator .output"),
  outputCode: document.getElementById("output-code"),
  copy: document.getElementById("copy"),
  timeStart: document.getElementById("time-start"),
  timeEnd: document.getElementById("time-end"),
  markerStart: document.getElementById("marker-start"),
  markerEnd: document.getElementById("marker-end"),
};

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

function populateCategories() {
  const categories = Array.from(new Set(expressions.map((item) => item.category))).sort();
  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    els.category.append(option);
  });
}

function renderList(items) {
  els.list.innerHTML = "";

  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.innerHTML = "<p>Tidak ada expression ditemukan.</p>";
    els.list.append(empty);
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "expression-card";
    card.dataset.id = item.id;
    card.innerHTML = `
      <h3>${item.name}</h3>
      <p>${item.category}</p>
      <p>${item.description}</p>
    `;
    card.addEventListener("click", () => selectExpression(item.id));
    els.list.append(card);
  });
}

function filterList() {
  const keyword = els.search.value.toLowerCase();
  const category = els.category.value;

  const filtered = expressions.filter((item) => {
    const matchesCategory = category === "all" || item.category === category;
    const matchesKeyword =
      !keyword ||
      item.name.toLowerCase().includes(keyword) ||
      item.description.toLowerCase().includes(keyword) ||
      item.tags.some((tag) => tag.toLowerCase().includes(keyword));
    return matchesCategory && matchesKeyword;
  });

  state.filtered = filtered;
  renderList(filtered);
}

function selectExpression(id) {
  const item = expressions.find((exp) => exp.id === id);
  if (!item) return;
  state.selected = item;

  els.detailPlaceholder.hidden = true;
  els.detailPanel.hidden = false;

  els.expressionName.textContent = item.name;
  els.expressionCategory.textContent = item.category;
  els.expressionDescription.textContent = item.description;

  renderParameters(item);
  els.outputWrapper.hidden = true;
  els.outputCode.textContent = "";
}

function renderParameters(item) {
  els.parameterForm.innerHTML = "";
  item.params.forEach((param) => {
    const wrapper = document.createElement("div");
    wrapper.className = "parameter";

    const label = document.createElement("label");
    label.htmlFor = `param-${param.key}`;
    const valuePreview = document.createElement("span");
    valuePreview.className = "value-preview";

    label.innerHTML = `<span>${param.label}</span>`;

    let input;

    switch (param.type) {
      case "range":
        input = document.createElement("input");
        input.type = "range";
        input.min = param.min;
        input.max = param.max;
        input.step = param.step;
        input.value = param.default;
        valuePreview.textContent = `${param.default}${param.suffix ? " " + param.suffix : ""}`;
        input.addEventListener("input", () => {
          valuePreview.textContent = `${input.value}${param.suffix ? " " + param.suffix : ""}`;
        });
        break;
      case "select":
        input = document.createElement("select");
        param.options.forEach((option) => {
          const opt = document.createElement("option");
          opt.value = option;
          opt.textContent = option;
          if (option === param.default) opt.selected = true;
          input.append(opt);
        });
        valuePreview.textContent = param.default;
        input.addEventListener("change", () => {
          valuePreview.textContent = input.value;
        });
        break;
      case "textarea":
        input = document.createElement("textarea");
        input.rows = 3;
        input.value = param.default ?? "";
        valuePreview.textContent = "";
        break;
      case "color":
        input = document.createElement("input");
        input.type = "text";
        input.value = param.default;
        valuePreview.textContent = param.default;
        input.addEventListener("input", () => {
          valuePreview.textContent = input.value;
        });
        break;
      default:
        input = document.createElement("input");
        input.type = param.type || "text";
        input.value = param.default ?? "";
        valuePreview.textContent = input.value;
        input.addEventListener("input", () => {
          valuePreview.textContent = input.value;
        });
    }

    input.id = `param-${param.key}`;
    input.name = param.key;
    input.dataset.key = param.key;
    input.dataset.type = param.type;

    label.append(valuePreview);
    wrapper.append(label, input);

    if (param.helper) {
      const helper = document.createElement("small");
      helper.textContent = param.helper;
      wrapper.append(helper);
    }

    els.parameterForm.append(wrapper);
  });
}

function validateTimecode(value) {
  const pattern = /^\d+:\d{2}:\d{2}:\d{2}$/;
  if (!pattern.test(value)) return false;
  const [hours, minutes, seconds, frames] = value.split(":").map(Number);
  return minutes < 60 && seconds < 60 && frames < 60 && hours >= 0;
}

function timecodeToFrames(value) {
  const [hours, minutes, seconds, frames] = value.split(":").map(Number);
  return (((hours * 60 + minutes) * 60 + seconds) * 60) + frames;
}

function collectParameters(item) {
  const formData = new FormData(els.parameterForm);
  const result = {};
  item.params.forEach((param) => {
    const value = formData.get(param.key);
    if (param.type === "range") {
      result[param.key] = Number(value);
    } else if (param.type === "select") {
      result[param.key] = value;
    } else {
      result[param.key] = value;
    }
  });
  return result;
}

function generateExpression() {
  if (!state.selected) return;

  const start = els.timeStart.value.trim();
  const end = els.timeEnd.value.trim();

  const errors = [];
  if (!validateTimecode(start)) {
    errors.push("Format waktu mulai tidak valid.");
  }
  if (!validateTimecode(end)) {
    errors.push("Format waktu selesai tidak valid.");
  }

  if (!errors.length && timecodeToFrames(start) > timecodeToFrames(end)) {
    errors.push("Waktu mulai harus lebih kecil atau sama dengan waktu selesai.");
  }

  if (errors.length) {
    alert(errors.join("\n"));
    return;
  }

  const params = collectParameters(state.selected);
  const code = state.selected.template(params);
  const lines = [
    `// Durasi ${start} s/d ${end}`,
  ];

  if (els.markerStart.checked) {
    lines.push(`// Marker Start @ ${start}`);
  }
  if (els.markerEnd.checked) {
    lines.push(`// Marker End @ ${end}`);
  }

  lines.push(code);
  els.outputCode.textContent = lines.join("\n");
  els.outputWrapper.hidden = false;
}

function copyExpression() {
  if (!els.outputCode.textContent) return;
  navigator.clipboard.writeText(els.outputCode.textContent).then(() => {
    const original = els.copy.textContent;
    els.copy.textContent = "Tersalin!";
    setTimeout(() => {
      els.copy.textContent = original;
    }, 1200);
  });
}

els.generate.addEventListener("click", generateExpression);
els.copy.addEventListener("click", copyExpression);
els.search.addEventListener("input", filterList);
els.category.addEventListener("change", filterList);

populateCategories();
renderList(expressions);
