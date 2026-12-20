const screen = document.getElementById("screen");

let currentPage = "home";

function render(content) {
  if (!screen) return;
  screen.innerHTML = content;
}

function homePage() {
  currentPage = "home";

  render(`
    <div class="home-screen">
      <div class="logo">ZAAD</div>
      <h1>Mobile Money</h1>
      <p>Simple. Secure. Convenient.</p>
      <button type="button" id="openPhone">Open Phone</button>
    </div>
  `);

  const openPhoneBtn = document.getElementById("openPhone");
  if (openPhoneBtn) {
    openPhoneBtn.onclick = dialerPage;
  }
}

function dialerPage() {
  currentPage = "dialer";

  render(`
    <div class="dialer">
      <h2>Phone</h2>
      <input id="dialNumber" placeholder="Geli *888#" readonly>
      <div class="keypad">
        ${["1","2","3","4","5","6","7","8","9","*","0","#"].map(n =>
          `<button type="button" class="key" data-number="${n}">${n}</button>`
        ).join("")}
      </div>
      <div class="dialer-actions">
        <button type="button" class="clear-button" id="clearButton">⌫</button>
        <button type="button" class="call-button" id="callButton">CALL</button>
      </div>
      <button type="button" class="back-button" id="backHome">Back</button>
    </div>
  `);

  const input = document.getElementById("dialNumber");

  document.querySelectorAll(".key").forEach(button => {
    button.onclick = () => {
      input.value += button.dataset.number;
    };
  });

  document.getElementById("clearButton").onclick = () => {
    input.value = input.value.slice(0, -1);
  };

  document.getElementById("callButton").onclick = () => {
    if (input.value === "*888#") {
      pinPage();
    } else {
      alert("Fadlan garaac *888#");
    }
  };

  document.getElementById("backHome").onclick = homePage;
}

function pinPage() {
  currentPage = "pin";

  render(`
    <div class="ussd">
      <h2>ZAAD</h2>
      <p>Fadlan geli PIN-ka (tusaale: 1234)</p>
      <input id="pinInput" type="password" inputmode="numeric" maxlength="4" placeholder="PIN">
      <div class="actions">
        <button type="button" id="cancelPin">CANCEL</button>
        <button type="button" id="sendPin">SEND</button>
      </div>
    </div>
  `);

  document.getElementById("sendPin").onclick = () => {
    if (document.getElementById("pinInput").value === "1234") {
      mainMenu();
    } else {
      alert("PIN khaldan. Mar kale isku day.");
    }
  };

  document.getElementById("cancelPin").onclick = dialerPage;
}

function mainMenu() {
  currentPage = "menu";

  render(`
    <div class="ussd">
      <h2>ZAAD</h2>
      <div class="menu-text">
        <p>1. Eeg hadhaagaga</p>
        <p>2. Lacag dirid</p>
        <p>3. Lacag la bixid</p>
        <p>4. Ku iibso</p>
        <p>5. Xog dhaqdhaqaaqa</p>
        <p>6. E-voucher (Recharge)</p>
        <p>7. Maareynta</p>
        <p>8. Darasalaam Bank</p>
        <p>9. TAAJ</p>
        <p>10. Ka bax</p>
      </div>
      <input id="menuInput" inputmode="numeric" placeholder="Dooro adeeg">
      <div class="actions">
        <button type="button" id="cancelMenu">CANCEL</button>
        <button type="button" id="sendMenu">SEND</button>
      </div>
    </div>
  `);

  document.getElementById("sendMenu").onclick = () => {
    const choice = document.getElementById("menuInput").value.trim();

    const options = {
      "1": balance,
      "2": sendMoney,
      "3": withdraw,
      "4": buy,
      "5": historyMenu,
      "6": voucherMenu,
      "7": managementMenu,
      "8": bankMenu,
      "9": taajMenu,
      "10": homePage,
      "00": homePage
    };

    if (options[choice]) {
      options[choice]();
    } else {
      alert("Doorasho khaldan.");
    }
  };

  document.getElementById("cancelMenu").onclick = homePage;
}

