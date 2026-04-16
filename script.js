// ===================================================
//  Smart Agri Network — script.js
// ===================================================

// ---------- STATE ----------
const state = {
  crop: 'Tomato',
  qty: 500,
  location: 'Erode',
  currentStep: 0,
  analysisData: null,
  selectedBuyer: null,
};

// ---------- MARKET DATA ----------
const marketData = {
  Tomato:   { low: 10, suggested: 30, high: 32, demand: 88, level: 'HIGH' },
  Onion:    { low: 8,  suggested: 22, high: 25, demand: 72, level: 'HIGH' },
  Brinjal:  { low: 6,  suggested: 18, high: 20, demand: 55, level: 'MEDIUM' },
  Banana:   { low: 12, suggested: 28, high: 30, demand: 65, level: 'MEDIUM' },
  Chilli:   { low: 20, suggested: 55, high: 60, demand: 80, level: 'HIGH' },
  Spinach:  { low: 5,  suggested: 14, high: 16, demand: 40, level: 'LOW' },
};

const locationDemand = {
  Erode: 'High demand detected in Erode — textile hub needs fresh produce',
  Coimbatore: 'High demand in Coimbatore — metro city, large market',
  Salem: 'Moderate demand in Salem — growing retail market',
  Madurai: 'High demand in Madurai — busy wholesale hub',
  Trichy: 'Moderate demand in Trichy — stable market',
  Tirunelveli: 'Rising demand in Tirunelveli — emerging market',
};

const buyerData = [
  { name: 'Local Retailer',        type: 'Retailer',      emoji: '🏪', dist: 5,  baseOffer: 0 },
  { name: 'FreshMart Wholesale',   type: 'Wholesaler',    emoji: '🏬', dist: 12, baseOffer: 2 },
  { name: 'Metro Cash & Carry',    type: 'Distributor',   emoji: '🏭', dist: 18, baseOffer: 4 },
];

const analysisMessages = [
  { icon: '📡', text: 'Connecting to market data network...' },
  { icon: '📊', text: 'Analysing demand trends in your region...' },
  { icon: '🔍', text: 'Scanning nearby buyer signals...' },
  { icon: '💹', text: 'Calculating optimal price range...' },
  { icon: '✅', text: 'Analysis complete!' },
];

// ---------- SPLASH ----------
function startApp() {
  const splash = document.getElementById('splash');
  splash.classList.add('hide');
  setTimeout(() => {
    splash.style.display = 'none';
    const app = document.getElementById('app');
    app.classList.remove('hidden');
    activateStep(1);
  }, 500);
}

// ---------- STEP NAVIGATION ----------
function goToStep(n) {
  if (n === 2) { runStep2(); return; }
  if (n === 4) { runStep4(); return; }
  if (n === 5) { runStep5(); return; }
  if (n === 6) { runStep6(); return; }
  activateStep(n);
}

function activateStep(n) {
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('step' + n);
  if (target) {
    target.classList.add('active');
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  state.currentStep = n;
  updateDots(n);
}

function updateDots(active) {
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i + 1 === active);
  });
}

