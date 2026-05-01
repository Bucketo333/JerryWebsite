document.addEventListener("DOMContentLoaded", () => {
  const bubblesContainer = document.querySelector(".bubbles");

  function createBubble() {
    const bubble = document.createElement("div");
    bubble.classList.add("bubble");

    const size = Math.random() * 26 + 10;

    bubble.style.width = size + "px";
    bubble.style.height = size + "px";
    bubble.style.left = Math.random() * 100 + "vw";
    bubble.style.animationDuration = Math.random() * 4 + 4 + "s";
    bubble.style.opacity = Math.random() * 0.4 + 0.3;

    bubblesContainer.appendChild(bubble);

    setTimeout(() => {
      bubble.remove();
    }, 8500);
  }

  setInterval(createBubble, 260);
});