/* auth.js — farmer / buyer / admin accounts, session and role-based navigation */

const ROLE_META = {
  farmer: { emoji: "🧑‍🌾", key: "roleFarmer" },
  buyer: { emoji: "🛒", key: "roleBuyer" },
  admin: { emoji: "🛠️", key: "admin" }
};

const DEMO_ACCOUNTS = [
  { id: "u-farmer", name: "Ramesh Gowda", phone: "9000000001", password: "1234", role: "farmer", lang: "en" },
  { id: "u-buyer", name: "FreshMart Wholesalers", phone: "9000000002", password: "1234", role: "buyer", lang: "en" },
  { id: "u-admin", name: "Platform Admin", phone: "9000000003", password: "1234", role: "admin", lang: "en" }
];

let session = null;
let authMode = "signin";
let authRole = "farmer";
let appStarted = false;

function getUsers() {
  let users;
  try { users = JSON.parse(localStorage.getItem("agri.users.v1") || "null"); } catch (e) { users = null; }
  if (!Array.isArray(users) || !users.length) {
    users = DEMO_ACCOUNTS.map(u => Object.assign({}, u));
    try { localStorage.setItem("agri.users.v1", JSON.stringify(users)); } catch (e) {}
  } else {
    DEMO_ACCOUNTS.forEach(d => { if (!users.some(u => u.phone === d.phone)) users.push(Object.assign({}, d)); });
  }
  return users;
}
function saveUsers(users) {
  try { localStorage.setItem("agri.users.v1", JSON.stringify(users)); } catch (e) {}
}
function normalizeLogin(v) { return String(v || "").trim().toLowerCase().replace(/[\s-]/g, ""); }
function authError(msg) { const el = document.getElementById("authErr"); if (el) el.textContent = msg || ""; }

function setAuthMode(mode) {
  authMode = mode;
  document.querySelectorAll(".auth-tab").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
  document.getElementById("nameField").classList.toggle("hidden", mode === "signin");
  const title = document.getElementById("authTitle");
  const hint = document.getElementById("authHint");
  const submit = document.getElementById("authSubmit");
  title.textContent = t(mode === "signin" ? "signin" : "signup");
  submit.textContent = t(mode === "signin" ? "login" : "signup");
  hint.textContent = mode === "signin"
    ? "Sign in to your AgriConnect account."
    : "Create a free account — farmers pay no registration fee.";
  authError("");
}

function setAuthRole(role) {
  authRole = role;
  document.querySelectorAll(".role-opt").forEach(b => b.classList.toggle("active", b.dataset.role === role));
}

function submitAuth(e) {
  e.preventDefault();
  const name = document.getElementById("authName").value.trim();
  const phone = document.getElementById("authPhone").value.trim();
  const password = document.getElementById("authPassword").value;
  const lang = document.getElementById("authLang").value || LANG;
  const login = normalizeLogin(phone);
  const users = getUsers();

  if (!login) return authError("Enter your phone number or email.");
  if (!password || password.length < 4) return authError("Password must be at least 4 characters.");

  if (authMode === "signup") {
    if (!name) return authError("Please enter your full name.");
    if (users.some(u => normalizeLogin(u.phone) === login)) return authError("An account with this phone or email already exists. Sign in instead.");
    const user = { id: "u-" + Date.now(), name, phone: login, password, role: authRole, lang };
    users.push(user);
    saveUsers(users);
    startSession(user, "Account created — welcome to AgriConnect AI!");
    return;
  }

  const user = users.find(u => normalizeLogin(u.phone) === login);
  if (!user || user.password !== password) return authError("Incorrect phone / email or password. Try a demo account below.");
  startSession(user, "Signed in as " + user.name);
}

function startSession(user, msg) {
  session = { id: user.id, name: user.name, phone: user.phone, role: user.role };
  try { localStorage.setItem("agri.session.v1", JSON.stringify(session)); } catch (e) {}
  const lang = user.lang || LANG;
  setLang(lang);
  const sel = document.getElementById("langSelect");
  if (sel) sel.value = LANG;
  applyLanguage();
  enterApp();
  if (msg) showToast(msg);
}

