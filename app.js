/* app.js — views, marketplace, weather, disease screening, analytics, finance */

let pendingLeafImage = null;
let pendingCropPhoto = "";
let pendingEquipPhoto = "";
let weatherLoading = false;

/* ---------------- helpers ---------------- */
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 3400);
}
function openModal(title, body, foot) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = body;
  document.getElementById("modalFoot").innerHTML = foot || "";
  document.getElementById("modalOverlay").classList.add("open");
}
function closeModal() { document.getElementById("modalOverlay").classList.remove("open"); }
function fetchJSON(url, ms = 8000) {
  const c = new AbortController();
  const id = setTimeout(() => c.abort(), ms);
  return fetch(url, { signal: c.signal })
    .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .finally(() => clearTimeout(id));
}
function compressImage(file, maxW = 1000, quality = 0.82) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) return reject(new Error("not an image"));
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width);
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(img.width * scale));
        c.height = Math.max(1, Math.round(img.height * scale));
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve({ dataUrl: c.toDataURL("image/jpeg", quality), img });
      };
      img.onerror = () => reject(new Error("bad image"));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error("read failed"));
    reader.readAsDataURL(file);
  });
}

/* ---------------- navigation ---------------- */
function switchView(id) {
  const section = document.getElementById("view-" + id);
  if (!section) return;
  const navItem = document.querySelector('.side-item[data-view="' + id + '"]');
  if (navItem && navItem.classList.contains("hidden")) id = "dashboard";
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  (document.getElementById("view-" + id) || document.getElementById("view-dashboard")).classList.add("active");
  document.querySelectorAll(".side-item").forEach(b => b.classList.toggle("active", b.dataset.view === id));
  document.getElementById("pageTitle").textContent = t(id);
  document.getElementById("userMenu").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderAll();
}

function renderAll() {
  renderDash();
  renderMarketplace();
  renderFarmerDashboard();
  renderBuyerDashboard();
  renderStore();
  renderAdmin();
  renderExperts();
  renderAnalytics();
  renderFinance();
  renderIntel();
  renderScans();
  renderWeather();
}

/* ---------------- dashboard ---------------- */
function renderDash() {
  const stats = document.getElementById("dashStats");
  if (!stats) return;
  const openListings = state.products.filter(p => p.status === "open").length;
  const pendingBids = state.bids.filter(b => b.status === "pending").length;
  const revenue = state.bids.filter(b => b.status === "accepted").reduce((s, b) => s + b.bid_amount, 0) + 18400;
  const w = state.weather;
  stats.innerHTML = [
    { icon: "🧺", label: "Open listings", value: openListings, note: "across 4 markets" },
    { icon: "🤝", label: "Active bids", value: pendingBids, note: "waiting for your call" },
    { icon: "💰", label: "Season revenue", value: money(revenue), note: "+12% vs last season" },
    { icon: "⭐", label: "Reward points", value: state.farmerPoints + " pts", note: "redeemable in store" }
  ].map(s => `
    <div class="card stat-card">
      <div class="stat-ico">${s.icon}</div>
      <div>
        <div class="stat-label">${esc(s.label)}</div>
        <div class="stat-value">${s.value}</div>
        <div class="stat-note">${esc(s.note)}</div>
      </div>
    </div>`).join("") + (w ? `
    <div class="card stat-card">
      <div class="stat-ico">${weatherEmoji(w.code)}</div>
      <div>
        <div class="stat-label">${esc(w.place)} weather</div>
        <div class="stat-value">${Math.round(w.temp)}°C</div>
        <div class="stat-note">${esc(t(weatherKey(w.code)))} · ${Math.round(w.humidity)}% humidity</div>
      </div>
    </div>` : "");

  const grid = document.getElementById("toolGrid");
  grid.innerHTML = TOOLS.map(tool => `
    <button class="tool-card" onclick="switchView('${tool.view}')">
      <span class="tool-ico">${tool.icon}</span>
      <h3>${esc(t(tool.title))}</h3>
      <p>${esc(t(tool.desc))}</p>
      <span class="tool-link">Open →</span>
    </button>`).join("");
}

