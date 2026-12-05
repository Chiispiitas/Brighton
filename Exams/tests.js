(() => {
  const levelMenu = document.getElementById('levelMenu');
  const unitMenu = document.getElementById('unitMenu');
  const levelButtons = Array.from(document.querySelectorAll('.test-level-button'));
  const unitTestGrid = document.getElementById('unitTestGrid');
  const backToLevels = document.getElementById('backToLevels');
  const selectedLevelLabel = document.getElementById('selectedLevelLabel');
  const toast = document.getElementById('testToast');
  const config = window.BRIGHTON_SITE_CONFIG || {};
  const tests = Array.isArray(config.FALLBACK_TESTS) ? config.FALLBACK_TESTS : [];
  const PUBLIC_EXAMS_BASE_URL = "https://exams.bebrighton.net/Exams/";

  let activeLevelButton = null;

  function openLevel(levelButton) {
    const level = String(levelButton.dataset.level || '').trim();
    if (!level) return;

    activeLevelButton = levelButton;
    levelMenu.hidden = true;
    unitMenu.hidden = false;

    selectedLevelLabel.textContent = `${level} Tests`;
    renderUnitCards(level);
    backToLevels.focus({ preventScroll: true });
  }

  function closeLevel() {
    unitMenu.hidden = true;
    levelMenu.hidden = false;
    if (activeLevelButton) activeLevelButton.focus({ preventScroll: true });
  }

  function originalTests(level) {
    return tests.filter(test => test.level === level && test.isActive !== false && !variationParent(test));
  }

  function renderUnitCards(level) {
    const available = originalTests(level);
    if (!available.length) {
      unitTestGrid.innerHTML = `<p class="assessment-empty">No ${escapeHtml(level)} unit tests yet.</p>`;
      return;
    }

    unitTestGrid.innerHTML = available.map((test) => {
      const url = escapeAttr(resolveTestUrl(test));
      const results = `test-results.html?testId=${encodeURIComponent(test.testId || '')}`;
      return `
        <article class="assessment-row">
          <div>
            <h3>Units ${escapeHtml(displayUnits(test.unitRange))}</h3>
            <p class="assessment-meta">${Number(test.totalQuestions || 0)} questions · ${Number(test.maxScore || 0)} points</p>
          </div>
          <div class="assessment-actions">
            <a class="primary-btn" href="${url}" target="_blank" rel="noopener">Open test</a>
            <button class="secondary-btn" type="button" data-copy-student-link="${url}">Copy link</button>
            <a class="secondary-btn" href="${escapeAttr(results)}">Results</a>
          </div>
          ${renderVariations(test)}
        </article>
      `;
    }).join('');

    bindCardActions();
  }

  function bindCardActions() {
    document.querySelectorAll('[data-copy-student-link]').forEach((button) => {
      button.addEventListener('click', async () => {
        const url = button.getAttribute('data-copy-student-link') || '';
        if (!url || url === '#') {
          showToast('Student link is not configured');
          return;
        }

        try {
          await navigator.clipboard.writeText(url);
          showToast('Student link copied');
        } catch {
          if (copyWithFallback(url)) showToast('Student link copied');
          else window.prompt('Copy this student link:', url);
        }
      });
    });
  }

  function variationParent(test) {
    if (test.parentTestId) return test.parentTestId;
    const id = String(test.testId || '');
    return /-variation-\d+$/.test(id) ? id.replace(/-variation-\d+$/, '') : '';
  }

  function renderVariations(original) {
    const variations = tests.filter((test) => test.isActive !== false && variationParent(test) === original.testId);
    if (!variations.length) return '';
    return `<div class="unit-test-variations" aria-label="Test variations">${variations.map((test) => {
      const url = escapeAttr(resolveTestUrl(test));
      const number = String(test.testId).match(/-variation-(\d+)$/)?.[1];
      const label = test.variationLabel || (number ? `Variation ${String.fromCharCode(65 + Number(number))}` : test.title);
      return `<div class="unit-test-variation">
        <a class="secondary-btn" href="${url}" target="_blank" rel="noopener">${escapeHtml(label)}</a>
        <button class="secondary-btn" type="button" data-copy-student-link="${url}" aria-label="Copy ${escapeAttr(label)} student link">Copy link</button>
      </div>`;
    }).join('')}</div>`;
  }

  function resolveTestUrl(test) {
    const target = String(test.shareUrl || test.iframeUrl || test.relativeUrl || '').trim();
    if (!target) return '#';

    try {
      const url = new URL(target, PUBLIC_EXAMS_BASE_URL);
      let path = url.pathname.replace(/^\/Brighton(?=\/|$)/, '');
      if (!/^\/Exams(?:\/|$)/i.test(path)) {
        path = new URL(target, PUBLIC_EXAMS_BASE_URL).pathname;
      }
      const origin = new URL(PUBLIC_EXAMS_BASE_URL).origin;
      return `${origin}${path}${url.search}${url.hash}`;
    } catch {
      return target;
    }
  }

  function copyWithFallback(text) {
    try {
      const input = document.createElement('textarea');
      input.value = text;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      const success = document.execCommand('copy');
      input.remove();
      return success;
    } catch {
      return false;
    }
  }

  function displayUnits(value) {
    return String(value || '').replace('-', '–');
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>\"]/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;'
    }[char]));
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/'/g, '&#39;');
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('show'), 1800);
  }

  levelButtons.forEach((button) => {
    const count = originalTests(button.dataset.level).length;
    button.classList.toggle('is-unavailable', count === 0);
    button.querySelector('small').textContent = count ? `${count} test${count === 1 ? '' : 's'}` : 'No tests yet';
    button.addEventListener('click', () => openLevel(button));
  });
  backToLevels.addEventListener('click', closeLevel);
})();
