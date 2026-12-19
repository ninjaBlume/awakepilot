/* Keep cached pricing pages consistent with the single worldwide Pro price. */
(() => {
  'use strict';
  const card = document.querySelector('[data-location-price]');
  if (!card) return;
  const amount = card.querySelector('[data-price-amount]');
  const unit = card.querySelector('[data-price-unit]');
  const status = card.querySelector('[data-price-status]');
  amount.textContent = '$29.99 USD';
  amount.hidden = unit.hidden = false;
  if (status) status.hidden = true;
  card.setAttribute('aria-busy', 'false');
})();
