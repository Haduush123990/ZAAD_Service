
let number = "";
let currentScreen = "closed";
let activeMenu = "";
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

const subMenus = {
  "7": {
    title: "Maareynta",
    items: [
      "Beddel lambarka Sirta ah",
      "Beddel SIM/mobile",
      "Beddel luuqadda",
      "Wargelin mobile Lumay",
      "Activate WAAFI"
    ]
  },

  "8": {
    title: "Darasalaam Bank",
    items: [
      "Eeg hadhaagaaga",
      "Lacag dhigasho",
      "Lacag qaadasho",
      "E-Deposit",
      "ACC-TO-ACC",
      "Beddel PIN-ka Bangiga",
      "Furo KAAFI Mobile Banking"
    ]
  }
};

// ZAAD DEMO WINDOW
const overlay = document.createElement("div");
overlay.style.cssText = `
  display:none;
  position:fixed;
  inset:0;
  z-index:999999;
  background:rgba(0,0,0,.15);
  align-items:center;
  justify-content:center;
  padding:15px;
  box-sizing:border-box;
`;

const panel = document.createElement("div");
panel.style.cssText = `
  background:#272727;
  color:white;
  width:100%;
  max-width:480px;
  max-height:85vh;
  overflow-y:auto;
  border-radius:25px;
  padding:30px 25px;
  box-sizing:border-box;
  box-shadow:0 15px 35px rgba(0,0,0,.4);
  font-family:Arial,sans-serif;
`;

overlay.appendChild(panel);
document.body.appendChild(overlay);


// PHONE KEYPAD
function add(value) {
  number += value;
  document.getElementById("number").textContent = number;
}

function removeLast() {
  number = number.slice(0,-1);
  document.getElementById("number").textContent = number;
}


// DISPLAY SCREEN
function render(message, placeholder="Enter here", type="text", buttons=[]) {
  overlay.style.display = "flex";

  panel.innerHTML = `
    <h2 style="color:#79d6a5;margin:0 0 25px">
      ZAAD
    </h2>

    <p style="font-size:19px;margin-bottom:30px">
      &lt;-ZAAD SERVICES-&gt;
    </p>

    <div style="
      font-size:19px;
      line-height:1.6;
      white-space:pre-line;
      margin-bottom:25px;
    ">${message}</div>

    ${buttons.length ? `
      <div style="display:grid;gap:9px;margin-bottom:22px">
        ${buttons.map(b => `
          <button class="zaad-option" data-value="${b.value}"
            style="
              background:transparent;
              color:white;
              border:0;
              text-align:left;
              padding:5px 0;
              font-size:19px;
              cursor:pointer;
            ">
            ${b.label}
          </button>
        `).join("")}
      </div>
    ` : ""}

    <input id="zaad-input"
      type="${type}"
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
        margin-bottom:24px;
        outline:none;
      ">

    <div style="display:flex;justify-content:space-between;gap:12px">
      <button id="zaad-cancel"
        style="
          background:#444;
          color:white;
          border:0;
          padding:16px 25px;
          border-radius:9px;
          font-size:17px;
        ">CANCEL</button>

      <button id="zaad-send"
        style="
          background:#444;
          color:white;
          border:0;
          padding:16px 30px;
          border-radius:9px;
          font-size:17px;
        ">SEND</button>
    </div>

    <p id="zaad-error" style="color:#ff9999"></p>
  `;

  document.getElementById("zaad-send").onclick = submitValue;
  document.getElementById("zaad-cancel").onclick = cancel;

  panel.querySelectorAll(".zaad-option").forEach(button => {
    button.onclick = () => {
      processChoice(button.dataset.value);
    };
  });

  document.getElementById("zaad-input").onkeydown = e => {
    if (e.key === "Enter") submitValue();
  };

  setTimeout(() => {
    document.getElementById("zaad-input").focus();
  }, 150);
}


// START ZAAD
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
    "PIN",
    "password"
  );

  document.getElementById("zaad-input").maxLength = 4;
}


// MAIN MENU
function showMenu() {
  currentScreen = "menu";

  const buttons = Object.entries(services).map(([key,name]) => ({
    value:key,
    label:key + ". " + name
  }));

  buttons.push({
    value:"00",
    label:"00. Ka bax"
  });

  render(
    "Dooro adeegga aad rabto:",
    "Enter here",
    "text",
    buttons
  );
}


