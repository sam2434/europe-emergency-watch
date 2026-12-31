// Europe Emergency Watch - interfaccia iniziale.
// Il catalogo viene popolato solo con fonti e metadati verificati.
const today = document.getElementById("today");
today.textContent = new Intl.DateTimeFormat("it-IT", { dateStyle: "medium" }).format(new Date());

async function loadCameras() {
  const list = document.getElementById("cameraList");
  try {
    const response = await fetch("data/cameras.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Catalogo non disponibile");
    const data = await response.json();
    const cameras = Array.isArray(data.cameras) ? data.cameras : [];
    document.getElementById("cameraCount").textContent = `${cameras.length} fonti`;
    populateCountryFilter(cameras);
    renderCameras(cameras);
  } catch (error) {
    list.innerHTML = '<div class="empty-small">Impossibile caricare il catalogo webcam.</div>';
  }
}

function populateCountryFilter(cameras) {
  const select = document.getElementById("countryFilter");
  [...new Set(cameras.map(c => c.country).filter(Boolean))].sort().forEach(country => {
    const option = document.createElement("option");
    option.value = country;
    option.textContent = country;
    select.appendChild(option);
  });
}

function renderCameras(cameras) {
  const list = document.getElementById("cameraList");
  const country = document.getElementById("countryFilter").value;
  const status = document.getElementById("statusFilter").value;
  const filtered = cameras.filter(c => (!country || c.country === country) && (!status || c.status === status));
  if (!filtered.length) {
    list.innerHTML = '<div class="empty-small">Nessuna webcam nel catalogo con questi filtri.</div>';
    return;
  }
  list.replaceChildren();
  filtered.forEach(camera => {
    const row = document.createElement("div");
    row.className = "camera-row";
    const info = document.createElement("div");
    const name = document.createElement("b");
    name.textContent = camera.name || "Webcam senza nome";
    const meta = document.createElement("small");
    meta.textContent = [camera.location, camera.country].filter(Boolean).join(" · ");
    info.append(name, meta);
    const statusText = document.createElement("small");
    statusText.textContent = camera.status === "authorized" ? "Accesso autorizzato" : "Da autorizzare";
    row.append(info, statusText);
    list.append(row);
  });
}

document.getElementById("countryFilter").addEventListener("change", () => loadCameras());
document.getElementById("statusFilter").addEventListener("change", () => loadCameras());
loadCameras();
