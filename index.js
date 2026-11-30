
const currentInput = document.querySelector('#current');
const pendingInput = document.querySelector('#pending');

const formatPoints = value =>
  Math.floor(value).toLocaleString('en-GB');

function updateCalculator() {
  const current = Math.max(0, Math.floor(Number(currentInput.value) || 0));
  const pending = Math.max(0, Math.floor(Number(pendingInput.value) || 0));

  const total = current + pending;

  document.querySelector('#total').textContent =
    formatPoints(total) + ' points';

  document.querySelector('#currentSummary').textContent =
    formatPoints(current);

  document.querySelector('#pendingSummary').textContent =
    '+' + formatPoints(pending);

  document.querySelector('#cash').textContent =
    new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP'
    }).format(total / 200);
}

[currentInput, pendingInput].forEach(input => {
  input.addEventListener('input', updateCalculator);
});

document.querySelector('#reset').addEventListener('click', () => {
  currentInput.value = 0;
  pendingInput.value = 0;
  updateCalculator();
});

document.querySelector('#copy').addEventListener('click', async () => {
  const total =
    Math.max(0, Number(currentInput.value) || 0) +
    Math.max(0, Number(pendingInput.value) || 0);

  try {
    await navigator.clipboard.writeText(
      `Future Nectar balance: ${total.toLocaleString('en-GB')} points`
    );

    document.querySelector('#copy').textContent = 'Copied!';
  } catch {
    document.querySelector('#copy').textContent = 'Copy unavailable';
  }
});

updateCalculator();
