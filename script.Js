
let number = "";
let currentPage = "dial";
let history = [];

const mainMenu = {
  "1": {
    title: "Eeg hadhaaga",
    items: {
      "1": "Eeg hadhaaga",
      "00": "Ka bax"
    }
  },
  "2": {
    title: "Lacag dirid",
    items: {
      "1": "ZAAD u dir",
      "2": "Bangiga u dir",
      "3": "Lacag dirid caalami ah",
      "00": "Ka bax"
    }
  },
  "3": {
    title: "Lacag la bixid",
    items: {
      "1": "Lacag kala bax",
      "2": "Wakiil kala bax",
      "00": "Ka bax"
    }
  },
  "4": {
    title: "Ku iibso",
    items: {
      "1": "Ku iibso ZAAD",
      "2": "Bixi biil",
      "3": "Ku bixi ganacsi",
      "00": "Ka bax"
    }
  },
  "5": {
    title: "Itus dhaq-dhaqaaqaga",
    items: {
      "1": "Dhaqdhaqaaqa kaliya",
      "2": "Warbixin Kooban",
      "00": "Ka bax"
    }
  },
  "6": {
    title: "E-voucher (Recharge)",
    items: {
      "1": "Ku shubo telefoonkaaga",
      "2": "Ku shubo lambar kale",
      "00": "Ka bax"
    }
  },
  "7": {
    title: "Maareynta",
    items: {
      "1": "Beddel lambarka Sirta ah",
      "2": "Beddel SIM/mobile",
      "3": "Beddel luuqadda",
      "4": "Wargelin mobile Lumay",
      "5": "Activate WAAFI",
      "00": "Back"
    }
  },
  "8": {
    title: "Darasalaam Bank",
    items: {
      "1": "Eeg hadhaagaaga",
      "2": "Lacag dhigasho",
      "3": "Lacag qaadasho",
      "4": "E-Deposit",
      "5": "ACC-TO-ACC",
      "6": "Beddel PIN-ka Bangiga",
      "7": "Furo KAAFI Mobile Banking",
      "00": "Ka bax"
    }
  },
  "9": {
    title: "TAAJ",
    items: {
      "1": "Xawaalad dirid",
      "2": "Xogta Xawaalada",
      "3": "La xiriir Taaj",
      "00": "Back"
    }
  }
};

function showPage(title, message, options = {}) {
  const box = document.getElementById("services");
  box.style.display = "block";

  box.innerHTML = `
    <h2 style="color:#79dba3">ZAAD</h2>
    <h3>${title}</h3>
    <div class="menu-text">${message}</div>
    <input id="choice" type="text"
      inputmode="numeric" placeholder="Enter here"
      autocomplete="off">
    <div class="menu-buttons">
      <button onclick="cancel()">CANCEL</button>
      <button onclick="send()">SEND</button>
    </div>
    <p id="result"></p>
  `;

  const input = document.getElementById("choice");
  input.focus();

  input.addEventListener("keydown", function(e) {
    if (e.key === "Enter") send();
  });

  currentPage = options.page || currentPage;
}

function openZAAD() {
  if (number !== "*888#") {
    alert("Fadlan garaac *888#");
    return;
  }

  number = "";
  document.getElementById("number").textContent = "";

  history = [];

  showPage(
    "ZAAD SERVICES",
    "Fadlan geli PIN-kaaga (ENTER YOUR PIN)",
    { page: "pin" }
  );
}

function showMainMenu() {
  let text = Object.entries(mainMenu)
    .map(([key, service]) => `${key}. ${service.title}`)
    .join("<br>");

  text += "<br>00. Ka bax";

  showPage("ZAAD SERVICES", text, { page: "main" });
}

function showSubMenu(key) {
  const service = mainMenu[key];

  let text = Object.entries(service.items)
    .map(([number, name]) => `${number}. ${name}`)
    .join("<br>");

  history.push({ page: "main" });

  showPage(service.title, text, {
    page: "submenu",
    service: key
  });
}

function showDetails(service, choice, name) {
  history.push({ page: "submenu", service });

  const prompts = {
    "1": "Fadlan geli lambarka telefoonka.",
    "2": "Fadlan geli lambarka ama faahfaahinta.",
    "3": "Fadlan geli xogta loo baahan yahay.",
    "4": "Fadlan geli faahfaahinta lacag bixinta.",
    "5": "Fadlan geli faahfaahinta adeegga.",
    "6": "Fadlan geli PIN-kaaga cusub.",
    "7": "Fadlan geli faahfaahinta adeegga."
  };

  let prompt = prompts[choice] ||
    "Fadlan geli xogta loo baahan yahay.";

  if (service === "1" && choice === "1") {
    showPage(name, "Xogta hadhaaga dhabta ah lagama heli karo boggan.", {
      page: "details"
    });
    return;
  }

  showPage(name, prompt, { page: "details" });
}

function send() {
  const input = document.getElementById("choice");
  if (!input) return;

  const choice = input.value.trim();

  if (currentPage === "pin") {
    if (!/^\d{4}$/.test(choice)) {
      showResult("Fadlan geli PIN ka kooban 4 lambar.");
      return;
    }

    showMainMenu();
    return;
  }

  if (currentPage === "main") {
    if (choice === "00") {
      cancel();
      return;
    }

    if (!mainMenu[choice]) {
      showResult("Dooro adeeg sax ah.");
      return;
    }

    if (choice === "1") {
      showDetails("1", "1", "Eeg hadhaaga");
      return;
    }

    showSubMenu(choice);
    return;
  }

  if (currentPage === "submenu") {
    const service = mainMenu[history[history.length - 1].service] ||
                    mainMenu[Object.keys(mainMenu).find(
                      key => mainMenu[key].title ===
                      document.querySelector("#services h3")?.textContent
                    )];

    if (choice === "00") {
      showMainMenu();
      return;
    }

    const currentService = Object.keys(mainMenu).find(
      key => mainMenu[key].title ===
      document.querySelector("#services h3")?.textContent
    );

    if (!currentService ||
        !mainMenu[currentService].items[choice]) {
      showResult("Dooro lambar sax ah.");
      return;
    }

    showDetails(
      currentService,
      choice,
      mainMenu[currentService].items[choice]
    );
    return;
  }

  if (currentPage === "details") {
    if (!choice) {
      showResult("Fadlan xog geli.");
      return;
    }

    showPage(
      "Xaqiijin",
      "Fadlan hubi xogta aad gelisay.<br><br>" +
      "Adeeggan wuxuu u baahan yahay nidaamka rasmiga ah ee ZAAD.",
      { page: "confirm" }
    );
    return;
  }

  if (currentPage === "confirm") {
    showResult("Adeegga dhabta ah lama xaqiijin karo boggan.");
  }
}

function showResult(message) {
  const result = document.getElementById("result");
  if (result) result.textContent = message;
}

function cancel() {
  document.getElementById("services").style.display = "none";
  document.getElementById("services").innerHTML = "";
  currentPage = "dial";
  history = [];
}

function add(value) {
  number += value;
  document.getElementById("number").textContent = number;
}

function removeLast() {
  number = number.slice(0, -1);
  document.getElementById("number").textContent = number;
}