/* ---------------- marketplace ---------------- */
function highestBidFor(productId) {
  const b = state.bids.filter(x => x.product_id === productId);
  return b.length ? Math.max(...b.map(x => x.bid_amount)) : 0;
}
function productCardHTML(p) {
  const top = highestBidFor(p.id);
  const media = p.img
    ? `<div class="crop-media has-photo"><img src="${p.img}" alt="${esc(p.product_name)}" loading="lazy"></div>`
    : `<div class="crop-media">${p.emoji || cropEmoji(p.crop)}</div>`;
  return `
    <div class="card crop-card">
      ${media}
      <div class="crop-body">
        <div class="crop-top">
          <h3>${esc(p.product_name)}</h3>
          <span class="badge ${p.status === "open" ? "badge-open" : "badge-closed"}">${p.status}</span>
        </div>
        <p class="crop-meta">${esc(p.farmer_name)} · 📍 ${esc(p.location)}</p>
        <p class="crop-meta">${p.quantity} kg · ${esc(p.quality)}</p>
        <p class="crop-price">Base ${money(p.price)} <span class="crop-meta">${t("perKg")}</span> · ${money(p.price * p.quantity)} total</p>
        <p class="crop-bid">${top ? t("highest") + ": " + money(top) : "No bids yet"}</p>
        ${p.status === "open"
          ? `<button class="btn btn-primary btn-sm" onclick="openBidModal('${p.id}')">${esc(t("bid"))}</button>`
          : `<span class="fineprint">Bidding closed · deal accepted</span>`}
      </div>
    </div>`;
}
function fillMarketFilters() {
  const cropSel = document.getElementById("filterCrop");
  const locSel = document.getElementById("filterLocation");
  if (!cropSel || !locSel) return;
  const cropVal = cropSel.value;
  const locVal = locSel.value;
  cropSel.innerHTML = `<option value="">All crops</option>` +
    CROPS.map(c => `<option value="${c.key}">${c.name}</option>`).join("");
  cropSel.value = cropVal;
  const locs = [...new Set(state.products.map(p => p.location))];
  locSel.innerHTML = `<option value="">${esc(t("allLocations"))}</option>` +
    locs.map(l => `<option value="${esc(l)}">${esc(l)}</option>`).join("");
  locSel.value = locVal;
}
function renderMarketplace() {
  const grid = document.getElementById("marketGrid");
  if (!grid) return;
  fillMarketFilters();
  const q = (document.getElementById("searchCrop").value || "").toLowerCase().trim();
  const crop = document.getElementById("filterCrop").value;
  const loc = document.getElementById("filterLocation").value;
  const maxP = Number(document.getElementById("maxPrice").value || 0);

  const list = state.products.filter(p =>
    (!q || p.product_name.toLowerCase().includes(q) || p.farmer_name.toLowerCase().includes(q)) &&
    (!crop || p.crop === crop) &&
    (!loc || p.location === loc) &&
    (!maxP || p.price <= maxP)
  );
  grid.innerHTML = list.length
    ? list.map(productCardHTML).join("")
    : `<div class="card"><p class="empty">No listings match these filters.</p></div>`;
}
function openBidModal(productId) {
  const p = state.products.find(x => x.id === productId);
  if (!p) return;
  const top = highestBidFor(productId);
  const suggested = Math.max(top + 200, p.quantity * p.price);
  openModal(t("bid") + " · " + p.product_name, `
    <p class="crop-meta">${p.quantity} kg of ${esc(p.quality)} ${esc(cropName(p.crop))} from ${esc(p.farmer_name)}, ${esc(p.location)}.</p>
    <p class="crop-bid" style="margin:.5rem 0">${top ? t("highest") + ": " + money(top) : "No bids yet"}</p>
    <div class="field"><label>Your total offer (₹)</label><input id="modalBidAmount" type="number" min="1" value="${suggested}"></div>
    <div class="field"><label>Buying as</label><input id="modalBuyerName" value="${esc(state.buyerName)}"></div>
    <p class="fineprint">Bids are binding for 24 hours and settled from your prepaid wallet when the farmer accepts.</p>`,
    `<button class="btn btn-outline" onclick="closeModal()">${esc(t("close"))}</button>
     <button class="btn btn-primary" onclick="submitModalBid('${productId}')">${esc(t("bid"))}</button>`);
}
function submitModalBid(productId) {
  const amount = Number(document.getElementById("modalBidAmount").value);
  const buyer = document.getElementById("modalBuyerName").value.trim() || state.buyerName;
  if (!amount || amount <= 0) return showToast("Enter a valid bid amount.");
  if (amount > state.walletBalance) return showToast("Insufficient wallet balance — add sandbox funds in Buyer & Wallet.");
  state.bids.unshift({ id: "B" + Date.now().toString().slice(-6), product_id: productId, buyer_name: buyer, bid_amount: amount, status: "pending" });
  state.buyerName = buyer;
  saveState();
  closeModal();
  renderAll();
  showToast("Bid submitted — the farmer can now accept it.");
}

/* ---------------- farmer ---------------- */
function addProduct(e) {
  e.preventDefault();
  const name = document.getElementById("newProdName").value.trim();
  const crop = document.getElementById("newProdCrop").value || "tomato";
  const qty = Number(document.getElementById("newProdQty").value);
  const price = Number(document.getElementById("newProdPrice").value);
  const loc = document.getElementById("newProdLoc").value.trim();
  if (!name || !qty || !price || !loc) return showToast("Fill crop name, quantity, price and location.");
  state.products.unshift({
    id: "P" + Date.now().toString().slice(-5),
    product_name: name, crop, farmer_name: state.farmerName,
    quantity: qty, price, quality: document.getElementById("newProdQuality").value,
    location: loc, status: "open", emoji: cropEmoji(crop), img: pendingCropPhoto || ""
  });
  state.farmerPoints += 25;
  pendingCropPhoto = "";
  const prev = document.getElementById("newProdPhotoPreview");
  if (prev) { prev.src = ""; prev.classList.add("hidden"); }
  e.target.reset();
  document.getElementById("newProdLoc").value = state.farmerLoc;
  saveState();
  renderAll();
  showToast("Listing published with photo — +25 loyalty points.");
}
function handleBidDecision(bidId, decision) {
  const bid = state.bids.find(b => b.id === bidId);
  if (!bid) return;
  bid.status = decision;
  if (decision === "accepted") {
    const prod = state.products.find(p => p.id === bid.product_id);
    if (prod) prod.status = "closed";
    state.bids.forEach(b => {
      if (b.product_id === bid.product_id && b.id !== bid.id && b.status === "pending") b.status = "rejected";
    });
    state.farmerPoints += 50;
    state.walletTx.unshift({ type: "Debit", details: "Accepted bid on " + (prod ? prod.product_name : bid.product_id), amount: "-" + money(bid.bid_amount) });
    if (state.walletBalance >= bid.bid_amount) state.walletBalance -= bid.bid_amount;
    showToast("Deal accepted · listing closed · +50 points.");
  } else {
    showToast("Bid rejected.");
  }
  saveState();
  renderAll();
}
function renderFarmerDashboard() {
  const nameInput = document.getElementById("farmerNameInput");
  if (!nameInput) return;
  if (!nameInput.value) nameInput.value = state.farmerName;
  state.farmerName = nameInput.value.trim() || state.farmerName;
  const locInput = document.getElementById("farmerLocInput");
  if (!locInput.value) locInput.value = state.farmerLoc;
  state.farmerLoc = locInput.value.trim() || state.farmerLoc;

  const mine = state.products.filter(p => p.farmer_name.toLowerCase() === state.farmerName.toLowerCase());
  const ids = new Set(mine.map(p => p.id));
  const bids = state.bids.filter(b => ids.has(b.product_id));

  document.getElementById("farmerRewardBadge").textContent = "Reward points: " + state.farmerPoints;
  document.getElementById("farmerStats").innerHTML = [
    { icon: "🧺", label: "Listed products", value: mine.length },
    { icon: "🤝", label: "Bids received", value: bids.length },
    { icon: "✅", label: "Accepted deals", value: bids.filter(b => b.status === "accepted").length },
    { icon: "⭐", label: "Reward credits", value: state.farmerPoints }
  ].map(s => `<div class="card stat-card"><div class="stat-ico">${s.icon}</div><div><div class="stat-label">${s.label}</div><div class="stat-value">${s.value}</div></div></div>`).join("");

  document.getElementById("farmerProductsBody").innerHTML = mine.map(p => `
    <tr>
      <td>${p.img ? `<img class="thumb" src="${p.img}" alt="">` : (p.emoji || "🌿") + " "}<strong>${esc(p.product_name)}</strong></td>
      <td>${p.quantity}</td>
      <td>${money(p.price)}</td>
      <td>${highestBidFor(p.id) ? money(highestBidFor(p.id)) : "—"}</td>
      <td>${esc(p.location)}</td>
      <td><span class="badge ${p.status === "open" ? "badge-open" : "badge-closed"}">${p.status}</span></td>
    </tr>`).join("") || `<tr><td colspan="6" class="empty">No listings for this farmer yet.</td></tr>`;

  document.getElementById("farmerBidsBody").innerHTML = bids.map(b => {
    const p = state.products.find(x => x.id === b.product_id);
    return `<tr>
      <td>${esc(b.buyer_name)}</td>
      <td>${esc(p ? p.product_name : b.product_id)}</td>
      <td><strong>${money(b.bid_amount)}</strong></td>
      <td><span class="badge badge-${b.status}">${b.status}</span></td>
      <td>${b.status === "pending"
        ? `<button class="btn btn-green btn-sm" onclick="handleBidDecision('${b.id}','accepted')">Accept</button>
           <button class="btn btn-danger btn-sm" onclick="handleBidDecision('${b.id}','rejected')">Reject</button>`
        : `<span class="fineprint">Completed</span>`}</td>
    </tr>`;
  }).join("") || `<tr><td colspan="5" class="empty">No bids received yet.</td></tr>`;
}

