
const services = [
    "Eeg hadhaagaga",
    "Lacag dirid",
    "Lacag la bixid",
    "Ku iibso",
    "Xog dhaqdhaqaaqa",
    "E-voucher (Recharge)",
    "Maareynta",
    "Darasalaam Bank",
    "TAAJ",
    "Ka bax"
];

const submenus = {
    4: ["Dhaqdhaqaaqa kaliya", "Warbixin Kooban"],
    5: ["Ku hadal (Prepaid)", "Internet", "Kaafiye"],
    6: [
        "Change PIN",
        "SIM management",
        "Language",
        "Lost mobile",
        "Activate WAAFI"
    ],
    7: [
        "Akoonkayga",
        "Lacag dhigasho",
        "Lacag la bixid",
        "Xogta akoonka"
    ],
    8: [
        "Xawaalad dirid",
        "Xogta Xawaalada",
        "La xiriir"
    ]
};

function login() {
    const pin = document.getElementById("pin");

    if (!/^[0-9]{4,6}$/.test(pin.value)) {
        alert("Geli PIN tijaabo ah oo 4 ilaa 6 lambar ah.");
        return;
    }

    // PIN-ka demo-ga lama kaydinayo.
    pin.value = "";

    showMenu();
}

function showMenu() {
    document.getElementById("title").innerText =
        "<-ZAAD SERVICES->";

    let html = "";

    services.forEach((service, index) => {
        html += `
            <button class="menu-option"
                onclick="selectService(${index})">
                ${index + 1}. ${service}
            </button>
        `;
    });

    document.getElementById("content").innerHTML = html;
}

function selectService(index) {

    if (index === 9) {
        document.getElementById("title").innerText = "ZAAD";
        document.getElementById("content").innerHTML =
            "<p>Waad ka baxday demo-ga.</p>";
        return;
    }

    if (submenus[index]) {
        showSubmenu(index);
    } else {
        showMessage(services[index]);
    }
}

function showSubmenu(index) {
    document.getElementById("title").innerText =
        services[index];

    let html = "";

    submenus[index].forEach((item, i) => {
        html += `
            <button class="menu-option"
                onclick="showMessage('${item}')">
                ${i + 1}. ${item}
            </button>
        `;
    });

    html += `
        <div class="actions">
            <button onclick="showMenu()">BACK</button>
            <button onclick="showMenu()">CANCEL</button>
        </div>
    `;

    document.getElementById("content").innerHTML = html;
}

function showMessage(item) {
    document.getElementById("title").innerText =
        "ZAAD SERVICES";

    document.getElementById("content").innerHTML = `
        <p>${item}</p>
        <p>Adeeggan waa DEMO.</p>
        <div class="actions">
            <button onclick="showMenu()">BACK</button>
            <button onclick="showMenu()">CANCEL</button>
        </div>
    `;
}

function cancel() {
    document.getElementById("pin").value = "";
    alert("Waad joojisay adeegga.");
}
