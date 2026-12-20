
let number = "";
let currentScreen = "closed";
let activeMenu = "main";
let flow = {};
const PIN = "4444";

const menus = {
 main: {
  title: "ZAAD SERVICES",
  items: [
   "Eeg hadhaaga",
   "Lacag dirid",
   "Lacag la bixid",
   "Ku iibso",
   "Itus dhaqdhaqaaqaga",
   "E-voucher (Recharge)",
   "Maareynta",
   "Darasalaam Bank",
   "TAAJ"
  ]
 },
 activity: {
  title: "Itus dhaqdhaqaaqaga",
  items: ["Dhaqdhaqaaqaga kaliya","Warbixin Kooban"]
 },
 management: {
  title: "Maareynta",
  items: [
   "Beddel lambarka Sirta ah",
   "Beddel SIM/mobile",
   "Beddel luuqadda",
   "Wargelin mobile Lumay",
   "Activate WAAFI"
  ]
 },
 bank: {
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
 },
 taaj: {
  title: "TAAJ",
  items: [
   "Xawaalad dirid",
   "Xogta Xawaalada",
   "La xiriir Taaj"
  ]
 }
};

const overlay = document.createElement("div");
overlay.style.cssText = `
 position:fixed;inset:0;z-index:999999;
 display:none;align-items:center;justify-content:center;
 padding:15px;background:rgba(0,0,0,.15);
`;

const panel = document.createElement("div");
panel.style.cssText = `
 width:100%;max-width:480px;max-height:85vh;
 overflow-y:auto;background:#272727;color:white;
 padding:30px 25px;border-radius:25px;
 box-shadow:0 15px 35px #0006;font-family:Arial;
`;
overlay.appendChild(panel);
document.body.appendChild(overlay);

function add(v) {
 number += v;
 document.getElementById("number").textContent = number;
}

function removeLast() {
 number = number.slice(0,-1);
 document.getElementById("number").textContent = number;
}

function openZAAD() {
 if(number.replace(/\s/g,"") !== "*888#") {
  alert("Fadlan garaac *888#");
  return;
 }
 number = "";
 document.getElementById("number").textContent = "";
 currentScreen = "pin";
 render("Fadlan geli PIN-kaaga (ENTER YOUR PIN)","PIN","password");
}

function render(message,placeholder="Enter here",type="text",options=[]) {
 overlay.style.display = "flex";

 panel.innerHTML = `
 <h2 style="color:#79d6a5;margin:0 0 25px">ZAAD</h2>
 <p style="font-size:19px;margin-bottom:22px">&lt;-ZAAD SERVICES-&gt;</p>
 <div style="font-size:19px;line-height:1.6;white-space:pre-line;margin-bottom:20px">${message}</div>

 <div style="display:grid;gap:5px;margin-bottom:20px">
 ${options.map(o=>`
 <button class="option" data-value="${o.value}"
 style="background:none;border:0;color:white;text-align:left;
 padding:5px 0;font-size:19px;cursor:pointer">
 ${o.label}
 </button>`).join("")}
 </div>

 <input id="zaad-input" type="${type}" placeholder="${placeholder}"
 autocomplete="off" style="
 width:100%;height:65px;box-sizing:border-box;
 border:3px solid #e3b532;border-radius:12px;
 padding:12px;font-size:20px;margin-bottom:22px">

 <div style="display:flex;justify-content:space-between;gap:12px">
 <button id="zaad-cancel" style="
 background:#444;color:white;border:0;padding:16px 25px;
 border-radius:9px;font-size:17px">CANCEL</button>

 <button id="zaad-send" style="
 background:#444;color:white;border:0;padding:16px 30px;
 border-radius:9px;font-size:17px">SEND</button>
 </div>
 <p id="zaad-error" style="color:#ff9999"></p>
 `;

 panel.querySelectorAll(".option").forEach(b=>{
  b.onclick=()=>processChoice(b.dataset.value);
 });

 document.getElementById("zaad-send").onclick=submitValue;
 document.getElementById("zaad-cancel").onclick=cancel;

 document.getElementById("zaad-input").onkeydown=e=>{
  if(e.key==="Enter") submitValue();
 };

 setTimeout(()=>document.getElementById("zaad-input").focus(),100);
}

