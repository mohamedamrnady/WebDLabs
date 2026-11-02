(() => {
  const keys = document.getElementById('keys');
  const resultEl = document.getElementById('result');
  const exprEl = document.getElementById('expression');
  const symbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };
  const MAX_LENGTH = 12;

  let current = '0';
  let previous = null;
  let operator = null;
  let overwrite = false;

  function show() {
    resultEl.textContent = current;
    exprEl.textContent = previous !== null && operator ? `${previous} ${symbols[operator]}` : '';
  }

  function fit(value) {
    const str = String(value);
    if (str.length <= MAX_LENGTH) return str;
    if (!str.includes('.')) return str;

    const whole = String(Math.trunc(value)).length;
    const decimals = Math.max(0, MAX_LENGTH - whole - 1);
    return String(Number(value.toFixed(decimals)));
  }

  function digit(d) {
    if (overwrite) current = d;
    else if (current === '0') current = d;
    else if (current.length < MAX_LENGTH) current += d;
    overwrite = false;
  }

  function decimal() {
    if (overwrite) {
      current = '0.';
      overwrite = false;
    } else if (!current.includes('.') && current.length < MAX_LENGTH) {
      current += '.';
    }
  }

  function percent() {
    current = fit(Number(current) / 100);
    overwrite = true;
  }

  function backspace() {
    current = overwrite || current.length === 1 ? '0' : current.slice(0, -1);
    overwrite = false;
  }

  function clear() {
    current = '0';
    previous = null;
    operator = null;
    overwrite = false;
  }

  function calculate() {
    const a = Number(previous);
    const b = Number(current);
    if (operator === '+') return a + b;
    if (operator === '-') return a - b;
    if (operator === '*') return a * b;
    return a / b;
  }

  function choose(op) {
    if (operator && overwrite) {
      operator = op;
      return;
    }
    if (previous !== null && operator) current = fit(calculate());
    previous = current;
    operator = op;
    overwrite = true;
  }

  function equals() {
    if (previous === null || !operator) return;
    current = fit(calculate());
    previous = null;
    operator = null;
    overwrite = true;
  }

  function press(action, value) {
    if (action === 'digit') digit(value);
    else if (action === 'decimal') decimal();
    else if (action === 'operator') choose(value);
    else if (action === 'equals') equals();
    else if (action === 'clear') clear();
    else if (action === 'backspace') backspace();
    else if (action === 'percent') percent();
    show();
  }

  keys.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (btn) press(btn.dataset.action, btn.dataset.value);
  });

  document.addEventListener('keydown', (e) => {
    const k = e.key;

    if (/^\d$/.test(k)) press('digit', k);
    else if (k === '.' || k === ',') press('decimal');
    else if (symbols[k]) press('operator', k);
    else if (k === 'Enter' || k === '=') press('equals');
    else if (k === 'Backspace') press('backspace');
    else if (k === 'Escape' || k === 'Delete') press('clear');
    else if (k === '%') press('percent');
    else return;

    e.preventDefault();
  });

  show();
})();
