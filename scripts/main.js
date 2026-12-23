'use strict';

(function initBoxStudioResearch() {
  /* -------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------- */
  const navToggle = document.querySelector('[data-nav-toggle]');
  const mobileNav = document.getElementById('mobile-nav');

  function setMenuOpen(open) {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute('aria-expanded', String(open));
    mobileNav.classList.toggle('is-open', open);
    mobileNav.hidden = !open;
  }

  if (navToggle && mobileNav) {
    setMenuOpen(false);
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 820) setMenuOpen(false);
    });
  }

  /* -------------------------------------------------------------------------
     2. One-Click Email Copy (nathan@boxstudio.cc)
     ------------------------------------------------------------------------- */
  const liveStatus = document.getElementById('copy-status');

  function fallbackCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    const originalLabel = btn.textContent;
    let resetTimer = null;

    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email') || 'nathan@boxstudio.cc';
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = fallbackCopy(email);
        }
      } else {
        copied = fallbackCopy(email);
      }

      const targetId = btn.getAttribute('data-feedback-target');
      const localFeedback = targetId ? document.getElementById(targetId) : null;
      const message = copied
        ? `Copied ${email} to clipboard.`
        : `Email address: ${email}`;

      btn.textContent = copied ? 'Copied email' : email;
      if (localFeedback) localFeedback.textContent = message;
      if (liveStatus) liveStatus.textContent = message;

      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        btn.textContent = originalLabel;
        if (localFeedback) localFeedback.textContent = '';
      }, 2800);
    });
  });

  /* -------------------------------------------------------------------------
     3. Interactive Bio-Neural Alignment Stack (Home)
     ------------------------------------------------------------------------- */
  const STACK_DATA = [
    {
      index: '01',
      eyebrow: 'LAYER 01 // BIOLOGICAL GROUNDING',
      title: 'Interoception & Homeostasis',
      bio: 'Living organisms continuously track internal physiological state—fatigue, energy budgets, arousal, and stress—using interoceptive feedback to keep the body within viable bounds (allostasis).',
      gap: 'Conventional AI optimizers treat human attention as infinitely elastic throughput, pushing tasks or notifications with no model of cognitive exhaustion or recovery cycles.',
      hypothesis: 'Embedding explicit capacity and recovery constraints inspired by biological homeostasis lets decision systems pace work alongside human energy instead of against it.',
      ref: 'Grounded in Friston (2010), Nature Reviews Neuroscience 11(2):127–138.',
    },
    {
      index: '02',
      eyebrow: 'LAYER 02 // AFFECTIVE VALUATION',
      title: 'Liking vs. Wanting',
      bio: 'Mesocorticolimbic neuroscience distinguishes "wanting" (incentive salience driven by distributed dopamine circuitry) from "liking" (hedonic experience localized to smaller limbic hotspots).',
      gap: 'Click, engagement, and streak metrics mostly measure compulsive wanting—producing systems that feel draining or hollow even when usage numbers climb.',
      hypothesis: 'Separating short-term salience from genuine satisfaction allows AI policies to support work that actually feels rewarding, clear, and worthwhile after the session ends.',
      ref: 'Grounded in Berridge & Kringelbach (2015), Neuron 86(3):646–664.',
    },
    {
      index: '03',
      eyebrow: 'LAYER 03 // NEURAL COMPUTATION',
      title: 'Neuromodulated Neural Networks',
      bio: 'Biological brains layer global chemical signals—dopamine, norepinephrine, serotonin, and acetylcholine—over local synapses to dynamically tune learning rate, exploration, patience, and attention.',
      gap: 'Standard deep learning optimizes a fixed scalar loss with static hyperparameters during inference, struggling to adapt rapidly to subtle shifts in context or human uncertainty.',
      hypothesis: 'Modulating neural weights and policy temperature with bio-inspired control signals can yield adaptive networks that respond smoothly to ambiguity and changing user intent.',
      ref: 'Grounded in Schultz, Dayan & Montague (1997), Science 275:1593–1599; Hassabis et al. (2017), Neuron 95:245–258.',
    },
    {
      index: '04',
      eyebrow: 'LAYER 04 // ORGANIZATIONAL IMPACT',
      title: 'Flow & Human Productivity',
      bio: 'Peak creative and analytical output occurs when task challenge matches skill, extraneous working-memory load stays low, and people retain autonomy, competence, and social relatedness.',
      gap: 'Hyper-automated workflows can erode agency and fragment focus—turning skilled contributors into overwhelmed reviewers fixing constant machine-generated output.',
      hypothesis: 'By optimizing for cognitive clarity, calibrated pacing, and meaningful agency, human-aligned AI can raise long-term quality and productivity beyond raw automation speed.',
      ref: 'Grounded in Sweller (1988), Csikszentmihalyi (1990), and Ryan & Deci (2000).',
    },
  ];

  const stackWidget = document.querySelector('[data-stack-widget]');
  if (stackWidget) {
    const tabs = Array.from(stackWidget.querySelectorAll('[role="tab"]'));
    const elEyebrow = stackWidget.querySelector('[data-stack-eyebrow]');
    const elTitle = stackWidget.querySelector('[data-stack-title]');
    const elBio = stackWidget.querySelector('[data-stack-bio]');
    const elGap = stackWidget.querySelector('[data-stack-gap]');
    const elHyp = stackWidget.querySelector('[data-stack-hypothesis]');
    const elRef = stackWidget.querySelector('[data-stack-ref]');

    function selectStackTab(index) {
      const item = STACK_DATA[index];
      if (!item) return;
      tabs.forEach((tab, i) => {
        const active = i === index;
        tab.setAttribute('aria-selected', String(active));
        tab.setAttribute('tabindex', active ? '0' : '-1');
      });
      elEyebrow.textContent = item.eyebrow;
      elTitle.textContent = item.title;
      elBio.textContent = item.bio;
      elGap.textContent = item.gap;
      elHyp.textContent = item.hypothesis;
      elRef.textContent = item.ref;
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectStackTab(index));
      tab.addEventListener('keydown', (event) => {
        let next = null;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
          next = (index + 1) % tabs.length;
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
          next = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === 'Home') {
          next = 0;
        } else if (event.key === 'End') {
          next = tabs.length - 1;
        }
        if (next !== null) {
          event.preventDefault();
          selectStackTab(next);
          tabs[next].focus();
        }
      });
    });
  }

  /* -------------------------------------------------------------------------
     4. Interactive Cognitive Load & Flow Simulator (Home)
        Illustrative conceptual model grounded in Yerkes & Dodson (1908),
        Sweller (1988), and Csikszentmihalyi (1990).
     ------------------------------------------------------------------------- */
  const flowWidget = document.querySelector('[data-flow-widget]');
  if (flowWidget) {
    const challengeInput = flowWidget.querySelector('#sim-challenge');
    const cadenceInput = flowWidget.querySelector('#sim-cadence');
    const autonomyInput = flowWidget.querySelector('#sim-autonomy');

    const challengeVal = flowWidget.querySelector('#sim-challenge-val');
    const cadenceVal = flowWidget.querySelector('#sim-cadence-val');
    const autonomyVal = flowWidget.querySelector('#sim-autonomy-val');

    const curvePath = flowWidget.querySelector('#sim-curve');
    const markerTp = flowWidget.querySelector('#sim-marker-tp');
    const markerBio = flowWidget.querySelector('#sim-marker-bio');
    const labelTp = flowWidget.querySelector('#sim-label-tp');
    const labelBio = flowWidget.querySelector('#sim-label-bio');
    const connector = flowWidget.querySelector('#sim-connector');

    const tpState = flowWidget.querySelector('#sim-tp-state');
    const tpLoad = flowWidget.querySelector('#sim-tp-load');
    const tpFlow = flowWidget.querySelector('#sim-tp-flow');
    const tpAuto = flowWidget.querySelector('#sim-tp-auto');

    const bioState = flowWidget.querySelector('#sim-bio-state');
    const bioLoad = flowWidget.querySelector('#sim-bio-load');
    const bioFlow = flowWidget.querySelector('#sim-bio-flow');
    const bioAuto = flowWidget.querySelector('#sim-bio-auto');

    const SVG_X0 = 56;
    const SVG_X1 = 564;
    const SVG_Y_BOTTOM = 246;
    const SVG_Y_TOP = 58;

    function clamp(val, min, max) {
      return Math.min(max, Math.max(min, val));
    }

    // Smooth inverted-U curve peaking around x = 0.56 (moderate-high optimal arousal)
    function yerkesPerformance(arousal) {
      const peak = 0.56;
      const spread = arousal < peak ? 0.42 : 0.38;
      const diff = (arousal - peak) / spread;
      return clamp(0.95 * Math.exp(-diff * diff * 1.15) + 0.05, 0.08, 0.98);
    }

    if (curvePath) {
      const samples = 44;
      const aMin = 0.05;
      const aMax = 0.95;
      const segments = [];
      for (let i = 0; i <= samples; i += 1) {
        const aVal = aMin + ((aMax - aMin) * i) / samples;
        const px = SVG_X0 + aVal * (SVG_X1 - SVG_X0);
        const py = SVG_Y_BOTTOM - yerkesPerformance(aVal) * (SVG_Y_BOTTOM - SVG_Y_TOP);
        segments.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
      }
      curvePath.setAttribute('d', segments.join(' '));
    }

    function classifyState(arousal, autonomyNorm) {
      if (arousal < 0.34) return 'Under-stimulated';
      if (arousal > 0.74) return 'Overloaded';
      if (autonomyNorm < 0.38) return 'Low agency';
      if (arousal >= 0.44 && arousal <= 0.68 && autonomyNorm >= 0.5) return 'In Flow';
      return 'Productive';
    }

    function updateSimulator() {
      const c = Number(challengeInput.value);
      const r = Number(cadenceInput.value);
      const a = Number(autonomyInput.value);

      challengeVal.textContent = `${c}%`;
      cadenceVal.textContent = `${r}%`;
      autonomyVal.textContent = `${a}%`;

      // Throughput-Max AI: pushes raw arousal upward with cadence, compresses human autonomy
      const tpArousal = clamp(0.18 + (c / 100) * 0.42 + (r / 100) * 0.52 - (a / 100) * 0.14, 0.08, 0.96);
      const tpAutonomy = clamp(Math.round(a - r * 0.38 + 8), 8, 95);
      const tpPerf = yerkesPerformance(tpArousal) * (0.72 + (tpAutonomy / 100) * 0.28);
      const tpLoadPct = Math.round(tpArousal * 100);
      const tpFlowPct = Math.round(tpPerf * 100);

      // Bio-Calibrated AI: buffers extraneous cadence, maintains optimal arousal & agency
      const rawTarget = 0.26 + (c / 100) * 0.34 + (r / 100) * 0.14;
      const bioArousal = clamp(rawTarget * 0.68 + 0.56 * 0.32, 0.34, 0.69);
      const bioAutonomy = clamp(Math.round(a * 0.85 + 16), 36, 98);
      const bioPerf = yerkesPerformance(bioArousal) * (0.86 + (bioAutonomy / 100) * 0.14);
      const bioLoadPct = Math.round(bioArousal * 100);
      const bioFlowPct = Math.round(bioPerf * 100);

      const xTp = SVG_X0 + tpArousal * (SVG_X1 - SVG_X0);
      const yTp = SVG_Y_BOTTOM - yerkesPerformance(tpArousal) * (SVG_Y_BOTTOM - SVG_Y_TOP);

      const xBio = SVG_X0 + bioArousal * (SVG_X1 - SVG_X0);
      const yBio = SVG_Y_BOTTOM - yerkesPerformance(bioArousal) * (SVG_Y_BOTTOM - SVG_Y_TOP);

      markerTp.setAttribute('cx', xTp.toFixed(1));
      markerTp.setAttribute('cy', yTp.toFixed(1));
      labelTp.setAttribute('x', clamp(xTp, 92, 510).toFixed(1));
      labelTp.setAttribute('y', Math.min(240, yTp + 22).toFixed(1));

      markerBio.setAttribute('cx', xBio.toFixed(1));
      markerBio.setAttribute('cy', yBio.toFixed(1));
      labelBio.setAttribute('x', clamp(xBio, 96, 505).toFixed(1));
      labelBio.setAttribute('y', Math.max(42, yBio - 15).toFixed(1));

      connector.setAttribute('x1', xTp.toFixed(1));
      connector.setAttribute('y1', yTp.toFixed(1));
      connector.setAttribute('x2', xBio.toFixed(1));
      connector.setAttribute('y2', yBio.toFixed(1));

      tpState.textContent = classifyState(tpArousal, tpAutonomy / 100);
      tpLoad.textContent = `${tpLoadPct}/100`;
      tpFlow.textContent = `${tpFlowPct}%`;
      tpAuto.textContent = `${tpAutonomy}%`;

      bioState.textContent = classifyState(bioArousal, bioAutonomy / 100);
      bioLoad.textContent = `${bioLoadPct}/100`;
      bioFlow.textContent = `${bioFlowPct}%`;
      bioAuto.textContent = `${bioAutonomy}%`;
    }

    [challengeInput, cadenceInput, autonomyInput].forEach((input) => {
      input.addEventListener('input', updateSimulator);
    });
    updateSimulator();
  }

  /* -------------------------------------------------------------------------
     5. Neuromodulator Comparator (Science Page)
     ------------------------------------------------------------------------- */
  const NEURO_DATA = [
    {
      name: 'Dopamine',
      region: 'Ventral tegmental area (VTA) & substantia nigra pars compacta',
      mode: 'Phasic bursts (prediction error) & tonic levels (vigor / effort)',
      bio: 'Encodes reward prediction error (RPE)—firing when outcomes exceed expectations and dipping when expected rewards fail to occur. Crucially, dopamine drives motivational "wanting" and action vigor rather than raw hedonic pleasure ("liking") itself.',
      ai: 'Directly inspired temporal-difference (TD) learning and actor–critic reinforcement learning, where scalar error signals δ update value estimates and policies across sequential decisions.',
      design: 'Design systems must never conflate dopamine-like engagement spikes with real human benefit. High salience can keep users checking a tool while lowering calm focus and long-term satisfaction.',
    },
    {
      name: 'Norepinephrine',
      region: 'Locus coeruleus (brainstem noradrenergic hub)',
      mode: 'Tonic baseline (arousal/exploration) & phasic pulses (salient cue focus)',
      bio: 'Regulates vigilance, arousal, and the explore–exploit trade-off. Moderate tonic levels support focused engagement, whereas excessively high levels increase distractibility and stress—mirroring the classic inverted-U arousal curve.',
      ai: 'Analogous to adaptive learning rates, neural gain scaling, entropy bonuses, and softmax policy temperature controlling whether a model exploits known strategies or explores new ones.',
      design: 'Bio-calibrated interfaces should dampen alert frequency when user arousal or error rates climb, preserving calm, high-precision focus during complex problem solving.',
    },
    {
      name: 'Serotonin',
      region: 'Dorsal and median raphe nuclei',
      mode: 'Broad modulatory signaling across cortex, amygdala, and striatum',
      bio: 'Associated with behavioral patience, impulse regulation, mood homeostasis, and weighing long-horizon outcomes or potential losses against immediate impulses.',
      ai: 'Maps conceptually to the temporal discount factor (γ) in reinforcement learning, risk sensitivity, and multi-timescale credit assignment balancing immediate rewards against durable value.',
      design: 'Encourages AI decision tools to privilege sustainable outcomes—code maintainability, creative clarity, reduced rework—over reactive short-term bursts that borrow against tomorrow’s focus.',
    },
    {
      name: 'Acetylcholine',
      region: 'Basal forebrain & pedunculopontine/laterodorsal tegmental nuclei',
      mode: 'Cholinergic modulation across hippocampus and sensory/association cortex',
      bio: 'Supports selective attention, signal-to-noise sharpening, expected uncertainty signaling, and switching the hippocampus between encoding new memories and retrieving existing ones.',
      ai: 'Parallels attention weighting, precision-weighted prediction errors in predictive coding, and context-gated memory plasticity (deciding when to write new knowledge versus rely on priors).',
      design: 'Helps AI assistants determine when to surface new context versus stay quiet—filtering noise so human working memory stays focused on the single decision that matters right now.',
    },
  ];

  const neuroWidget = document.querySelector('[data-neuro-widget]');
  if (neuroWidget) {
    const tabs = Array.from(neuroWidget.querySelectorAll('[role="tab"]'));
    const elName = neuroWidget.querySelector('[data-neuro-name]');
    const elRegion = neuroWidget.querySelector('[data-neuro-region]');
    const elMode = neuroWidget.querySelector('[data-neuro-mode]');
    const elBio = neuroWidget.querySelector('[data-neuro-bio]');
    const elAi = neuroWidget.querySelector('[data-neuro-ai]');
    const elDesign = neuroWidget.querySelector('[data-neuro-design]');

    function selectNeuroTab(index) {
      const item = NEURO_DATA[index];
      if (!item) return;
      tabs.forEach((tab, i) => {
        const active = i === index;
        tab.setAttribute('aria-selected', String(active));
        tab.setAttribute('tabindex', active ? '0' : '-1');
      });
      elName.textContent = item.name;
      elRegion.textContent = item.region;
      elMode.textContent = item.mode;
      elBio.textContent = item.bio;
      elAi.textContent = item.ai;
      elDesign.textContent = item.design;
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectNeuroTab(index));
      tab.addEventListener('keydown', (event) => {
        let next = null;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          event.preventDefault();
          selectNeuroTab(next);
          tabs[next].focus();
        }
      });
    });
  }

  /* -------------------------------------------------------------------------
     6. Searchable & Filterable Scientific Glossary (Science Page)
     ------------------------------------------------------------------------- */
  const glossaryWidget = document.querySelector('[data-glossary-widget]');
  if (glossaryWidget) {
    const items = Array.from(glossaryWidget.querySelectorAll('.glossary-item'));
    const filterButtons = Array.from(glossaryWidget.querySelectorAll('.filter-pill'));
    const searchInput = glossaryWidget.querySelector('#glossary-search');
    const statusText = glossaryWidget.querySelector('#glossary-status');
    const emptyState = glossaryWidget.querySelector('#glossary-empty');
    const resetButton = glossaryWidget.querySelector('#glossary-reset');

    let activeCategory = 'All';

    function applyGlossaryFilter() {
      const query = (searchInput.value || '').trim().toLowerCase();
      let visibleCount = 0;

      items.forEach((item) => {
        const category = item.getAttribute('data-category') || '';
        const text = (item.textContent || '').toLowerCase();
        const matchesCat = activeCategory === 'All' || category === activeCategory;
        const matchesQuery = !query || text.includes(query);
        const show = matchesCat && matchesQuery;
        item.hidden = !show;
        if (show) visibleCount += 1;
      });

      const catLabel = activeCategory === 'All' ? 'all categories' : activeCategory;
      statusText.textContent = `Showing ${visibleCount} of ${items.length} terms in ${catLabel}.`;
      emptyState.hidden = visibleCount > 0;
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-filter') || 'All';
        filterButtons.forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        applyGlossaryFilter();
      });
    });

    searchInput.addEventListener('input', applyGlossaryFilter);

    if (resetButton) {
      resetButton.addEventListener('click', () => {
        activeCategory = 'All';
        searchInput.value = '';
        filterButtons.forEach((b) => {
          b.setAttribute('aria-pressed', String((b.getAttribute('data-filter') || '') === 'All'));
        });
        applyGlossaryFilter();
        searchInput.focus();
      });
    }

    applyGlossaryFilter();
  }
})();
