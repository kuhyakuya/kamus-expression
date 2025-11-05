const EXPRESSION_DATA = [
  {
    id: 'wiggle',
    name: 'Wiggle Controlled',
    category: 'Animation',
    popularity: 1,
    description:
      'Tambahkan gerakan organik terkontrol dengan frekuensi, amplitudo, octaves, dan offset yang bisa disesuaikan.',
    params: [
      { key: 'frequency', label: 'Frequency', type: 'range', min: 0, max: 20, step: 0.1, default: 2 },
      { key: 'amplitude', label: 'Amplitude', type: 'range', min: 0, max: 500, step: 1, default: 50 },
      { key: 'octaves', label: 'Octaves', type: 'range', min: 1, max: 8, step: 1, default: 3 },
      { key: 'amplitudeMultiplier', label: 'Amplitude Multiplier', type: 'range', min: 0, max: 1, step: 0.1, default: 0.5 },
      { key: 'timeOffset', label: 'Time Offset', type: 'range', min: -2, max: 2, step: 0.01, default: 0 }
    ],
    template: `freq = {{frequency}};\namp = {{amplitude}};\noct = {{octaves}};\nmulti = {{amplitudeMultiplier}};\nshift = {{timeOffset}};\nseedRandom(index, true);\nvalue + wiggle(freq, amp, oct, multi, shift);`
  },
  {
    id: 'loop-out',
    name: 'Loop Out Smart',
    category: 'Looping',
    popularity: 2,
    description:
      'Melanjutkan animasi secara mulus dengan opsi pingpong, cycle, offset, atau continue.',
    params: [
      {
        key: 'loopType',
        label: 'Loop Type',
        type: 'select',
        options: [
          { label: 'Cycle', value: '"cycle"' },
          { label: 'Ping Pong', value: '"pingpong"' },
          { label: 'Offset', value: '"offset"' },
          { label: 'Continue', value: '"continue"' }
        ],
        default: '"cycle"'
      },
      { key: 'numKeyframes', label: 'Keyframes', type: 'range', min: 0, max: 10, step: 1, default: 0 }
    ],
    template: `loopOut({{loopType}}, {{numKeyframes}});`
  },
  {
    id: 'smooth',
    name: 'Smooth Motion',
    category: 'Animation',
    popularity: 3,
    description:
      'Menghaluskan animasi berisik dengan memfilter nilai berdasarkan durasi dan akurasi.',
    params: [
      { key: 'width', label: 'Width (s)', type: 'range', min: 0, max: 2, step: 0.05, default: 0.3 },
      { key: 'samples', label: 'Samples', type: 'range', min: 1, max: 16, step: 1, default: 5 }
    ],
    template: `smooth({{width}}, {{samples}});`
  },
  {
    id: 'bounce',
    name: 'Bounce Back',
    category: 'Physics',
    popularity: 4,
    description:
      'Menambahkan efek pantulan otomatis setelah keyframe terakhir dengan kontrol frekuensi dan decay.',
    params: [
      { key: 'bounceHeight', label: 'Bounce Height', type: 'range', min: 0, max: 200, step: 1, default: 50 },
      { key: 'bounceFrequency', label: 'Frequency', type: 'range', min: 0, max: 10, step: 0.1, default: 2.5 },
      { key: 'bounceDecay', label: 'Decay', type: 'range', min: 0.1, max: 8, step: 0.1, default: 2 }
    ],
    template: `amp = {{bounceHeight}};\nfreq = {{bounceFrequency}};\ndecay = {{bounceDecay}};\nif (numKeys > 0){\n  n = nearestKey(time);\n  if (n.time > time) n = n.index - 1;\n  if (n > 0){\n    t = time - key(n).time;\n    value + velocityAtTime(key(n).time - thisComp.frameDuration/10) * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);\n  }else{ value; }\n}else{ value; }`
  },
  {
    id: 'inertial',
    name: 'Inertial Overshoot',
    category: 'Physics',
    popularity: 5,
    description:
      'Memberikan efek overshoot berbasis fisika ketika layer berhenti bergerak.',
    params: [
      { key: 'amp', label: 'Amplitude', type: 'range', min: 0, max: 200, step: 1, default: 30 },
      { key: 'freq', label: 'Frequency', type: 'range', min: 0, max: 10, step: 0.1, default: 4.5 },
      { key: 'decay', label: 'Decay', type: 'range', min: 0.1, max: 10, step: 0.1, default: 5 }
    ],
    template: `amp = {{amp}};\nfreq = {{freq}};\ndecay = {{decay}};\nvel = velocityAtTime(time - thisComp.frameDuration/10);\nnewValue = value + (vel/thisComp.frameDuration) * amp * Math.sin(freq*time*2*Math.PI)/Math.exp(decay*time);\nnewValue;`
  },
  {
    id: 'posterize',
    name: 'Posterize Time',
    category: 'Time',
    popularity: 6,
    description:
      'Membatasi frame rate layer untuk gaya animasi stop-motion.',
    params: [
      { key: 'fps', label: 'Frame Rate', type: 'range', min: 1, max: 60, step: 1, default: 12 }
    ],
    template: `posterizeTime({{fps}});\nvalue;`
  },
  {
    id: 'delay',
    name: 'Index Delay',
    category: 'Animation',
    popularity: 7,
    description:
      'Memberi penundaan berbasis urutan layer, cocok untuk animasi cascade.',
    params: [
      { key: 'delayTime', label: 'Delay per Index (s)', type: 'range', min: 0, max: 2, step: 0.01, default: 0.1 }
    ],
    template: `delay = {{delayTime}};\nidx = index - 1;\nvalueAtTime(time - idx*delay);`
  },
  {
    id: 'look-at',
    name: 'Look At Target',
    category: '3D',
    popularity: 8,
    description:
      'Mengorientasikan layer 3D agar selalu menatap target null atau layer lain.',
    params: [
      { key: 'targetLayer', label: 'Nama Target', type: 'text', default: 'Null 1' },
      { key: 'axis', label: 'Axis Offset', type: 'range', min: -180, max: 180, step: 1, default: 0 }
    ],
    template: `target = thisComp.layer("{{targetLayer}}");\np1 = toWorld(anchorPoint);\np2 = target.toWorld(target.anchorPoint);\nd = lookAt(p1, p2);\n[d[0], d[1]+{{axis}}, d[2]];`
  },
  {
    id: 'orbit',
    name: 'Orbit Null Controller',
    category: '3D',
    popularity: 9,
    description:
      'Membuat gerakan orbit terhadap pusat kontrol dengan radius dan kecepatan custom.',
    params: [
      { key: 'radius', label: 'Radius', type: 'range', min: 0, max: 1000, step: 1, default: 250 },
      { key: 'speed', label: 'Speed', type: 'range', min: -5, max: 5, step: 0.1, default: 1 },
      { key: 'height', label: 'Height Offset', type: 'range', min: -500, max: 500, step: 1, default: 0 }
    ],
    template: `r = {{radius}};\ns = {{speed}};\nh = {{height}};\n[ Math.cos(time*s)*r, Math.sin(time*s)*r, h ];`
  },
  {
    id: 'text-counter',
    name: 'Animated Number Counter',
    category: 'Text',
    popularity: 10,
    description:
      'Mengubah teks menjadi penghitung angka yang bisa diformat dengan digit dan prefix/suffix.',
    params: [
      { key: 'startValue', label: 'Start Value', type: 'range', min: 0, max: 10000, step: 1, default: 0 },
      { key: 'endValue', label: 'End Value', type: 'range', min: 0, max: 10000, step: 1, default: 100 },
      { key: 'decimals', label: 'Decimal Places', type: 'range', min: 0, max: 5, step: 1, default: 0 },
      { key: 'prefix', label: 'Prefix', type: 'text', default: '' },
      { key: 'suffix', label: 'Suffix', type: 'text', default: '' }
    ],
    template: `s = {{startValue}};\ne = {{endValue}};\nd = {{decimals}};\nprefix = "{{prefix}}";\nsuffix = "{{suffix}}";\nnum = linear(time, inPoint, outPoint, s, e);\nprefix + num.toFixed(d) + suffix;`
  },
  {
    id: 'fade',
    name: 'Fade In-Out',
    category: 'Time',
    popularity: 11,
    description:
      'Mengatur fade in dan fade out otomatis berdasarkan durasi layer.',
    params: [
      { key: 'fadeIn', label: 'Fade In (s)', type: 'range', min: 0, max: 5, step: 0.1, default: 1 },
      { key: 'fadeOut', label: 'Fade Out (s)', type: 'range', min: 0, max: 5, step: 0.1, default: 1 }
    ],
    template: `fadeIn = {{fadeIn}};\nfadeOut = {{fadeOut}};\nif (time < inPoint + fadeIn){\n  ease(time, inPoint, inPoint+fadeIn, 0, 100);\n}else if(time > outPoint - fadeOut){\n  ease(time, outPoint-fadeOut, outPoint, 100, 0);\n}else{100;}`
  },
  {
    id: 'audio-react',
    name: 'Audio React Slider',
    category: 'Audio',
    popularity: 12,
    description:
      'Mengonversi amplitudo audio menjadi slider ter-normalisasi untuk memicu animasi.',
    params: [
      { key: 'minAudio', label: 'Min Audio', type: 'range', min: 0, max: 100, step: 1, default: 0 },
      { key: 'maxAudio', label: 'Max Audio', type: 'range', min: 0, max: 100, step: 1, default: 40 },
      { key: 'smoothness', label: 'Smoothness', type: 'range', min: 0, max: 2, step: 0.05, default: 0.2 }
    ],
    template: `a = thisComp.layer("Audio Amplitude").effect("Both Channels")("Slider");\nmin = {{minAudio}};\nmax = {{maxAudio}};\ns = {{smoothness}};\nlinear(smooth(a, s, 5), min, max, 0, 100);`
  },
  {
    id: 'color-flicker',
    name: 'Color Flicker',
    category: 'Color',
    popularity: 13,
    description:
      'Menghasilkan variasi warna acak dengan kontrol seed dan saturasi.',
    params: [
      { key: 'seed', label: 'Seed', type: 'range', min: 1, max: 999, step: 1, default: 42 },
      { key: 'intensity', label: 'Intensity', type: 'range', min: 0, max: 1, step: 0.01, default: 0.25 },
      { key: 'cycleTime', label: 'Cycle (s)', type: 'range', min: 0.1, max: 10, step: 0.1, default: 2 }
    ],
    template: `seedRandom({{seed}}, true);\nnoise = wiggle(1/{{cycleTime}}, {{intensity}})[0];\n[value[0] + noise, value[1] + noise, value[2] + noise, value[3]];`
  },
  {
    id: 'value-at-time',
    name: 'Value At Time',
    category: 'Utility',
    popularity: 14,
    description:
      'Mengambil sampel nilai layer lain pada waktu tertentu, cocok untuk sinkronisasi.',
    params: [
      { key: 'sourceLayer', label: 'Nama Layer Sumber', type: 'text', default: 'Control Null' },
      { key: 'property', label: 'Properti', type: 'text', default: 'ADBE Transform Position' },
      { key: 'offset', label: 'Offset (s)', type: 'range', min: -5, max: 5, step: 0.01, default: 0 }
    ],
    template: `ctrl = thisComp.layer("{{sourceLayer}}");\nprop = ctrl("{{property}}");\nprop.valueAtTime(time + {{offset}});`
  },
  {
    id: 'noise',
    name: 'Fractal Noise Driver',
    category: 'Utility',
    popularity: 15,
    description:
      'Menggunakan sampleImage pada Fractal Noise untuk menghasilkan kontrol grayscale.',
    params: [
      { key: 'mapLayer', label: 'Nama Layer Map', type: 'text', default: 'Fractal Noise' },
      { key: 'scale', label: 'Scale', type: 'range', min: 0, max: 100, step: 1, default: 50 }
    ],
    template: `layer = thisComp.layer("{{mapLayer}}");\npt = effect("Point Control")("Point");\nclamp(layer.sampleImage(pt, [{{scale}}, {{scale}}]/100, true, time)[0]*100, 0, 100);`
  },
  {
    id: 'sine',
    name: 'Sine Wave Motion',
    category: 'Animation',
    popularity: 16,
    description:
      'Gerakan sinusoidal halus untuk layer 2D atau 3D dengan amplitude dan periode yang dapat diatur.',
    params: [
      { key: 'axis', label: 'Axis (0=X,1=Y,2=Z)', type: 'range', min: 0, max: 2, step: 1, default: 1 },
      { key: 'amplitude', label: 'Amplitude', type: 'range', min: 0, max: 500, step: 1, default: 120 },
      { key: 'period', label: 'Periode (s)', type: 'range', min: 0.1, max: 20, step: 0.1, default: 4 }
    ],
    template: `axis = {{axis}};\namp = {{amplitude}};\nper = {{period}};\noffset = Math.sin((time*2*Math.PI)/per)*amp;\narr = value;\narr[Math.round(axis)] += offset;\narr;`
  },
  {
    id: 'random-step',
    name: 'Random Hold Step',
    category: 'Animation',
    popularity: 17,
    description:
      'Variasi acak yang berubah tiap beberapa frame, cocok untuk efek glitch atau flicker.',
    params: [
      { key: 'holdFrames', label: 'Hold Frames', type: 'range', min: 1, max: 60, step: 1, default: 6 },
      { key: 'minValue', label: 'Min', type: 'range', min: -100, max: 0, step: 1, default: -50 },
      { key: 'maxValue', label: 'Max', type: 'range', min: 0, max: 100, step: 1, default: 50 }
    ],
    template: `seedRandom(Math.floor(timeToFrames(time)/{{holdFrames}}), true);\nrandom({{minValue}}, {{maxValue}});`
  },
  {
    id: 'auto-scale',
    name: 'Auto Scale To Comp',
    category: 'Utility',
    popularity: 18,
    description:
      'Menskalakan layer agar memenuhi komposisi dengan margin aman.',
    params: [
      { key: 'margin', label: 'Margin (%)', type: 'range', min: 0, max: 50, step: 1, default: 5 }
    ],
    template: `margin = {{margin}}/100;\ncomp = thisComp;\nly = sourceRectAtTime();\nscaleX = (comp.width*(1-margin))/ly.width*100;\nscaleY = (comp.height*(1-margin))/ly.height*100;\n[Math.min(scaleX, scaleY), Math.min(scaleX, scaleY)];`
  },
  {
    id: 'camera-rig',
    name: 'Camera Rig Orbit',
    category: 'Camera',
    popularity: 19,
    description:
      'Mengendalikan kamera orbit dengan nilai slider untuk jarak, tinggi, dan offset waktu.',
    params: [
      { key: 'distance', label: 'Distance', type: 'range', min: 0, max: 3000, step: 1, default: 800 },
      { key: 'height', label: 'Height', type: 'range', min: -1000, max: 1000, step: 1, default: 120 },
      { key: 'offset', label: 'Time Offset', type: 'range', min: -5, max: 5, step: 0.1, default: 0 }
    ],
    template: `dist = {{distance}};\nheight = {{height}};\noffset = {{offset}};\n[ Math.cos((time+offset))*dist, height, Math.sin((time+offset))*dist ];`
  },
  {
    id: 'time-remap',
    name: 'Time Remap Ease',
    category: 'Time',
    popularity: 20,
    description:
      'Kontrol halus untuk time-remap dengan ease in/out otomatis.',
    params: [
      { key: 'speed', label: 'Speed Multiplier', type: 'range', min: -3, max: 3, step: 0.1, default: 1 },
      { key: 'ease', label: 'Ease Strength', type: 'range', min: 0, max: 100, step: 1, default: 50 }
    ],
    template: `spd = {{speed}};\neas = {{ease}};\nlin = linear(time, inPoint, outPoint, inPoint, outPoint);\nease(lin, inPoint, outPoint, inPoint, outPoint) * spd;`
  },
  {
    id: 'overshoot',
    name: 'Text Overshoot',
    category: 'Text',
    popularity: 21,
    description:
      'Memberikan efek overshoot pada animasi teks berbasis scale.',
    params: [
      { key: 'overshootAmount', label: 'Overshoot', type: 'range', min: 0, max: 200, step: 1, default: 20 },
      { key: 'bounce', label: 'Bounce', type: 'range', min: 0, max: 10, step: 0.1, default: 2 }
    ],
    template: `amt = {{overshootAmount}};\nbnc = {{bounce}};\nval = value;\nif (textIndex <= textTotal/2){\n  easeOut(time, inPoint, inPoint+.6, val-amt, val);\n}else{\n  val + Math.sin(time*bnc)*amt;\n}`
  },
  {
    id: 'beat',
    name: 'Beat Sync Pulse',
    category: 'Audio',
    popularity: 22,
    description:
      'Memicu efek nadi berdasarkan marker beat dari layer audio.',
    params: [
      { key: 'strength', label: 'Strength', type: 'range', min: 0, max: 200, step: 1, default: 80 },
      { key: 'decay', label: 'Decay', type: 'range', min: 0.1, max: 5, step: 0.1, default: 1.5 }
    ],
    template: `str = {{strength}};\ndecay = {{decay}};\nmark = nearestMarker(time);\nif (mark.time <= time){\n  diff = time - mark.time;\n  ease(diff, 0, decay, str, 0);\n}else{0;}`
  },
  {
    id: 'cc',
    name: 'Conditional Control',
    category: 'Utility',
    popularity: 23,
    description:
      'Mengontrol transisi antar dua nilai berdasarkan slider kontrol.',
    params: [
      { key: 'controlLayer', label: 'Nama Layer Control', type: 'text', default: 'Controls' },
      { key: 'slider', label: 'Nama Slider', type: 'text', default: 'Switch' }
    ],
    template: `ctrl = thisComp.layer("{{controlLayer}}").effect("{{slider}}")("Slider");\nif (ctrl < 50){value[0];}else{value[1];}`
  }
];

