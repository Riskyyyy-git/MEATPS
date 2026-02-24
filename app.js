const API_BASE = "https://api.gtps.cloud/g-api/20367";

async function fetchAPI(endpoint) {
    try {
        const res = await fetch(API_BASE + endpoint);
        return await res.json();
    } catch (e) {
        console.error("API error:", e);
        return null;
    }
}

// STATUS
async function loadStatus() {
    const data = await fetchAPI("/status");
    if (!data) return;

    document.getElementById("serverStatus").textContent =
        data.online ? "ðŸŸ¢ Server Online" : "ðŸ”´ Server Offline";

    document.getElementById("playersOnline").textContent =
        `ðŸ‘¥ ${data.players_online || 0} Players Online`;

    document.getElementById("statOnline").textContent =
        data.players_online || 0;

    document.getElementById("statMax").textContent =
        data.max_players || "-";

    document.getElementById("statUptime").textContent =
        data.uptime || "-";
}

// INFO
async function loadInfo() {
    const info = await fetchAPI("/info");
    if (!info) return;

    document.getElementById("serverName").textContent =
        info.name || "Growtopia Server";

    document.getElementById("serverDesc").textContent =
        info.description || "Private server";

    document.getElementById("statVersion").textContent =
        info.version || "-";
}

// DISCORD / WA
async function loadJoinLink() {
    const data = await fetchAPI("/discord");
    if (!data) return;

    document.getElementById("joinBtn").href = data.link || "#";
    document.getElementById("joinBtn").textContent = "Join WhatsApp";
}

// WORLDS
async function loadWorlds() {
    const data = await fetchAPI("/worlds");
    const container = document.getElementById("worldList");

    if (!data || !data.worlds) {
        container.innerHTML = "No worlds found";
        return;
    }

    container.innerHTML = "";

    data.worlds.forEach(world => {
        const div = document.createElement("div");
        div.className = "card p-4 rounded-lg text-center cursor-pointer hover:scale-105 transition";

        div.innerHTML = `
            <p class="font-semibold">${world.name}</p>
            <p class="text-gray-400 text-sm">${world.players} players</p>
        `;

        div.onclick = () => openWorld(world.name);

        container.appendChild(div);
    });
}

// WORLD DETAIL
async function openWorld(worldName) {
    const data = await fetchAPI(`/world/${worldName}`);
    if (!data) return;

    document.getElementById("modalWorld").textContent = worldName;
    document.getElementById("modalOwner").textContent =
        `Owner: ${data.owner || "Unknown"}`;
    document.getElementById("modalPlayers").textContent =
        `Players: ${data.players || 0}`;

    document.getElementById("worldModal").classList.remove("hidden");
    document.getElementById("worldModal").classList.add("flex");
}

function closeModal() {
    document.getElementById("worldModal").classList.add("hidden");
}

// INIT
loadStatus();
loadInfo();
loadJoinLink();
loadWorlds();

setInterval(loadStatus, 5000);
setInterval(loadWorlds, 10000);