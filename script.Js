
const screen = document.getElementById("screen");

function showHome() {
  screen.innerHTML = `
    <div class="home-screen">
      <div class="date">Sunday, December 20</div>
      <h1>Welcome</h1>

      <div class="app-grid">
        <button class="app-icon" onclick="openPhone()">
          <span>📞</span><small>Phone</small>
        </button>

        <button class="app-icon" onclick="openZaad()">
          <span class="zaad-icon">ZAAD</span>
          <small>ZAAD</small>
        </button>

        <button class="app-icon" onclick="openMessages()">
          <span>💬</span><small>Messages</small>
        </button>

        <button class="app-icon" onclick="openSettings()">
          <span>⚙️</span><small>Settings</small>
        </button>
      </div>

      <div class="dock">📞　💬　📷　⚙️</div>
    </div>
  `;
}

function openPhone() {
  screen.innerHTML = `
    <h2>📞 Phone</h2>
    <p>Phone Simulator</p>
    <button onclick="showHome()">Back to Home</button>
  `;
}

function openZaad() {
  screen.innerHTML = `
    <h2 style="color:#078b43">ZAAD</h2>
    <h3>Welcome to ZAAD</h3>
    <p>Choose a service</p>
    <button>Check Balance (Demo)</button>
    <button>Services (Demo)</button>
    <p><strong>DEMO ONLY</strong></p>
    <button onclick="showHome()">Back to Home</button>
  `;
}

function openMessages() {
  screen.innerHTML = `
    <h2>💬 Messages</h2>
    <p>No messages</p>
    <button onclick="showHome()">Back to Home</button>
  `;
}

function openSettings() {
  screen.innerHTML = `
    <h2>⚙️ Settings</h2>
    <p>Phone Settings</p>
    <button onclick="showHome()">Back to Home</button>
  `;
}

document.getElementById("openPhone").onclick = openPhone;
document.getElementById("openZaad").onclick = openZaad;
document.getElementById("openMessages").onclick = openMessages;
document.getElementById("openSettings").onclick = openSettings;
