(function () {
  'use strict';

  var engine = window.MaruyaEngine;
  if (!engine) return;

  var els = {};
  var currentPlan = null;
  var toastTimer = null;

  function byId(id) {
    return document.getElementById(id);
  }

  function init() {
    els.form = byId('plan-form');
    els.idea = byId('idea');
    els.style = byId('style');
    els.styleBlurb = byId('style-blurb');
    els.duration = byId('duration');
    els.shotCount = byId('shot-count');
    els.error = byId('form-error');
    els.output = byId('plan-output');
    els.summary = byId('plan-summary');
    els.copyAll = byId('copy-all');
    els.emptyState = byId('empty-state');
    els.resultsTitle = byId('results-title');
    els.toast = byId('toast');
    els.examples = byId('examples');

    if (!els.form || !els.idea || !els.output) return;

    populateSelects();
    bindEvents();
    updateStyleBlurb();

    if (!els.idea.value) {
      els.idea.value = 'A lone engineer wakes a dormant orbital station as one light flickers on';
    }
    generate(true);
  }

  function populateSelects() {
    engine.STYLES.forEach(function (style) {
      var opt = document.createElement('option');
      opt.value = style.id;
      opt.textContent = style.label;
      els.style.appendChild(opt);
    });

    engine.DURATIONS.forEach(function (d) {
      var opt = document.createElement('option');
      opt.value = String(d);
      opt.textContent = d + ' seconds';
      if (d === 20) opt.selected = true;
      els.duration.appendChild(opt);
    });

    engine.SHOT_COUNTS.forEach(function (c) {
      var opt = document.createElement('option');
      opt.value = String(c);
      opt.textContent = c === 'auto' ? 'Auto (match duration)' : c + ' shots';
      els.shotCount.appendChild(opt);
    });
  }

  function bindEvents() {
    els.style.addEventListener('change', updateStyleBlurb);

    els.form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      generate(false);
    });

    if (els.examples) {
      els.examples.addEventListener('click', function (ev) {
        var chip = ev.target.closest('.idea-chip');
        if (!chip) return;
        els.idea.value = chip.getAttribute('data-idea') || chip.textContent || '';
        generate(false);
      });
    }

    els.copyAll.addEventListener('click', function () {
      if (!currentPlan) return;
      copyText(engine.formatPlanAsText(currentPlan)).then(function (ok) {
        if (ok) {
          flashButton(els.copyAll, 'Copied plan', 'Copy all');
          showToast('Full shot plan copied to clipboard');
        } else {
          showToast('Copy failed — select the text and copy it manually');
        }
      });
    });

    els.output.addEventListener('click', function (ev) {
      var btn = ev.target.closest('.copy-shot-btn');
      if (!btn || !currentPlan) return;
      var idx = Number(btn.getAttribute('data-shot-index'));
      var shot = currentPlan.shots[idx];
      if (!shot) return;
      copyText(engine.formatShotAsText(shot, currentPlan.shots.length)).then(function (ok) {
        if (ok) {
          flashButton(btn, 'Copied', 'Copy shot');
          showToast('Scene ' + shot.sceneNumber + ' copied to clipboard');
        } else {
          showToast('Copy failed — select the text and copy it manually');
        }
      });
    });
  }

  function updateStyleBlurb() {
    var selected = els.style.value;
    var style = engine.STYLES.filter(function (s) { return s.id === selected; })[0] || engine.STYLES[0];
    if (els.styleBlurb) els.styleBlurb.textContent = style.blurb;
  }

  function selectedAspect() {
    var checked = document.querySelector('input[name="aspect"]:checked');
    return checked ? checked.value : '16:9';
  }

  function generate(isInitial) {
    var idea = els.idea.value;
    if (!idea.trim()) {
      showError('Add a short description of your video idea or scene first.');
      els.idea.focus();
      return;
    }
    clearError();

    var plan;
    try {
      plan = engine.generatePlan({
        idea: idea,
        style: els.style.value,
        aspectRatio: selectedAspect(),
        duration: Number(els.duration.value),
        shotCount: els.shotCount.value
      });
    } catch (err) {
      showError(err && err.message ? err.message : 'Could not build a plan from that idea.');
      return;
    }

    currentPlan = plan;
    renderPlan(plan);

    if (!isInitial) {
      if (window.matchMedia && window.matchMedia('(max-width: 960px)').matches) {
        els.resultsTitle.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (els.resultsTitle && els.resultsTitle.focus) {
        els.resultsTitle.focus({ preventScroll: true });
      }
    }
  }

  function renderPlan(plan) {
    if (els.emptyState) els.emptyState.hidden = true;
    els.copyAll.hidden = false;
    els.summary.hidden = false;

    els.summary.textContent = '';
    [
      plan.styleLabel,
      plan.shotCount + (plan.shotCount === 1 ? ' shot' : ' shots'),
      plan.duration + 's total',
      plan.aspectRatio,
      plan.fps + ' fps'
    ].forEach(function (label) {
      var chip = document.createElement('span');
      chip.className = 'meta-chip';
      chip.textContent = label;
      els.summary.appendChild(chip);
    });

    els.output.textContent = '';
    var fragment = document.createDocumentFragment();
    plan.shots.forEach(function (shot, index) {
      fragment.appendChild(buildShotCard(shot, index, plan));
    });
    els.output.appendChild(fragment);
  }

  function buildShotCard(shot, index, plan) {
    var card = document.createElement('article');
    card.className = 'shot-card';
    card.setAttribute('aria-labelledby', 'shot-title-' + shot.number);

    var head = document.createElement('div');
    head.className = 'shot-head';

    var heading = document.createElement('div');
    heading.className = 'shot-heading';

    var badge = document.createElement('span');
    badge.className = 'scene-badge';
    badge.textContent = 'Scene ' + shot.sceneNumber;

    var title = document.createElement('h3');
    title.id = 'shot-title-' + shot.number;
    title.textContent = shot.sceneTitle;

    heading.appendChild(badge);
    heading.appendChild(title);

    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn-ghost copy-shot-btn';
    copyBtn.setAttribute('data-shot-index', String(index));
    copyBtn.setAttribute('aria-label', 'Copy scene ' + shot.sceneNumber + ' shot block to clipboard');
    copyBtn.textContent = 'Copy shot';

    head.appendChild(heading);
    head.appendChild(copyBtn);
    card.appendChild(head);

    var meta = document.createElement('ul');
    meta.className = 'shot-meta';
    [
      'Shot ' + shot.number + ' of ' + plan.shots.length,
      shot.shotSize,
      capFirst(shot.camera),
      shot.duration + 's',
      shot.aspectRatio,
      shot.fps + ' fps'
    ].forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      meta.appendChild(li);
    });
    card.appendChild(meta);

    card.appendChild(buildPromptBlock('Visual prompt', shot.visualPrompt, 'visual'));
    card.appendChild(buildPromptBlock('Audio prompt', shot.audioPrompt, 'audio'));
    card.appendChild(buildPromptBlock('Negative prompt', shot.negativePrompt, 'negative'));

    return card;
  }

  function buildPromptBlock(label, text, kind) {
    var block = document.createElement('div');
    block.className = 'prompt-block ' + kind;

    var labelEl = document.createElement('div');
    labelEl.className = 'prompt-label';
    labelEl.textContent = label;

    var body = document.createElement('p');
    body.className = 'prompt-text';
    body.textContent = text;

    block.appendChild(labelEl);
    block.appendChild(body);
    return block;
  }

  function capFirst(text) {
    if (!text) return text;
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function showError(message) {
    if (!els.error) return;
    els.error.textContent = message;
    els.error.hidden = false;
  }

  function clearError() {
    if (!els.error) return;
    els.error.textContent = '';
    els.error.hidden = true;
  }

  function flashButton(btn, tempLabel, originalLabel) {
    if (btn._resetTimer) clearTimeout(btn._resetTimer);
    btn.textContent = tempLabel;
    btn.classList.add('copied');
    btn._resetTimer = setTimeout(function () {
      btn.textContent = originalLabel;
      btn.classList.remove('copied');
      btn._resetTimer = null;
    }, 1600);
  }

  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.classList.remove('show');
      toastTimer = null;
    }, 2400);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, area.value.length);
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