// SUBMENU
function showSubmenu(code) {
  activeMenu = code;
  currentScreen = "submenu";

  const menu = subMenus[code];

  const buttons = menu.items.map((item,index) => ({
    value:String(index + 1),
    label:(index + 1) + ". " + item
  }));

  buttons.push({
    value:"00",
    label:"00. Back"
  });

  render(
    menu.title,
    "Enter here",
    "text",
    buttons
  );
}


// SELECT SERVICE
function openService(choice) {

  if (choice === "7" || choice === "8") {
    showSubmenu(choice);
    return;
  }

  if (choice === "1") {
    currentScreen = "balance";

    render(
      "Xisaabtaada (DEMO)\n" +
      "Hadhaageedu waa $500.00\n\n" +
      "Tusaale tijaabo ah.",
      "Enter here"
    );
  }

  else if (choice === "2") {
    currentScreen = "transfer-number";

    render(
      "Lacag dirid (DEMO)\n\n" +
      "Fadlan geli lambarka qofka aad lacagta u dirayso:",
      "Phone number"
    );
  }

  else if (choice === "3") {
    currentScreen = "other";

    render(
      "Lacag la bixid (DEMO)\n\n" +
      "Adeeggan waa tijaabo.",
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
    currentScreen = "other";

    render(
      "Itus dhaq-dhaqaaqaga (DEMO)\n\n" +
      "1. Lacag dirid - $10.00\n" +
      "2. Ku shubasho - $5.00\n" +
      "3. Iibsi - $15.00",
      "Enter here"
    );
  }

  else if (choice === "6") {
    currentScreen = "other";

    render(
      "E-voucher (Recharge) (DEMO)\n\n" +
      "Geli lambarka telefoonka:",
      "Phone number"
    );
  }

  else if (choice === "9") {
    currentScreen = "other";

    render(
      "TAAJ (DEMO)\n\nAdeeggan waa tijaabo.",
      "Enter here"
    );
  }
}


// SUBMENU SERVICE
function openSubService(value) {
  const menu = subMenus[activeMenu];
  const index = Number(value) - 1;

  if (value === "00") {
    showMenu();
    return;
  }

  if (index < 0 || index >= menu.items.length) {
    showSubmenu(activeMenu);
    return;
  }

  currentScreen = "other";

  render(
    menu.items[index] + "\n\n" +
    "Adeeggan waa DEMO.\n" +
    "Ma samaynayo isbeddel dhab ah.",
    "Enter here"
  );
}


// PROCESS SELECTION
function processChoice(value) {
  if (currentScreen === "menu") {
    if (value === "00") {
      cancel();
      return;
    }

    if (!services[value]) {
      showMenu();
      return;
    }

    openService(value);
    return;
  }

  if (currentScreen === "submenu") {
    openSubService(value);
    return;
  }
}


// SEND BUTTON
function submitValue() {
  const input = document.getElementById("zaad-input");
  const value = input.value.trim();

  if (currentScreen === "pin") {
    if (value === DEMO_PIN) {
      showMenu();
    } else {
      document.getElementById("zaad-error").textContent =
        "PIN khaldan. Demo PIN waa 4444.";
    }
    return;
  }

  if (currentScreen === "menu" ||
      currentScreen === "submenu") {
    processChoice(value);
    return;
  }

  if (currentScreen === "balance" ||
      currentScreen === "other") {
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
      "Geli lacagta aad dirayso (DEMO):",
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
      "Xogta dirista (DEMO)\n\n" +
      "Lambarka: " + transferData.phone +
      "\nLacagta: $" + value +
      "\n\nLacag dhab ah lama dirayo.",
      "Geli 1 si aad u xaqiijiso"
    );
    return;
  }

  if (currentScreen === "transfer-confirm") {
    if (value === "1") {
      render(
        "GUUL! (DEMO)\n\n" +
        "Tijaabada waa dhammaatay.\n" +
        "Lacag dhab ah lama dirin.",
        "Enter here"
      );

      currentScreen = "other";
    } else {
      document.getElementById("zaad-error").textContent =
        "Geli 1 si aad u xaqiijiso.";
    }
  }
}


// CANCEL
function cancel() {
  overlay.style.display = "none";

  currentScreen = "closed";
  activeMenu = "";
  transferData = {};
  number = "";

  document.getElementById("number").textContent = "";
  document.getElementById("choice").value = "";
  document.getElementById("result").textContent = "";
}


// HIDE OLD MENU
document.getElementById("services").style.display = "none";
