const state = {
  dialed: "",
  pin: "4444",
  bankPin: "4321",
  zaadBalance: 500.0,
  bankBalance: 1250.0,
  accountNumber: "4564875-543268999",
  recipientPhone: "",
  currentRoute: null,
  history: [
    "Lacag dirid: 634000000 — $25.00",
    "Ku iibso: Merchant 102 — $12.50",
    "E-voucher: Internet $1.00"
  ]
};

const dialDisplay = document.getElementById("dialDisplay");
const ussdOverlay = document.getElementById("ussdOverlay");
const ussdTitle = document.getElementById("ussdTitle");
const ussdBody = document.getElementById("ussdBody");
const ussdInput = document.getElementById("ussdInput");
const ussdCancel = document.getElementById("ussdCancel");
const ussdSend = document.getElementById("ussdSend");

function updateDialDisplay() {
  dialDisplay.textContent = state.dialed;
}

function openUssd(title, body, route, isPassword = false, placeholder = "Enter here") {
  state.currentRoute = route;
  ussdTitle.textContent = title;
  ussdBody.textContent = body;
  ussdInput.type = isPassword ? "password" : "text";
  ussdInput.placeholder = placeholder;
  ussdInput.value = "";
  ussdOverlay.hidden = false;
  setTimeout(() => ussdInput.focus(), 30);
}

function closeUssd() {
  state.currentRoute = null;
  ussdOverlay.hidden = true;
}

function showMainMenu() {
  openUssd(
    "ZAAD",
    "<-ZAAD SERVICES->\n\n" +
      "1. Eeg hadhaagaga\n" +
      "2. Lacag dirid\n" +
      "3. Lacag la bixid\n" +
      "4. Ku iibso\n" +
      "5. Itus dhaqdhaqaaga\n" +
      "6. E-voucher (Recharge)\n" +
      "7. Maareynta\n" +
      "8. Darasalaam Bank\n" +
      "9. TAAJ\n" +
      "00. ka bax",
    "main"
  );
}

function showHistoryMenu() {
  openUssd(
    "ZAAD",
    "Itus dhaqdhaqaaga\n\n" +
      "1. Dhaqdhaqaaga kaliya\n" +
      "2. Warbixin Kooban\n" +
      "00. Ka bax",
    "history"
  );
}

function showVoucherMenu() {
  openUssd(
    "ZAAD",
    "E-voucher (Recharge)\n\n" +
      "1. Ku hadal (Prepaid)\n" +
      "2. Internet\n" +
      "3. Kaafiye\n" +
      "00. Exit",
    "voucher"
  );
}

function showInternetMenu() {
  openUssd(
    "ZAAD",
    "Internet\n\n" +
      "1. Ku shubo (Internet)\n" +
      "2. Ugu shub qof kale\n" +
      "00. Back",
    "internet"
  );
}

function showInternetBundles() {
  openUssd(
    "ZAAD",
    "Xidhmooyinka Internet-ka\n\n" +
      "1. KEYNAAN $0.5\n" +
      "2. FURSADA MAANTA-$1\n" +
      "3. UNLIMITED\n" +
      "4. XIDHMO FURAN\n" +
      "5. XIDHMO CASRI AH\n" +
      "00. Back",
    "internet_bundles"
  );
}

function showManagementMenu() {
  openUssd(
    "ZAAD",
    "Maareynta\n\n" +
      "1. Beddel lambarka Sirta ah\n" +
      "2. Beddel SIM/mobile\n" +
      "3. Beddel luuqadda\n" +
      "4. Wargelin mobile Lumay\n" +
      "5. Activate WAAFI\n" +
      "00. Back",
    "management"
  );
}

function showBankMenu() {
  openUssd(
    "Darasalaam Bank",
    "1. Eeg hadhaagaaga\n" +
      "2. Lacag dhigasho\n" +
      "3. Lacag qaadasho\n" +
      "4. E-Deposit\n" +
      "5. ACC-TO-ACC\n" +
      "6. Beddel PIN-ka Bangiga\n" +
      "7. Furo KAAFI Mobile Banking\n" +
      "00. Ka bax",
    "bank"
  );
}

