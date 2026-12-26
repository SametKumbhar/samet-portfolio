const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});
document.getElementById("year").textContent = new Date().getFullYear();

const certificateDialog = document.getElementById("certificate-dialog");
const certificateDialogImage = certificateDialog.querySelector(".certificate-dialog-image");
const certificateDialogClose = certificateDialog.querySelector(".certificate-dialog-close");

document.querySelectorAll(".certificate-preview").forEach(preview => {
  preview.addEventListener("click", event => {
    event.preventDefault();
    const image = preview.querySelector("img");
    certificateDialogImage.src = preview.href;
    certificateDialogImage.alt = image.alt;
    certificateDialog.showModal();
  });
});

certificateDialogClose.addEventListener("click", () => certificateDialog.close());
certificateDialog.addEventListener("click", event => {
  if (event.target === certificateDialog) {
    certificateDialog.close();
  }
});
