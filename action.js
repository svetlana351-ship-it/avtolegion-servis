(function () {
  "use strict";

  /* ---------- зоны территории: переключают фото и подпись ---------- */
  var zoneBox = document.querySelector("[data-zones]");
  if (zoneBox) {
    var zonePhoto = zoneBox.querySelector("[data-zone-photo]");
    var zoneName = zoneBox.querySelector("[data-zone-name]");
    var zoneText = zoneBox.querySelector("[data-zone-text]");
    var zoneBtns = Array.prototype.slice.call(zoneBox.querySelectorAll("[data-zone]"));
    var zonesData = [
      { name: "Фасад", text: "Новорядская, 120А: въезд, парковка и два этажа сервиса", src: "assets/hero-facade.webp", alt: "Фасад автосервиса АвтоЛегион-Сервис" },
      { name: "Приёмка", text: "Встречаем, слушаем и оформляем заказ-наряд", src: "assets/zone-reception.webp", alt: "Ресепшн автосервиса АвтоЛегион-Сервис" },
      { name: "Слесарный цех", text: "Подъёмники, ТО, двигатель, ходовая и тормоза", src: "assets/zone-box.webp", alt: "Слесарный цех с подъёмниками и машинами" },
      { name: "Кузовной цех", text: "Рихтовка, сварка, бамперы и восстановление кузова", src: "assets/zone-body.webp", alt: "Кузовной цех с оборудованием" },
      { name: "Малярка", text: "Покрасочная камера, подбор цвета, сушка", src: "assets/zone-paint.webp", alt: "Покрасочная камера, машина под плёнкой" },
      { name: "Шиномонтаж", text: "Балансировка, переобувка, хранение шин", src: "assets/zone-tires.webp", alt: "Шиномонтажный участок с колёсами и станком" },
      { name: "Мойка", text: "Мойка кузова и химчистка салона", src: "assets/zone-wash.webp", alt: "Мойка автомобиля в пене" },
      { name: "Кафе", text: "Обеды и кофе на втором этаже, окна в цех. Работает 9–19", src: "assets/zone-cafe.webp", alt: "Вход с табличками КАФЕ и СЕРВИС" }
    ];
    var zoneCurrent = 0;
    var zoneTimer = null;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function paintZone(i) {
      var z = zonesData[i];
      if (!z || i === zoneCurrent) return;
      zoneCurrent = i;
      if (zoneName) zoneName.textContent = z.name;
      if (zoneText) zoneText.textContent = z.text;
      zoneBtns.forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === i)); });

      if (!zonePhoto) return;
      zonePhoto.classList.add("is-swap");
      window.setTimeout(function () {
        zonePhoto.src = z.src;
        zonePhoto.alt = z.alt;
        var done = function () { zonePhoto.classList.remove("is-swap"); };
        if (zonePhoto.decode) { zonePhoto.decode().then(done).catch(done); } else { done(); }
      }, reduce ? 0 : 160);
    }

    function stopZones() { if (zoneTimer) { clearInterval(zoneTimer); zoneTimer = null; } }
    function startZones() {
      if (reduce) return;
      stopZones();
      zoneTimer = setInterval(function () { paintZone((zoneCurrent + 1) % zonesData.length); }, 5200);
    }

    zoneBtns.forEach(function (b, i) {
      b.addEventListener("click", function () { stopZones(); paintZone(i); });
      b.addEventListener("pointerenter", function () { stopZones(); paintZone(i); });
    });
    zoneBox.addEventListener("focusin", stopZones);
    startZones();
  }

  /* ---------- кадры: колода (по мотивам VS-42) ---------- */
  var deck = document.querySelector("[data-deck]");
  if (deck) {
    var deckScene = deck.querySelector("[data-scene]");
    var deckWorks = [
      { num: "01", title: "Слесарный цех: машины в работе", src: "assets/zone-box.webp", alt: "Слесарный цех с подъёмниками и машинами в работе" },
      { num: "02", title: "Кузовной цех", src: "assets/zone-body.webp", alt: "Кузовной цех: верстаки и оборудование" },
      { num: "03", title: "Покрасочная камера", src: "assets/zone-paint.webp", alt: "Покрасочная камера с машиной" },
      { num: "04", title: "Склад запчастей", src: "assets/deck-parts.webp", alt: "Запчасти и масла на складе сервиса" }
    ];
    var deckCount = deckWorks.length;
    var deckNowNum = deck.querySelector("[data-now-num]");
    var deckNowTitle = deck.querySelector("[data-now-title]");
    var deckCountEl = deck.querySelector("[data-count]");
    var deckPrev = deck.querySelector('[data-step="-1"]');
    var deckNext = deck.querySelector('[data-step="1"]');
    var deckLive = deck.querySelector("[data-live]");
    var deckCards = [];
    var deckIndex = 0;

    deckWorks.forEach(function (w) {
      var el = document.createElement("div");
      el.className = "deck-card";
      var im = document.createElement("img");
      im.src = w.src; im.alt = w.alt; im.width = 1200; im.height = 800; im.draggable = false;
      var cap = document.createElement("p");
      cap.className = "deck-cap";
      cap.innerHTML = "<b>" + w.num + "</b><span>" + w.title + "</span>";
      el.appendChild(im); el.appendChild(cap);
      deckScene.appendChild(el);
      deckCards.push(el);
    });

    function deckRender() {
      deckCards.forEach(function (card, i) {
        var off = i - deckIndex;
        if (off < 0) {
          card.style.transform = "translate3d(0,420px,0) rotate(-7deg)";
          card.style.opacity = "0";
          card.style.zIndex = String(100 + i);
          card.style.pointerEvents = "none";
        } else if (off === 0) {
          card.style.transform = "translate3d(0,0,0) rotate(0deg)";
          card.style.opacity = "1";
          card.style.zIndex = "300";
          card.style.pointerEvents = "auto";
        } else if (off <= 3) {
          card.style.transform = "translate3d(0," + (-16 * off) + "px,0) scale(" + (1 - 0.04 * off) + ")";
          card.style.opacity = String(Math.max(0, 1 - 0.2 * off));
          card.style.zIndex = String(290 - off);
          card.style.pointerEvents = "none";
        } else {
          card.style.opacity = "0";
          card.style.pointerEvents = "none";
        }
      });
      deckNowNum.textContent = deckWorks[deckIndex].num;
      deckNowTitle.textContent = deckWorks[deckIndex].title;
      deckCountEl.textContent = String(deckIndex + 1);
      if (deckPrev) deckPrev.disabled = deckIndex === 0;
      if (deckNext) deckNext.disabled = deckIndex === deckCount - 1;
      if (deckLive) deckLive.textContent = deckWorks[deckIndex].num + ", " + deckWorks[deckIndex].title;
    }

    function deckGo(dir) {
      var next = Math.max(0, Math.min(deckCount - 1, deckIndex + dir));
      if (next === deckIndex) return;
      deckIndex = next;
      deckRender();
    }

    if (deckPrev) deckPrev.addEventListener("pointerdown", function (e) { e.preventDefault(); deckGo(-1); });
    if (deckNext) deckNext.addEventListener("pointerdown", function (e) { e.preventDefault(); deckGo(1); });
    deckScene.addEventListener("click", function () { deckGo(1); });
    deckScene.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " " || e.key === "Enter") { e.preventDefault(); deckGo(1); }
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); deckGo(-1); }
      else if (e.key === "Home") { e.preventDefault(); deckIndex = 0; deckRender(); }
      else if (e.key === "End") { e.preventDefault(); deckIndex = deckCount - 1; deckRender(); }
    });

    deckRender();
  }

  /* ---------- отзывы-открытки ---------- */
  var ts = document.querySelector("[data-ts]");
  if (ts) {
    var tsCards = Array.prototype.slice.call(ts.querySelectorAll("[data-ts-card]"));

    tsCards.forEach(function (card) {
      var btn = card.querySelector("[data-ts-toggle]");
      if (!btn) return;
      btn.addEventListener("click", function () {
        var open = card.classList.contains("is-open");
        tsCards.forEach(function (other) {
          other.classList.remove("is-open");
          var ob = other.querySelector("[data-ts-toggle]");
          if (ob) ob.setAttribute("aria-expanded", "false");
        });
        if (!open) {
          card.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });

    if ("IntersectionObserver" in window) {
      var tsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            tsObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      tsCards.forEach(function (card) { tsObserver.observe(card); });
    } else {
      tsCards.forEach(function (card) { card.classList.add("is-in"); });
    }
  }

  /* ---------- заявка по шагам: услуга, день, время ---------- */
  var bkBooking = document.querySelector("[data-bk-booking]");
  if (bkBooking) {
    var bkDaysBox = bkBooking.querySelector("[data-bk-days]");
    var bkTimesBox = bkBooking.querySelector("[data-bk-times]");
    var bkBubble = bkBooking.querySelector("[data-bk-bubble]");
    var bkCopied = document.querySelector("[data-bk-copied]");
    var BK_TG = "legionservis";
    var bkMessage = bkBooking.dataset.message || "";

    var bkSetMessage = function (text) {
      bkMessage = text;
      if (bkBubble) bkBubble.textContent = text;
    };

    var bkRub = function (n) {
      return Math.round(n).toLocaleString("ru-RU").replace(/[\u00a0\u202f ]/g, " ") + " ₽";
    };

    var bkClosed = (bkBooking.dataset.closed || "").split(",").filter(Boolean).map(Number);
    var bkSlots = (bkBooking.dataset.slots || "").split(",").filter(Boolean);
    var bkWeekdays = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];
    var bkMonths = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
    var bkToday = new Date();
    var bkMade = 0;
    var bkDaysTotal = Number(bkBooking.dataset.days) || 7;

    for (var i = 0; bkMade < bkDaysTotal && i < 21; i++) {
      var bkDate = new Date(bkToday);
      bkDate.setDate(bkToday.getDate() + i);
      if (bkClosed.indexOf(bkDate.getDay()) !== -1) continue;
      var bkLabel = i === 0 ? "Сегодня" : i === 1 ? "Завтра" : bkWeekdays[bkDate.getDay()] + ", " + bkDate.getDate() + " " + bkMonths[bkDate.getMonth()];
      var bkFull = (i < 2 ? bkLabel.toLowerCase() + ", " : "") + bkWeekdays[bkDate.getDay()] + " " + bkDate.getDate() + " " + bkMonths[bkDate.getMonth()];
      bkDaysBox.insertAdjacentHTML("beforeend",
        '<label class="bk-chip"><input type="radio" name="day" value="' + bkMade + '" data-full="' + bkFull + '"' + (bkMade === 0 ? " checked" : "") + "><span>" + bkLabel + "</span></label>");
      bkMade++;
    }

    var bkDrawTimes = function () {
      var bkFirstDay = bkDaysBox.querySelector("input:checked");
      var bkIsToday = bkFirstDay && bkFirstDay.value === "0";
      var bkNowHours = bkToday.getHours() + bkToday.getMinutes() / 60;
      var bkFirstFree = true;
      bkTimesBox.innerHTML = "";

      bkSlots.forEach(function (time) {
        var parts = time.split(":").map(Number);
        var bkPast = bkIsToday && parts[0] + parts[1] / 60 <= bkNowHours + 1;
        bkTimesBox.insertAdjacentHTML("beforeend",
          '<label class="bk-chip"' + (bkPast ? ' aria-disabled="true"' : "") + '><input type="radio" name="time" value="' + time + '"' +
          (bkPast ? " disabled" : bkFirstFree ? " checked" : "") + "><span>" + time + "</span></label>");
        if (!bkPast) bkFirstFree = false;
      });

      if (bkFirstFree) {
        bkTimesBox.insertAdjacentHTML("beforeend", '<p class="bk-empty">На сегодня окна закончились – выберите другой день.</p>');
      }
    };

    var bkUpdate = function () {
      var bkService = bkBooking.querySelector("input[name=svc]:checked");
      var bkDay = bkDaysBox.querySelector("input:checked");
      var bkTime = bkTimesBox.querySelector("input:checked");
      var bkPrice = bkService && bkService.dataset.price
        ? " (" + (bkService.dataset.from ? "от " : "") + bkRub(Number(bkService.dataset.price)) + ")"
        : "";
      bkSetMessage(bkBooking.dataset.message
        .replace("{услуга}", bkService ? bkService.dataset.name + bkPrice : "")
        .replace("{день}", bkDay ? bkDay.dataset.full : "")
        .replace("{время}", bkTime ? bkTime.value : "время уточню"));
    };

    bkDaysBox.addEventListener("change", function () { bkDrawTimes(); bkUpdate(); });
    bkBooking.addEventListener("change", bkUpdate);

    bkDrawTimes();
    if (!bkTimesBox.querySelector("input:not([disabled])")) {
      var bkNextDay = bkDaysBox.querySelectorAll("input")[1];
      if (bkNextDay) { bkNextDay.checked = true; bkDrawTimes(); }
    }
    bkUpdate();

    bkBooking.addEventListener("click", async function (e) {
      var bkLink = e.target.closest("[data-bk-msg]");
      if (!bkLink) return;
      e.preventDefault();

      try { await navigator.clipboard.writeText(bkMessage); } catch (err) {}
      if (bkCopied) {
        bkCopied.hidden = false;
        setTimeout(function () { bkCopied.hidden = true; }, 5000);
      }
      window.open("https://t.me/" + BK_TG, "_blank", "noopener");
    });
  }
})();
