/* Authored events are displayed as data; no requests, code, or postMessages execute. */
(() => {
  function init(container = document) {
    const roots = [...container.querySelectorAll('[data-gm-steps]')];
    if (container.matches?.('[data-gm-steps]')) roots.unshift(container);
    roots.forEach(root => {
      if (root.dataset.enhanced) return;
      const model = JSON.parse(root.querySelector('.gm-steps__model').textContent);
      const steps = model.steps;
      let current = 0;
      const groups = [...root.querySelectorAll('.gm-steps__log-group')];
      const media = [...root.querySelectorAll('.gm-steps__image-group')];
      const actors = new Map((model.actors || []).map(a => [a.id, a]));
      const contexts = new Map((model.contexts || []).map(c => [c.id, c]));
      const categories = new Map((model.categories || []).map(c => [c.id, c]));
      const previous = root.querySelector('[data-action="previous"]');
      const next = root.querySelector('[data-action="next"]');
      const progress = root.querySelector('.gm-steps__progress');
      const interaction = root.querySelector('.gm-steps__interaction');
      const actorNodes = [...root.querySelectorAll('.gm-steps__actor')];
      const inspectButtons = [...root.querySelectorAll('.gm-steps__inspect')];
      const actorLabel = id => actors.get(id)?.label || id;
      const originActor = value => {
        if (!value) return '';
        try {
          const origin = new URL(value, 'https://relative.invalid').origin;
          return [...actors.values()].find(a => a.origin && new URL(a.origin).origin === origin)?.id || '';
        } catch { return ''; }
      };
      function contextLabel(key) {
        const context = contexts.get(key);
        if (!context) return ({iframe: 'iframe (embedded document)', 'top-level': 'top-level document', popup: 'popup window', worker: 'worker', server: 'server'})[key] || key;
        const parents = [];
        let c = contexts.get(context.parent);
        while (c) { parents.push(c.label); c = contexts.get(c.parent); }
        return `${context.label} (${context.type}${parents.length ? ` inside ${parents.join(' inside ')}` : ''})`;
      }
      function highlight(step, entry) {
        if (!interaction) return;
        const e = entry || {};
        let sender = e.actor || step.actor || '';
        let target = e.target || step.target || '';
        let browser = '';
        if (e.type === 'network') target = e.target || originActor(e.url) || step.target || '';
        if (e.type === 'browser') {
          browser = e.actor || contexts.get(e.context || step.context)?.browser || [...actors.values()].find(a => a.type === 'browser')?.id || '';
          sender = browser;
          target = e.target || (actors.has(e.to) ? e.to : '') || originActor(e.origin || e.to) || step.target || '';
        }
        const context = e.context || step.context || '';
        browser ||= contexts.get(context)?.browser || '';
        actorNodes.forEach(el => {
          const roles = [];
          if (el.dataset.actorId === sender) roles.push('sender');
          if (el.dataset.actorId === target) roles.push('target');
          if (el.dataset.actorId === browser) roles.push('browser');
          el.dataset.role = roles.join(' ');
          el.setAttribute('aria-current', roles.length ? 'true' : 'false');
          el.querySelector('.gm-steps__actor-role').textContent = roles.length ? ` — ${roles.join(', ')}` : '';
        });
        root.querySelectorAll('[data-context-id]').forEach(el => {
          el.dataset.current = String(el.dataset.contextId === context);
          el.dataset.role = [el.dataset.contextId === e.from_context ? 'source' : '', el.dataset.contextId === e.to_context ? 'recipient' : ''].filter(Boolean).join(' ');
          el.setAttribute('aria-current', el.dataset.current);
        });
        interaction.textContent = `${actorLabel(sender) || 'Unspecified sender'} → ${actorLabel(target) || 'Unspecified target'}${context ? ` · ${contextLabel(context)}` : ''}${e.origin ? ` · Affected origin: ${e.origin}` : ''}${e.from ? ` · From: ${actorLabel(e.from)}; to: ${actorLabel(e.to)}` : ''}${e.from_context ? ` · Source context: ${contextLabel(e.from_context)}; recipient context: ${contextLabel(e.to_context)}` : ''}`;
        root.dataset.context = context;
      }
      function show(index) {
        current = Math.max(0, Math.min(steps.length - 1, index));
        const step = steps[current];
        groups.forEach((group, i) => {
          group.hidden = i > current;
          group.dataset.current = String(i === current);
          if (i === current) group.setAttribute('aria-current', 'step');
          else group.removeAttribute('aria-current');
        });
        let hasImages = false;
        media.forEach((group, i) => {
          group.hidden = i !== current || !step.images?.length;
          if (!group.hidden) hasImages = true;
        });
        root.querySelector('.gm-steps__media').hidden = !hasImages;
        root.querySelector('.gm-steps__layout').dataset.hasImages = String(hasImages);
        previous.disabled = current === 0;
        next.disabled = current === steps.length - 1;
        progress.replaceChildren();
        const count = document.createElement('span');
        count.className = 'gm-steps__progress-count';
        count.textContent = `Step ${current + 1} of ${steps.length}`;
        const title = document.createElement('span');
        title.className = 'gm-steps__sr-only';
        title.textContent = `: ${step.title}`;
        progress.append(count, title);
        root.querySelector('.gm-steps__current-title').textContent = step.title;
        const description = root.querySelector('.gm-steps__current-description');
        description.textContent = step.description || '';
        description.hidden = !step.description;
        root.querySelector('.gm-steps__log-count').textContent = `(${steps.slice(0, current + 1).reduce((count, s) => count + (s.entries?.length || 0), 0)} events)`;
        const category = categories.get(step.category);
        const categoryNode = root.querySelector('.gm-steps__current-category');
        categoryNode.hidden = !category;
        categoryNode.textContent = category ? category.label : '';
        root.dataset.category = step.category || '';
        root.dataset.context = step.context || '';
        root.dataset.currentStep = step.key;
        root.dataset.currentIndex = String(current);
        inspectButtons.forEach(button => { button.setAttribute('aria-pressed', 'false'); });
        highlight(step);
        root.dispatchEvent(new CustomEvent('gm-steps:change', {bubbles: true, detail: {index: current, total: steps.length, key: step.key}}));
      }
      const logsRegion = root.querySelector('.gm-steps__logs');
      logsRegion.addEventListener('keydown', event => {
        if (event.target !== logsRegion || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const index = {ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: steps.length - 1}[event.key];
        if (index === undefined) return;
        event.preventDefault();
        show(index);
      });
      root.querySelector('.gm-steps__keyboard-help').hidden = false;
      previous.addEventListener('click', () => show(current - 1));
      next.addEventListener('click', () => show(current + 1));
      inspectButtons.forEach(button => {
        button.hidden = !actors.size;
        button.addEventListener('click', () => {
          const group = button.closest('.gm-steps__log-group');
          const step = steps.find(s => s.key === group.dataset.step);
          const entry = step.entries[Number(button.closest('[data-entry-index]').dataset.entryIndex)];
          const turnOff = button.getAttribute('aria-pressed') === 'true';
          inspectButtons.forEach(b => b.setAttribute('aria-pressed', 'false'));
          button.setAttribute('aria-pressed', String(!turnOff));
          if (!turnOff) root.querySelector('.gm-steps__actors').open = true;
          highlight(turnOff ? steps[current] : step, turnOff ? null : entry);
        });
      });
      root.dataset.enhanced = 'true';
      root.querySelector('.gm-steps__controls').hidden = false;
      root.querySelector('.gm-steps__current').hidden = false;
      root.querySelector('.gm-steps__log-label').hidden = false;
      show(0);
    });
  }
  globalThis.GoldmarkSteps = {init};
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init());
  else init();
})();
