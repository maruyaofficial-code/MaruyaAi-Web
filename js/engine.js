(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MaruyaEngine = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var ASPECT_RATIOS = [
    { id: '16:9', label: '16:9', hint: 'Landscape' },
    { id: '9:16', label: '9:16', hint: 'Vertical' },
    { id: '1:1', label: '1:1', hint: 'Square' }
  ];

  var DURATIONS = [10, 15, 20, 30, 45, 60];
  var SHOT_COUNTS = ['auto', 3, 4, 5, 6, 8, 10];

  var NEGATIVE_BASE = 'text, watermark, logo, captions, subtitles, extra limbs, extra fingers, warped faces, flickering lighting, morphing objects, jump cuts, low detail, oversaturated';

  var STYLES = [
    {
      id: 'cinematic',
      label: 'Cinematic (default)',
      blurb: 'Grounded, filmic and versatile — a safe choice for any scene.',
      fps: 24,
      lighting: [
        'soft key light with a warm rim and practical sources in frame',
        'low-key natural light falling from a single window',
        'golden-hour backlight with gentle atmospheric haze',
        'cool ambient fill with one warm practical accent'
      ],
      palette: [
        'rich filmic contrast, deep shadows and warm highlights',
        'muted earth tones with a single saturated accent',
        'teal shadows against warm skin tones',
        'natural, gently desaturated colour with soft grain'
      ],
      look: 'subtle 35mm film grain, anamorphic lens character, cinematic finish',
      lenses: ['35mm anamorphic lens', '50mm prime lens', '85mm prime lens', '24mm wide lens'],
      focus: ['shallow depth of field', 'deep focus', 'shallow depth of field, sharp on the subject'],
      movements: ['slow push-in', 'static hold', 'smooth tracking shot', 'gentle orbit', 'handheld follow', 'slow pull-back', 'slow crane rise', 'slow rack focus'],
      music: [
        'warm restrained orchestral score with a soft pulse',
        'minimal piano motif over low strings',
        'sparse ambient synth pad with restrained percussion'
      ],
      sfx: [
        'natural room tone and clean practical foley',
        'distant ambient texture with soft wind',
        'detailed practical foley and quiet air'
      ],
      negatives: ''
    },
    {
      id: 'noir',
      label: 'Neo-Noir',
      blurb: 'Rain-slick streets, hard shadows and smoky jazz.',
      fps: 24,
      lighting: [
        'hard key light through venetian blinds cutting deep shadows across the frame',
        'single sodium street lamp backlighting drifting rain',
        'low-key neon spill with wet reflective surfaces'
      ],
      palette: [
        'high-contrast monochrome with cold silver highlights',
        'desaturated slate and ochre with crushed blacks'
      ],
      look: 'wet asphalt reflections, cigarette smoke curling in the light, fine grain, neo-noir finish',
      lenses: ['35mm anamorphic lens', '40mm prime lens', '85mm prime lens'],
      focus: ['shallow depth of field', 'deep focus with layered shadows'],
      movements: ['slow push-in', 'static hold', 'creeping dolly left', 'slow rack focus', 'gliding tracking shot', 'subtle handheld sway', 'slow pull-back'],
      music: [
        'muted solo tenor saxophone over a slow upright-bass pulse',
        'smoky jazz piano chords and brushed drums',
        'brooding low strings with sparse brushed percussion'
      ],
      sfx: [
        'steady rain on pavement, a distant siren and passing tyres',
        'wet footsteps, low thunder and dripping gutters',
        'distant traffic hum, neon buzz and a closing door'
      ],
      negatives: 'bright daylight, flat lighting, cheerful colours'
    },
    {
      id: 'scifi',
      label: 'Sci-Fi',
      blurb: 'Cold volumetric light, neon accents and analog synth drones.',
      fps: 24,
      lighting: [
        'cold volumetric light cutting through drifting haze',
        'hard cyan key with magenta rim light',
        'flickering holographic glow over dark brushed metal'
      ],
      palette: [
        'steel blue and sodium amber with deep blacks',
        'cold whites and electric cyan with restrained orange accents'
      ],
      look: 'anamorphic lens flares, drifting dust particles, holographic shimmer, sci-fi finish',
      lenses: ['24mm anamorphic lens', '35mm anamorphic lens', '50mm prime lens', '85mm prime lens'],
      focus: ['shallow depth of field', 'deep focus with layered depth'],
      movements: ['slow push-in', 'smooth tracking shot', 'gentle orbit', 'slow crane rise', 'static hold', 'slow pull-back', 'slow rack focus'],
      music: [
        'deep analog synth drone with a slow arpeggiated pulse',
        'cinematic hybrid score, pulsing bass and airy pads',
        'glassy ambient pads and distant metallic percussion'
      ],
      sfx: [
        'low orbital hum, distant metallic creaks and an air-recycling hiss',
        'servo whirs, soft interface beeps and a power thrum',
        'hollow corridor ambience, vent bursts and electrical hum'
      ],
      negatives: 'daylight interiors, flat grey lighting, cluttered detail'
    },
    {
      id: 'fantasy',
      label: 'Epic Fantasy',
      blurb: 'Golden-hour vistas, mythic scale and sweeping orchestral themes.',
      fps: 24,
      lighting: [
        'golden-hour sun breaking through mist over a vast landscape',
        'torchlight and firelight against deep blue dusk',
        'god rays through storm clouds above a lone figure'
      ],
      palette: [
        'emerald greens, weathered gold and slate grey',
        'warm firelit amber against cold twilight blues'
      ],
      look: 'epic scale, drifting embers and mist, painterly lens detail, high-fantasy finish',
      lenses: ['24mm wide lens', '35mm lens', '50mm prime lens', '85mm portrait lens'],
      focus: ['deep focus across layered mountains', 'shallow depth of field with soft bokeh'],
      movements: ['slow crane rise', 'sweeping orbit', 'slow push-in', 'smooth tracking shot', 'static hold', 'slow pull-back'],
      music: [
        'sweeping orchestral theme with choir and low brass',
        'soaring strings over rhythmic taiko drums',
        'haunting solo cello with distant ethereal choir'
      ],
      sfx: [
        'mountain wind, distant raven calls and fluttering banners',
        'crackling fire, clashing steel and heavy footsteps',
        'howling gale, creaking leather and echoing valley ambience'
      ],
      negatives: 'modern clothing, urban objects, flat lighting'
    },
    {
      id: 'anime',
      label: 'Anime',
      blurb: 'Crisp linework, vivid skies and expressive cel-shaded light.',
      fps: 24,
      lighting: [
        'clean cel-shaded key light with crisp warm highlights',
        'vivid sunset gradient sky with soft lens bloom',
        'soft rim light from a bright window with floating dust motes'
      ],
      palette: [
        'saturated cerulean sky, warm cream highlights and clean darks',
        'violet dusk, electric pink clouds and golden reflections'
      ],
      look: 'hand-drawn anime aesthetic, crisp linework, painted backgrounds, subtle chromatic aberration, cel-shaded finish',
      lenses: ['35mm lens', '50mm lens', '85mm portrait lens', '24mm wide lens'],
      focus: ['shallow depth of field with soft bloom', 'deep focus with layered background detail'],
      movements: ['slow push-in', 'static hold', 'smooth tracking shot', 'gentle orbit', 'quick whip-pan', 'slow pull-back'],
      music: [
        'bright piano melody with warm strings and soft percussion',
        'nostalgic lo-fi beat with airy synth chords',
        'driving rock drums and a melodic electric guitar lead'
      ],
      sfx: [
        'gentle breeze, cicadas and a distant school bell',
        'soft footsteps, rustling fabric and rain on leaves',
        'city ambience, a passing train and chirping birds'
      ],
      negatives: 'photorealistic skin texture, western cartoon style, muddy colours'
    },
    {
      id: 'documentary',
      label: 'Documentary',
      blurb: 'Natural light, honest grain and observational camera work.',
      fps: 25,
      lighting: [
        'natural available light from a large window',
        'overcast daylight with soft even shadows',
        'warm practical lamplight in a lived-in room'
      ],
      palette: [
        'true-to-life colour with gentle contrast',
        'earthy natural tones and honest skin tones'
      ],
      look: 'tactile 16mm grain, observational framing, honest and unpolished, documentary realism',
      lenses: ['35mm lens', '50mm prime lens', '24mm wide lens', '85mm portrait lens'],
      focus: ['deep focus keeping context in frame', 'shallow depth of field on the subject'],
      movements: ['handheld observational follow', 'slow gentle zoom', 'static hold', 'subtle pan following the action', 'slow push-in', 'slow pull-back'],
      music: [
        'understated ambient score with felt piano and soft strings',
        'sparse acoustic guitar over warm room ambience',
        'minimal pulse with muted strings'
      ],
      sfx: [
        'room tone, paper rustle and natural foley',
        'outdoor ambience, birdsong and distant traffic',
        'street noise, footsteps and real-world texture'
      ],
      negatives: 'staged poses, studio lighting, glossy commercial finish'
    }
  ];

  var BEATS = {
    establishing: {
      label: 'Establishing',
      size: 'Wide establishing shot',
      note: 'Wide framing establishes place, time and mood.',
      movementHints: ['slow push-in', 'static hold', 'slow crane rise', 'slow pull-back'],
      audio: 'a wide ambient bed and a sparse opening drone',
      dynamics: 'fade in from near-silence and hold an even bed',
      weight: 1.25
    },
    approach: {
      label: 'Approach',
      size: 'Medium tracking shot',
      note: 'The subject enters frame as the camera picks up the movement.',
      movementHints: ['smooth tracking shot', 'gliding tracking shot', 'slow push-in', 'gentle orbit'],
      audio: 'footsteps and movement foley that follow the subject',
      dynamics: 'build gently under the action',
      weight: 1.0
    },
    detail: {
      label: 'Detail',
      size: 'Close-up detail shot',
      note: 'The frame isolates a tight, telling detail.',
      movementHints: ['slow rack focus', 'static hold', 'slow push-in', 'creeping dolly left'],
      audio: 'close, intimate foley with fine detail',
      dynamics: 'pull the bed down so the detail foley reads clearly',
      weight: 0.7
    },
    perspective: {
      label: 'Point of View',
      size: 'Over-the-shoulder medium shot',
      note: 'Framed past a foreground shoulder for depth.',
      movementHints: ['subtle handheld sway', 'handheld follow', 'static hold', 'gentle orbit'],
      audio: 'a muffled foreground presence layered over the room',
      dynamics: 'keep the mix close and restrained',
      weight: 0.9
    },
    texture: {
      label: 'Insert',
      size: 'Macro insert shot',
      note: 'Macro framing catches texture and motion up close.',
      movementHints: ['static hold', 'slow push-in', 'slow rack focus', 'slow pull-back'],
      audio: 'isolated texture foley at close range',
      dynamics: 'stay quiet, almost silent except for the texture',
      weight: 0.7
    },
    action: {
      label: 'Action',
      size: 'Medium-wide action shot',
      note: 'The action is caught mid-move with energy in the frame.',
      movementHints: ['handheld follow', 'smooth tracking shot', 'gliding tracking shot', 'quick whip-pan'],
      audio: 'sharp, rhythmic foley synced to the movement',
      dynamics: 'push energy up into the cut',
      weight: 0.95
    },
    peak: {
      label: 'Peak',
      size: 'Low-angle hero shot',
      note: 'This is the pivotal beat, composed low and heroic.',
      movementHints: ['fast push-in', 'slow-motion rise', 'slow push-in', 'sweeping orbit', 'slow crane rise'],
      audio: 'a full impact hit with the score at its fullest',
      dynamics: 'swell to the loudest point, then release',
      weight: 1.15
    },
    reaction: {
      label: 'Reaction',
      size: 'Close-up reaction shot',
      note: 'A close frame holds on the emotional response.',
      movementHints: ['static hold', 'subtle handheld sway', 'slow rack focus', 'slow push-in'],
      audio: 'a held breath and quiet room tone under a single music note',
      dynamics: 'strip back the mix and let one note ring',
      weight: 0.8
    },
    aftermath: {
      label: 'Aftermath',
      size: 'Wide drifting shot',
      note: 'Let the moment settle as the camera drifts away.',
      movementHints: ['slow pull-back', 'creeping dolly left', 'slow crane rise', 'static hold'],
      audio: 'settling ambience and trailing foley',
      dynamics: 'ease down and let the space breathe',
      weight: 0.9
    },
    resolve: {
      label: 'Resolution',
      size: 'Wide closing shot',
      note: 'Hold on the lingering final image.',
      movementHints: ['slow pull-back', 'static hold', 'slow crane rise', 'slow push-in'],
      audio: 'a resolving music cadence and a fading ambient tail',
      dynamics: 'resolve and fade to silence with a clean tail',
      weight: 1.25
    }
  };

  var ARCS = {
    1: ['resolve'],
    2: ['establishing', 'resolve'],
    3: ['establishing', 'detail', 'resolve'],
    4: ['establishing', 'approach', 'peak', 'resolve'],
    5: ['establishing', 'approach', 'detail', 'peak', 'resolve'],
    6: ['establishing', 'approach', 'detail', 'peak', 'reaction', 'resolve'],
    7: ['establishing', 'approach', 'detail', 'action', 'peak', 'reaction', 'resolve'],
    8: ['establishing', 'approach', 'detail', 'perspective', 'action', 'peak', 'reaction', 'resolve'],
    10: ['establishing', 'approach', 'detail', 'perspective', 'texture', 'action', 'peak', 'reaction', 'aftermath', 'resolve']
  };

  function hashString(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function cap(text) {
    if (!text) return text;
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function durationText(seconds) {
    return seconds + (seconds === 1 ? ' second' : ' seconds');
  }

  function cleanIdea(value) {
    var idea = String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
    idea = idea.replace(/[.!?,;:\s]+$/, '');
    if (idea.length > 240) {
      idea = idea.slice(0, 240);
      var cut = idea.lastIndexOf(' ');
      if (cut > 120) idea = idea.slice(0, cut);
      idea = idea.replace(/[,.;:\s]+$/, '');
    }
    return idea;
  }

  function findStyle(id) {
    for (var i = 0; i < STYLES.length; i++) {
      if (STYLES[i].id === id) return STYLES[i];
    }
    return STYLES[0];
  }

  function normalizeAspect(value) {
    var v = String(value || '');
    for (var i = 0; i < ASPECT_RATIOS.length; i++) {
      if (ASPECT_RATIOS[i].id === v) return v;
    }
    return '16:9';
  }

  function normalizeDuration(value) {
    var n = Number(value);
    if (!isFinite(n) || n <= 0) return 20;
    return Math.min(600, Math.max(4, Math.round(n)));
  }

  function autoShotCount(duration) {
    if (duration <= 12) return 3;
    if (duration <= 18) return 4;
    if (duration <= 25) return 5;
    if (duration <= 38) return 6;
    if (duration <= 52) return 8;
    return 10;
  }

  function normalizeShotCount(value, duration) {
    var raw = String(value == null ? 'auto' : value).trim().toLowerCase();
    if (raw === '' || raw === 'auto') return autoShotCount(duration);
    var n = Number(raw);
    if (!isFinite(n)) return autoShotCount(duration);
    return Math.min(12, Math.max(1, Math.round(n)));
  }

  function getArc(count) {
    if (ARCS[count]) return ARCS[count].slice();
    if (count > 10) {
      var arc = ARCS[10].slice();
      var extras = ['texture', 'perspective', 'action', 'aftermath'];
      var e = 0;
      while (arc.length < count) {
        arc.splice(arc.length - 1, 0, extras[e % extras.length]);
        e++;
      }
      return arc;
    }
    var master = ARCS[10];
    var sampled = [];
    for (var i = 0; i < count; i++) {
      var pos = Math.round((i * (master.length - 1)) / Math.max(1, count - 1));
      var beat = master[pos];
      if (sampled[sampled.length - 1] !== beat) sampled.push(beat);
    }
    return sampled;
  }

  function allocateDurations(total, weights) {
    var n = weights.length;
    var target = Math.max(n, Math.round(total));
    var i;
    var wsum = 0;
    for (i = 0; i < n; i++) wsum += weights[i];
    if (!wsum) wsum = n;

    var raw = [];
    var secs = [];
    var sum = 0;
    for (i = 0; i < n; i++) {
      var r = (target * weights[i]) / wsum;
      raw.push(r);
      var s = Math.max(1, Math.floor(r));
      secs.push(s);
      sum += s;
    }

    var order = [];
    for (i = 0; i < n; i++) order.push(i);
    order.sort(function (a, b) {
      return (raw[b] - Math.floor(raw[b])) - (raw[a] - Math.floor(raw[a]));
    });

    var k = 0;
    while (sum < target) {
      secs[order[k % n]]++;
      sum++;
      k++;
    }
    while (sum > target) {
      var worst = -1;
      for (i = 0; i < n; i++) {
        if (secs[i] > 1 && (worst === -1 || secs[i] > secs[worst])) worst = i;
      }
      if (worst === -1) break;
      secs[worst]--;
      sum--;
    }
    return secs;
  }

  function pickMovement(style, beat, rng) {
    var pool = [];
    for (var i = 0; i < style.movements.length; i++) {
      if (beat.movementHints.indexOf(style.movements[i]) !== -1) pool.push(style.movements[i]);
    }
    if (!pool.length) pool = style.movements;
    return pool[Math.floor(rng() * pool.length) % pool.length];
  }

  function embedIdea(idea) {
    return idea.replace(/^(A|An|The)\b/, function (match) {
      return match.toLowerCase();
    });
  }

  function lensArticle(lens) {
    return /^8/.test(lens) ? 'an ' : 'a ';
  }

  function buildVisualPrompt(style, beat, idea, aspect, duration, fps, picks) {
    return [
      beat.size + ': ' + embedIdea(idea) + '.',
      beat.note,
      cap(picks.camera) + ' with ' + lensArticle(picks.lens) + picks.lens + ', ' + picks.focus + '.',
      cap(picks.lighting) + '.',
      cap(picks.palette) + '.',
      cap(style.look) + '.',
      fps + ' fps, ' + aspect + ', ' + durationText(duration) + '.'
    ].join(' ');
  }

  function buildAudioPrompt(beat, duration, picks) {
    return [
      'Music: ' + picks.music + '.',
      'SFX: ' + picks.sfx + '; ' + beat.audio + '.',
      'Mix: ' + beat.dynamics + '.',
      '48 kHz stereo, ' + durationText(duration) + '.'
    ].join(' ');
  }

  function buildNegativePrompt(style) {
    return NEGATIVE_BASE + (style.negatives ? ', ' + style.negatives : '');
  }

  function generatePlan(options) {
    var opts = options || {};
    var idea = cleanIdea(opts.idea);
    if (!idea) {
      throw new Error('Describe your video idea or scene first.');
    }

    var style = findStyle(opts.style);
    var aspect = normalizeAspect(opts.aspectRatio);
    var duration = normalizeDuration(opts.duration);
    var shotCount = normalizeShotCount(opts.shotCount, duration);
    var fps = style.fps;

    var seed = hashString([idea.toLowerCase(), style.id, aspect, duration, shotCount].join('|'));
    var rng = mulberry32(seed);
    var offset = Math.floor(rng() * 1000);

    var arc = getArc(shotCount);
    var beats = arc.map(function (id) { return BEATS[id]; });
    var weights = beats.map(function (beat) { return beat.weight; });
    var seconds = allocateDurations(duration, weights);

    var palette = style.palette[offset % style.palette.length];
    var negativePrompt = buildNegativePrompt(style);

    var shots = beats.map(function (beat, idx) {
      var picks = {
        camera: pickMovement(style, beat, rng),
        lens: style.lenses[(idx + offset) % style.lenses.length],
        focus: style.focus[(idx + offset) % style.focus.length],
        lighting: style.lighting[(idx + offset * 3 + 1) % style.lighting.length],
        palette: palette,
        music: style.music[(idx + offset * 5 + 2) % style.music.length],
        sfx: style.sfx[(idx + offset * 7 + 3) % style.sfx.length]
      };
      var shotDuration = seconds[idx];
      var sceneNumber = idx + 1;
      return {
        number: sceneNumber,
        sceneNumber: pad2(sceneNumber),
        sceneTitle: beat.label,
        shotSize: beat.size,
        camera: picks.camera,
        lens: picks.lens,
        duration: shotDuration,
        aspectRatio: aspect,
        fps: fps,
        visualPrompt: buildVisualPrompt(style, beat, idea, aspect, shotDuration, fps, picks),
        audioPrompt: buildAudioPrompt(beat, shotDuration, picks),
        negativePrompt: negativePrompt
      };
    });

    var totalDuration = 0;
    for (var i = 0; i < seconds.length; i++) totalDuration += seconds[i];

    return {
      idea: idea,
      styleId: style.id,
      styleLabel: style.label,
      aspectRatio: aspect,
      duration: totalDuration,
      shotCount: shots.length,
      fps: fps,
      shots: shots
    };
  }

  function formatShotAsText(shot, totalShots) {
    var of = totalShots ? ' of ' + totalShots : '';
    return [
      'SCENE ' + shot.sceneNumber + ' — ' + shot.sceneTitle.toUpperCase() +
        ' (shot ' + shot.number + of + ' · ' + shot.duration + 's · ' + shot.aspectRatio + ' · ' + shot.fps + ' fps)',
      'Shot size: ' + shot.shotSize,
      'Camera: ' + cap(shot.camera) + ' · ' + shot.lens,
      'Visual prompt: ' + shot.visualPrompt,
      'Audio prompt: ' + shot.audioPrompt,
      'Negative prompt: ' + shot.negativePrompt
    ].join('\n');
  }

  function formatPlanAsText(plan) {
    var header = [
      'MaruyaAi — Cinematic Shot Plan',
      'Idea: ' + plan.idea,
      'Style: ' + plan.styleLabel,
      'Format: ' + plan.aspectRatio + ' · ' + plan.fps + ' fps · ' + plan.duration + 's · ' + plan.shotCount + ' shots'
    ].join('\n');
    var body = plan.shots.map(function (shot) {
      return '---\n' + formatShotAsText(shot, plan.shots.length);
    }).join('\n\n');
    return header + '\n\n' + body;
  }

  return {
    STYLES: STYLES,
    ASPECT_RATIOS: ASPECT_RATIOS,
    DURATIONS: DURATIONS,
    SHOT_COUNTS: SHOT_COUNTS,
    NEGATIVE_BASE: NEGATIVE_BASE,
    autoShotCount: autoShotCount,
    generatePlan: generatePlan,
    formatShotAsText: formatShotAsText,
    formatPlanAsText: formatPlanAsText
  };
});
