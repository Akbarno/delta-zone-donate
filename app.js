const ranks = [
  { name: "HUMO", image: "img/rank-humo.png", monthly: 58000, forever: 67000, caption: "Afsonaviy daraja" },
  { name: "QANQUS", image: "img/rank-qanqus.png", monthly: 49000, forever: 54000, caption: "Afsonaviy daraja" },
  { name: "SEMURG", image: "img/rank-semurg.png", monthly: 40000, forever: 45000, caption: "Noyob daraja" },
  { name: "AJDAR", image: "img/rank-ajdar.png", monthly: 31000, forever: 35000, caption: "Noyob daraja" },
  { name: "ARSLON", image: "img/rank-arslon.png", monthly: 25000, forever: 29000, caption: "Kuchli daraja" },
  { name: "YO‘LBARS", image: "img/rank-yolbars.png", monthly: 20000, forever: 24000, caption: "Kuchli daraja" },
  { name: "QOPLON", image: "img/rank-qoplon.png", monthly: 14000, forever: 18000, caption: "Jasur daraja" },
  { name: "LOCHIN", image: "img/rank-lochin.png", monthly: 8000, forever: 12000, caption: "Jasur daraja" },
  { name: "BO‘RI", image: "img/rank-bori.png", monthly: 5000, forever: 7000, caption: "Boshlang‘ich daraja" },
];

const tokenPackages = [
  { amount: 1000, price: 1500 },
  { amount: 2500, price: 3000 },
  { amount: 5000, price: 7000 },
  { amount: 10000, price: 12500 },
  { amount: 25000, price: 27000 },
  { amount: 50000, price: 62000 },
  { amount: 100000, price: 120000 },
];
const donateCasePrice = 20000;

const rankGrid = document.querySelector("#rank-grid");
const tokenGrid = document.querySelector("#token-grid");
const termSwitch = document.querySelector(".term-switch");
const termOptions = document.querySelectorAll(".term-option");
const rankDurationValue = document.querySelector("#rank-duration-value");
const minecraftUsername = document.querySelector("#minecraft-username");
const orderForm = document.querySelector("#rank-order-form");
const orderSummary = document.querySelector("#order-summary");
const orderHelp = document.querySelector("#order-help");
const orderSubmit = document.querySelector("#order-submit");
const rankPromoCode = document.querySelector("#rank-promo-code");
const rankPromoHelp = document.querySelector("#rank-promo-help");
const orderDiscount = document.querySelector("#order-discount");
const tokenMinecraftUsername = document.querySelector("#token-minecraft-username");
const tokenOrderForm = document.querySelector("#token-order-form");
const tokenOrderSummary = document.querySelector("#token-order-summary");
const tokenOrderHelp = document.querySelector("#token-order-help");
const tokenOrderSubmit = document.querySelector("#token-order-submit");
const tokenPromoCode = document.querySelector("#token-promo-code");
const tokenPromoHelp = document.querySelector("#token-promo-help");
const tokenOrderDiscount = document.querySelector("#token-order-discount");
const caseMinecraftUsername = document.querySelector("#case-minecraft-username");
const caseOrderForm = document.querySelector("#case-order-form");
const caseOrderDiscount = document.querySelector("#case-order-discount");
const caseOrderHelp = document.querySelector("#case-order-help");
const caseOrderSubmit = document.querySelector("#case-order-submit");
const casePromoCode = document.querySelector("#case-promo-code");
const casePromoHelp = document.querySelector("#case-promo-help");
const pages = document.querySelectorAll("[data-page]");
let selectedTerm = "monthly";
let selectedRank = null;
let selectedTokenPackage = null;
let currentPage = "home";

function formatPrice(price) {
  return `${new Intl.NumberFormat("uz-UZ").format(price)} so‘m`;
}

function formatTokenAmount(amount) {
  return new Intl.NumberFormat("en-US").format(amount).replace(/,/g, " ");
}