const elements = {
  list: document.getElementById('expressionList'),
  title: document.getElementById('expressionTitle'),
  description: document.getElementById('expressionDescription'),
  controls: document.getElementById('controls'),
  output: document.getElementById('expressionOutput'),
  copy: document.getElementById('copyExpression'),
  search: document.getElementById('search'),
  category: document.getElementById('categoryFilter'),
  start: document.getElementById('startTime'),
  end: document.getElementById('endTime'),
  markerStart: document.getElementById('markerStart'),
  markerEnd: document.getElementById('markerEnd'),
  timeline: document.getElementById('timelineForm')
};

const frameRateInput = document.createElement('div');
frameRateInput.className = 'time-input';
frameRateInput.innerHTML = `
  <label for="frameRate">Frame rate</label>
  <input type="number" id="frameRate" name="frameRate" min="1" max="240" value="24">
`;
elements.timeline.appendChild(frameRateInput);
const frameRateField = frameRateInput.querySelector('input');

document.getElementById('year').textContent = new Date().getFullYear();

let currentExpression = null;
let controlValues = {};

function init() {
  populateCategories();
  renderList();
  attachEvents();
}

function populateCategories() {
  const categories = new Set(['all']);
  EXPRESSION_DATA.forEach((item) => categories.add(item.category));
  const fragment = document.createDocumentFragment();
  categories.forEach((cat) => {
    if (cat === 'all') return;
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    fragment.appendChild(option);
  });
  elements.category.appendChild(fragment);
}

