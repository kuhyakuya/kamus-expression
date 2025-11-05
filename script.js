const expressionData = [
  {
    id: 'wiggle',
    name: 'Wiggle Controller',
    category: 'Motion',
    keywords: ['wiggle', 'random', 'shake'],
    description:
      'Menambahkan getaran terkontrol pada properti dengan amplitude dan frekuensi yang dapat disesuaikan.',
    controls: [
      {
        id: 'frequency',
        type: 'range',
        label: 'Frekuensi (Hz)',
        min: 0,
        max: 10,
        step: 0.1,
        default: 2,
      },
      {
        id: 'amplitude',
        type: 'range',
        label: 'Amplitude',
        min: 0,
        max: 200,
        step: 1,
        default: 30,
      },
      {
        id: 'octaves',
        type: 'range',
        label: 'Octaves',
        min: 1,
        max: 8,
        step: 1,
        default: 3,
      },
      {
        id: 'decay',
        type: 'range',
        label: 'Decay',
        min: 0,
        max: 10,
        step: 0.1,
        default: 2,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'Wiggle Controller');
      return (
        header +
        `var startTime = ${ctx.startSeconds.toFixed(3)};\n` +
        `var endTime = ${ctx.endSeconds.toFixed(3)};\n` +
        `var result = value;\n` +
        `if (time >= startTime && time <= endTime) {\n` +
        `  result = wiggle(${ctx.values.frequency}, ${ctx.values.amplitude}, ${ctx.values.octaves}, 0.5, ${ctx.values.decay});\n` +
        `}\n` +
        `result;`
      );
    },
  },
  {
    id: 'loop',
    name: 'LoopOut Lengkap',
    category: 'Looping',
    keywords: ['loop', 'cycle', 'pingpong'],
    description:
      'Mengatur animasi agar berulang otomatis dengan opsi cycle, pingpong, continue, dan offset.',
    controls: [
      {
        id: 'type',
        type: 'select',
        label: 'Tipe Loop',
        options: [
          { value: 'cycle', label: 'Cycle' },
          { value: 'pingpong', label: 'PingPong' },
          { value: 'offset', label: 'Offset' },
          { value: 'continue', label: 'Continue' },
        ],
        default: 'cycle',
      },
      {
        id: 'numKeyframes',
        type: 'number',
        label: 'Jumlah Keyframe',
        min: 0,
        max: 20,
        step: 1,
        default: 0,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'LoopOut Lengkap');
      const num = ctx.values.numKeyframes;
      const countLine = num > 0 ? `, ${num}` : '';
      return (
        header +
        `var startTime = ${ctx.startSeconds.toFixed(3)};\n` +
        `var endTime = ${ctx.endSeconds.toFixed(3)};\n` +
        `if (time < startTime || time > endTime) {\n` +
        `  value;\n` +
        `} else {\n` +
        `  loopOut('${ctx.values.type}'${countLine});\n` +
        `}`
      );
    },
  },
  {
    id: 'bounce',
    name: 'Inertia Bounce',
    category: 'Physics',
    keywords: ['bounce', 'inertia', 'overshoot'],
    description:
      'Memberikan efek pantulan lembut setelah animasi selesai, ideal untuk posisi atau skala.',
    controls: [
      {
        id: 'amplitude',
        type: 'range',
        label: 'Amplitude',
        min: 0,
        max: 200,
        step: 1,
        default: 30,
      },
      {
        id: 'frequency',
        type: 'range',
        label: 'Frekuensi',
        min: 0,
        max: 10,
        step: 0.1,
        default: 2,
      },
      {
        id: 'decay',
        type: 'range',
        label: 'Decay',
        min: 0,
        max: 10,
        step: 0.1,
        default: 4,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'Inertia Bounce');
      return (
        header +
        `var startTime = ${ctx.startSeconds.toFixed(3)};\n` +
        `var endTime = ${ctx.endSeconds.toFixed(3)};\n` +
        `var n = 0;\n` +
        `if (numKeys > 0) {\n` +
        `  n = nearestKey(time).index;\n` +
        `  if (key(n).time > time) { n--; }\n` +
        `}\n` +
        `var result = value;\n` +
        `if (time >= startTime && time <= endTime && n > 0) {\n` +
        `  var t = time - key(n).time;\n` +
        `  var amp = ${ctx.values.amplitude} / 100;\n` +
        `  var freq = ${ctx.values.frequency};\n` +
        `  var decay = ${ctx.values.decay};\n` +
        `  result = value + velocityAtTime(key(n).time - thisComp.frameDuration / 10) * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);\n` +
        `}\n` +
        `result;`
      );
    },
  },
  {
    id: 'overshoot',
    name: 'Overshoot Controller',
    category: 'Physics',
    keywords: ['overshoot', 'anticipation'],
    description:
      'Menambahkan efek overshoot dan settle pada properti yang dianimasikan.',
    controls: [
      {
        id: 'overshoot',
        type: 'range',
        label: 'Overshoot (%)',
        min: 0,
        max: 200,
        step: 1,
        default: 50,
      },
      {
        id: 'damping',
        type: 'range',
        label: 'Damping',
        min: 0,
        max: 20,
        step: 0.1,
        default: 4,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'Overshoot Controller');
      return (
        header +
        `var startTime = ${ctx.startSeconds.toFixed(3)};\n` +
        `var endTime = ${ctx.endSeconds.toFixed(3)};\n` +
        `var o = ${ctx.values.overshoot} / 100;\n` +
        `var d = ${ctx.values.damping};\n` +
        `var n = 0;\n` +
        `if (numKeys > 0) {\n` +
        `  n = nearestKey(time).index;\n` +
        `  if (key(n).time > time) { n--; }\n` +
        `}\n` +
        `if (time < startTime || time > endTime || n === 0) {\n` +
        `  value;\n` +
        `} else {\n` +
        `  var t = time - key(n).time;\n` +
        `  var v = velocityAtTime(key(n).time - thisComp.frameDuration);\n` +
        `  value + (v * o) * Math.sin(t * Math.PI * 2) * Math.exp(-d * t);\n` +
        `}`
      );
    },
  },
  {
    id: 'autofade',
    name: 'Auto Fade In & Out',
    category: 'Opacity',
    keywords: ['fade', 'opacity', 'alpha'],
    description:
      'Mengatur fade in dan fade out otomatis berdasarkan durasi start dan end.',
    controls: [
      {
        id: 'fadeIn',
        type: 'range',
        label: 'Durasi Fade In (detik)',
        min: 0,
        max: 5,
        step: 0.1,
        default: 0.5,
      },
      {
        id: 'fadeOut',
        type: 'range',
        label: 'Durasi Fade Out (detik)',
        min: 0,
        max: 5,
        step: 0.1,
        default: 0.5,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'Auto Fade In & Out');
      const startFade = ctx.startSeconds;
      const endFade = ctx.endSeconds;
      return (
        header +
        `var startTime = ${startFade.toFixed(3)};\n` +
        `var endTime = ${endFade.toFixed(3)};\n` +
        `var fadeIn = ${ctx.values.fadeIn};\n` +
        `var fadeOut = ${ctx.values.fadeOut};\n` +
        `var t = time;\n` +
        `var opacityValue = value;\n` +
        `if (t < startTime) {\n` +
        `  opacityValue = 0;\n` +
        `} else if (t < startTime + fadeIn) {\n` +
        `  opacityValue = linear(t, startTime, startTime + fadeIn, 0, 100);\n` +
        `} else if (t > endTime) {\n` +
        `  opacityValue = 0;\n` +
        `} else if (t > endTime - fadeOut) {\n` +
        `  opacityValue = linear(t, endTime - fadeOut, endTime, 100, 0);\n` +
        `} else {\n` +
        `  opacityValue = 100;\n` +
        `}\n` +
        `opacityValue;`
      );
    },
  },
  {
    id: 'follow',
    name: 'Delay Follow',
    category: 'Motion',
    keywords: ['delay', 'follow', 'offset'],
    description:
      'Membuat layer mengikuti layer lain dengan delay yang dapat diatur.',
    controls: [
      {
        id: 'targetLayer',
        type: 'text',
        label: 'Nama Layer Target',
        default: 'Controller',
      },
      {
        id: 'delay',
        type: 'range',
        label: 'Delay (detik)',
        min: 0,
        max: 2,
        step: 0.01,
        default: 0.2,
      },
      {
        id: 'strength',
        type: 'range',
        label: 'Kekuatan Follow',
        min: 0,
        max: 1,
        step: 0.01,
        default: 0.8,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'Delay Follow');
      const targetName = ctx.values.targetLayer || 'Controller';
      return (
        header +
        `var startTime = ${ctx.startSeconds.toFixed(3)};\n` +
        `var endTime = ${ctx.endSeconds.toFixed(3)};\n` +
        `var ctrl = thisComp.layer('${targetName.replace(/'/g, "\\'")}');\n` +
        `var followDelay = ${ctx.values.delay};\n` +
        `var strength = ${ctx.values.strength};\n` +
        `if (time < startTime || time > endTime) {\n` +
        `  value;\n` +
        `} else {\n` +
        `  var target = ctrl.valueAtTime(time - followDelay);\n` +
        `  value + (target - value) * strength;\n` +
        `}`
      );
    },
  },
  {
    id: 'noise',
    name: 'Posterize Time Noise',
    category: 'Motion',
    keywords: ['posterize', 'noise', 'stylize'],
    description:
      'Menghasilkan animasi noise tersample dengan Posterize Time untuk tampilan strobe.',
    controls: [
      {
        id: 'fps',
        type: 'range',
        label: 'Posterize FPS',
        min: 1,
        max: 60,
        step: 1,
        default: 12,
      },
      {
        id: 'noiseAmount',
        type: 'range',
        label: 'Jumlah Noise',
        min: 0,
        max: 500,
        step: 1,
        default: 50,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'Posterize Time Noise');
      return (
        header +
        `var startTime = ${ctx.startSeconds.toFixed(3)};\n` +
        `var endTime = ${ctx.endSeconds.toFixed(3)};\n` +
        `var result = value;\n` +
        `if (time >= startTime && time <= endTime) {\n` +
        `  posterizeTime(${ctx.values.fps});\n` +
        `  result = value + (random() - 0.5) * ${ctx.values.noiseAmount};\n` +
        `}\n` +
        `result;`
      );
    },
  },
  {
    id: 'lookat',
    name: 'Auto Look At',
    category: '3D & Camera',
    keywords: ['look at', 'orient', '3d'],
    description:
      'Membuat layer 3D otomatis menghadap ke layer target menggunakan fungsi lookAt.',
    controls: [
      {
        id: 'targetLayer',
        type: 'text',
        label: 'Nama Layer Target',
        default: 'Null 1',
      },
      {
        id: 'axisOffset',
        type: 'range',
        label: 'Offset Derajat',
        min: -180,
        max: 180,
        step: 1,
        default: 0,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'Auto Look At');
      return (
        header +
        `var startTime = ${ctx.startSeconds.toFixed(3)};\n` +
        `var endTime = ${ctx.endSeconds.toFixed(3)};\n` +
        `if (time < startTime || time > endTime) {\n` +
        `  value;\n` +
        `} else {\n` +
        `  var target = thisComp.layer('${ctx.values.targetLayer.replace(/'/g, "\\'")}');\n` +
        `  var targetPos = target.toWorld(target.anchorPoint);\n` +
        `  var myPos = toWorld(anchorPoint);\n` +
        `  lookAt(myPos, targetPos) + [${ctx.values.axisOffset}, 0, 0];\n` +
        `}`
      );
    },
  },
  {
    id: 'timeRemap',
    name: 'Time Remap PingPong',
    category: 'Time',
    keywords: ['timeremap', 'pingpong', 'loop'],
    description:
      'Mengatur Time Remap agar bergerak maju mundur (ping-pong) dalam rentang durasi.',
    controls: [
      {
        id: 'loopDuration',
        type: 'range',
        label: 'Durasi Loop (detik)',
        min: 0.1,
        max: 30,
        step: 0.1,
        default: 2,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'Time Remap PingPong');
      return (
        header +
        `var startTime = ${ctx.startSeconds.toFixed(3)};\n` +
        `var endTime = ${ctx.endSeconds.toFixed(3)};\n` +
        `var loopDur = ${ctx.values.loopDuration};\n` +
        `if (time < startTime || time > endTime) {\n` +
        `  value;\n` +
        `} else {\n` +
        `  var ping = (time - startTime) % (loopDur * 2);\n` +
        `  ping = ping > loopDur ? loopDur - (ping - loopDur) : ping;\n` +
        `  valueAtTime(startTime + ping);\n` +
        `}`
      );
    },
  },
  {
    id: 'retime',
    name: 'Ease Time Remap',
    category: 'Time',
    keywords: ['ease', 'timeremap'],
    description:
      'Memberikan easing eksponensial pada time remap sehingga pergerakan terasa halus.',
    controls: [
      {
        id: 'influence',
        type: 'range',
        label: 'Pengaruh Ease (%)',
        min: 0,
        max: 100,
        step: 1,
        default: 60,
      },
      {
        id: 'expo',
        type: 'range',
        label: 'Kurva Eksponensial',
        min: 0.1,
        max: 5,
        step: 0.1,
        default: 1.6,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'Ease Time Remap');
      return (
        header +
        `var startTime = ${ctx.startSeconds.toFixed(3)};\n` +
        `var endTime = ${ctx.endSeconds.toFixed(3)};\n` +
        `var eased = ease(time, startTime, endTime, 0, 1);\n` +
        `var expo = Math.pow(eased, ${ctx.values.expo});\n` +
        `var remapped = linear(expo, 0, 1, startTime, endTime);\n` +
        `var influence = ${ctx.values.influence} / 100;\n` +
        `var blend = time * (1 - influence) + remapped * influence;\n` +
        `valueAtTime(blend);`
      );
    },
  },
  {
    id: 'sound',
    name: 'Audio Amplitude Drive',
    category: 'Audio',
    keywords: ['audio', 'amplitude', 'sound'],
    description:
      'Menggerakkan properti berdasarkan nilai Audio Amplitude (Both Channels) dari layer lain.',
    controls: [
      {
        id: 'audioLayer',
        type: 'text',
        label: 'Nama Layer Audio',
        default: 'Audio Amplitude',
      },
      {
        id: 'multiplier',
        type: 'range',
        label: 'Multiplier',
        min: 0,
        max: 20,
        step: 0.1,
        default: 5,
      },
      {
        id: 'falloff',
        type: 'range',
        label: 'Falloff',
        min: 0,
        max: 1,
        step: 0.01,
        default: 0.4,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'Audio Amplitude Drive');
      const audioLayer = ctx.values.audioLayer || 'Audio Amplitude';
      return (
        header +
        `var startTime = ${ctx.startSeconds.toFixed(3)};\n` +
        `var endTime = ${ctx.endSeconds.toFixed(3)};\n` +
        `var controller = thisComp.layer('${audioLayer.replace(/'/g, "\\'")}').effect('Both Channels')('Slider');\n` +
        `var multiplier = ${ctx.values.multiplier};\n` +
        `var falloff = ${ctx.values.falloff};\n` +
        `if (time < startTime || time > endTime) {\n` +
        `  value;\n` +
        `} else {\n` +
        `  var drive = linear(controller, 0, 100, 0, multiplier);\n` +
        `  value + drive * falloff;\n` +
        `}`
      );
    },
  },
  {
    id: 'seed',
    name: 'Hold Random Seed',
    category: 'Utility',
    keywords: ['random', 'seed', 'control'],
    description:
      'Mengunci random seed per layer berdasarkan index atau marker sehingga hasil random konsisten.',
    controls: [
      {
        id: 'offset',
        type: 'number',
        label: 'Offset Seed',
        min: 0,
        max: 999,
        step: 1,
        default: 0,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'Hold Random Seed');
      return (
        header +
        `var startTime = ${ctx.startSeconds.toFixed(3)};\n` +
        `var endTime = ${ctx.endSeconds.toFixed(3)};\n` +
        `if (time >= startTime && time <= endTime) {\n` +
        `  seedRandom(index + ${ctx.values.offset}, true);\n` +
        `}\n` +
        `value;`
      );
    },
  },
  {
    id: 'trail',
    name: 'Motion Trail',
    category: 'Motion',
    keywords: ['trail', 'echo', 'delay'],
    description:
      'Menciptakan jejak (trail) dengan menjumlahkan beberapa sample valueAtTime ke belakang.',
    controls: [
      {
        id: 'samples',
        type: 'number',
        label: 'Jumlah Sample',
        min: 1,
        max: 20,
        step: 1,
        default: 5,
      },
      {
        id: 'step',
        type: 'range',
        label: 'Jarak Sample (frame)',
        min: 1,
        max: 20,
        step: 1,
        default: 3,
      },
      {
        id: 'fade',
        type: 'range',
        label: 'Fade Per Sample',
        min: 0,
        max: 1,
        step: 0.05,
        default: 0.8,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'Motion Trail');
      return (
        header +
        `var startTime = ${ctx.startSeconds.toFixed(3)};\n` +
        `var endTime = ${ctx.endSeconds.toFixed(3)};\n` +
        `var samples = ${ctx.values.samples};\n` +
        `var step = ${ctx.values.step} / ${ctx.frameRate};\n` +
        `var fade = ${ctx.values.fade};\n` +
        `var acc = value;\n` +
        `if (time >= startTime && time <= endTime) {\n` +
        `  for (var i = 1; i <= samples; i++) {\n` +
        `    acc += valueAtTime(time - step * i) * Math.pow(fade, i);\n` +
        `  }\n` +
        `}\n` +
        `acc / (samples + 1);`
      );
    },
  },
  {
    id: 'blink',
    name: 'Blink On/Off',
    category: 'Utility',
    keywords: ['blink', 'strobe', 'toggle'],
    description:
      'Menyalakan dan mematikan nilai properti secara periodik untuk efek blinking atau strobe.',
    controls: [
      {
        id: 'frequency',
        type: 'range',
        label: 'Frekuensi (Hz)',
        min: 0.1,
        max: 12,
        step: 0.1,
        default: 2,
      },
      {
        id: 'dutyCycle',
        type: 'range',
        label: 'Duty Cycle',
        min: 0.1,
        max: 0.9,
        step: 0.05,
        default: 0.5,
      },
      {
        id: 'onValue',
        type: 'number',
        label: 'Nilai Saat On',
        min: -1000,
        max: 1000,
        step: 1,
        default: 100,
      },
      {
        id: 'offValue',
        type: 'number',
        label: 'Nilai Saat Off',
        min: -1000,
        max: 1000,
        step: 1,
        default: 0,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'Blink On/Off');
      return (
        header +
        `var startTime = ${ctx.startSeconds.toFixed(3)};\n` +
        `var endTime = ${ctx.endSeconds.toFixed(3)};\n` +
        `var freq = ${ctx.values.frequency};\n` +
        `var duty = ${ctx.values.dutyCycle};\n` +
        `var period = 1 / freq;\n` +
        `if (time < startTime || time > endTime) {\n` +
        `  value;\n` +
        `} else {\n` +
        `  var local = (time - startTime) % period;\n` +
        `  local < period * duty ? ${ctx.values.onValue} : ${ctx.values.offValue};\n` +
        `}`
      );
    },
  },
  {
    id: 'mapRange',
    name: 'Range Mapper',
    category: 'Utility',
    keywords: ['map', 'linear', 'range'],
    description:
      'Memetakan nilai controller slider ke rentang baru dengan batas minimum dan maksimum.',
    controls: [
      {
        id: 'controller',
        type: 'text',
        label: 'Nama Slider Controller',
        default: 'Control',
      },
      {
        id: 'inputMin',
        type: 'number',
        label: 'Input Minimum',
        min: -10000,
        max: 10000,
        step: 1,
        default: 0,
      },
      {
        id: 'inputMax',
        type: 'number',
        label: 'Input Maksimum',
        min: -10000,
        max: 10000,
        step: 1,
        default: 100,
      },
      {
        id: 'outputMin',
        type: 'number',
        label: 'Output Minimum',
        min: -10000,
        max: 10000,
        step: 1,
        default: 0,
      },
      {
        id: 'outputMax',
        type: 'number',
        label: 'Output Maksimum',
        min: -10000,
        max: 10000,
        step: 1,
        default: 100,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'Range Mapper');
      const controllerName = ctx.values.controller || 'Control';
      return (
        header +
        `var startTime = ${ctx.startSeconds.toFixed(3)};\n` +
        `var endTime = ${ctx.endSeconds.toFixed(3)};\n` +
        `var ctrl = effect('${controllerName.replace(/'/g, "\\'")}')('Slider');\n` +
        `if (time < startTime || time > endTime) {\n` +
        `  value;\n` +
        `} else {\n` +
        `  linear(ctrl, ${ctx.values.inputMin}, ${ctx.values.inputMax}, ${ctx.values.outputMin}, ${ctx.values.outputMax});\n` +
        `}`
      );
    },
  },
  {
    id: 'orbit',
    name: 'Orbit Null',
    category: 'Motion',
    keywords: ['orbit', 'circular', 'rotation'],
    description:
      'Membuat gerakan mengelilingi null atau titik pusat dengan kecepatan dan radius yang dapat diatur.',
    controls: [
      {
        id: 'centerLayer',
        type: 'text',
        label: 'Nama Layer Pusat',
        default: 'Center Null',
      },
      {
        id: 'radius',
        type: 'range',
        label: 'Radius',
        min: 0,
        max: 2000,
        step: 1,
        default: 300,
      },
      {
        id: 'speed',
        type: 'range',
        label: 'Kecepatan (derajat/detik)',
        min: -720,
        max: 720,
        step: 1,
        default: 90,
      },
      {
        id: 'offset',
        type: 'range',
        label: 'Offset Derajat',
        min: 0,
        max: 360,
        step: 1,
        default: 0,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'Orbit Null');
      const centerName = ctx.values.centerLayer || 'Center Null';
      return (
        header +
        `var startTime = ${ctx.startSeconds.toFixed(3)};\n` +
        `var endTime = ${ctx.endSeconds.toFixed(3)};\n` +
        `var center = thisComp.layer('${centerName.replace(/'/g, "\\'")}').toWorld([0,0,0]);\n` +
        `if (time < startTime || time > endTime) {\n` +
        `  value;\n` +
        `} else {\n` +
        `  var angle = degreesToRadians((time - startTime) * ${ctx.values.speed} + ${ctx.values.offset});\n` +
        `  var pos = [Math.cos(angle) * ${ctx.values.radius}, Math.sin(angle) * ${ctx.values.radius}, 0];\n` +
        `  center + pos;\n` +
        `}`
      );
    },
  },
  {
    id: 'markerTrigger',
    name: 'Marker Trigger',
    category: 'Utility',
    keywords: ['marker', 'trigger'],
    description:
      'Mengaktifkan perubahan nilai ketika layer memasuki rentang marker yang ditentukan.',
    controls: [
      {
        id: 'markerName',
        type: 'text',
        label: 'Nama Marker',
        default: 'Action',
      },
      {
        id: 'activeValue',
        type: 'number',
        label: 'Nilai Saat Aktif',
        min: -1000,
        max: 1000,
        step: 1,
        default: 100,
      },
      {
        id: 'inactiveValue',
        type: 'number',
        label: 'Nilai Saat Nonaktif',
        min: -1000,
        max: 1000,
        step: 1,
        default: 0,
      },
    ],
    build: (ctx) => {
      const header = buildHeader(ctx, 'Marker Trigger');
      return (
        header +
        `var startTime = ${ctx.startSeconds.toFixed(3)};\n` +
        `var endTime = ${ctx.endSeconds.toFixed(3)};\n` +
        `var markers = marker;\n` +
        `var found = null;\n` +
        `if (markers.numKeys > 0) {\n` +
        `  for (var i = 1; i <= markers.numKeys; i++) {\n` +
        `    var key = markers.key(i);\n` +
        `    if (key.comment === '${ctx.values.markerName.replace(/'/g, "\\'")}') {\n` +
        `      found = key;\n` +
        `      break;\n` +
        `    }\n` +
        `  }\n` +
        `}\n` +
        `if (!found) {\n` +
        `  value;\n` +
        `} else {\n` +
        `  var active = found.time;\n` +
        `  var endMarker = found.time + (found.duration > 0 ? found.duration : (endTime - startTime));\n` +
        `  if (time >= active && time <= endMarker) {\n` +
        `    ${ctx.values.activeValue};\n` +
        `  } else {\n` +
        `    ${ctx.values.inactiveValue};\n` +
        `  }\n` +
        `}`
      );
    },
  },
];