function calculatePrice(basePrice, promoValue) {
  const promoApplied = promoValue.trim().toUpperCase() === "DZTEAM";
  const discount = promoApplied ? Math.round(basePrice * 0.2) : 0;
  return {
    promoApplied,
    discount,
    total: basePrice - discount,
  };
}

function renderRanks() {
  rankGrid.innerHTML = ranks.map((rank, index) => {
    const duration = selectedTerm === "monthly" ? "30 kun" : "har doimgi";
    const isSelected = selectedRank === rank;
    return `
      <button class="rank-card" type="button" data-rank-index="${index}" aria-pressed="${isSelected}">
        <span class="rank-emblem" aria-hidden="true"><img src="${rank.image}" alt=""></span>
        <span class="rank-details">
          <span class="rank-name">${rank.name}</span>
          <span class="rank-caption">${rank.caption}</span>
        </span>
        <span class="rank-price">
          ${formatPrice(rank[selectedTerm])}
          <small>${duration}</small>
        </span>
        <span class="rank-select-indicator" aria-hidden="true">${isSelected ? "✓" : ""}</span>
      </button>`;
  }).join("");
  updateOrderForm();
}

function renderTokenPackages() {
  tokenGrid.innerHTML = tokenPackages.map((tokenPackage, index) => {
    const isSelected = selectedTokenPackage === tokenPackage;
    const isFeatured = index === tokenPackages.length - 1;
    return `
      <button class="token-card${isFeatured ? " is-featured" : ""}" type="button" data-token-index="${index}" aria-pressed="${isSelected}">
        <span class="token-card-icon" aria-hidden="true">✦</span>
        <span class="token-card-details">
          <strong>${formatTokenAmount(tokenPackage.amount)} TOKEN</strong>
          <small>${formatPrice(tokenPackage.price)}</small>
        </span>
        ${isFeatured ? '<span class="token-badge">ENG KATTA</span>' : ""}
        <span class="token-select-indicator" aria-hidden="true">${isSelected ? "✓" : ""}</span>
      </button>`;
  }).join("");
  updateTokenOrderForm();
}

function updateOrderForm() {
  const username = minecraftUsername.value;
  const isValidUsername = /^[A-Za-z0-9_]{3,16}$/.test(username);
  const promoValue = rankPromoCode.value.trim();
  const isValidPromo = promoValue.toUpperCase() === "DZTEAM";
  const pricing = selectedRank ? calculatePrice(selectedRank[selectedTerm], promoValue) : null;
  const hasInvalidPromo = Boolean(promoValue) && !isValidPromo;
  orderSubmit.disabled = !selectedRank || !isValidUsername || hasInvalidPromo;

  if (!selectedRank) {
    orderSummary.textContent = "Avval rank tanlang";
    orderDiscount.textContent = "";
    orderHelp.textContent = "Rankni tanlab, Minecraft nickingizni kiriting.";
  } else {
    const duration = selectedTerm === "monthly" ? "30 kunlik" : "har doimgi";
    orderSummary.textContent = `${selectedRank.name} · ${duration}`;
    orderDiscount.textContent = pricing.promoApplied
      ? `−${formatPrice(pricing.discount)} chegirma · Jami ${formatPrice(pricing.total)}`
      : hasInvalidPromo
        ? "Promo kod noto‘g‘ri — kodni tekshiring."
        : `Jami: ${formatPrice(pricing.total)}`;
    if (!username) {
      orderHelp.textContent = "Buyurtmani davom ettirish uchun Minecraft nickingizni kiriting.";
    } else if (!isValidUsername) {
      orderHelp.textContent = "Nick 3–16 ta belgi bo‘lsin: lotin harflari, raqam va _.";
    } else {
      orderHelp.textContent = "Davom eting — admin bilan tayyor buyurtma xabari ochiladi.";
    }
  }

  minecraftUsername.setAttribute("aria-invalid", String(Boolean(username) && !isValidUsername));
  rankPromoCode.setAttribute("aria-invalid", String(hasInvalidPromo));
  rankPromoHelp.textContent = !promoValue
    ? "Maxsus promo kod bo‘lsa, shu yerga kiriting"
    : isValidPromo
      ? "✅ 20% chegirma qo‘llandi"
      : "❌ Promo kod noto‘g‘ri.";
  rankPromoHelp.classList.toggle("is-valid", Boolean(promoValue) && isValidPromo);
  rankPromoHelp.classList.toggle("is-invalid", hasInvalidPromo);
}

