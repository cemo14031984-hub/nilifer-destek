const copyButton = document.querySelector("#copyIban");
const iban = document.querySelector("#iban");
const toast = document.querySelector("#toast");
const supportOptions = document.querySelectorAll(".support-option");
const modal = document.querySelector("#optionsModal");
const optionGrid = document.querySelector("#optionGrid");
const optionsTitle = document.querySelector("#optionsTitle");
const optionsEyebrow = document.querySelector("#optionsEyebrow");

const detailedOptions = {
  food: {
    eyebrow: "Yemek desteği",
    title: "Ne götürmek istersiniz?",
    groups: [
      ["Kuru fasulye", "170-250 TL"], ["Güveçte nohut", "165-230 TL"],
      ["Patlıcan musakka", "210-280 TL"], ["İzmir köfte", "250-340 TL"],
      ["Tavuk sote", "195-270 TL"], ["Sebzeli tavuk haşlama", "200-260 TL"],
      ["Karnıyarık", "220-300 TL"], ["Etli türlü / güveç", "280-380 TL"],
      ["Tas kebabı", "320-450 TL"], ["Zeytinyağlı taze fasulye", "160-220 TL"],
      ["Mercimek çorbası", "110-150 TL"], ["Lahmacun", "160-320 TL"],
      ["Kıymalı / kaşarlı pide", "280-400 TL"], ["Adana / Urfa kebap", "450-580 TL"],
      ["İskender kebap", "520-620 TL"], ["Et döner porsiyon / dürüm", "380-550 TL"],
      ["Tavuk döner dürüm", "190-260 TL"], ["Izgara köfte", "340-450 TL"],
      ["Tavuk şiş", "320-420 TL"], ["Beyti sarma kebap", "480-600 TL"],
      ["Hamburger menü", "350-480 TL"], ["Orta boy karışık pizza", "380-520 TL"],
      ["Tavuklu pilav", "150-200 TL"], ["Çiğ köfte dürüm", "90-130 TL"],
      ["Kumru", "180-250 TL"], ["Kokoreç yarım ekmek", "240-320 TL"],
      ["Tantuni et / tavuk", "180-300 TL"], ["Kayseri mantısı", "300-400 TL"],
      ["Kremalı mantarlı makarna", "260-360 TL"], ["Kıymalı / peynirli su böreği", "160-230 TL"]
    ]
  },
  home: {
    eyebrow: "Ev ihtiyacı",
    title: "Ev için ne alınsın?",
    groups: [
      ["Kamp çadırı 2-3 kişilik", "800-1.200 TL"],
      ["Köpük kamp matı 8 mm", "350-450 TL"],
      ["Mevsimlik uyku tulumu", "800-1.100 TL"],
      ["Şişme kamp yastığı", "120-200 TL"],
      ["Aydınlatma ekipmanı", "150-250 TL"],
      ["Su bidonu ve kamp ocağı", "600-900 TL"],
      ["Kamp kurulumu toplam", "2.800-4.100 TL"],
      ["Sünger veya yer yatağı", "1.800-3.000 TL"],
      ["İkinci el tek kişilik baza ve yatak", "3.500-5.500 TL"],
      ["Yorgan ve yastık seti", "700-1.000 TL"],
      ["Çarşaf ve nevresim takımı", "500-800 TL"],
      ["Metal borulu bez gardırop", "550-850 TL"],
      ["Yatak odası yer yatağıyla toplam", "3.550-5.650 TL"],
      ["İkinci el buzdolabı", "5.500-9.000 TL"],
      ["Tekli elektrikli ocak", "650-1.000 TL"],
      ["Elektrikli su ısıtıcısı", "300-450 TL"],
      ["Tencere, tava ve bıçak seti", "900-1.400 TL"],
      ["Tabak, çatal, kaşık ve bardak seti", "500-800 TL"],
      ["Mutfak toplam", "7.850-12.650 TL"],
      ["İkinci el çamaşır makinesi", "6.500-10.000 TL"],
      ["Banyo havlu seti", "250-400 TL"],
      ["Çamaşır kurutmalığı", "350-500 TL"],
      ["Kova, paspas ve çöp kovası", "300-450 TL"],
      ["Banyo ve temizlik toplam", "7.400-11.350 TL"],
      ["İkinci el tekli çekyat veya minder", "600-4.500 TL"],
      ["Katlanır masa ve tabure", "1.200-2.000 TL"],
      ["Perde ve uzatma kablosu", "600-1.000 TL"],
      ["Oturma ve genel toplam", "2.400-7.500 TL"]
    ]
  },
  pet: {
    eyebrow: "Evcil hayvana yardım",
    title: "Kemirgen bakımı için ne alınsın?",
    groups: [
      ["Ekonomik karışım yem 500 gr", "60-110 TL"],
      ["Standart yem 750 gr-1 kg", "125-220 TL"],
      ["Özel fare peleti 500 gr-1 kg", "250-430 TL"],
      ["Ekonomik büyük boy pelet 1-2 kg", "75-320 TL"],
      ["Kemirme taşı / mineral blok", "35-80 TL"],
      ["Kuru yonca / çayır otu", "90-130 TL"],
      ["Kurutulmuş un kurdu 50-100 gr", "80-160 TL"],
      ["Ödül krakeri / kemirme çubuğu", "65-120 TL"]
    ]
  }
};