/* ---------------- buyer ---------------- */
function topUpWallet() {
  const amt = Number(document.getElementById("walletTopupAmount").value);
  if (!amt || amt <= 0) return showToast("Enter an amount above zero.");
  state.walletBalance += amt;
  state.walletTx.unshift({ type: "Credit", details: "Sandbox wallet top-up", amount: "+" + money(amt) });
  saveState();
  renderAll();
  showToast("Added " + money(amt) + " to the prepaid wallet.");
}
function submitBidForm(e) {
  e.preventDefault();
  const productId = document.getElementById("bidProductSelect").value;
  const amount = Number(document.getElementById("bidAmountInput").value);
  if (!productId) return showToast("No open listings to bid on.");
  if (!amount || amount <= 0) return showToast("Enter a valid bid amount.");
  if (amount > state.walletBalance) return showToast("Insufficient wallet balance — add funds first.");
  state.bids.unshift({ id: "B" + Date.now().toString().slice(-6), product_id: productId, buyer_name: state.buyerName, bid_amount: amount, status: "pending" });
  document.getElementById("bidAmountInput").value = "";
  saveState();
  renderAll();
  showToast("Bid placed successfully.");
}
function renderBuyerDashboard() {
  const nameInput = document.getElementById("buyerNameInput");
  if (!nameInput) return;
  if (!nameInput.value) nameInput.value = state.buyerName;
  state.buyerName = nameInput.value.trim() || state.buyerName;

  document.getElementById("walletBalanceDisplay").textContent = money(state.walletBalance);
  const open = state.products.filter(p => p.status === "open");
  const sel = document.getElementById("bidProductSelect");
  const current = sel.value;
  sel.innerHTML = open.map(p => `<option value="${p.id}">${esc(p.product_name)} — ${p.quantity} kg @ ${money(p.price)}/kg</option>`).join("");
  if (open.some(p => p.id === current)) sel.value = current;

  const name = state.buyerName.toLowerCase();
  const mine = state.bids.filter(b => b.buyer_name.toLowerCase() === name);
  document.getElementById("buyerBidsBody").innerHTML = mine.map(b => {
    const p = state.products.find(x => x.id === b.product_id);
    return `<tr><td>${esc(p ? p.product_name : b.product_id)}</td><td>${money(b.bid_amount)}</td><td><span class="badge badge-${b.status}">${b.status}</span></td></tr>`;
  }).join("") || `<tr><td colspan="3" class="empty">No bids placed yet.</td></tr>`;

  document.getElementById("walletTxBody").innerHTML = state.walletTx.map(tx => `
    <tr><td>${esc(tx.type)}</td><td>${esc(tx.details)}</td><td><strong>${esc(tx.amount)}</strong></td></tr>`).join("");
}