function updateTokenOrderForm() {
  const username = tokenMinecraftUsername.value;
  const isValidUsername = /^[A-Za-z0-9_]{3,16}$/.test(username);
  const promoValue = tokenPromoCode.value.trim();
  const isValidPromo = promoValue.toUpperCase() === "DZTEAM";
  const pricing = selectedTokenPackage ? calculatePrice(selectedTokenPackage.price, promoValue) : null;
  const hasInvalidPromo = Boolean(promoValue) && !isValidPromo;
  tokenOrderSubmit.disabled = !selectedTokenPackage || !isValidUsername || hasInvalidPromo;

  if (!selectedTokenPackage) {
    tokenOrderSummary.textContent = "Avval paket tanlang";
    tokenOrderDiscount.textContent = "";
    tokenOrderHelp.textContent = "Paketni tanlab, Minecraft nickingizni kiriting.";
  } else {
    tokenOrderSummary.textContent = `${formatTokenAmount(selectedTokenPackage.amount)} TOKEN`;
    tokenOrderDiscount.textContent = pricing.promoApplied
      ? `−${formatPrice(pricing.discount)} chegirma · Jami ${formatPrice(pricing.total)}`
      : hasInvalidPromo
        ? "Promo kod noto‘g‘ri — kodni tekshiring."
        : `Jami: ${formatPrice(pricing.total)}`;
    if (!username) {
      tokenOrderHelp.textContent = "Buyurtmani davom ettirish uchun Minecraft nickingizni kiriting.";
    } else if (!isValidUsername) {
      tokenOrderHelp.textContent = "Nick 3–16 ta belgi bo‘lsin: lotin harflari, raqam va _.";
    } else {
      tokenOrderHelp.textContent = "Davom eting — admin bilan tayyor buyurtma xabari ochiladi.";
    }
  }

  tokenMinecraftUsername.setAttribute("aria-invalid", String(Boolean(username) && !isValidUsername));
  tokenPromoCode.setAttribute("aria-invalid", String(hasInvalidPromo));
  tokenPromoHelp.textContent = !promoValue
    ? "Maxsus promo kod bo‘lsa, shu yerga kiriting"
    : isValidPromo
      ? "✅ 20% chegirma qo‘llandi"
      : "❌ Promo kod noto‘g‘ri.";
  tokenPromoHelp.classList.toggle("is-valid", Boolean(promoValue) && isValidPromo);
  tokenPromoHelp.classList.toggle("is-invalid", hasInvalidPromo);
}