const state = {
  currentExpression: null,
  values: {},
  startTime: '0:00:00:00',
  endTime: '0:00:10:00',
  frameRate: 24,
  markerEnabled: false,
  markerStart: 'Start',
  markerEnd: 'End',
};

const expressionListElement = document.getElementById('expression-items');
const expressionTemplate = document.getElementById('expression-item-template');
const searchInput = document.getElementById('expression-search');
const titleElement = document.getElementById('expression-title');
const categoryElement = document.getElementById('expression-category');
const descriptionElement = document.getElementById('expression-description');
const controlsContainer = document.getElementById('dynamic-controls');
const startTimeInput = document.getElementById('start-time');
const endTimeInput = document.getElementById('end-time');
const frameRateInput = document.getElementById('frame-rate');
const markerToggle = document.getElementById('marker-toggle');
const markerInputs = document.getElementById('marker-inputs');
const markerStartInput = document.getElementById('marker-start');
const markerEndInput = document.getElementById('marker-end');
const outputElement = document.getElementById('expression-output');
const copyButton = document.getElementById('copy-expression');

function init() {
  renderExpressionList(expressionData);
  markerInputs.classList.toggle('visible', state.markerEnabled);
  attachEvents();
}

function renderExpressionList(list) {
  expressionListElement.innerHTML = '';

  if (!list.length) {
    const emptyState = document.createElement('li');
    emptyState.className = 'expression-item';
    emptyState.innerHTML =
      '<p class="item-description">Tidak ada expression yang cocok dengan pencarian Anda.</p>';
    expressionListElement.appendChild(emptyState);
    return;
  }

  const fragment = document.createDocumentFragment();

  list.forEach((expr) => {
    const node = expressionTemplate.content.firstElementChild.cloneNode(true);
    node.dataset.expressionId = expr.id;
    node.setAttribute('tabindex', '0');
    node.querySelector('.item-title').textContent = expr.name;
    node.querySelector('.item-description').textContent = expr.description;
    node.querySelector('.item-category').textContent = expr.category;
    node.addEventListener('click', () => selectExpression(expr.id));
    node.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectExpression(expr.id);
      }
    });
    fragment.appendChild(node);
  });

  expressionListElement.appendChild(fragment);
  updateActiveListItem(state.currentExpression?.id);
}