/* ---------------- store ---------------- */
function addEquipment(e) {
  e.preventDefault();
  const name = document.getElementById("equipName").value.trim();
  const price = Number(document.getElementById("equipPrice").value);
  const pts = Number(document.getElementById("equipPts").value || 0);
  if (!name || !price) return showToast("Enter an equipment name and price.");
  state.equipment.unshift({
    id: "E" + Date.now().toString().slice(-5),
    name, sponsor: "Community seller · " + state.farmerName,
    price, maxPts: pts, emoji: "🚜", img: pendingEquipPhoto || ""
  });
  pendingEquipPhoto = "";
  const prev = document.getElementById("equipPhotoPreview");
  if (prev) { prev.src = ""; prev.classList.add("hidden"); }
  e.target.reset();
  saveState();
  renderStore();
  showToast("Equipment listed with photo — buyers can now see it.");
}
function redeemTool(id) {
  const item = state.equipment.find(e => e.id === id);
  if (!item) return;
  const used = Math.min(state.farmerPoints, item.maxPts || 0);
  state.farmerPoints -= used;
  saveState();
  renderAll();
  showToast("Ordered " + item.name + " for " + money(item.price - used) + " (redeemed " + used + " points).");
}
function renderStore() {
  const grid = document.getElementById("storeGrid");
  if (!grid) return;
  document.getElementById("equipPointsBanner").textContent = "Available credits: " + state.farmerPoints + " pts";
  grid.innerHTML = state.equipment.map(item => {
    const discount = Math.min(state.farmerPoints, item.maxPts || 0);
    const media = item.img
      ? `<div class="crop-media has-photo"><img src="${item.img}" alt="${esc(item.name)}" loading="lazy"></div>`
      : `<div class="crop-media">${item.emoji || "🚜"}</div>`;
    return `<div class="card crop-card">
      ${media}
      <div class="crop-body">
        <span class="badge badge-soft" style="width:max-content">${esc(item.sponsor)}</span>
        <h3 style="margin-top:.35rem">${esc(item.name)}</h3>
        <p class="crop-meta">MRP ${money(item.price)} · max ${item.maxPts || 0} pts off</p>
        <p class="crop-bid">Your price: ${money(item.price - discount)}</p>
        <button class="btn btn-green btn-sm" onclick="redeemTool('${item.id}')">Order with points</button>
      </div>
    </div>`;
  }).join("");
}

/* ---------------- experts ---------------- */
function renderExperts() {
  const grid = document.getElementById("expertGrid");
  if (!grid) return;
  grid.innerHTML = EXPERTS.map(x => `
    <div class="card expert-card">
      <div class="expert-top">
        <div class="expert-avatar">${x.initials}</div>
        <div><h3>${esc(x.name)}</h3><small>${esc(x.specialty)}</small></div>
      </div>
      <div class="expert-meta"><span class="tag">🗣️ ${esc(x.langs)}</span></div>
      <div class="expert-foot">
        <span class="rating">★ ${x.rating}</span>
        <span class="fee">${money(x.fee)} / call</span>
      </div>
      <button class="btn btn-primary btn-sm" onclick="openConsult('${x.id}')">${esc(t("request"))}</button>
    </div>`).join("");

  document.getElementById("consultBody").innerHTML = state.consults.map(c => `
    <tr><td>${esc(c.expert)}</td><td>${esc(c.topic)}</td><td>${esc(c.mode)}</td><td>${esc(c.date)}</td>
    <td><span class="badge badge-pending">${esc(c.status)}</span></td></tr>`).join("")
    || `<tr><td colspan="5" class="empty">No consultations booked yet.</td></tr>`;
}
function openConsult(expertId) {
  const x = EXPERTS.find(e => e.id === expertId);
  if (!x) return;
  const today = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  openModal(t("request") + " · " + x.name, `
    <p class="crop-meta">${esc(x.specialty)} · ${money(x.fee)} per call · speaks ${esc(x.langs)}</p>
    <div class="field" style="margin-top:.8rem"><label>What do you need help with?</label><input id="consultTopic" placeholder="Yellow spots on tomato leaves"></div>
    <div class="field"><label>Preferred date</label><input id="consultDate" type="date" value="${today}"></div>
    <div class="field"><label>Mode</label><select id="consultMode"><option>Video call</option><option>Phone call</option><option>Chat</option><option>Field visit</option></select></div>`,
    `<button class="btn btn-outline" onclick="closeModal()">${esc(t("close"))}</button>
     <button class="btn btn-primary" onclick="submitConsult('${x.id}')">${esc(t("request"))}</button>`);
}
function submitConsult(expertId) {
  const x = EXPERTS.find(e => e.id === expertId);
  const topic = document.getElementById("consultTopic").value.trim();
  const date = document.getElementById("consultDate").value;
  const mode = document.getElementById("consultMode").value;
  if (!topic) return showToast("Describe your issue so the expert can prepare.");
  state.consults.unshift({ expert: x.name, topic, mode, date, status: "Requested" });
  saveState();
  closeModal();
  renderExperts();
  showToast("Consultation requested with " + x.name + ".");
}

