
const skylineSeed = {
  name: "Aprica - Corso Roma",
  country: "Italy",
  city: "Aprica (SO), Lombardia",
  source: "SkylineWebcams",
  source_url: "https://www.skylinewebcams.com/it/webcam/italia/lombardia/sondrio/aprica-centro.html",
  image_url: "https://embed.skylinewebcams.com/img/5235.jpg",
  authorization_status: "authorized"
};

document.getElementById("today").textContent =
  new Intl.DateTimeFormat("it-IT", {
    dateStyle: "medium"
  }).format(new Date());

const list = document.getElementById("cameraList");
const count = document.getElementById("cameraCount");

function renderCameras() {
  const camera = skylineSeed;

  count.textContent = "1 webcam SkylineWebcams";

  list.innerHTML = `
    <article class="camera-row" style="display:block">
      <a href="${camera.source_url}" target="_blank"
         rel="noopener noreferrer">
        <img src="${camera.image_url}"
          alt="Webcam Aprica - Corso Roma"
          style="width:100%;border-radius:8px;aspect-ratio:16/9;object-fit:cover">
        <b>${camera.name}</b>
      </a>
      <small>${camera.city} · Italia</small>
      <small>Fonte: SkylineWebcams</small>
    </article>
  `;
}

renderCameras();
