/* The new year's things come first from the week before Christmas until the second of January.
 * The rest of the year they're for any party, and they come after the ones with a name. */
(() => {
  const day = new Date(), month = day.getMonth(), date = day.getDate();
  if ((month === 11 && date > 19) || (month === 0 && date < 3)) return;
  document.getElementById('h-party').textContent = 'for a party';
  document.getElementById('why').before(document.getElementById('party'));
})();