/* ---------------- analytics ---------------- */
function lineChart(values, labels) {
  const w = 560, h = 230, padL = 52, padR = 14, padT = 16, padB = 30;
  const max = Math.max(...values) * 1.15 || 1;
  const x = i => padL + i * ((w - padL - padR) / Math.max(1, values.length - 1));
  const y = v => padT + (1 - v / max) * (h - padT - padB);
  const pts = values.map((v, i) => x(i) + "," + y(v)).join(" ");
  const area = `${padL},${h - padB} ${pts} ${x(values.length - 1)},${h - padB}`;
  const grid = [0, 1, 2, 3, 4].map(i => {
    const gy = padT + i * ((h - padT - padB) / 4);
    const val = Math.round(max - i * (max / 4));
    return `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="#edf3ee"/>
      <text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="10" fill="#8aa293">${Math.round(val / 1000)}k</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Revenue chart">
    ${grid}
    <polygon points="${area}" fill="rgba(47,158,99,.14)"/>
    <polyline points="${pts}" fill="none" stroke="#2f9e63" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    ${values.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#fff" stroke="#1f7a4b" stroke-width="2"/>
      <text x="${x(i)}" y="${h - 10}" text-anchor="middle" font-size="10" fill="#6d7d72">${labels[i]}</text>`).join("")}
  </svg>`;
}
function barChart(items) {
  const w = 560, h = 230, padL = 40, padR = 14, padT = 16, padB = 34;
  const max = Math.max(...items.map(i => i.q)) * 1.15 || 1;
  const bw = (w - padL - padR) / items.length;
  const bars = items.map((it, i) => {
    const bh = (it.q / max) * (h - padT - padB);
    const bx = padL + i * bw + bw * 0.22;
    const by = h - padB - bh;
    return `<rect x="${bx}" y="${by}" width="${bw * 0.56}" height="${bh}" rx="6" fill="url(#barGrad)"/>
      <text x="${bx + bw * 0.28}" y="${by - 6}" text-anchor="middle" font-size="10" font-weight="700" fill="#1f6b45">${it.q}</text>
      <text x="${bx + bw * 0.28}" y="${h - 12}" text-anchor="middle" font-size="10" fill="#6d7d72">${esc(it.crop)}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Yield chart">
    <defs><linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e9b73c"/><stop offset="100%" stop-color="#f6d98c"/>
    </linearGradient></defs>
    <line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#e3ece5"/>
    ${bars}
  </svg>`;
}
function renderAnalytics() {
  const stats = document.getElementById("analyticsStats");
  if (!stats) return;
  const revenue = ANALYTICS.revenue.reduce((a, b) => a + b, 0);
  const yld = ANALYTICS.yields.reduce((a, b) => a + b.q, 0);
  stats.innerHTML = [
    { icon: "💰", label: "Season revenue", value: money(revenue), note: "+12% vs last season" },
    { icon: "🌾", label: "Total yield", value: yld + " qtl", note: "+8% vs last season" },
    { icon: "📈", label: "Net profit", value: money(Math.round(revenue * 0.38)), note: "38% margin" },
    { icon: "💧", label: "Water saved", value: "18%", note: "with drip irrigation" }
  ].map(s => `<div class="card stat-card"><div class="stat-ico">${s.icon}</div><div>
      <div class="stat-label">${s.label}</div><div class="stat-value">${s.value}</div>
      <div class="stat-note">${s.note}</div></div></div>`).join("");
  document.getElementById("revenueChart").innerHTML = lineChart(ANALYTICS.revenue, ANALYTICS.months);
  document.getElementById("yieldChart").innerHTML = barChart(ANALYTICS.yields);
  document.getElementById("plotsBody").innerHTML = ANALYTICS.plots.map(p => `
    <tr><td><strong>${esc(p.plot)}</strong></td><td>${esc(p.crop)}</td><td>${esc(p.area)}</td><td>${esc(p.yield)}</td>
    <td><div class="soil"><div class="bar"><span style="width:${p.soil}%"></span></div><strong>${p.soil}%</strong></div></td></tr>`).join("");
}

/* ---------------- finance ---------------- */
function renderFinance() {
  const grid = document.getElementById("schemeGrid");
  if (!grid) return;
  grid.innerHTML = SCHEMES.map(s => `
    <div class="card scheme-card">
      <div class="tool-ico">${s.icon}</div>
      <h3>${esc(s.name)}</h3>
      <p class="scheme-benefit">${esc(s.benefit)}</p>
      <p><strong>Eligibility:</strong> ${esc(s.elig)}</p>
      <button class="btn btn-outline btn-sm" onclick="applyScheme('${s.id}')">Apply / check eligibility →</button>
    </div>`).join("");
  document.getElementById("appsBody").innerHTML = state.applications.map(a => `
    <tr><td>${esc(a.scheme)}</td><td>${esc(a.date)}</td><td><span class="badge badge-pending">${esc(a.status)}</span></td></tr>`).join("")
    || `<tr><td colspan="3" class="empty">No applications yet.</td></tr>`;
  renderLoan();
}
function renderLoan() {
  const out = document.getElementById("emiResult");
  if (!out) return;
  const P = Number(document.getElementById("loanAmount").value) || 0;
  const n = Number(document.getElementById("loanTenure").value) || 0;
  const rate = Number(document.getElementById("loanRate").value) || 0;
  if (P <= 0 || n <= 0) { out.innerHTML = `<p class="empty">Enter a loan amount and tenure.</p>`; return; }
  const r = rate / 1200;
  const emi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const total = emi * n;
  out.innerHTML = `
    <div class="emi-row big"><span>Monthly EMI</span><strong>${money(emi)}</strong></div>
    <div class="emi-row"><span>Principal</span><strong>${money(P)}</strong></div>
    <div class="emi-row"><span>Total interest</span><strong>${money(total - P)}</strong></div>
    <div class="emi-row"><span>Total payable</span><strong>${money(total)}</strong></div>`;
}
function applyScheme(id) {
  const s = SCHEMES.find(x => x.id === id);
  if (!s) return;
  openModal(s.name, `
    <p class="crop-meta">${esc(s.benefit)}</p>
    <p class="fineprint" style="margin-top:.5rem">Eligibility: ${esc(s.elig)}</p>
    <div class="field" style="margin-top:.8rem"><label>Land size (acres)</label><input id="schemeLand" type="number" min="0" step="0.1" value="2.4"></div>
    <div class="field"><label>Applicant name</label><input id="schemeName" value="${esc(state.farmerName)}"></div>`,
    `<button class="btn btn-outline" onclick="closeModal()">${esc(t("close"))}</button>
     <button class="btn btn-primary" onclick="submitScheme('${s.id}')">Submit application</button>`);
}
function submitScheme(id) {
  const s = SCHEMES.find(x => x.id === id);
  const name = document.getElementById("schemeName").value.trim();
  if (!name) return showToast("Enter the applicant name.");
  state.applications.unshift({ scheme: s.name, date: new Date().toLocaleDateString("en-IN"), status: "Submitted" });
  saveState();
  closeModal();
  renderFinance();
  showToast("Application submitted for " + s.name + ".");
}

/* ---------------- market intel ---------------- */
function renderIntel() {
  const body = document.getElementById("intelBody");
  if (!body) return;
  document.getElementById("intelStats").innerHTML = [
    { label: "Top demand crop", value: "Tomato", note: "+14% demand this week" },
    { label: "Best mandi", value: "Bengaluru", note: "highest net price" },
    { label: "7-day trend", value: "Bullish", note: "prices firming up" }
  ].map(s => `<div class="card stat-card"><div class="stat-ico">📡</div><div>
      <div class="stat-label">${esc(s.label)}</div><div class="stat-value" style="font-size:1.15rem">${esc(s.value)}</div>
      <div class="stat-note">${esc(s.note)}</div></div></div>`).join("");
  body.innerHTML = MANDI.map(row => {
    const best = Math.max(...Object.values(row.prices));
    return `<tr>
      <td><strong>${esc(row.crop)}</strong></td>
      ${Object.entries(row.prices).map(([k, v]) => `<td${v === best ? ' style="font-weight:800;color:#14532d"' : ""}>${money(v)}</td>`).join("")}
      <td><span class="badge ${row.cls}">${esc(row.reco)}</span></td>
    </tr>`;
  }).join("");
}

/* ---------------- admin ---------------- */
function renderAdmin() {
  const body = document.getElementById("adminProductsBody");
  if (!body) return;
  const accepted = state.bids.filter(b => b.status === "accepted");
  const volume = accepted.reduce((s, b) => s + b.bid_amount, 0);
  document.getElementById("adminStats").innerHTML = [
    { icon: "🧺", label: "Total listings", value: state.products.length },
    { icon: "🤝", label: "Total bids", value: state.bids.length },
    { icon: "✅", label: "Closed deals", value: accepted.length },
    { icon: "💰", label: "Wallet volume", value: money(volume) }
  ].map(s => `<div class="card stat-card"><div class="stat-ico">${s.icon}</div><div>
      <div class="stat-label">${s.label}</div><div class="stat-value">${s.value}</div></div></div>`).join("");
  body.innerHTML = state.products.map(p => `
    <tr><td>${esc(p.id)}</td><td>${esc(p.product_name)}</td><td>${esc(p.farmer_name)}</td>
    <td>${p.quantity}</td><td>${money(p.price)}</td>
    <td><span class="badge ${p.status === "open" ? "badge-open" : "badge-closed"}">${p.status}</span></td></tr>`).join("");
  const users = getUsers();
  document.getElementById("adminUsersBody").innerHTML = users.map(u => `
    <tr><td>${esc(u.name)}</td><td>${esc(u.phone)}</td>
    <td><span class="badge badge-soft">${esc(u.role)}</span></td><td>${esc(u.lang || "en")}</td></tr>`).join("");
}

/* ---------------- weather ---------------- */
function weatherKey(code) {
  if (code === 0) return "wClear";
  if (code <= 2) return "wPartly";
  if (code === 3) return "wCloudy";
  if (code === 45 || code === 48) return "wFog";
  if (code >= 51 && code <= 57) return "wDrizzle";
  if (code >= 71 && code <= 86) return "wSnow";
  if (code >= 61 && code <= 67) return "wRainy";
  if (code >= 80 && code <= 82) return "wRainy";
  if (code >= 95) return "wStorm";
  return "wPartly";
}
function weatherEmoji(code) {
  const k = weatherKey(code);
  return { wClear: "☀️", wPartly: "⛅", wCloudy: "☁️", wFog: "🌫️", wDrizzle: "🌦️", wRainy: "🌧️", wSnow: "❄️", wStorm: "⛈️" }[k] || "⛅";
}
function demoWeather(place) {
  const codes = [1, 2, 3, 61, 1, 0, 2];
  const days = codes.map((code, i) => {
    const d = new Date(Date.now() + i * 86400000);
    return {
      date: d.toISOString(), code,
      min: 19 + (i % 3), max: 29 + (i % 4),
      prob: [10, 20, 30, 70, 20, 5, 15][i]
    };
  });
  return { place, temp: 27, feels: 29, humidity: 68, wind: 9, rain: 30, code: 1, days, offline: true };
}
async function loadWeather(name) {
  const city = CITIES.find(c => c.name.toLowerCase() === String(name || "").toLowerCase());
  if (!city) return loadWeather(state.weatherPlace);
  state.weatherPlace = city.name;
  const sel = document.getElementById("weatherCity");
  if (sel) sel.value = city.name;
  weatherLoading = true;
  renderWeather();
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=7`;
    const d = await fetchJSON(url);
    state.weather = {
      place: city.name,
      temp: d.current.temperature_2m,
      feels: d.current.apparent_temperature,
      humidity: d.current.relative_humidity_2m,
      wind: d.current.wind_speed_10m,
      rain: d.daily.precipitation_probability_max?.[0] ?? 0,
      code: d.current.weather_code,
      days: d.daily.time.map((dt, i) => ({
        date: dt + "T12:00:00", code: d.daily.weather_code[i],
        min: d.daily.temperature_2m_min[i], max: d.daily.temperature_2m_max[i],
        prob: d.daily.precipitation_probability_max?.[i] ?? 0
      })),
      offline: false
    };
  } catch (e) {
    state.weather = demoWeather(city.name);
  }
  weatherLoading = false;
  saveState();
  renderWeather();
}
async function searchWeather() {
  const q = document.getElementById("weatherQuery").value.trim();
  if (!q) return;
  const local = CITIES.find(c => c.name.toLowerCase().includes(q.toLowerCase()));
  if (local) { loadWeather(local.name); document.getElementById("weatherQuery").value = ""; return; }
  try {
    const g = await fetchJSON("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(q) + "&count=1&language=en&format=json");
    const r = g.results && g.results[0];
    if (!r) throw new Error("not found");
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${r.latitude}&longitude=${r.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=7`;
    const d = await fetchJSON(url);
    state.weather = {
      place: r.name, temp: d.current.temperature_2m, feels: d.current.apparent_temperature,
      humidity: d.current.relative_humidity_2m, wind: d.current.wind_speed_10m,
      rain: d.daily.precipitation_probability_max?.[0] ?? 0, code: d.current.weather_code,
      days: d.daily.time.map((dt, i) => ({
        date: dt + "T12:00:00", code: d.daily.weather_code[i],
        min: d.daily.temperature_2m_min[i], max: d.daily.temperature_2m_max[i],
        prob: d.daily.precipitation_probability_max?.[i] ?? 0
      })),
      offline: false
    };
    document.getElementById("weatherQuery").value = "";
    saveState();
    renderWeather();
  } catch (e) {
    showToast("City not found — try a nearby district.");
  }
}
function renderWeather() {
  const now = document.getElementById("weatherNow");
  if (!now) return;
  const w = state.weather;
  if (!w) {
    now.innerHTML = `<p class="place">${esc(state.weatherPlace)}</p><p class="cond">${esc(t("loading"))}</p>`;
    return;
  }
  now.innerHTML = `
    <p class="place">📍 ${esc(w.place)}</p>
    <div class="temp">${Math.round(w.temp)}<small>°C</small></div>
    <p class="cond">${weatherEmoji(w.code)} ${esc(t(weatherKey(w.code)))}</p>
    <div class="w-metrics">
      <div class="w-metric">${esc(t("feels"))}<strong>${Math.round(w.feels)}°C</strong></div>
      <div class="w-metric">${esc(t("humidity"))}<strong>${Math.round(w.humidity)}%</strong></div>
      <div class="w-metric">${esc(t("wind"))}<strong>${Math.round(w.wind)} km/h</strong></div>
      <div class="w-metric">${esc(t("rain"))}<strong>${Math.round(w.rain)}%</strong></div>
    </div>`;

  const advice = [];
  if (w.rain >= 50) advice.push({ icon: "🌧️", text: t("advRain") });
  if (w.temp >= 34) advice.push({ icon: "🌡️", text: t("advHeat") });
  if (w.humidity >= 78) advice.push({ icon: "🍄", text: t("advFungal") });
  if (!advice.length) advice.push({ icon: "✅", text: t("advGood") });
  advice.push({ icon: "💧", text: "Best irrigation window: 6–8 AM or after 5 PM." });
  document.getElementById("weatherAdvice").innerHTML = advice.map(a => `<li><span>${a.icon}</span><span>${esc(a.text)}</span></li>`).join("");

  document.getElementById("weatherForecast").innerHTML = w.days.map(d => {
    const day = new Date(d.date).toLocaleDateString(LANG, { weekday: "short" });
    return `<div class="fc-day"><div class="d">${esc(day)}</div>
      <div class="ic">${weatherEmoji(d.code)}</div>
      <div class="t">${Math.round(d.max)}° / ${Math.round(d.min)}°</div>
      <div class="p">💧 ${Math.round(d.prob)}%</div></div>`;
  }).join("");

  const note = document.getElementById("weatherNote");
  note.classList.toggle("hidden", !w.offline);
  note.textContent = w.offline ? "Live weather service is unreachable right now — showing sample forecast data." : "";

  document.getElementById("sideWeatherIcon").textContent = weatherEmoji(w.code);
  document.getElementById("sideWeatherTemp").textContent = Math.round(w.temp) + "°C";
  document.getElementById("sideWeatherText").textContent = w.place + " · " + t(weatherKey(w.code));
}

/* ---------------- disease detection ---------------- */
function leafSignals(img) {
  const c = document.createElement("canvas");
  c.width = 64; c.height = 64;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0, 64, 64);
  let green = 0, yellow = 0, brown = 0, dark = 0;
  try {
    const d = ctx.getImageData(0, 0, 64, 64).data;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      if (g > r + 12 && g > b + 12 && g > 55) green++;
      else if (r > 165 && g > 140 && b < 115) yellow++;
      else if (r > 70 && r >= g + 12 && b < g) brown++;
      else if (r < 75 && g < 80 && b < 80) dark++;
    }
  } catch (e) { return null; }
  const total = 64 * 64;
  return {
    green: Math.round(green / total * 100),
    yellow: Math.round(yellow / total * 100),
    brown: Math.round(brown / total * 100),
    dark: Math.round(dark / total * 100)
  };
}
function analyzeLeaf() {
  const crop = document.getElementById("diseaseCrop").value;
  const symptoms = [...document.querySelectorAll("#symptomChips .chip.on")].map(c => c.dataset.key);
  const img = pendingLeafImage;
  if (!symptoms.length && !img) return showToast("Upload a leaf photo or select at least one symptom.");
  const metrics = img ? leafSignals(img) : null;
  const candidates = DISEASES.filter(d => d.crop === crop);
  let best = null, bestScore = -1;
  candidates.forEach(d => {
    let score = 0;
    symptoms.forEach(s => { if (d.symptoms.includes(s)) score += 3; });
    if (metrics) {
      if (d.symptoms.includes("yellowing")) score += metrics.yellow * 0.14;
      if (d.symptoms.includes("spots")) score += metrics.brown * 0.16;
      if (d.symptoms.includes("wilting")) score += metrics.dark * 0.08;
      if (metrics.green > 55) score -= 2;
    }
    if (score > bestScore) { bestScore = score; best = d; }
  });

  const healthy = bestScore < 1 && (!metrics || metrics.green >= 55);
  const confidence = healthy ? Math.max(78, Math.min(95, (metrics ? metrics.green : 70))) : Math.max(52, Math.min(96, Math.round(56 + bestScore * 3)));

  const card = document.getElementById("diagnosisCard");
  if (healthy) {
    card.innerHTML = `
      <span class="badge badge-accepted">No disease detected</span>
      <h3 class="diag-title">Leaf looks healthy 🌿</h3>
      <p class="crop-meta">${esc(cropName(crop))} · ${metrics ? metrics.green + "% healthy green tissue" : "symptom check"}</p>
      <div class="conf-bar"><span style="width:${confidence}%"></span></div>
      <p class="fineprint">Confidence ${confidence}% · keep scouting weekly and maintain balanced nutrition.</p>
      ${metrics ? signalRow(metrics) : ""}
      <div class="diag-block"><h4>Keep it that way</h4><p>Water at the base, avoid overhead irrigation, and remove weeds that host pests.</p></div>`;
  } else {
    const sevCls = best.severity === "High" ? "badge-rejected" : "badge-pending";
    card.innerHTML = `
      <span class="badge ${sevCls}">${esc(best.severity)} severity</span>
      <h3 class="diag-title">${esc(best.name)}</h3>
      <p class="crop-meta">${esc(cropName(crop))} · ${esc(best.pathogen)}</p>
      <div class="conf-bar"><span style="width:${confidence}%"></span></div>
      <p class="fineprint">Confidence ${confidence}%</p>
      ${metrics ? signalRow(metrics) : ""}
      <div class="diag-block"><h4>${esc(t("disease"))} · cause</h4><p>${esc(best.cause)}</p></div>
      <div class="diag-block"><h4>🌿 Organic treatment</h4><p>${esc(best.organic)}</p></div>
      <div class="diag-block"><h4>🧪 Chemical option</h4><p>${esc(best.chemical)}</p></div>
      <div class="diag-block"><h4>🛡️ Prevention</h4><p>${esc(best.prevention)}</p></div>`;
  }

  state.scans.unshift({
    crop: cropName(crop),
    finding: healthy ? "Healthy leaf" : best.name,
    confidence: confidence + "%",
    when: new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
  });
  state.scans = state.scans.slice(0, 8);
  saveState();
  renderScans();
  showToast(healthy ? "Screening complete — leaf looks healthy." : "Screening complete — likely " + best.name + ".");
}
function signalRow(m) {
  return `<div class="signal-row">
    <div class="signal">Green<strong>${m.green}%</strong></div>
    <div class="signal">Yellow<strong>${m.yellow}%</strong></div>
    <div class="signal">Brown<strong>${m.brown}%</strong></div>
    <div class="signal">Dark<strong>${m.dark}%</strong></div>
  </div>`;
}
function renderScans() {
  const body = document.getElementById("scanBody");
  if (!body) return;
  body.innerHTML = state.scans.map(s => `
    <tr><td>${esc(s.crop)}</td><td>${esc(s.finding)}</td><td>${esc(s.confidence)}</td><td>${esc(s.when)}</td></tr>`).join("")
    || `<tr><td colspan="4" class="empty">No scans yet — analyze your first leaf photo above.</td></tr>`;
}

/* ---------------- init ---------------- */
function initApp() {
  loadState();

  document.querySelectorAll(".side-item").forEach(btn => btn.addEventListener("click", () => switchView(btn.dataset.view)));

  const langSel = document.getElementById("langSelect");
  fillLanguageSelect(langSel, LANG);
  langSel.addEventListener("change", e => {
    setLang(e.target.value);
    applyLanguage();
    const authLang = document.getElementById("authLang");
    if (authLang) authLang.value = LANG;
    renderAll();
    if (typeof renderAIChips === "function") renderAIChips();
  });

  // marketplace filters are rendered by renderMarketplace

  // disease crop select + symptom chips
  const cropSel = document.getElementById("diseaseCrop");
  cropSel.innerHTML = CROPS.map(c => `<option value="${c.key}">${c.emoji} ${c.name}</option>`).join("");
  document.getElementById("symptomChips").innerHTML = SYMPTOMS.map(s =>
    `<button type="button" class="chip" data-key="${s.key}">${s.icon} ${s.name}</button>`).join("");
  document.querySelectorAll("#symptomChips .chip").forEach(chip =>
    chip.addEventListener("click", () => chip.classList.toggle("on")));

  document.getElementById("leafFile").addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const { dataUrl, img } = await compressImage(file, 900, 0.82);
      pendingLeafImage = img;
      const prev = document.getElementById("leafPreview");
      prev.src = dataUrl;
      prev.classList.remove("hidden");
      document.getElementById("dropzone").querySelector("strong").textContent = "Photo ready — analyze below";
      showToast("Leaf photo loaded. Add symptoms for a sharper result.");
    } catch (err) { showToast("Could not read that image. Try a JPG or PNG."); }
  });

  // crop photo upload for listings
  const cropPhoto = document.getElementById("newProdPhoto");
  if (cropPhoto) cropPhoto.addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const { dataUrl } = await compressImage(file, 1000, 0.82);
      pendingCropPhoto = dataUrl;
      const prev = document.getElementById("newProdPhotoPreview");
      prev.src = dataUrl;
      prev.classList.remove("hidden");
      showToast("Crop photo attached.");
    } catch (err) { showToast("Could not read that image."); }
  });

  // equipment photo upload
  const equipPhoto = document.getElementById("equipPhoto");
  if (equipPhoto) equipPhoto.addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const { dataUrl } = await compressImage(file, 1000, 0.82);
      pendingEquipPhoto = dataUrl;
      const prev = document.getElementById("equipPhotoPreview");
      prev.src = dataUrl;
      prev.classList.remove("hidden");
      showToast("Equipment photo attached.");
    } catch (err) { showToast("Could not read that image."); }
  });

  // listing form selects
  document.getElementById("newProdCrop").innerHTML =
    CROPS.map(c => `<option value="${c.key}">${c.emoji} ${c.name}</option>`).join("");

  // weather city select
  document.getElementById("weatherCity").innerHTML = CITIES.map(c => `<option value="${c.name}">${c.name}</option>`).join("");
  document.getElementById("weatherCity").value = state.weatherPlace;

  // loan calculator live update
  ["loanAmount", "loanTenure", "loanRate"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", renderLoan);
  });

  // prefill profile fields
  document.getElementById("farmerNameInput").value = state.farmerName;
  document.getElementById("farmerLocInput").value = state.farmerLoc;
  document.getElementById("newProdLoc").value = state.farmerLoc;
  document.getElementById("buyerNameInput").value = state.buyerName;

  applyLanguage();
  renderAll();
  if (typeof renderAIChips === "function") renderAIChips();
  loadWeather(state.weatherPlace);
}
