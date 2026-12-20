
let number = "";
let currentScreen = "closed";
let transferData = {};

const DEMO_PIN = "4444";

const services = {
  "1": "Eeg hadhaaga",
  "2": "Lacag dirid",
  "3": "Lacag la bixid",
  "4": "Ku iibso",
  "5": "Itus dhaq-dhaqaaqaga",
  "6": "E-voucher (Recharge)",
  "7": "Maareynta",
  "8": "Darasalaam Bank",
  "9": "TAAJ"
};

const overlay = document.createElement("div");
overlay.id = "zaad-overlay";
overlay.style.cssText = `
  display:none;
  position:fixed;
  inset:0;
  z-index:99999;
  background:rgba(0,0,0,.18);
  align-items:center;
  justify-content:center;
  padding:15px;
`;

const panel = document.createElement("div");
panel.style.cssText = `
  background:#272727;
  color:white;
  width:100%;
  max-width:480px;
  border-radius:25px;
  padding:30px 25px;
  box-sizing:border-box;
  box-shadow:0 15px 35px rgba(0,0,0,.35);
  font-family:Arial,sans-serif;
`;

overlay.appendChild(panel);
document.body.appendChild(overlay);

function add(value) {
  number += value;
  document.getElementById("number").textContent = number;
}

function removeLast() {
  number = number.slice(0,-1);
  document.getElementById("number").textContent = number;
}

function render(message, placeholder="Enter here", action="SEND") {
  overlay.style.display = "flex";

  panel.innerHTML = `
    <h2 style="color:#79d6a5;margin:0 0 25px">ZAAD</h2>

    <p style="font-size:19px;margin-bottom:35px">
      &lt;-ZAAD SERVICES-&gt;
    </p>

    <div style="
      font-size:19px;
      line-height:1.6;
      white-space:pre-line;
      margin-bottom:25px;
    ">${message}</div>

    <input id="zaad-input"
      type="text"
      inputmode="numeric"
      placeholder="${placeholder}"
      autocomplete="off"
      style="
        width:100%;
        height:65px;
        box-sizing:border-box;
        border:3px solid #e3b532;
        border-radius:12px;
        padding:12px;
        font-size:20px;
        outline:none;
        margin-bottom:25px;
      ">

    <div style="display:flex;justify-content:space-between;gap:15px">
      <button id="zaad-cancel"
        style="background:#444;color:white;border:0;
        padding:17px 25px;border-radius:9px;font-size:17px">
        CANCEL
      </button>

      <button id="zaad-send"
        style="background:#444;color:white;border:0;
        padding:17px 30px;border-radius:9px;font-size:17px">
        ${action}
      </button>
    </div>

    <p id="zaad-error" style="color:#ff9999"></p>
  `;

  document.getElementById("zaad-send").onclick = submitValue;
  document.getElementById("zaad-cancel").onclick = cancel;

  setTimeout(() => {
    document.getElementById("zaad-input").focus();
  }, 150);
}

function openZAAD() {
  if (number.replace(/\s/g,"") !== "*888#") {
    alert("Fadlan garaac *888#");
    return;
  }

  number = "";
  document.getElementById("number").textContent = "";

  currentScreen = "pin";

  render(
    "Fadlan geli PIN-kaaga (ENTER YOUR PIN)",
    "PIN"
  );

  document.getElementById("zaad-input").type = "password";
  document.getElementById("zaad-input").maxLength = 4;
}

