document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });
}

const year = document.querySelector("#current-year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const profilePhotoPath = "assets/images/professional-photo.jpeg";
const heroPhoto = document.querySelector("[data-hero-photo]");
const aboutPhoto = document.querySelector("[data-about-photo]");
if (heroPhoto || aboutPhoto) {
  fetch(profilePhotoPath, { method: "HEAD" })
    .then((response) => {
      if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) {
        return;
      }

      if (heroPhoto) {
        const photo = document.createElement("img");
        photo.src = profilePhotoPath;
        photo.alt = "Mamina Kar";
        photo.fetchPriority = "high";
        photo.decoding = "async";
        heroPhoto.replaceChildren(photo);
        heroPhoto.classList.add("hero-art-photo");
        heroPhoto.removeAttribute("aria-hidden");
      }

      if (aboutPhoto) {
        const photo = document.createElement("img");
        photo.src = profilePhotoPath;
        photo.alt = "Mamina Kar";
        photo.loading = "lazy";
        photo.decoding = "async";
        aboutPhoto.replaceChildren(photo);
        aboutPhoto.hidden = false;
        aboutPhoto.parentElement?.classList.add("has-about-photo");
      }
    })
    .catch((error) => {
      console.error("Could not check the supplied image asset.", error);
    });
}

document.querySelectorAll("[data-document-url]").forEach((card) => {
  const documentUrl = card.getAttribute("data-document-url");
  const status = card.querySelector("[data-document-status]");
  const viewLink = card.querySelector("[data-view]");
  const downloadLink = card.querySelector("[data-download]");

  if (!documentUrl || !status || !viewLink || !downloadLink) {
    return;
  }

  fetch(documentUrl, { method: "HEAD" })
    .then((response) => {
      if (!response.ok) {
        status.textContent = `PDF not found at ${documentUrl}.`;
        return;
      }
      if (!response.headers.get("content-type")?.includes("application/pdf")) {
        status.textContent = `The file at ${documentUrl} is not served as a PDF.`;
        return;
      }

      viewLink.href = documentUrl;
      downloadLink.href = documentUrl;
      viewLink.hidden = false;
      downloadLink.hidden = false;
      card.querySelectorAll("[data-unavailable]").forEach((button) => {
        button.hidden = true;
      });
      status.textContent = "PDF ready to view or download.";
    })
    .catch((error) => {
      status.textContent = "The PDF availability could not be checked.";
      console.error(`Could not check the document at ${documentUrl}.`, error);
    });
});