function renderList() {
  elements.list.innerHTML = '';
  const searchTerm = elements.search.value.toLowerCase();
  const category = elements.category.value;
  const filtered = EXPRESSION_DATA.sort((a, b) => a.popularity - b.popularity).filter((item) => {
    const matchSearch =
      item.name.toLowerCase().includes(searchTerm) ||
      item.description.toLowerCase().includes(searchTerm);
    const matchCategory = category === 'all' || item.category === category;
    return matchSearch && matchCategory;
  });

  filtered.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'expression-item';
    li.tabIndex = 0;
    li.setAttribute('role', 'button');
    li.dataset.id = item.id;
    li.innerHTML = `
      <strong>${item.name}</strong>
      <span>${item.category}</span>
      <p>${item.description}</p>
    `;
    if (currentExpression && currentExpression.id === item.id) {
      li.setAttribute('aria-selected', 'true');
    }
    li.addEventListener('click', () => selectExpression(item.id));
    li.addEventListener('keypress', (evt) => {
      if (evt.key === 'Enter' || evt.key === ' ') {
        evt.preventDefault();
        selectExpression(item.id);
      }
    });
    elements.list.appendChild(li);
  });

  if (!currentExpression && filtered.length) {
    selectExpression(filtered[0].id);
  }
}

function selectExpression(id) {
  const expression = EXPRESSION_DATA.find((item) => item.id === id);
  if (!expression) return;
  currentExpression = expression;
  elements.title.textContent = expression.name;
  elements.description.textContent = expression.description;
  elements.controls.innerHTML = '';
  controlValues = {};

  expression.params.forEach((param) => {
    const group = document.createElement('div');
    group.className = 'control-group';
    const label = document.createElement('label');
    label.textContent = param.label;
    label.htmlFor = `${expression.id}-${param.key}`;
    group.appendChild(label);

    let input;
    if (param.type === 'range') {
      input = document.createElement('input');
      input.type = 'range';
      input.min = param.min;
      input.max = param.max;
      input.step = param.step;
      input.value = param.default;
      input.id = label.htmlFor;
      const wrapper = document.createElement('div');
      wrapper.className = 'range-wrapper';
      const valueLabel = document.createElement('span');
      valueLabel.className = 'range-value';
      valueLabel.textContent = param.default;
      input.addEventListener('input', () => {
        valueLabel.textContent = input.value;
        controlValues[param.key] = formatValue(param, input.value);
        updateOutput();
      });
      wrapper.appendChild(input);
      wrapper.appendChild(valueLabel);
      group.appendChild(wrapper);
    } else if (param.type === 'select') {
      input = document.createElement('select');
      input.id = label.htmlFor;
      param.options.forEach((opt) => {
        const option = document.createElement('option');
        option.value = opt.value;
        option.textContent = opt.label;
        if (opt.value === param.default) {
          option.selected = true;
        }
        input.appendChild(option);
      });
      input.addEventListener('change', () => {
        controlValues[param.key] = formatValue(param, input.value);
        updateOutput();
      });
      group.appendChild(input);
    } else if (param.type === 'text') {
      input = document.createElement('input');
      input.type = 'text';
      input.value = param.default || '';
      input.id = label.htmlFor;
      input.placeholder = param.label;
      input.addEventListener('input', () => {
        controlValues[param.key] = formatValue(param, input.value);
        updateOutput();
      });
      group.appendChild(input);
    }

    controlValues[param.key] = formatValue(param, param.default ?? '');
    elements.controls.appendChild(group);
  });

  renderList();
  updateOutput();
}

