const wrapper = document.getElementById("wrapper");
const question = document.getElementById("question");
const gif = document.getElementById("gif");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const messageBtn = document.getElementById("message-btn");

const messageModal = document.getElementById("message-modal");
const closeModalBtn = document.getElementById("close-modal-btn");

const yesModal = document.getElementById("yes-modal");
const closeYesModalBtn = document.getElementById("close-yes-modal-btn");

yesBtn.addEventListener("click", () => {
  question.innerHTML = "I knew it 😍";
  gif.src = "https://media.giphy.com/media/UMon0fuimoAN9ueUNP/giphy.gif";
  yesModal.classList.remove("hidden");
});

// Dodging No Button logic
const moveNoBtn = () => {
  const noBtnRect = noBtn.getBoundingClientRect();
  const padding = 30;
  const maxX = Math.max(0, window.innerWidth - noBtnRect.width - padding * 2);
  const maxY = Math.max(0, window.innerHeight - noBtnRect.height - padding * 2);

  const randomX = Math.max(padding, Math.floor(Math.random() * maxX) + padding);
  const randomY = Math.max(padding, Math.floor(Math.random() * maxY) + padding);

  noBtn.style.position = "fixed";
  noBtn.style.margin = "0";
  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
  noBtn.style.zIndex = "100";
};

noBtn.addEventListener("mouseover", moveNoBtn);
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveNoBtn();
});
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveNoBtn();
});

// Ancient Scroll Modal Interactivity
const closeModal = () => {
  messageModal.classList.add("hidden");
};

messageBtn.addEventListener("click", () => {
  messageModal.classList.remove("hidden");
});

closeModalBtn.addEventListener("click", closeModal);

messageModal.addEventListener("click", (e) => {
  if (e.target === messageModal) {
    closeModal();
  }
});

// Yes Modal Interactivity
const closeYesModal = () => {
  yesModal.classList.add("hidden");
};

closeYesModalBtn.addEventListener("click", closeYesModal);

yesModal.addEventListener("click", (e) => {
  if (e.target === yesModal) {
    closeYesModal();
  }
});

// Escape key closes any active modal
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!messageModal.classList.contains("hidden")) closeModal();
    if (!yesModal.classList.contains("hidden")) closeYesModal();
  }
});