function attachEvents() {
  searchInput.addEventListener('input', handleSearch);
  startTimeInput.addEventListener('input', () => {
    state.startTime = startTimeInput.value;
    updateExpressionOutput();
  });
  endTimeInput.addEventListener('input', () => {
    state.endTime = endTimeInput.value;
    updateExpressionOutput();
  });
  frameRateInput.addEventListener('input', () => {
    const frameRate = Number(frameRateInput.value) || 24;
    state.frameRate = Math.max(1, Math.min(frameRate, 120));
    frameRateInput.value = state.frameRate;
    updateExpressionOutput();
  });
  markerToggle.addEventListener('change', () => {
    state.markerEnabled = markerToggle.checked;
    markerInputs.classList.toggle('visible', state.markerEnabled);
    updateExpressionOutput();
  });
  markerStartInput.addEventListener('input', () => {
    state.markerStart = markerStartInput.value;
    updateExpressionOutput();
  });
  markerEndInput.addEventListener('input', () => {
    state.markerEnd = markerEndInput.value;
    updateExpressionOutput();
  });
  copyButton.addEventListener('click', copyExpressionToClipboard);
}

function handleSearch(event) {
  const term = event.target.value.toLowerCase().trim();
  const filtered = expressionData.filter((expr) => {
    const haystack = [expr.name, expr.category, ...(expr.keywords || [])]
      .join(' ')
      .toLowerCase();
    return haystack.includes(term);
  });
  renderExpressionList(filtered);
}

