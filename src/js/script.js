'use strict';

/**
 * Sol & Ember Intensity Visualizer
 * --------------------------------
 * Self-contained vanilla JavaScript module.
 * Edit the INTENSITY_TIERS array to adjust temperatures, copy, colors, and labels.
 */
const INTENSITY_TIERS = [
  {
    name: 'Restorative',
    heatRange: '75°F – 82°F',
    lighting: 'Soft blue-green glow',
    demand: 'Low impact',
    title: 'Breath-led recovery',
    description: 'A calming room profile designed for deep stretching, slower transitions, nervous-system reset, and gentle mobility work.',
    energy: 32,
    roomTone: 'Cool clarity',
    rhythm: 'Slow holds',
    bestFor: 'Recovery days',
    colors: {
      bgStart: '#dff8f1',
      bgMid: '#b6e4e4',
      bgEnd: '#183d49',
      accent: '#2f8f83',
      accentDeep: '#0d5f64',
      orbA: '#86efe0',
      orbB: '#2f8f83',
      orbC: '#0d5f64'
    },
    icon: 'breath'
  },
  {
    name: 'Flow',
    heatRange: '88°F – 96°F',
    lighting: 'Amber candle wash',
    demand: 'Moderate build',
    title: 'Fluid strength and control',
    description: 'A balanced heat profile with intentional sequencing, steady movement, core activation, and warm barre-inspired endurance.',
    energy: 64,
    roomTone: 'Golden warmth',
    rhythm: 'Continuous flow',
    bestFor: 'Momentum days',
    colors: {
      bgStart: '#fff0cd',
      bgMid: '#f7b96a',
      bgEnd: '#8a3d1f',
      accent: '#d9822b',
      accentDeep: '#9f4f18',
      orbA: '#ffd88a',
      orbB: '#e88c2e',
      orbC: '#9f4f18'
    },
    icon: 'movement'
  },
  {
    name: 'Inferno',
    heatRange: '98°F – 105°F',
    lighting: 'Deep ember red',
    demand: 'High intensity',
    title: 'Full-body fire and stamina',
    description: 'A high-heat, high-focus class built for sweat, stamina, powerful transitions, and a strong athletic finish.',
    energy: 96,
    roomTone: 'Ember charge',
    rhythm: 'Power pulses',
    bestFor: 'Challenge days',
    colors: {
      bgStart: '#ffe1cb',
      bgMid: '#ef7447',
      bgEnd: '#4b1012',
      accent: '#e64f2f',
      accentDeep: '#9b171c',
      orbA: '#ffb05f',
      orbB: '#f04c2e',
      orbC: '#7c1118'
    },
    icon: 'fire'
  }
];

const icons = {
  breath: `
    <svg viewBox="0 0 128 128" role="img" aria-label="Breath icon">
      <path fill="currentColor" d="M66.8 26.7c14.8-10.4 35.9-4 43.7 13.3 9 20-6.1 41.8-27 41.8H40.6c-13.1 0-23.6-10.2-23.6-22.9 0-12.1 9.6-22.2 22-22.9 5.2-11.7 17.6-17.8 27.8-9.3Zm-26.2 64h53.9a5.4 5.4 0 1 1 0 10.8H40.6a5.4 5.4 0 0 1 0-10.8Zm7.6 18.8h31.5a4.8 4.8 0 0 1 0 9.6H48.2a4.8 4.8 0 0 1 0-9.6Z"/>
    </svg>`,
  movement: `
    <svg viewBox="0 0 128 128" role="img" aria-label="Movement icon">
      <path fill="currentColor" d="M65.1 12.7a13.6 13.6 0 1 1 0 27.2 13.6 13.6 0 0 1 0-27.2Zm-20.9 36 20.3-5.4c4.5-1.2 9.3.4 12.2 4l10 12.8 18.7 8.2a6.4 6.4 0 0 1-5.1 11.8L80.1 71.3a9.4 9.4 0 0 1-3.5-2.7l-4-5.1-7.8 20.4 16.4 15.5c2.9 2.8 3.2 7.3.7 10.4l-9.8 12.1a6.6 6.6 0 0 1-10.3-8.3l6.2-7.7-18.3-17.3a10 10 0 0 1-2.4-10.8l5.9-15.6-8.2 2.2-11.9 13.3a6.4 6.4 0 0 1-9.6-8.5l13.1-14.8a9.6 9.6 0 0 1 4.7-2.9Z"/>
    </svg>`,
  fire: `
    <svg viewBox="0 0 128 128" role="img" aria-label="Fire icon">
      <path fill="currentColor" d="M70 8.6c3.8 18.8 20.5 26.6 29.8 40.1 8.6 12.4 10.2 27.8 3.2 42.7-7.2 15.3-22.1 24.7-39.1 24.7-17.4 0-31.8-8.9-38.5-23.7-7.6-16.8-2.4-34.2 11.1-47.9 1.1 11.6 7.4 17.2 13.8 19.6-4.1-21.8 3-39.1 19.7-55.5Zm-7 88.7c9.2 0 16-6.4 16-15.2 0-6.7-3.6-11.8-8.1-16.7-2.7-2.9-5.2-6.2-6.7-10.4-8.1 8.1-15.1 16.7-15.1 27.1 0 8.8 6.9 15.2 13.9 15.2Z"/>
    </svg>`
};