// ---------- STEP 1: FORM INTERACTIONS ----------
function selectCrop(btn, crop) {
  document.querySelectorAll('.crop-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.crop = crop;
}

function selectLoc(btn, loc) {
  document.querySelectorAll('.loc-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.location = loc;
}

function changeQty(delta) {
  const val = Math.min(2000, Math.max(100, state.qty + delta));
  state.qty = val;
  document.getElementById('qtyValue').textContent = val;
  document.getElementById('qtySlider').value = val;
}

function updateQty(val) {
  state.qty = parseInt(val);
  document.getElementById('qtyValue').textContent = val;
}

// ---------- STEP 2: AI ANALYSIS ----------
function runStep2() {
  activateStep(2);
  const container = document.getElementById('analysisContainer');
  container.innerHTML = '';
  document.getElementById('analysisResult').classList.add('hidden');
  document.getElementById('step2Next').classList.add('hidden');

  let i = 0;
  function showNext() {
    if (i < analysisMessages.length) {
      const msg = analysisMessages[i];
      const el = document.createElement('div');
      el.className = 'analysis-msg';
      el.style.animationDelay = '0s';
      el.innerHTML = `
        <span class="msg-icon">${msg.icon}</span>
        <span class="msg-text">${msg.text}</span>
        ${i < analysisMessages.length - 1 ? '<span class="msg-dot"></span>' : ''}
      `;
      container.appendChild(el);
      container.scrollTop = container.scrollHeight;
      i++;
      const delay = i === analysisMessages.length ? 400 : 700;
      setTimeout(showNext, delay);
    } else {
      showAnalysisResult();
    }
  }

  setTimeout(showNext, 300);
}

function showAnalysisResult() {
  const data = marketData[state.crop];
  state.analysisData = data;

  document.getElementById('priceRange').textContent = `₹${data.suggested} – ₹${data.high}/kg`;

  const badge = document.getElementById('demandBadge');
  badge.textContent = data.level;
  badge.className = 'demand-badge ' + data.level.toLowerCase();

  document.getElementById('locationTag').innerHTML =
    `📍 ${locationDemand[state.location]}`;

  const result = document.getElementById('analysisResult');
  result.classList.remove('hidden');

  // Animate demand bar
  setTimeout(() => {
    document.getElementById('demandFill').style.width = data.demand + '%';
  }, 200);

  document.getElementById('step2Next').classList.remove('hidden');
}

// ---------- STEP 3: PRICING ----------
// Called when step 3 is activated - auto populate
document.addEventListener('DOMContentLoaded', () => {
  // Step 3 is populated when transitioning
});

function activateStep3() {
  const data = state.analysisData || marketData[state.crop];
  const qty = state.qty;

  document.getElementById('oldPrice').innerHTML = `₹${data.low}<span>/kg</span>`;
  document.getElementById('newPrice').innerHTML = `₹${data.suggested}<span>/kg</span>`;

  const oldIncome = data.low * qty;
  const newIncome = data.suggested * qty;
  const extra = newIncome - oldIncome;
  const pct = Math.round(((newIncome - oldIncome) / oldIncome) * 100);

  document.getElementById('oldIncome').textContent = `₹${oldIncome.toLocaleString()}`;
  document.getElementById('newIncome').textContent = `₹${newIncome.toLocaleString()}`;
  document.getElementById('extraIncome').textContent = `+₹${extra.toLocaleString()} more!`;
  document.getElementById('incomeBadge').textContent = `+${pct}% Income`;
}

// Override goToStep for step 3
const _goToStep = goToStep;
function goToStep(n) {
  if (n === 3) {
    activateStep(3);
    setTimeout(activateStep3, 100);
    return;
  }
  if (n === 2) { runStep2(); return; }
  if (n === 4) { runStep4(); return; }
  if (n === 5) { runStep5(); return; }
  if (n === 6) { runStep6(); return; }
  activateStep(n);
}

// ---------- STEP 4: AGGREGATION ----------
function runStep4() {
  activateStep(4);

  const peers = [
    { name: 'Ramu', qty: 800 },
    { name: 'Selvam', qty: 1200 },
    { name: 'Priya', qty: 600 },
    { name: 'Arun', qty: 1500 },
    { name: 'Meena', qty: 1400 },
  ];

  document.getElementById('yourQtyBadge').textContent = state.qty + ' kg';
  document.getElementById('yourQtyAgg').textContent = state.qty + ' kg';
  document.getElementById('totalQty').textContent = (state.qty + 5500).toLocaleString() + ' kg';

  const linesContainer = document.getElementById('aggLines');
  linesContainer.innerHTML = '';

  peers.forEach((peer, idx) => {
    const el = document.createElement('div');
    el.className = 'agg-peer';
    el.style.animationDelay = (idx * 0.15 + 0.3) + 's';
    el.innerHTML = `
      <div class="peer-avatar">👨‍🌾</div>
      <small>${peer.name}</small>
      <span>${peer.qty} kg</span>
    `;
    linesContainer.appendChild(el);

    setTimeout(() => {
      el.classList.add('joined');
    }, (idx + 1) * 400 + 200);
  });
}

// ---------- STEP 5: BUYERS ----------
function runStep5() {
  activateStep(5);

  const data = state.analysisData || marketData[state.crop];
  const list = document.getElementById('buyersList');
  list.innerHTML = '';
  document.getElementById('bestOfferCard').classList.add('hidden');
  document.getElementById('step5Next')?.classList.add('hidden');

  const offers = buyerData.map((b, i) => ({
    ...b,
    offer: data.suggested - 2 + b.baseOffer,
  }));

  const maxOffer = Math.max(...offers.map(o => o.offer));

  offers.forEach((buyer, i) => {
    const card = document.createElement('div');
    card.className = 'buyer-card';
    card.id = 'buyerCard' + i;
    card.innerHTML = `
      <span class="buyer-emoji">${buyer.emoji}</span>
      <div class="buyer-info">
        <strong>${buyer.name}</strong>
        <span>${buyer.type} · ${buyer.dist} km away</span>
      </div>
      <div>
        <div class="buyer-price" id="buyerPrice${i}">₹??</div>
        <div class="buyer-tag" id="buyerTag${i}"></div>
      </div>
    `;
    list.appendChild(card);

    // Reveal card
    setTimeout(() => {
      card.classList.add('visible');
    }, i * 500 + 200);

    // Show offer after card appears
    setTimeout(() => {
      document.getElementById('buyerPrice' + i).textContent = `₹${buyer.offer}/kg`;
    }, i * 500 + 600);

    // Highlight winner
    setTimeout(() => {
      if (buyer.offer === maxOffer) {
        card.classList.add('winning');
        document.getElementById('buyerTag' + i).textContent = '🏆 Best';
        document.getElementById('buyerTag' + i).classList.add('best');
        state.selectedBuyer = buyer;
      } else {
        document.getElementById('buyerTag' + i).textContent = buyer.type;
      }
    }, offers.length * 500 + 400);
  });

  // Show best offer summary
  setTimeout(() => {
    if (state.selectedBuyer) {
      const best = state.selectedBuyer;
      document.getElementById('bestBuyer').textContent = best.name;
      document.getElementById('bestPrice').textContent = `₹${best.offer}/kg`;
      document.getElementById('bestDistance').textContent = `📍 ${best.dist} km away`;
      document.getElementById('bestOfferCard').classList.remove('hidden');
      document.getElementById('step5Next').classList.remove('hidden');
    }
  }, offers.length * 500 + 1000);
}

// ---------- STEP 6: DELIVERY + FINAL ----------
function runStep6() {
  activateStep(6);

  document.getElementById('farmLocation').textContent = `Your Farm, ${state.location}`;
  document.getElementById('buyerWarehouse').textContent =
    state.selectedBuyer ? `${state.selectedBuyer.name} Warehouse` : 'Buyer Warehouse';
  document.getElementById('routeDistance').textContent =
    state.selectedBuyer ? `${state.selectedBuyer.dist} km` : '20 km';

  // Final summary
  document.getElementById('finalCrop').textContent = state.crop;
  document.getElementById('finalQty').textContent = state.qty + ' kg';

  const data = state.analysisData || marketData[state.crop];
  const finalPricePerKg = state.selectedBuyer ? state.selectedBuyer.offer : data.high;
  const totalEarning = finalPricePerKg * state.qty;

  document.getElementById('finalPrice').textContent = `₹${finalPricePerKg}/kg`;
  document.getElementById('finalEarning').textContent = `₹${totalEarning.toLocaleString()}`;
}

// ---------- RESET ----------
function resetApp() {
  state.crop = 'Tomato';
  state.qty = 500;
  state.location = 'Erode';
  state.analysisData = null;
  state.selectedBuyer = null;

  // Reset UI
  document.getElementById('qtyValue').textContent = '500';
  document.getElementById('qtySlider').value = 500;
  document.querySelectorAll('.crop-btn').forEach((b, i) => b.classList.toggle('active', i === 0));
  document.querySelectorAll('.loc-btn').forEach((b, i) => b.classList.toggle('active', i === 0));

  activateStep(1);
}

// ---------- SHARE ----------
function shareResult() {
  const data = state.analysisData || marketData[state.crop];
  const finalPrice = state.selectedBuyer ? state.selectedBuyer.offer : data.high;
  const total = finalPrice * state.qty;
  const text = `I just sold ${state.qty}kg of ${state.crop} at ₹${finalPrice}/kg = ₹${total.toLocaleString()} using Smart Agri Network! 🌾`;

  if (navigator.share) {
    navigator.share({ title: 'Smart Agri Network', text });
  } else {
    navigator.clipboard?.writeText(text);
    showToast('Result copied to clipboard! 📋');
  }
}

// ---------- TOAST ----------
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ---------- INIT ----------
// The app starts from the splash screen