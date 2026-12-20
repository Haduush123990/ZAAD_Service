
let number = "";

function add(value) {
  number += value;
  document.getElementById("number").textContent = number;
}

function removeLast() {
  number = number.slice(0, -1);
  document.getElementById("number").textContent = number;
}

function openZAAD() {
  document.getElementById("services").style.display = "block";
}

function send() {
  let choice = document.getElementById("choice").value;

  let names = {
    "1": "Eeg hadhaaga",
    "2": "Lacag dirid",
    "3": "Lacag la bixid",
    "4": "Ku iibso",
    "5": "Itus dhaq-dhaqaaqaga",
    "6": "E-voucher",
    "7": "Maareynta",
    "8": "Darasalaam Bank",
    "9": "TAAJ"
  };

  document.getElementById("result").textContent =
    names[choice]
      ? "Waxaad dooratay: " + names[choice] + " (Demo)"
      : "Dooro lambar sax ah.";
}

function cancel() {
  document.getElementById("choice").value = "";
  document.getElementById("result").textContent = "";
}