function openOptions(type) {
  const data = detailedOptions[type];
  optionsEyebrow.textContent = data.eyebrow;
  optionsTitle.textContent = data.title;
  optionGrid.innerHTML = data.groups.map(([name, price]) => `
    <button class="option-item" type="button" data-choice="${name} ${price}">
      <span>${name}</span><strong>${price}</strong>
    </button>
  `).join("");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeOptions() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => openOptions(button.dataset.open));
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", closeOptions);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeOptions();
  }
});

optionGrid.addEventListener("click", (event) => {
  const item = event.target.closest(".option-item");
  if (!item) return;
  addToBasket(item.querySelector("span").textContent, item.querySelector("strong").textContent);
  closeOptions();
  toast.textContent = "Sepete eklendi";
  toast.classList.add("visible");
  window.setTimeout(() => {
    toast.classList.remove("visible");
    toast.textContent = "IBAN kopyalandı";
  }, 2200);
});

const basketPanel = document.querySelector("#basketPanel");
const basketBackdrop = document.querySelector("#basketBackdrop");
const basketItems = document.querySelector("#basketItems");
const basketCount = document.querySelector("#basketCount");
const basketTotal = document.querySelector("#basketTotal");
const basketKey = "nilifer-destek-sepet";

let basket = JSON.parse(localStorage.getItem(basketKey) || "[]");

function priceFromRange(priceText) {
  const numbers = priceText.match(/\d[\d.]*/g);
  if (!numbers) return 0;
  const values = numbers.map((value) => Number(value.replace(".", "")));
  return values.length > 1
    ? Math.round((values[0] + values[1]) / 2)
    : values[0];
}

function saveBasket() {
  localStorage.setItem(basketKey, JSON.stringify(basket));
  renderBasket();
}

function addToBasket(name, priceText) {
  const existing = basket.find((item) => item.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    basket.push({ name, priceText, price: priceFromRange(priceText), quantity: 1 });
  }
  saveBasket();
  openBasket();
}

function renderBasket() {
  const count = basket.reduce((sum, item) => sum + item.quantity, 0);
  const total = basket.reduce((sum, item) => sum + item.price * item.quantity, 0);
  basketCount.textContent = count;
  basketTotal.textContent = `${total.toLocaleString("tr-TR")} TL`;

  if (!basket.length) {
    basketItems.innerHTML = '<p class="basket-empty">Sepetiniz henüz boş.</p>';
    return;
  }

  basketItems.innerHTML = basket.map((item, index) => `
    <div class="basket-item">
      <div>
        <div class="basket-item-name">${item.name}</div>
        <div class="basket-item-price">${item.priceText} · orta tutar ${item.price} TL</div>
      </div>
      <strong>${(item.price * item.quantity).toLocaleString("tr-TR")} TL</strong>
      <div class="basket-controls">
        <button type="button" data-basket-action="decrease" data-index="${index}" aria-label="Adet azalt">−</button>
        <strong>${item.quantity}</strong>
        <button type="button" data-basket-action="increase" data-index="${index}" aria-label="Adet artır">+</button>
        <button class="basket-remove" type="button" data-basket-action="remove" data-index="${index}">Kaldır</button>
      </div>
    </div>
  `).join("");
}

function openBasket() {
  basketPanel.classList.add("open");
  basketPanel.setAttribute("aria-hidden", "false");
  basketBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeBasket() {
  basketPanel.classList.remove("open");
  basketPanel.setAttribute("aria-hidden", "true");
  basketBackdrop.hidden = true;
  document.body.style.overflow = "";
}

document.querySelector("#openBasket").addEventListener("click", openBasket);
document.querySelector("#closeBasket").addEventListener("click", closeBasket);
basketBackdrop.addEventListener("click", closeBasket);

basketItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-basket-action]");
  if (!button) return;
  const index = Number(button.dataset.index);
  const action = button.dataset.basketAction;
  if (action === "increase") basket[index].quantity += 1;
  if (action === "decrease") basket[index].quantity -= 1;
  if (action === "remove" || basket[index].quantity < 1) basket.splice(index, 1);
  saveBasket();
});

document.querySelector("#goPayment").addEventListener("click", () => {
  if (!basket.length) {
    toast.textContent = "Önce sepete ürün ekleyin";
    toast.classList.add("visible");
    window.setTimeout(() => toast.classList.remove("visible"), 2200);
    return;
  }

  const code = `NLF-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  document.querySelector("#paymentCode").textContent = code;
  document.querySelector("#paymentCodeBox").hidden = false;
  const copyText = document.querySelector(".donation-copy p");
  copyText.innerHTML = `Havale açıklamasına <strong>${code}</strong> yazın.`;
  closeBasket();
  document.querySelector("#bagis").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#copyCode").addEventListener("click", async () => {
  const code = document.querySelector("#paymentCode").textContent;
  await navigator.clipboard.writeText(code).catch(() => {});
  toast.textContent = "Ödeme kodu kopyalandı";
  toast.classList.add("visible");
  window.setTimeout(() => toast.classList.remove("visible"), 1800);
});

renderBasket();

supportOptions.forEach((option) => {
  option.addEventListener("click", () => {
    supportOptions.forEach((item) => item.classList.remove("active"));
    option.classList.add("active");

    const purpose = option.dataset.purpose;
    const copyText = document.querySelector(".donation-copy p");
    copyText.innerHTML = `Bağış açıklamasına <strong>ELIF NILIFER ${purpose}</strong> yazabilirsiniz.`;
  });
});

copyButton.addEventListener("click", async () => {
  const text = iban.textContent.replace(/\s/g, "");

  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const input = document.createElement("textarea");
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    input.remove();
  }

  toast.classList.add("visible");
  window.setTimeout(() => toast.classList.remove("visible"), 1800);
});