function selectExpression(id) {
  const expression = expressionData.find((item) => item.id === id);
  if (!expression) return;

  state.currentExpression = expression;
  state.values = {};
  expression.controls.forEach((control) => {
    state.values[control.id] = control.default ?? 0;
  });

  updateActiveListItem(id);
  titleElement.textContent = expression.name;
  categoryElement.textContent = expression.category;
  descriptionElement.textContent = expression.description;

  renderControls(expression.controls);
  updateExpressionOutput();
}

function updateActiveListItem(id) {
  document.querySelectorAll('.expression-item').forEach((item) => {
    item.classList.toggle('active', item.dataset.expressionId === id);
  });
}

function renderControls(controls) {
  controlsContainer.innerHTML = '';

  if (!controls || controls.length === 0) {
    controlsContainer.innerHTML = '<p class="placeholder-text">Expression ini tidak memerlukan pengaturan tambahan.</p>';
    return;
  }

  controls.forEach((control) => {
    const controlElement = document.createElement('div');
    controlElement.className = 'dynamic-control';

    if (control.type === 'range') {
      const header = document.createElement('div');
      header.className = 'control-header';
      const label = document.createElement('label');
      label.textContent = control.label;
      const badge = document.createElement('span');
      badge.className = 'value-badge';
      badge.textContent = control.default;
      header.append(label, badge);

      const input = document.createElement('input');
      input.type = 'range';
      input.min = control.min;
      input.max = control.max;
      input.step = control.step;
      input.value = control.default;
      input.addEventListener('input', () => {
        state.values[control.id] = Number(input.value);
        badge.textContent = input.value;
        updateExpressionOutput();
      });

      controlElement.append(header, input);
    } else if (control.type === 'number') {
      const label = document.createElement('label');
      label.textContent = control.label;
      const input = document.createElement('input');
      input.type = 'number';
      input.min = control.min;
      input.max = control.max;
      input.step = control.step;
      input.value = control.default;
      input.addEventListener('input', () => {
        const value = Number(input.value);
        state.values[control.id] = isNaN(value) ? control.default : value;
        updateExpressionOutput();
      });
      controlElement.append(label, input);
    } else if (control.type === 'text') {
      const label = document.createElement('label');
      label.textContent = control.label;
      const input = document.createElement('input');
      input.type = 'text';
      input.value = control.default ?? '';
      input.addEventListener('input', () => {
        state.values[control.id] = input.value;
        updateExpressionOutput();
      });
      controlElement.append(label, input);
    } else if (control.type === 'select') {
      const label = document.createElement('label');
      label.textContent = control.label;
      const select = document.createElement('select');
      control.options.forEach((option) => {
        const opt = document.createElement('option');
        opt.value = option.value;
        opt.textContent = option.label;
        if (option.value === control.default) {
          opt.selected = true;
        }
        select.appendChild(opt);
      });
      select.addEventListener('change', () => {
        state.values[control.id] = select.value;
        updateExpressionOutput();
      });
      state.values[control.id] = control.default;
      controlElement.append(label, select);
    }

    controlsContainer.appendChild(controlElement);
  });
}