const root = document.documentElement;
const range = document.querySelector('#intensityRange');
const tabs = [...document.querySelectorAll('.tier-tab')];
const iconMount = document.querySelector('#iconMount');

const fields = {
  tierName: document.querySelector('#tierName'),
  heatRange: document.querySelector('#heatRange'),
  lighting: document.querySelector('#lightingLevel'),
  demand: document.querySelector('#demandLevel'),
  focusTitle: document.querySelector('#focusTitle'),
  focusDescription: document.querySelector('#focusDescription'),
  energyPercent: document.querySelector('#energyPercent'),
  roomTone: document.querySelector('#roomTone'),
  rhythm: document.querySelector('#rhythm'),
  bestFor: document.querySelector('#bestFor')
};

function setCssTheme(colors, tierIndex, energy) {
  root.style.setProperty('--bg-start', colors.bgStart);
  root.style.setProperty('--bg-mid', colors.bgMid);
  root.style.setProperty('--bg-end', colors.bgEnd);
  root.style.setProperty('--accent', colors.accent);
  root.style.setProperty('--accent-deep', colors.accentDeep);
  root.style.setProperty('--orb-a', colors.orbA);
  root.style.setProperty('--orb-b', colors.orbB);
  root.style.setProperty('--orb-c', colors.orbC);
  root.style.setProperty('--indicator-x', `${tierIndex * 100}%`);
  root.style.setProperty('--meter-width', `${energy}%`);
}

function updateTabs(activeIndex) {
  tabs.forEach((tab, index) => {
    const isActive = index === activeIndex;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-pressed', String(isActive));
  });
}

function renderTier(index) {
  const safeIndex = Math.max(0, Math.min(INTENSITY_TIERS.length - 1, Number(index)));
  const tier = INTENSITY_TIERS[safeIndex];

  fields.tierName.textContent = tier.name;
  fields.heatRange.textContent = tier.heatRange;
  fields.lighting.textContent = tier.lighting;
  fields.demand.textContent = tier.demand;
  fields.focusTitle.textContent = tier.title;
  fields.focusDescription.textContent = tier.description;
  fields.energyPercent.textContent = `${tier.energy}%`;
  fields.roomTone.textContent = tier.roomTone;
  fields.rhythm.textContent = tier.rhythm;
  fields.bestFor.textContent = tier.bestFor;

  iconMount.innerHTML = icons[tier.icon];
  iconMount.style.transform = `rotate(${safeIndex * 4 - 4}deg) scale(${1 + safeIndex * 0.06})`;

  range.value = String(safeIndex);
  setCssTheme(tier.colors, safeIndex, tier.energy);
  updateTabs(safeIndex);
}

function bindEvents() {
  range.addEventListener('input', (event) => renderTier(event.target.value));
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => renderTier(tab.dataset.tier));
  });
}

bindEvents();
renderTier(0);
