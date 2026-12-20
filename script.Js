const number = document.getElementById("number");
const callBtn = document.getElementById("callBtn");
const ussdScreen = document.getElementById("ussdScreen");
const ussdContent = document.getElementById("ussdContent");
const ussdInput = document.getElementById("ussdInput");

let page = "dial";
let step = "";
let history = [];

const mainMenu = `Ku soo dhawoow ZAAD
1. Eeg hadhaaga
2. Lacag dirid
3. Lacag la bixid
4. Ku iibso
5. Dhaqdhaqaaqaga
6. E-voucher
7. Maareynta
8. Darasalaam Bank
9. TAAJ`;

const menus = {
  "5": `Dhaqdhaqaaqaga
1. Dhaqdhaqaaqaga kaliya
2. Warbixin kooban
00. Back`,

  "7": `Maareynta
1. Beddel PIN
2. Luqadda
3. Adeegyada
4. Xogta akoonka
5. Ka bax
00. Back`,

  "8": `Darasalaam Bank
1. Hubi hadhaaga
2. Lacag dhigasho
3. Lacag la bixid
4. Lacag dirid
5. Xogta akoonka
6. Taageero
7. Ka bax
00. Back`,

  "9": `TAAJ
1. Xawaalad dirid
2. Xogta xawaalada
3. La xiriir Taaj
00. Back`
};

function show(text) {
  ussdContent.textContent = text;
  ussdInput.value = "";
}

function openUSSD(text, currentStep) {
  page = "ussd";
  step = currentStep;
  ussdScreen.classList.add("active");
  show(text);
  ussdInput.focus();
}

function backToDialer() {
  page = "dial";
  step = "";
  history = [];
  ussdScreen.classList.remove("active");
  number.value = "";
}

document.querySelectorAll("[data-key]").forEach(btn => {
  btn.addEventListener("click", () => {
    if (page === "dial") {
      number.value += btn.dataset.key;
    } else {
      ussdInput.value += btn.dataset.key;
      ussdInput.focus();
    }
  });
});

function backspace() {
  if (page === "dial") {
    number.value = number.value.slice(0, -1);
  } else {
    ussdInput.value = ussdInput.value.slice(0, -1);
    ussdInput.focus();
  }
}

document.getElementById("clearBtn").onclick = backspace;
document.getElementById("clearAllBtn").onclick = () => {
  if (page === "dial") {
    number.value = "";
  } else {
    ussdInput.value = "";
  }
};

callBtn.onclick = () => {
  if (number.value === "*888#") {
    openUSSD("Fadlan geli PIN-kaaga:", "pin");
  } else {
    alert("Fadlan garaac *888#");
  }
};

function ask(text, nextStep) {
  step = nextStep;
  show(text);
}

function process(choice) {
  if (step === "pin") {
    if (choice === "4444") {
      step = "main";
      show(mainMenu);
    } else {
      show("PIN khaldan. Mar kale isku day.");
      step = "pin";
    }
    return;
  }

  if (choice === "00") {
    if (history.length) {
      const previous = history.pop();
      step = previous.step;
      show(previous.text);
    } else {
      backToDialer();
    }
    return;
  }

  if (step === "main") {
    if (menus[choice]) {
      history.push({ step, text: mainMenu });
      step = choice;
      show(menus[choice]);
      return;
    }

    const actions = {
      "1": ["Hadhaagaagu waa $125.50", "main"],
      "2": ["Geli lambarka qofka aad lacagta u dirayso:", "receiver"],
      "3": ["Geli lacagta aad la baxayso:", "amount"],
      "4": ["Geli lambarka ganacsadaha:", "merchant"],
      "6": ["Geli lambarka E-voucher:", "voucher"]
    };

    if (choice in actions) {
      const [message, next] = actions[choice];
      ask(message, next);
    } else {
      show("Doorasho khaldan.\n\n" + mainMenu);
    }
    return;
  }

  if (step === "5") {
    if (choice === "1") show("Dhaqdhaqaaq: Lacag dirid $10\nIibsi $5\nHadhaaga $125.50\n00. Back");
    else if (choice === "2") show("Warbixin kooban:\nLacag soo gashay: $50\nLacag baxday: $15\n00. Back");
    else show("Doorasho khaldan.\n\n" + menus["5"]);
    return;
  }

  if (step === "7" || step === "8" || step === "9") {
    const menu = menus[step];
    const labels = menu.split("\n");
    const selected = labels.find(line => line.startsWith(choice + "."));
    if (selected) {
      ask("Geli xogta loo baahan yahay:", "generic");
    } else {
      show("Doorasho khaldan.\n\n" + menu);
    }
    return;
  }

  if (step === "receiver") {
    ask("Geli lacagta aad dirayso:", "sendAmount");
  } else if (step === "sendAmount") {
    ask("Geli faahfaahinta ama tixraaca:", "confirm");
  } else if (step === "amount") {
    ask("Geli PIN-kaaga si aad u sii wadato:", "confirmPin");
  } else if (step === "merchant") {
    ask("Geli lacagta iibka:", "confirm");
  } else if (step === "voucher") {
    ask("Geli PIN-kaaga:", "confirmPin");
  } else if (step === "generic") {
    show("Codsigaaga waa la helay.\nAdeeggan waa tijaabo.\n00. Back");
    step = "done";
  } else if (step === "confirm" || step === "confirmPin") {
    show("Codsiga tijaabada ah waa la dhammeeyay.\nMa jiro lacag dhab ah oo la diray.\n00. Back");
    step = "done";
  } else if (step === "done") {
    show("00. Back");
  }
}

document.getElementById("sendBtn").onclick = () => {
  const choice = ussdInput.value.trim();
  if (choice) process(choice);
};

ussdInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    document.getElementById("sendBtn").click();
  }
});