function updateExpressionOutput() {
  const ctx = buildContext();
  if (!ctx.valid) {
    outputElement.innerHTML = `<code>// Periksa kembali format durasi. Gunakan format 0:00:00:00 dan pastikan durasi akhir lebih besar dari awal.</code>`;
    return;
  }

  if (!state.currentExpression) {
    outputElement.innerHTML = '<code>// Pilih expression untuk melihat hasilnya</code>';
    return;
  }

  try {
    const code = state.currentExpression.build(ctx);
    outputElement.innerHTML = `<code>${escapeHtml(code)}</code>`;
  } catch (error) {
    outputElement.innerHTML = `<code>// Terjadi kesalahan saat membangun expression: ${escapeHtml(error.message)}</code>`;
  }
}

function buildContext() {
  const start = parseTimecode(state.startTime, state.frameRate);
  const end = parseTimecode(state.endTime, state.frameRate);
  const valid = start !== null && end !== null && end > start;
  return {
    valid,
    startSeconds: start ?? 0,
    endSeconds: end ?? 0,
    frameRate: state.frameRate,
    startTimeFormatted: state.startTime,
    endTimeFormatted: state.endTime,
    markerEnabled: state.markerEnabled,
    markerStart: state.markerStart,
    markerEnd: state.markerEnd,
    values: state.values,
  };
}

