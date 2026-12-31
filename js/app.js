
const SUPABASE_URL = "https://qynwtcsszkmqugryzjxd.supabase.co";
const SUPABASE_KEY = "sb_publishable_mEc2z-88rzuhDTx63oD9uw_3OyDiNC8";

const today = document.getElementById("today");
today.textContent = new Intl.DateTimeFormat("it-IT", {
  dateStyle: "medium"
}).format(new Date());

let allCameras = [];

async function loadCameras() {
  const list = document.getElementById("cameraList");

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/cameras?select=*&order=created_at.desc`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        }
      }
    );

    if (!response.ok) throw new Error("Errore Supabase");

    allCameras = await response.json();

    document.getElementById("cameraCount").textContent =
      `${allCameras.length} fonti`;

    populateCountryFilter(allCameras);
    renderCameras();
  } catch (error) {
    list.innerHTML =
      '<div class="empty-small">Errore di collegamento al database.</div>';
    console.error(error);
  }
}

function populateCountryFilter(cameras) {
  const select = document.getElementById("countryFilter");
  select.innerHTML = '<option value="">Tutti i Paesi</option>';

  [...new Set(cameras.map(c => c.country).filter(Boolean))]
    .sort()
    .forEach(country => {
      const option = document.createElement("option");
      option.value = country;
      option.textContent = country;
      select.appendChild(option);
    });
}

function renderCameras() {
  const list = document.getElementById("cameraList");
  const country = document.getElementById("countryFilter").value;
  const status = document.getElementById("statusFilter").value;

  const filtered = allCameras.filter(c =>
    (!country || c.country === country) &&
    (!status || c.authorization_status === status)
  );

  if (!filtered.length) {
    list.innerHTML =
      '<div class="empty-small">Nessuna webcam disponibile con questi filtri.</div>';
    return;
  }

  list.replaceChildren();

  filtered.forEach(camera => {
    const row = document.createElement("div");
    row.className = "camera-row";

    const info = document.createElement("div");
    const name = document.createElement("b");
    name.textContent = camera.name;

    const meta = document.createElement("small");
    meta.textContent = [camera.city, camera.country]
      .filter(Boolean).join(" · ");

    info.append(name, meta);

    const statusText = document.createElement("small");
    statusText.textContent =
      camera.authorization_status === "authorized"
        ? "Accesso autorizzato"
        : "Da autorizzare";

    row.append(info, statusText);
    list.append(row);
  });
}

document.getElementById("countryFilter")
  .addEventListener("change", renderCameras);

document.getElementById("statusFilter")
  .addEventListener("change", renderCameras);

loadCameras();