function showPrompt(title, message, next, placeholder = "Geli xogta") {
  currentPage = "prompt";

  render(`
    <div class="ussd">
      <h2>${title}</h2>
      <p>${message}</p>
      <input id="flowInput" placeholder="${placeholder}">
      <div class="actions">
        <button type="button" id="cancelFlow">CANCEL</button>
        <button type="button" id="sendFlow">SEND</button>
      </div>
    </div>
  `);

  document.getElementById("sendFlow").onclick = () => {
    const value = document.getElementById("flowInput").value.trim();

    if (!value) {
      alert("Fadlan xogta geli.");
      return;
    }

    next(value);
  };

  document.getElementById("cancelFlow").onclick = mainMenu;
}

function balance() {
  render(`
    <div class="ussd">
      <h2>ZAAD</h2>
      <p>Hadhaagaagu waa <strong>$125.00</strong></p>
      <button type="button" id="doneButton">OK</button>
    </div>
  `);
  document.getElementById("doneButton").onclick = mainMenu;
}

function sendMoney() {
  showPrompt("Lacag dirid", "Fadlan geli Mobile-ka", number => {
    showPrompt("Lacag dirid", "Fadlan geli lacagta", amount => {
      confirmTransaction(
        `Ma hubtaa inaad u dirtid ${number} lacag dhan $${amount} oo khidmadeedu tahay $0.00?`
      );
    }, "Geli lacagta");
  }, "Geli mobile-ka");
}

function withdraw() {
  showPrompt("Lacag la bixid", "Fadlan geli Agent ID", agent => {
    showPrompt("Lacag la bixid", "Fadlan geli lacagta", amount => {
      confirmTransaction(`Ma hubtaa inaad kala baxdo $${amount} Agent ${agent}?`);
    }, "Geli lacagta");
  }, "Geli Agent ID");
}

function buy() {
  showPrompt("Ku iibso", "Fadlan geli Merchant ID", merchant => {
    showPrompt("Ku iibso", "Fadlan geli lacagta", amount => {
      confirmTransaction(`Ma hubtaa inaad ku iibsatid $${amount} Merchant ${merchant}?`);
    }, "Geli lacagta");
  }, "Geli Merchant ID");
}

function confirmTransaction(message) {
  render(`
    <div class="ussd">
      <h2>ZAAD</h2>
      <p>${message}</p>
      <div class="actions">
        <button type="button" id="noButton">CANCEL</button>
        <button type="button" id="yesButton">Haa</button>
      </div>
    </div>
  `);

  document.getElementById("yesButton").onclick = () => {
    render(`
      <div class="ussd">
        <h2>ZAAD</h2>
        <p>Mahadsanid, hawshaada waa la dhammaystiray!</p>
        <button type="button" id="doneButton">CLOSE</button>
      </div>
    `);
    document.getElementById("doneButton").onclick = mainMenu;
  };

  document.getElementById("noButton").onclick = mainMenu;
}

function showMenu(title, items, handlers = {}) {
  render(`
    <div class="ussd">
      <h2>${title}</h2>
      <div class="menu-text">
        ${items.map(item => `<p>${item}</p>`).join("")}
      </div>
      <input id="menuInput" inputmode="numeric" placeholder="Dooro adeeg">
      <div class="actions">
        <button type="button" id="cancelMenu">CANCEL</button>
        <button type="button" id="sendMenu">SEND</button>
      </div>
    </div>
  `);

  document.getElementById("sendMenu").onclick = () => {
    const choice = document.getElementById("menuInput").value.trim();
    if (handlers[choice]) handlers[choice]();
    else alert("Doorasho khaldan.");
  };

  document.getElementById("cancelMenu").onclick = mainMenu;
}

function historyMenu() {
  showMenu("Xog dhaqdhaqaaqa", [
    "1. Dhaqdhaqaaga kaliya",
    "2. Warbixin Kooban",
    "0. Back"
  ], {
    "1": () => showPrompt("ZAAD", "Dhaqdhaqaaga kaliya", mainMenu),
    "2": () => showPrompt("ZAAD", "Warbixin Kooban", mainMenu),
    "0": mainMenu
  });
}

function voucherMenu() {
  showMenu("E-voucher (Recharge)", [
    "1. Ku hadal (Prepaid)",
    "2. Internet",
    "3. Kaaf
