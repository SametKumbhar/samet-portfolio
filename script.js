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

const workflowStages = [
  {
    key: "meet",
    label: "Meet",
    markup: '<span class="workflow-meet">🤝</span>'
  },
  {
    key: "code",
    label: "Code",
    markup: '<span class="workflow-code"><i></i><i></i><i></i><b></b></span>'
  },
  {
    key: "build",
    label: "Build",
    markup: '<span class="workflow-build"><i>⚙</i><i>⚙</i></span>'
  },
  {
    key: "test",
    label: "Test",
    markup: '<svg class="workflow-test" viewBox="0 0 32 32" aria-hidden="true"><path d="M6 17l7 7L26 8"/></svg>'
  },
  {
    key: "cloud",
    label: "AWS Cloud",
    markup: '<span class="workflow-cloud">☁</span>'
  },
  {
    key: "deploy",
    label: "Deploy",
    markup: '<span class="workflow-rocket">🚀</span>'
  },
  {
    key: "result",
    label: "Result",
    markup: '<span class="workflow-star">★</span>'
  }
];
const workflowOrb = document.querySelector(".position-orb");
const workflowIcon = workflowOrb.querySelector(".position-orb-icon");
const workflowLabel = workflowOrb.querySelector(".position-orb-stage");
let workflowStageIndex = 0;

setInterval(() => {
  workflowStageIndex = (workflowStageIndex + 1) % workflowStages.length;
  const stage = workflowStages[workflowStageIndex];
  workflowIcon.className = `position-orb-icon workflow-stage-${stage.key}`;
  workflowIcon.innerHTML = stage.markup;
  workflowLabel.textContent = stage.label;
  workflowOrb.setAttribute("aria-label", `FDE workflow: ${stage.label}`);
}, 2200);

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