function error(message) {
 document.getElementById("zaad-error").textContent=message;
}

function showMenu(name="main") {
 activeMenu=name;
 currentScreen="menu";
 const menu=menus[name];

 const options=menu.items.map((item,i)=>({
  value:String(i+1),
  label:(i+1)+". "+item
 }));

 options.push({
  value:"00",
  label:"00. "+(name==="main"?"Ka bax":"Back")
 });

 render(menu.title,"Enter here","text",options);
}

function processChoice(value) {
 if(currentScreen!=="menu") return;

 if(value==="00") {
  if(activeMenu==="main") cancel();
  else if(activeMenu==="activity") showMenu("main");
  else showMenu("main");
  return;
 }

 const menu=menus[activeMenu];
 const item=menu.items[Number(value)-1];

 if(!item) {
  error("Dooro lambar sax ah.");
  return;
 }

 openService(activeMenu,value);
}

function openService(menu,choice) {

 if(menu==="main") {
  switch(choice) {
   case "1":
    currentScreen="balance";
    render("Xisaabtaada (4564875-543268999)\nHadhaageedu waa $500.00");
    break;
   case "2": startFlow("transfer"); break;
   case "3": startFlow("cashout"); break;
   case "4": startFlow("purchase"); break;
   case "5": showMenu("activity"); break;
   case "6": startFlow("voucher"); break;
   case "7": showMenu("management"); break;
   case "8": showMenu("bank"); break;
   case "9": showMenu("taaj"); break;
  }
  return;
 }

 if(menu==="activity") {
  if(choice==="1") {
   currentScreen="activity-result";
   render("Dhaqdhaqaaqaga kaliya\n\n1. Lacag dirid - $10.00\n2. Ku shubasho - $5.00\n3. Iibsi - $15.00");
  } else {
   currentScreen="activity-result";
   render("Warbixin Kooban\n\nLacagta soo gashay: $100.00\nLacagta baxday: $30.00");
  }
  return;
 }

 if(menu==="management") {
  if(choice==="1") startFlow("change-secret");
  if(choice==="2") startFlow("sim");
  if(choice==="3") showLanguage();
  if(choice==="4") startFlow("lost");
  if(choice==="5") showResult("Activate WAAFI","Codsiga waa la diyaariyey.");
  return;
 }

 if(menu==="bank") {
  if(choice==="1") {
   currentScreen="bank-result";
   render("Hadhaaga Bangiga\n\nHadhaagaagu waa $500.00");
  }
  if(choice==="2") startFlow("bank-deposit");
  if(choice==="3") startFlow("bank-withdraw");
  if(choice==="4") startFlow("bank-edeposit");
  if(choice==="5") startFlow("bank-transfer");
  if(choice==="6") startFlow("bank-pin");
  if(choice==="7") showResult("KAAFI Mobile Banking","Codsigaaga waa la diyaariyey.");
  return;
 }

 if(menu==="taaj") {
  if(choice==="1") startFlow("taaj-send");
  if(choice==="2") startFlow("taaj-info");
  if(choice==="3") showResult("La xiriir Taaj","Adeegga xiriirka Taaj ayaa la doortay.");
 }
}

function startFlow(name) {
 flow={name:name,step:0};
 nextStep();
}