function enterApp() {
  document.getElementById("authScreen").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");
  applyRole(session.role);
  const avatar = document.getElementById("userAvatar");
  const name = document.getElementById("userName");
  const role = document.getElementById("userRole");
  const umName = document.getElementById("umName");
  const umPhone = document.getElementById("umPhone");
  const meta = ROLE_META[session.role] || ROLE_META.farmer;
  avatar.textContent = meta.emoji;
  name.textContent = session.name;
  role.textContent = t(meta.key);
  umName.textContent = session.name;
  umPhone.textContent = session.phone + " · " + t(meta.key);
  const farmerInput = document.getElementById("farmerNameInput");
  const buyerInput = document.getElementById("buyerNameInput");
  if (farmerInput && session.role === "farmer") farmerInput.value = session.name;
  if (buyerInput && session.role === "buyer") buyerInput.value = session.name;
  if (!appStarted) { appStarted = true; initApp(); }
  else { renderAll(); applyLanguage(); }
}

function applyRole(role) {
  document.querySelectorAll(".side-item[data-role]").forEach(item => {
    const allowed = item.dataset.role.split(/\s+/).includes(role);
    item.classList.toggle("hidden", !allowed);
  });
  const active = document.querySelector(".view.active");
  if (active) {
    const navItem = document.querySelector('.side-item[data-view="' + active.id.replace("view-", "") + '"]');
    if (navItem && navItem.classList.contains("hidden")) switchView("dashboard");
  }
}

function logout() {
  session = null;
  try { localStorage.removeItem("agri.session.v1"); } catch (e) {}
  document.getElementById("userMenu").classList.remove("open");
  document.getElementById("appShell").classList.add("hidden");
  document.getElementById("authScreen").classList.remove("hidden");
  document.getElementById("authPassword").value = "";
  setAuthMode("signin");
  showToast("Signed out.");
}

function initAuth() {
  fillLanguageSelect(document.getElementById("authLang"), (() => { try { return localStorage.getItem("agri.lang") || "en"; } catch (e) { return "en"; } })());

  document.querySelectorAll(".auth-tab").forEach(b => b.addEventListener("click", () => setAuthMode(b.dataset.mode)));
  document.querySelectorAll(".role-opt").forEach(b => b.addEventListener("click", () => setAuthRole(b.dataset.role)));
  document.querySelectorAll(".demo").forEach(b => b.addEventListener("click", () => {
    const demo = DEMO_ACCOUNTS.find(d => d.role === b.dataset.demo);
    if (!demo) return;
    setAuthMode("signin");
    setAuthRole(demo.role);
    document.getElementById("authPhone").value = demo.phone;
    document.getElementById("authPassword").value = demo.password;
    authError("");
    document.getElementById("authForm").requestSubmit();
  }));
  document.getElementById("authForm").addEventListener("submit", submitAuth);
  document.getElementById("authLang").addEventListener("change", e => {
    setLang(e.target.value);
    applyLanguage();
    const sel = document.getElementById("langSelect");
    if (sel) sel.value = LANG;
  });

  const pill = document.getElementById("userPill");
  const menu = document.getElementById("userMenu");
  pill.addEventListener("click", e => {
    e.stopPropagation();
    menu.classList.toggle("open");
    pill.setAttribute("aria-expanded", menu.classList.contains("open") ? "true" : "false");
  });
  document.addEventListener("click", () => menu.classList.remove("open"));

  try {
    const saved = JSON.parse(localStorage.getItem("agri.session.v1") || "null");
    if (saved && saved.id) {
      const user = getUsers().find(u => u.id === saved.id);
      if (user) { session = { id: user.id, name: user.name, phone: user.phone, role: user.role }; enterApp(); }
    }
  } catch (e) {}
}

document.addEventListener("DOMContentLoaded", initAuth);
