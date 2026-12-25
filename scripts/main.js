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
     3. Interactive 5-Layer Bio-Neural Alignment Stack (Home)
     ------------------------------------------------------------------------- */
  const STACK_DATA = [
    {
      index: '01',
      eyebrow: 'LAYER 01 // BIOLOGICAL GROUNDING',
      title: 'Interoception & Homeostasis',
      bio: 'Living organisms continuously monitor internal physiological variables—energy budgets, autonomic arousal, fatigue, and stress—via anterior insular interoception to maintain viability through predictive allostasis.',
      gap: 'Conventional AI optimizers lack internal vulnerability or energy-grounded feedback and treat human attention as infinitely elastic throughput.',
      hypothesis: 'Embedding explicit capacity, recovery, and homeostatic regulation priors lets adaptive decision systems pace interaction alongside real human energy cycles.',
      ref: 'Grounded in Friston (2010), Craig (2009), Seth (2013), and Man & Damasio (2019).',
    },
    {
      index: '02',
      eyebrow: 'LAYER 02 // AFFECTIVE VALUATION',
      title: 'Liking vs. Wanting',
      bio: 'Mesocorticolimbic neuroscience separates motivational "wanting" (incentive salience driven by distributed dopamine circuitry) from hedonic "liking" (satisfaction generated in localized limbic hotspots), while somatic markers rapidly evaluate risk.',
      gap: 'Engagement, click, and streak metrics mostly capture compulsive wanting—creating fluent tools that feel draining or hollow even as usage rises.',
      hypothesis: 'Decoupling short-term salience from durable human satisfaction enables AI policies that prioritize clarity, calm progress, and genuine post-session value.',
      ref: 'Grounded in Damasio (1994), Berridge & Kringelbach (2015), and Barrett (2017).',
    },
    {
      index: '03',
      eyebrow: 'LAYER 03 // WORLD MODELS & MEMORY',
      title: 'Causal World Models & Complementary Memory',
      bio: 'Humans learn structured causal models of how the world works alongside dual memory systems—fast hippocampal episodic encoding paired with slow neocortical consolidation through replay.',
      gap: 'Pattern-trained deep networks excel at surface correlations and shortcut rules that break under novel interventions, domain shifts, or low-data regimes.',
      hypothesis: 'Combining causal, compositional world models with fast/slow complementary memory allows neural AI to generalize beyond training distributions and adapt cleanly from limited examples.',
      ref: 'Grounded in Kumaran, Hassabis & McClelland (2016), Lake et al. (2017), Pearl (2019), and Geirhos et al. (2020).',
    },
    {
      index: '04',
      eyebrow: 'LAYER 04 // NEURAL COMPUTATION',
      title: 'Neuromodulated Neural Networks',
      bio: 'Biological brains layer global chemical modulators—dopamine, norepinephrine, serotonin, and acetylcholine—over local synapses to dynamically regulate learning rate, explore–exploit gain, patience, and selective attention.',
      gap: 'Standard deep learning optimizes a fixed scalar loss with frozen inference weights, limiting rapid online adaptation to shifting human intent and uncertainty.',
      hypothesis: 'Gating sparse, event-driven computation with bio-inspired modulatory signals yields energy-efficient networks that respond fluidly to novelty and ambiguity.',
      ref: 'Grounded in Schultz, Dayan & Montague (1997), Aston-Jones & Cohen (2005), Hassabis et al. (2017), and Zador et al. (2023).',
    },
    {
      index: '05',
      eyebrow: 'LAYER 05 // HUMAN–AI COMPLEMENTARITY',
      title: 'Flow, Agency & Thought Partnership',
      bio: 'Peak analytical and creative performance emerges when extraneous working-memory load stays low, task challenge matches skill, and people retain autonomy, competence, and social relatedness.',
      gap: 'Meta-analytic evidence shows human–AI combinations often underperform the best solo agent on decision tasks when tools overwhelm reviewers or obscure model limits.',
      hypothesis: 'Designing AI as a cognitively calibrated thought partner—rather than a high-cadence draft generator—unlocks genuine complementary gains and sustainable productivity.',
      ref: 'Grounded in Sweller (1988), Csikszentmihalyi (1990), Ryan & Deci (2000), Collins et al. (2024), and Vaccaro et al. (2024).',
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

      const tpArousal = clamp(0.18 + (c / 100) * 0.42 + (r / 100) * 0.52 - (a / 100) * 0.14, 0.08, 0.96);
      const tpAutonomy = clamp(Math.round(a - r * 0.38 + 8), 8, 95);
      const tpPerf = yerkesPerformance(tpArousal) * (0.72 + (tpAutonomy / 100) * 0.28);
      const tpLoadPct = Math.round(tpArousal * 100);
      const tpFlowPct = Math.round(tpPerf * 100);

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
     5. Neuromodulator Comparator (Research Page)
     ------------------------------------------------------------------------- */
  const NEURO_DATA = [
    {
      name: 'Dopamine',
      region: 'Ventral tegmental area (VTA) & substantia nigra pars compacta',
      mode: 'Phasic bursts (prediction error δ) & tonic baseline (motivational vigor / effort allocation)',
      bio: 'Encodes reward prediction error (RPE)—firing above baseline when outcomes exceed expectations, remaining flat when fully predicted, and dipping when expected rewards fail to occur. Crucially, dopamine drives motivational "wanting" (incentive salience) and action vigor rather than raw hedonic pleasure ("liking") itself.',
      ai: 'Inspired temporal-difference (TD) learning and actor–critic reinforcement learning, where scalar error signals δ = r + γ·V(s′) − V(s) update value estimates and behavioral policies across sequential decisions.',
      design: 'Human-aligned systems must never equate dopamine-like salience spikes with genuine human benefit. High notification urgency can elevate short-term interaction while lowering calm focus and long-term satisfaction.',
      ref: 'Key literature: Schultz, Dayan & Montague (1997), Science 275:1593–1599; Berridge & Kringelbach (2015), Neuron 86(3):646–664.',
    },
    {
      name: 'Norepinephrine',
      region: 'Locus coeruleus (brainstem noradrenergic hub with ACC/OFC inputs)',
      mode: 'Phasic pulses (task-relevant exploitation) & tonic modes (arousal / disengagement & exploration)',
      bio: 'Under Aston-Jones and Cohen’s adaptive gain theory, phasic LC-NE bursts optimize focused performance (exploitation) when current task utility is high, while elevated tonic activity promotes disengagement and search for alternatives (exploration). Excessive tonic drive degrades precision, producing the inverted-U performance curve.',
      ai: 'Analogous to adaptive neural gain scaling, learning-rate modulation, entropy bonuses, and softmax policy temperature controlling the explore–exploit trade-off across dynamic task environments.',
      design: 'Bio-calibrated interfaces should dampen alert volume and interruption frequency when user arousal or error rates climb, protecting precision during demanding analytical work.',
      ref: 'Key literature: Aston-Jones & Cohen (2005), Annual Review of Neuroscience 28; Yerkes & Dodson (1908).',
    },
    {
      name: 'Serotonin',
      region: 'Dorsal and median raphe nuclei',
      mode: 'Broad tonic & slow modulatory projections across prefrontal cortex, amygdala, and striatum',
      bio: 'Modulates behavioral patience, impulse regulation, aversive processing, and affective homeostasis—supporting deliberation over delayed outcomes, social context, and potential downside risks rather than reflexive short-term action.',
      ai: 'Maps conceptually to multi-timescale credit assignment, temporal discount factor (γ) control, and risk-sensitive regularization that weighs durable downstream value against immediate proxy rewards.',
      design: 'Encourages decision-support architectures that optimize long-horizon outcomes—maintainability, accuracy, lower rework, and sustainable pace—instead of short-term speed bursts that borrow against tomorrow’s focus.',
      ref: 'Key literature: Friston (2010), Nature Reviews Neuroscience 11(2):127–138; Hassabis et al. (2017), Neuron 95(2):245–258.',
    },
    {
      name: 'Acetylcholine',
      region: 'Basal forebrain & pedunculopontine/laterodorsal tegmental nuclei',
      mode: 'Targeted cholinergic modulation across hippocampus and sensory/association cortex',
      bio: 'Sharpens selective attention and sensory signal-to-noise ratio, tracks expected uncertainty, and regulates hippocampal–cortical switching between encoding novel episodic traces and retrieving consolidated schemas.',
      ai: 'Parallels dynamic attention weighting, precision-weighted prediction errors in hierarchical predictive coding, and context-gated complementary learning (when to update fast episodic memory versus rely on slow neocortical priors).',
      design: 'Informs when an AI assistant should surface new evidence versus stay silent—suppressing irrelevant context so human working memory stays anchored on the single decision that matters.',
      ref: 'Key literature: Kumaran, Hassabis & McClelland (2016), Trends in Cognitive Sciences 20(7):512–534; Friston (2010).',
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
    const elRef = neuroWidget.querySelector('[data-neuro-ref]');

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
      if (elRef) elRef.textContent = item.ref;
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
     6. Reusable Category Filter + Search Controller
        Powers both the Scientific Glossary and the Verified Literature Library
     ------------------------------------------------------------------------- */
  function initFilterWidget(config) {
    const root = document.querySelector(config.rootSelector);
    if (!root) return;

    const items = Array.from(root.querySelectorAll(config.itemSelector));
    const filterButtons = Array.from(root.querySelectorAll('.filter-pill'));
    const searchInput = root.querySelector(config.searchSelector);
    const statusText = root.querySelector(config.statusSelector);
    const emptyState = root.querySelector(config.emptySelector);
    const resetButton = root.querySelector(config.resetSelector);

    let activeCategory = 'All';

    function applyFilter() {
      const query = (searchInput && searchInput.value ? searchInput.value : '').trim().toLowerCase();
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
      if (statusText) {
        statusText.textContent = `Showing ${visibleCount} of ${items.length} ${config.unit} in ${catLabel}.`;
      }
      if (emptyState) emptyState.hidden = visibleCount > 0;
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-filter') || 'All';
        filterButtons.forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        applyFilter();
      });
    });

    if (searchInput) searchInput.addEventListener('input', applyFilter);

    if (resetButton) {
      resetButton.addEventListener('click', () => {
        activeCategory = 'All';
        if (searchInput) searchInput.value = '';
        filterButtons.forEach((b) => {
          b.setAttribute('aria-pressed', String((b.getAttribute('data-filter') || '') === 'All'));
        });
        applyFilter();
        if (searchInput) searchInput.focus();
      });
    }

    applyFilter();
  }

  initFilterWidget({
    rootSelector: '[data-glossary-widget]',
    itemSelector: '.glossary-item',
    searchSelector: '#glossary-search',
    statusSelector: '#glossary-status',
    emptySelector: '#glossary-empty',
    resetSelector: '#glossary-reset',
    unit: 'terms',
  });

  initFilterWidget({
    rootSelector: '[data-literature-widget]',
    itemSelector: '.citation-item',
    searchSelector: '#literature-search',
    statusSelector: '#literature-status',
    emptySelector: '#literature-empty',
    resetSelector: '#literature-reset',
    unit: 'verified studies',
  });
})();