function buildHeader(ctx, expressionName) {
  const lines = [
    `// KuhyaKuyaTools`,
    `// Expression: ${expressionName}`,
    `// Rentang: ${ctx.startTimeFormatted} s/d ${ctx.endTimeFormatted}`,
    `// Frame Rate: ${ctx.frameRate} fps`,
  ];

  if (ctx.markerEnabled) {
    lines.push(
      `// Marker Start: ${ctx.markerStart} @ ${ctx.startTimeFormatted}`,
      `// Marker End: ${ctx.markerEnd} @ ${ctx.endTimeFormatted}`
    );
  }

  lines.push('');
  return lines.join('\n');
}

function parseTimecode(timecode, frameRate) {
  const trimmed = (timecode || '').trim();
  const match = trimmed.match(/^(\d+):(\d{2}):(\d{2}):(\d{2})$/);
  if (!match) {
    return null;
  }
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const seconds = Number(match[3]);
  const frames = Number(match[4]);
  if (minutes >= 60 || seconds >= 60) {
    return null;
  }
  return hours * 3600 + minutes * 60 + seconds + frames / frameRate;
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function copyExpressionToClipboard() {
  const code = outputElement.textContent.trim();
  if (!code || code.startsWith('// Pilih expression')) {
    return;
  }

  try {
    await navigator.clipboard.writeText(outputElement.textContent);
    copyButton.textContent = 'Copied!';
    setTimeout(() => {
      copyButton.textContent = 'Copy';
    }, 1600);
  } catch (error) {
    copyButton.textContent = 'Copy gagal';
    setTimeout(() => {
      copyButton.textContent = 'Copy';
    }, 1600);
  }
}

init();