function updateCaseOrderForm() {
  const username = caseMinecraftUsername.value;
  const isValidUsername = /^[A-Za-z0-9_]{3,16}$/.test(username);
  const promoValue = casePromoCode.value.trim();
  const isValidPromo = promoValue.toUpperCase() === "DZTEAM";
  const pricing = calculatePrice(donateCasePrice, promoValue);
  const hasInvalidPromo = Boolean(promoValue) && !isValidPromo;
  caseOrderSubmit.disabled = !isValidUsername || hasInvalidPromo;
  caseOrderDiscount.textContent = pricing.promoApplied
    ? `−${formatPrice(pricing.discount)} chegirma · Jami ${formatPrice(pricing.total)}`
    : hasInvalidPromo
      ? "Promo kod noto‘g‘ri — kodni tekshiring."
      : `Jami: ${formatPrice(pricing.total)}`;
  caseOrderHelp.textContent = !username
    ? "Minecraft nickingizni kiriting."
    : !isValidUsername
      ? "Nick 3–16 ta belgi bo‘lsin: lotin harflari, raqam va _."
      : "Davom eting — admin bilan tayyor buyurtma xabari ochiladi.";

  caseMinecraftUsername.setAttribute("aria-invalid", String(Boolean(username) && !isValidUsername));
  casePromoCode.setAttribute("aria-invalid", String(hasInvalidPromo));
  casePromoHelp.textContent = !promoValue
    ? "Maxsus promo kod bo‘lsa, shu yerga kiriting"
    : isValidPromo
      ? "✅ 20% chegirma qo‘llandi"
      : "❌ Promo kod noto‘g‘ri.";
  casePromoHelp.classList.toggle("is-valid", Boolean(promoValue) && isValidPromo);
  casePromoHelp.classList.toggle("is-invalid", hasInvalidPromo);
}

function openTelegramOrder(message) {
  const telegramUrl = `https://t.me/Akbar_vc?text=${encodeURIComponent(message)}`;
  const webApp = window.Telegram && window.Telegram.WebApp;

  if (webApp && webApp.isVersionAtLeast("6.1") && typeof webApp.openTelegramLink === "function") {
    webApp.openTelegramLink(telegramUrl);
  } else {
    window.open(telegramUrl, "_blank", "noopener,noreferrer");
  }
}

rankGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-rank-index]");
  if (!card) return;

  const rankIndex = Number(card.dataset.rankIndex);
  if (!Number.isInteger(rankIndex) || rankIndex < 0 || rankIndex >= ranks.length) return;

  selectedRank = ranks[rankIndex];
  renderRanks();
  rankGrid.querySelector(`[data-rank-index="${ranks.indexOf(selectedRank)}"]`).focus();
});

tokenGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-token-index]");
  if (!card) return;

  const tokenIndex = Number(card.dataset.tokenIndex);
  if (!Number.isInteger(tokenIndex) || tokenIndex < 0 || tokenIndex >= tokenPackages.length) return;

  selectedTokenPackage = tokenPackages[tokenIndex];
  renderTokenPackages();
  tokenGrid.querySelector(`[data-token-index="${tokenIndex}"]`).focus();
});