function showTaajMenu() {
  openUssd(
    "ZAAD",
    "TAAJ\n\n" +
      "1. Xawaalad dirid\n" +
      "2. Xogta Xawaalada\n" +
      "3. La xiriir Taaj\n" +
      "00. Back",
    "taaj"
  );
}

function handleSend() {
  const val = ussdInput.value.trim();
  const route = state.currentRoute;

  if (val === "00" && route !== "pin") {
    if (route === "internet_bundles") return showInternetMenu();
    if (route === "internet") return showVoucherMenu();
    if (route === "main") return closeUssd();
    return showMainMenu();
  }

  switch (route) {
    case "pin":
      if (val === state.pin) {
        showMainMenu();
      } else {
        openUssd("ZAAD", "PIN khaldan (isku day 1234).\n\n00. Ka bax", "pin", true, "PIN");
      }
      break;

    case "main":
      if (val === "1") {
        openUssd(
          "ZAAD",
          `<-ZAAD SERVICES->\n\nXisaabtaada (${state.accountNumber})\nHadhaageedu waa $${state.zaadBalance.toFixed(2)}\n\n00. Back`,
          "info"
        );
      } else if (val === "2") {
        openUssd("Lacag dirid", "Fadlan geli lambarka qofka:", "send_phone", false, "Mobile");
      } else if (val === "3") {
        openUssd("Lacag la bixid", "Fadlan geli Agent ID:", "withdraw_agent", false, "Agent ID");
      } else if (val === "4") {
        openUssd("Ku iibso", "Fadlan geli Merchant ID:", "buy_merchant", false, "Merchant ID");
      } else if (val === "5") {
        showHistoryMenu();
      } else if (val === "6") {
        showVoucherMenu();
      } else if (val === "7") {
        showManagementMenu();
      } else if (val === "8") {
        showBankMenu();
      } else if (val === "9") {
        showTaajMenu();
      } else {
        openUssd("ZAAD", "Doorasho khaldan.\n\n00. Back", "info");
      }
      break;

    case "send_phone":
      state.recipientPhone = val;
      openUssd("Lacag dirid", `Geli lacagta loo dirayo ${val}:`, "send_amount", false, "Amount ($)");
      break;

    case "send_amount": {
      const amount = parseFloat(val);
      if (isNaN(amount) || amount <= 0 || amount > state.zaadBalance) {
        openUssd("ZAAD", "Lacag aan sax ahayn ama hadhaagaa kuma filna.\n\n00. Back", "info");
        return;
      }
      state.zaadBalance -= amount;
      state.history.unshift(`Lacag dirid: ${state.recipientPhone} — $${amount.toFixed(2)}`);
      openUssd(
        "ZAAD",
        `Waxaad $${amount.toFixed(2)} u dirtay ${state.recipientPhone}.\nHadhaaga cusub: $${state.zaadBalance.toFixed(2)}\n\n00. Back`,
        "info"
      );
      break;
    }

    case "withdraw_agent":
      state.recipientPhone = val;
      openUssd("Lacag la bixid", `Geli lacagta laga baxayo Agent ${val}:`, "withdraw_amount", false, "Amount ($)");
      break;

    case "withdraw_amount": {
      const amount = parseFloat(val);
      if (isNaN(amount) || amount <= 0 || amount > state.zaadBalance) {
        openUssd("ZAAD", "Lacag aan sax ahayn.\n\n00. Back", "info");
        return;
      }
      state.zaadBalance -= amount;
      state.history.unshift(`La bixid: Agent ${state.recipientPhone} — $${amount.toFixed(2)}`);
      openUssd("ZAAD", `Waxaad kala baxday $${amount.toFixed(2)}.\n\n00. Back`, "info");
      break;
    }

    case "buy_merchant":
      state.recipientPhone = val;
      openUssd("Ku iibso", `Geli lacagta Merchant ${val}:`, "buy_amount", false, "Amount ($)");
      break;

    case "buy_amount": {
      const amount = parseFloat(val);
      if (isNaN(amount) || amount <= 0 || amount > state.zaadBalance) {
        openUssd("ZAAD", "Lacag aan sax ahayn.\n\n00. Back", "info");
        return;
      }
      state.zaadBalance -= amount;
      state.history.unshift(`Ku iibso: Merchant ${state.recipientPhone} — $${amount.toFixed(2)}`);
      openUssd("ZAAD", `Waad ku iibsatay $${amount.toFixed(2)}.\n\n00. Back`, "info");
      break;
    }

    case "history":
      if (val === "1") {
        openUssd("ZAAD", `Dhaqdhaqaaga kaliya:\n${state.history[0]}\n\n00. Back`, "info");
      } else if (val === "2") {
        openUssd("ZAAD", `Warbixin Kooban:\n${state.history.join("\n")}\n\n00. Back`, "info");
      } else {
        showHistoryMenu();
      }
      break;

    case "voucher":
      if (val === "1") {
        openUssd("Ku hadal", "Geli lambarka iyo lacagta (tusaale: 634000000 2):", "prepaid_done", false, "63xxxxxxx 2");
      } else if (val === "2") {
        showInternetMenu();
      } else if (val === "3") {
        openUssd("Kaafiye", "Kaafiye waa la firfircoonaysiiyay (Demo).\n\n00. Back", "info");
      } else {
        showVoucherMenu();
      }
      break;

    case "prepaid_done":
      openUssd("ZAAD", `Ku hadal waa la diray: ${val}\n\n00. Back`, "info");
      break;

    case "internet":
      if (val === "1" || val === "2") {
        showInternetBundles();
      } else {
        showInternetMenu();
      }
      break;

    case "internet_bundles": {
      const prices = { "1": 0.5, "2": 1.0, "3": 15.0, "4": 10.0, "5": 5.0 };
      if (!prices[val]) return showInternetBundles();
      const price = prices[val];
      if (price > state.zaadBalance) {
        return openUssd("ZAAD", "Hadhaagaagu kuma filna.\n\n00. Back", "info");
      }
      state.zaadBalance -= price;
      openUssd("ZAAD", `Xidhmada Internet-ka ($${price.toFixed(2)}) waa la diray.\n\n00. Back`, "info");
      break;
    }

    case "management":
      if (val === "1") {
        openUssd("Maareynta", "Geli PIN-ka cusub (4 god):", "new_pin", true, "New PIN");
      } else if (val === "2") {
        openUssd("Maareynta", "Codsiga SIM/mobile waa la diiwaangeliyay.\n\n00. Back", "info");
      } else if (val === "3") {
        openUssd("Maareynta", "Luqadda waa la beddelay: Af-Soomaali.\n\n00. Back", "info");
      } else if (val === "4") {
        openUssd("Maareynta", "Mobile-ka lumay waa la xiray (Demo).\n\n00. Back", "info");
      } else if (val === "5") {
        openUssd("Maareynta", "WAAFI waa la hawlgeliyay.\n\n00. Back", "info");
      } else {
        showManagementMenu();
      }
      break;

    case "new_pin":
      if (/^\d{4}$/.test(val)) {
        state.pin = val;
        openUssd("ZAAD", "PIN-ka cusub waa la kaydiyay.\n\n00. Back", "info");
      } else {
        openUssd("ZAAD", "PIN-ku waa inuu ka koobnaado 4 god.\n\n00. Back", "info");
      }
      break;

    case "bank":
      if (val === "1") {
        openUssd("Darasalaam Bank", `Hadhaaga Bangiga: $${state.bankBalance.toFixed(2)}\n\n00. Back`, "info");
      } else if (val === "2" || val === "4") {
        openUssd("Darasalaam Bank", "Geli lacagta dhigashada ($):", "bank_deposit", false, "Amount");
      } else if (val === "3") {
        openUssd("Darasalaam Bank", "Geli lacagta qaadashada ($):", "bank_withdraw", false, "Amount");
      } else if (val === "5") {
        openUssd("Darasalaam Bank", "ACC-TO-ACC: Geli Account-ka & lacagta.", "info");
      } else if (val === "6") {
        openUssd("Darasalaam Bank", "PIN-ka Bangiga waa la cusboonaysiiyay.\n\n00. Back", "info");
      } else if (val === "7") {
        openUssd("Darasalaam Bank", "KAAFI Mobile Banking waa la furay.\n\n00. Back", "info");
      } else {
        showBankMenu();
      }
      break;

    case "bank_deposit": {
      const amt = parseFloat(val);
      if (!isNaN(amt) && amt > 0 && amt <= state.zaadBalance) {
        state.zaadBalance -= amt;
        state.bankBalance += amt;
        openUssd("Darasalaam Bank", `Waxaad dhigatay $${amt.toFixed(2)}.\n\n00. Back`, "info");
      } else {
        openUssd("Darasalaam Bank", "Lacag sax ah maaha.\n\n00. Back", "info");
      }
      break;
    }

    case "bank_withdraw": {
      const amt = parseFloat(val);
      if (!isNaN(amt) && amt > 0 && amt <= state.bankBalance) {
        state.bankBalance -= amt;
        state.zaadBalance += amt;
        openUssd("Darasalaam Bank", `Waxaad ka qaadatay $${amt.toFixed(2)}.\n\n00. Back`, "info");
      } else {
        openUssd("Darasalaam Bank", "Lacag sax ah maaha.\n\n00. Back", "info");
      }
      break;
    }

    case "taaj":
      if (val === "1") {
        openUssd("TAAJ", "Geli magaca qaataha iyo lacagta:", "taaj_send", false, "Name & Amount");
      } else if (val === "2") {
        openUssd("TAAJ", "Xogta Xawaalada: Ma jirto xawaalad furan.\n\n00. Back", "info");
      } else if (val === "3") {
        openUssd("TAAJ", "La xiriir TAAJ: 141 / taaj.so\n\n00. Back", "info");
      } else {
        showTaajMenu();
      }
      break;

    case "taaj_send":
      openUssd("TAAJ", `Xawaalad waa la diiwaangeliyay: ${val}\n\n00. Back`, "info");
      break;

    default:
      showMainMenu();
  }
}