function formatValue(param, value) {
  if (param.type === 'range') {
    const numeric = Number(value);
    return Number.isInteger(numeric) ? numeric : parseFloat(numeric.toFixed(4));
  }
  if (param.type === 'select') {
    return value;
  }
  if (param.type === 'text') {
    return sanitizeText(value);
  }
  return value;
}

function sanitizeText(value) {
  return String(value).replace(/\\/g, '\\').replace(/"/g, '\"');
}

function attachEvents() {
  elements.search.addEventListener('input', renderList);
  elements.category.addEventListener('change', renderList);
  [elements.start, elements.end, elements.markerStart, elements.markerEnd, frameRateField].forEach((el) => {
    el.addEventListener('input', updateOutput);
    el.addEventListener('change', updateOutput);
  });

  elements.copy.addEventListener('click', () => {
    if (!elements.output.value) return;
    navigator.clipboard
      .writeText(elements.output.value)
      .then(() => {
        elements.copy.textContent = 'Copied!';
        setTimeout(() => (elements.copy.textContent = 'Copy'), 2000);
      })
      .catch(() => {
        elements.copy.textContent = 'Failed';
        setTimeout(() => (elements.copy.textContent = 'Copy'), 2000);
      });
  });
}

function updateOutput() {
  if (!currentExpression) {
    elements.output.value = '';
    return;
  }

  const params = { ...controlValues };
  const startTime = elements.start.value.trim();
  const endTime = elements.end.value.trim();
  const markerStart = elements.markerStart.checked;
  const markerEnd = elements.markerEnd.checked;
  const frameRate = Number(frameRateField.value) || 24;

  const template = currentExpression.template;
  const compiled = template.replace(/\{\{(\w+)\}\}/g, (_, key) => params[key] ?? '');

  const sections = [];
  sections.push(`// Expression: ${currentExpression.name} — KuhyaKuyaTools`);

  if (startTime) {
    const seconds = timecodeToSeconds(startTime, frameRate);
    sections.push(`// Start Time: ${startTime} (${seconds.toFixed(3)}s)`);
  }
  if (endTime) {
    const seconds = timecodeToSeconds(endTime, frameRate);
    sections.push(`// End Time: ${endTime} (${seconds.toFixed(3)}s)`);
  }
  if (markerStart) sections.push('// Marker Start: aktif (gunakan marker bernama "START")');
  if (markerEnd) sections.push('// Marker End: aktif (gunakan marker bernama "END")');
  sections.push('// Sumber: KuhyaKuyaTools');

  const gated = gateExpression(compiled, startTime, endTime, frameRate, markerStart, markerEnd);
  sections.push(gated);

  elements.output.value = sections.join('\n');
}

function gateExpression(expressionBody, startTime, endTime, frameRate, useMarkerStart, useMarkerEnd) {
  const startProvided = Boolean(startTime);
  const endProvided = Boolean(endTime);

  if (!startProvided && !endProvided && !useMarkerStart && !useMarkerEnd) {
    return expressionBody;
  }

  const lines = expressionBody.split('\n').map((line) => `  ${line}`);
  const inner = lines.join('\n');

  const helpers = [];
  if (useMarkerStart || useMarkerEnd) {
    helpers.push('function kkFindMarker(name){');
    helpers.push('  if (!thisLayer.marker || thisLayer.marker.numKeys === 0){');
    helpers.push('    return null;');
    helpers.push('  }');
    helpers.push('  for (var i = 1; i <= thisLayer.marker.numKeys; i++){');
    helpers.push('    if (thisLayer.marker.key(i).comment === name){');
    helpers.push('      return thisLayer.marker.key(i).time;');
    helpers.push('    }');
    helpers.push('  }');
    helpers.push('  return null;');
    helpers.push('}');
  }

  const startSeconds = startProvided ? timecodeToSeconds(startTime, frameRate).toFixed(3) : null;
  const endSeconds = endProvided ? timecodeToSeconds(endTime, frameRate).toFixed(3) : null;

  const startBoundary = ['var startBoundary = null;'];
  const endBoundary = ['var endBoundary = null;'];

  if (useMarkerStart) {
    const fallback = startProvided ? startSeconds : 'null';
    startBoundary.push('startBoundary = kkFindMarker("START");');
    startBoundary.push('if (startBoundary === null) startBoundary = ' + fallback + ';');
  } else if (startProvided) {
    startBoundary.push('startBoundary = ' + startSeconds + ';');
  }

  if (useMarkerEnd) {
    const fallback = endProvided ? endSeconds : 'null';
    endBoundary.push('endBoundary = kkFindMarker("END");');
    endBoundary.push('if (endBoundary === null) endBoundary = ' + fallback + ';');
  } else if (endProvided) {
    endBoundary.push('endBoundary = ' + endSeconds + ';');
  }

  const gatingLines = [];
  gatingLines.push('var useStart = (startBoundary !== null);');
  gatingLines.push('var useEnd = (endBoundary !== null);');
  gatingLines.push('if (useStart && time < startBoundary) {');
  gatingLines.push('  value;');
  gatingLines.push('} else if (useEnd && time > endBoundary) {');
  gatingLines.push('  value;');
  gatingLines.push('} else {');
  gatingLines.push(inner);
  gatingLines.push('}');

  return [helpers.join('\n'), startBoundary.join('\n'), endBoundary.join('\n'), gatingLines.join('\n')]
    .filter(Boolean)
    .join('\n');
}

function timecodeToSeconds(timecode, frameRate = 24) {
  const parts = timecode.split(':').map(Number);
  if (parts.length !== 4 || parts.some((part) => Number.isNaN(part))) {
    return 0;
  }
  const [hours, minutes, seconds, frames] = parts;
  return hours * 3600 + minutes * 60 + seconds + frames / frameRate;
}

init();