termOptions.forEach((option) => {
  option.addEventListener("click", () => {
    selectedTerm = option.dataset.term;
    termOptions.forEach((item) => {
      const isSelected = item === option;
      item.classList.toggle("is-selected", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });
    termSwitch.classList.toggle("is-forever", selectedTerm === "forever");
    rankDurationValue.textContent = selectedTerm === "monthly" ? "30 kun" : "Har doimgi";
    renderRanks();
  });
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  updateOrderForm();
  if (!selectedRank || orderSubmit.disabled) return;

  const duration = selectedTerm === "monthly" ? "30 kunlik" : "Har doimgi";
  const basePrice = selectedRank[selectedTerm];
  const pricing = calculatePrice(basePrice, rankPromoCode.value);
  const message = [
    "⚔️ DELTA ZONE | ANARXIYA",
    "💳 RANK DONATE BUYURTMASI",
    "━━━━━━━━━━━━━━━━━━",
    `👤 Minecraft nick: ${minecraftUsername.value}`,
    `🏆 Rank: ${selectedRank.name}`,
    `⏳ Muddati: ${duration}`,
    `💵 Asl narxi: ${formatPrice(basePrice)}`,
    ...(pricing.promoApplied ? [
      "🎟 Promo kod: DZTEAM",
      `🏷 Chegirma: 20% (−${formatPrice(pricing.discount)})`,
    ] : []),
    `💰 Hisoblangan jami: ${formatPrice(pricing.total)}`,
    "📩 Buyurtmani tasdiqlab, to‘lov bo‘yicha ko‘rsatma yuboring.",
  ].join("\n");
  openTelegramOrder(message);
});

minecraftUsername.addEventListener("input", updateOrderForm);
rankPromoCode.addEventListener("input", updateOrderForm);
tokenPromoCode.addEventListener("input", updateTokenOrderForm);
tokenMinecraftUsername.addEventListener("input", updateTokenOrderForm);

tokenOrderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  updateTokenOrderForm();
  if (!selectedTokenPackage || tokenOrderSubmit.disabled) return;

  const pricing = calculatePrice(selectedTokenPackage.price, tokenPromoCode.value);
  const message = [
    "⚔️ DELTA ZONE | ANARXIYA",
    "✨ TOKEN BUYURTMASI",
    "━━━━━━━━━━━━━━━━━━",
    `👤 Minecraft nick: ${tokenMinecraftUsername.value}`,
    `💎 Token paketi: ${formatTokenAmount(selectedTokenPackage.amount)} TOKEN`,
    `💵 Asl narxi: ${formatPrice(selectedTokenPackage.price)}`,
    ...(pricing.promoApplied ? [
      "🎟 Promo kod: DZTEAM",
      `🏷 Chegirma: 20% (−${formatPrice(pricing.discount)})`,
    ] : []),
    `💰 Hisoblangan jami: ${formatPrice(pricing.total)}`,
    "📩 Buyurtmani tasdiqlab, to‘lov bo‘yicha ko‘rsatma yuboring.",
  ].join("\n");
  openTelegramOrder(message);
});

caseMinecraftUsername.addEventListener("input", updateCaseOrderForm);
casePromoCode.addEventListener("input", updateCaseOrderForm);

caseOrderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  updateCaseOrderForm();
  if (caseOrderSubmit.disabled) return;

  const pricing = calculatePrice(donateCasePrice, casePromoCode.value);
  const message = [
    "⚔️ DELTA ZONE | ANARXIYA",
    "🎁 DONATE CASE BUYURTMASI",
    "━━━━━━━━━━━━━━━━━━",
    `👤 Minecraft nick: ${caseMinecraftUsername.value}`,
    "📦 Mahsulot: Donate case",
    `💵 Asl narxi: ${formatPrice(donateCasePrice)}`,
    ...(pricing.promoApplied ? [
      "🎟 Promo kod: DZTEAM",
      `🏷 Chegirma: 20% (−${formatPrice(pricing.discount)})`,
    ] : []),
    `💰 Hisoblangan jami: ${formatPrice(pricing.total)}`,
    "📩 Buyurtmani tasdiqlab, to‘lov bo‘yicha ko‘rsatma yuboring.",
  ].join("\n");
  openTelegramOrder(message);
});

function selectPage(name) {
  currentPage = name;
  pages.forEach((page) => {
    page.hidden = page.dataset.page !== name;
  });
  if (window.Telegram && window.Telegram.WebApp) {
    const webApp = window.Telegram.WebApp;
    if (webApp.isVersionAtLeast("6.1")) {
      if (name === "home") {
        webApp.BackButton.hide();
      } else {
        webApp.BackButton.show();
      }
      webApp.HapticFeedback?.selectionChanged();
    }
  }
}

document.querySelectorAll("[data-page-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    selectPage(link.dataset.pageLink);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

if (window.Telegram && window.Telegram.WebApp) {
  const webApp = window.Telegram.WebApp;
  webApp.ready();
  webApp.expand();
  if (webApp.isVersionAtLeast("6.1")) {
    webApp.setHeaderColor("#f5f8fc");
    webApp.setBackgroundColor("#f5f8fc");
    webApp.BackButton.onClick(() => selectPage("home"));
    if (currentPage === "home") {
      webApp.BackButton.hide();
    }
  }
}

renderRanks();
renderTokenPackages();
