(function () {
  function initOtherCountryInputs() {
    const selects = document.querySelectorAll('select');
    selects.forEach((select) => {
      const hasOther = Array.from(select.options).some((opt) => opt.value === 'Other');
      if (!hasOther || select.dataset.otherBound === 'true') return;
      select.dataset.otherBound = 'true';

      const wrap = select.closest('.phone-combo, .phone-input-group') || select.parentElement;
      if (!wrap) return;

      const customInput = document.createElement('input');
      customInput.type = 'text';
      customInput.name = 'Custom Country Code';
      customInput.className = 'custom-cc-input';
      customInput.placeholder = 'Exact Country Code (e.g. +60) *';
      customInput.setAttribute('aria-label', 'Exact Country Code');
      customInput.maxLength = 12;
      customInput.style.cssText = [
        'display: none',
        'width: 100%',
        'margin-top: 0.5rem',
        'padding: 0.78rem 1rem',
        'border: 1.5px solid #f59e0b',
        'border-radius: 10px',
        'font-size: 0.9rem',
        'font-family: Inter, sans-serif',
        'color: #0f172a',
        'background: #fffbeb',
        'outline: none',
        'box-sizing: border-box',
        'grid-column: 1 / -1',
        'flex-basis: 100%'
      ].join(';');

      // Allow flex containers to wrap cleanly onto a second row when Other is shown
      const computedDisplay = window.getComputedStyle(wrap).display;
      if (computedDisplay === 'flex') {
        wrap.style.flexWrap = 'wrap';
      }

      wrap.appendChild(customInput);

      function syncVisibility() {
        const isOther = select.value === 'Other';
        customInput.style.display = isOther ? 'block' : 'none';
        customInput.required = isOther;
        customInput.disabled = !isOther;
        if (isOther) {
          customInput.focus();
        } else {
          customInput.value = '';
        }
      }

      select.addEventListener('change', syncVisibility);
      syncVisibility();

      const form = select.closest('form');
      if (form && !form.dataset.otherSubmitBound) {
        form.dataset.otherSubmitBound = 'true';
        form.addEventListener('submit', (e) => {
          form.querySelectorAll('.custom-cc-input').forEach((inp) => {
            if (!inp.disabled) {
              const trimmed = inp.value.trim();
              if (!trimmed) {
                e.preventDefault();
                inp.focus();
                inp.reportValidity();
              } else {
                inp.value = trimmed;
              }
            }
          });
        });
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOtherCountryInputs);
  } else {
    initOtherCountryInputs();
  }
})();
