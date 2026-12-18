const urlInput = document.getElementById("videoUrl");
const quality = document.getElementById("quality");
const downloadBtn = document.getElementById("downloadBtn");
const pasteBtn = document.getElementById("pasteBtn");
const status = document.getElementById("status");

function showStatus(message, type = "") {
  status.textContent = message;
  status.className = "status " + type;
}

function validateUrl(value) {
  let url;

  try {
    url = new URL(value.trim());
  } catch {
    throw new Error("Link yang kamu masukkan tidak valid.");
  }

  if (url.protocol !== "https:") {
    throw new Error("Hanya link HTTPS yang diperbolehkan.");
  }

  if (
    url.hostname === "youtube.com" ||
    url.hostname.endsWith(".youtube.com") ||
    url.hostname === "youtu.be"
  ) {
    throw new Error(
      "Gunakan fitur download resmi YouTube jika tersedia."
    );
  }

  if (!url.pathname.toLowerCase().endsWith(".mp4")) {
    throw new Error(
      "Versi ini hanya mendukung link langsung .mp4."
    );
  }

  return url.href;
}

pasteBtn.addEventListener("click", async () => {
  try {
    const text = await navigator.clipboard.readText();
    urlInput.value = text;
    showStatus("Link berhasil ditempel.", "success");
  } catch {
    showStatus(
      "Clipboard tidak tersedia. Tempel link secara manual.",
      "error"
    );
  }
});

downloadBtn.addEventListener("click", () => {
  try {
    const videoUrl = validateUrl(urlInput.value);

    const link = document.createElement("a");
    link.href = videoUrl;
    link.download = "";
    link.rel = "noopener noreferrer";

    document.body.appendChild(link);
    link.click();
    link.remove();

    if (quality.value === "original") {
      showStatus(
        "Permintaan download dikirim ke browser.",
        "success"
      );
    } else {
      showStatus(
        `Label ${quality.value} dipilih. Resolusi sebenarnya ditentukan sumber video.`,
        "success"
      );
    }
  } catch (error) {
    showStatus(error.message, "error");
  }
});