document.querySelectorAll(".key-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.dialed += btn.dataset.key;
    updateDialDisplay();
  });
});

document.getElementById("backspaceBtn").addEventListener("click", () => {
  state.dialed = state.dialed.slice(0, -1);
  updateDialDisplay();
});

document.getElementById("callBtn").addEventListener("click", () => {
  if (state.dialed === "*888#") {
    openUssd(
      "ZAAD",
      "<-ZAAD SERVICES->\n\nFadlan geli PIN-kaaga( ENTER YOUR PIN)",
      "pin",
      true,
      "PIN"
    );
  } else {
    openUssd("Phone", `Dialing ${state.dialed || "*888#"}...\n\nGaraac *888# si aad u furto ZAAD.`, "info");
  }
});

ussdSend.addEventListener("click", handleSend);
ussdCancel.addEventListener("click", closeUssd);
ussdInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSend();
});

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const tabContent = document.getElementById("tabContent");
    const name = tab.dataset.tab;
    if (name === "keypad") {
      location.reload();
    } else {
      tabContent.innerHTML = `<div class="info-list"><div class="info-card"><strong>${name.toUpperCase()}</strong><br>Demo tab — ku noqo Keypad si aad u garaacdo *888#.</div></div>`;
    }
  });
});

document.getElementById("homeBtn").addEventListener("click", closeUssd);