const steps = {
 transfer:[
  ["Geli lambarka qofka aad lacagta u dirayso","Phone number"],
  ["Geli lacagta aad dirayso","Amount"],
  ["Xaqiiji lacagta dirista","Haa ama Maya"]
 ],
 cashout:[
  ["Geli lambarka wakiilka","Agent number"],
  ["Geli lacagta","Amount"],
  ["Xaqiiji lacag bixinta","Haa ama Maya"]
 ],
 purchase:[
  ["Geli lambarka ganacsadaha","Merchant number"],
  ["Geli lacagta","Amount"],
  ["Xaqiiji iibka","Haa ama Maya"]
 ],
 voucher:[
  ["Geli lambarka telefoonka","Phone number"],
  ["Geli lacagta E-voucher","Amount"],
  ["Xaqiiji","Haa ama Maya"]
 ],
 "change-secret":[
  ["Geli PIN-kii hore","PIN"],
  ["Geli PIN cusub","PIN"],
  ["Ku celi PIN-ka cusub","PIN"]
 ],
 sim:[
  ["Geli lambarka SIM-ka","SIM number"]
 ],
 lost:[
  ["Geli lambarka telefoonka lumay","Phone number"]
 ],
 "bank-deposit":[
  ["Geli lambarka akoonka","Account number"],
  ["Geli lacagta dhigashada","Amount"]
 ],
 "bank-withdraw":[
  ["Geli lambarka akoonka","Account number"],
  ["Geli lacagta","Amount"]
 ],
 "bank-edeposit":[
  ["Geli lambarka akoonka","Account number"],
  ["Geli lacagta","Amount"]
 ],
 "bank-transfer":[
  ["Geli akoonka loo dirayo","Account number"],
  ["Geli lacagta","Amount"]
 ],
 "bank-pin":[
  ["Geli PIN-ka hadda","PIN"],
  ["Geli PIN cusub","PIN"]
 ],
 "taaj-send":[
  ["Geli magaca qofka","Magaca"],
  ["Geli telefoonka qofka","Phone number"],
  ["Geli lacagta","Amount"]
 ],
 "taaj-info":[
  ["Geli lambarka tixraaca xawaaladda","Reference number"]
 ]
};

function nextStep() {
 const list=steps[flow.name];
 if(!list || flow.step>=list.length) {
  showResult("Codsigaaga","Macluumaadka waa la diiwaangeliyey.");
  return;
 }

 const step=list[flow.step];
 currentScreen="flow";
 render(step[0],step[1],
  step[1]==="PIN"?"password":"text");
}

function submitValue() {
 const input=document.getElementById("zaad-input");
 const value=input.value.trim();

 if(currentScreen==="pin") {
  if(value!==PIN) {
   error("PIN-ku sax ma aha. Dib u geli.");
   input.value="";
   return;
  }
  showMenu("main");
  return;
 }

 if(currentScreen==="flow") {
  if(!value) {
   error("Fadlan geli xogta loo baahan yahay.");
   return;
  }

  if(flow.name==="change-secret" && flow.step===1) {
   if(value.length<4) {
    error("PIN-ku waa inuu ahaadaa ugu yaraan 4 lambar.");
    return;
   }
  }

  if(flow.name==="change-secret" && flow.step===2) {
   if(value!==flow.newPin) {
    error("PIN-yadu isma laha.");
    return;
   }
  }

  if(flow.name==="change-secret" && flow.step===1) {
   flow.newPin=value;
  }

  flow.step++;
  nextStep();
  return;
 }

 if(currentScreen==="menu") {
  processChoice(value);
  return;
 }

 if(currentScreen==="balance" ||
    currentScreen==="activity-result" ||
    currentScreen==="bank-result") {
  if(value==="00") showMenu("main");
  else error("Geli 00 si aad dib ugu noqoto.");
  return;
 }
}

function showLanguage() {
 currentScreen="language";
 render("Dooro luuqadda\n\n1. Somali\n2. English\n00. Back",
 "Enter here");
}

function showResult(title,message) {
 currentScreen="result";
 render(title+"\n\n"+message+"\n\n00. Back");
}

function cancel() {
 overlay.style.display="none";
 currentScreen="closed";
 flow={};
}

