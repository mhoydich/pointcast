// The link carries three 8-bit masks. Step one is the low bit in each row.
const roll = document.querySelector('#roll');
const play = document.querySelector('#play-score');
const reset = document.querySelector('#reset');
const initial = [0xb5, 0x11, 0x55];
const masks = initial.slice();
const labels = ['Melody', 'Bass', 'Drums'];
const colors = ['#ff875f', '#f9db70', '#b7dfac'];
const steps = [];

function render() {
  for (const {button, row, step} of steps) {
    button.setAttribute('aria-pressed', Boolean(masks[row] & (1 << step)));
  }
  const bits = masks.map(value => value.toString(16).padStart(2, '0')).join('');
  play.hash = bits + '-96-0-2';
  document.querySelector('#hint').textContent = masks.some(Boolean)
    ? 'Edit a step here, then open the loop and press Play to hear it.'
    : 'All steps are silent. Add a note or reset the loop.';
}
labels.forEach((label, row) => {
  const name = document.createElement('span');
  name.textContent = label;
  roll.append(name);
  for (let step = 0; step < 8; step++) {
    const button = document.createElement('button');
    button.type = 'button';
    button.style.setProperty('--fill', colors[row]);
    button.setAttribute('aria-label', label + ', step ' + (step + 1));
    button.addEventListener('click', () => {
      masks[row] ^= 1 << step;
      render();
    });
    steps.push({button, row, step});
    roll.append(button);
  }
});
reset.addEventListener('click', () => {
  masks.splice(0, 3, ...initial);
  render();
});
render();
roll.hidden = reset.hidden = false;