function submitValue() {
  const input = document.getElementById("zaad-input");
  const value = input.value.trim();

  if (currentScreen === "pin") {
    if (value === DEMO_PIN) {
      showMenu();
    } else {
      document.getElementById("zaad-error").textContent =
        "PIN khaldan. Isku day mar kale (Demo PIN: 4444).";
    }
    return;
  }

  if (currentScreen === "menu") {
    if (value === "00") {
      cancel();
      return;
    }

    if (!services[value]) {
      document.getElementById("zaad-error").textContent =
        "Dooro adeeg sax ah.";
      return;
    }

    openService(value);
    return;
  }

  if (currentScreen === "balance") {
    showMenu();
    return;
  }

  if (currentScreen === "activity") {
    showMenu();
    return;
  }

  if (currentScreen === "transfer-number") {
    if (value.length < 5) {
      document.getElementById("zaad-error").textContent =
        "Geli lambar sax ah.";
      return;
    }

    transferData.phone = value;
    currentScreen = "transfer-amount";

    render(
      "Geli lacagta aad dirayso:",
      "Amount"
    );
    return;
  }

  if (currentScreen === "transfer-amount") {
    if (!value || Number(value) <= 0) {
      document.getElementById("zaad-error").textContent =
        "Geli lacag sax ah.";
      return;
    }

    transferData.amount = value;

    currentScreen = "transfer-confirm";

    render(
      "Xogta dirista (DEMO)\n\nLambarka: " +
      transferData.phone +
      "\nLacagta: $" + value +
      "\n\nTani waa tijaabo, lacag dhab ah lama dirayo.",
      "Geli 1 si aad u xaqiijiso"
    );
    return;
  }

  if (currentScreen === "transfer-confirm") {
    if (value === "1") {
      currentScreen = "done";
      render(
        "GUUL! (DEMO)\n\nTijaabada lacag dirista waa dhammaatay.\nLacag dhab ah lama dirin.",
        "Enter here"
      );
    } else {
      document.getElementById("zaad-error").textContent =
        "Geli 1 si aad u xaqiijiso.";
    }
    return;
  }

  if (currentScreen === "other") {
    showMenu();
  }
}

function showMenu() {
  currentScreen = "menu";

  render(
    "1. Eeg hadhaaga\n" +
    "2. Lacag dirid\n" +
    "3. Lacag la bixid\n" +
    "4. Ku iibso\n" +
    "5. Itus dhaq-dhaqaaqaga\n" +
    "6. E-voucher (Recharge)\n" +
    "7. Maareynta\n" +
    "8. Darasalaam Bank\n" +
    "9. TAAJ\n" +
    "00. Ka bax",
    "Enter here"
  );
}

function openService(choice) {
  if (choice === "1") {
    currentScreen = "balance";

    render(
      "Xisaabtaada (DEMO)\n" +
      "Hadhaageedu waa $500.00\n\n" +
      "Lacagtani waa tusaale tijaabo ah.",
      "Enter here"
    );
  }

  else if (choice === "2") {
    currentScreen = "transfer-number";

    render(
      "Lacag dirid\n\n" +
      "Fadlan geli lambarka qofka aad lacagta u dirayso:",
      "Phone number"
    );
  }

  else if (choice === "3") {
    currentScreen = "other";

    render(
      "Lacag la bixid\n\n" +
      "Fadlan booqo goobta adeegga ee demo-ga.\n" +
      "Lacag dhab ah lama bixin karo.",
      "Enter here"
    );
  }

  else if (choice === "4") {
    currentScreen = "other";

    render(
      "Ku iibso (DEMO)\n\n" +
      "Geli lambarka ganacsadaha:",
      "Merchant number"
    );
  }

  else if (choice === "5") {
    currentScreen = "activity";

    render(
      "Dhaqdhaqaaqii ugu dambeeyay (DEMO)\n\n" +
      "1. Lacag dirid - $10.00\n" +
      "2. Ku shubasho - $5.00\n" +
      "3. Iibsi - $15.00",
      "Enter here"
    );
  }

  else if (choice === "6") {
    currentScreen = "other";

    render(
      "E-voucher (DEMO)\n\n" +
      "Geli lambarka telefoonka:",
      "Phone number"
    );
  }

  else if (choice === "7") {
    currentScreen = "other";

    render(
      "MAAREYNTA (DEMO)\n\n" +
      "1. Beddel PIN (Demo)\n" +
      "2. Xogta akoonka",
      "Dooro"
    );
  }

  else if (choice === "8") {
    currentScreen = "other";

    render(
      "DARASALAAM BANK (DEMO)\n\n" +
      "Adeeggan waa tijaabo.",
      "Enter here"
    );
  }

  else if (choice === "9") {
    currentScreen = "other";

    render(
      "TAAJ (DEMO)\n\n" +
      "Adeeggan waa tijaabo.",
      "Enter here"
    );
  }
}

function cancel() {
  overlay.style.display = "none";
  currentScreen = "closed";
  transferData = {};
  number = "";

  document.getElementById("number").textContent = "";
  document.getElementById("choice").value = "";
  document.getElementById("result").textContent = "";
}

// Qari menu-gii hore ee HTML
document.getElementById("services").style.display = "none";
