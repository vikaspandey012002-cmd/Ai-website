// AI Website — landing page interactions
// NOTE: Generation is a placeholder until the AI backend is connected.

let mode = "image";

document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    mode = btn.dataset.mode;
  });
});

const promptInput = document.getElementById("prompt");
const generateBtn = document.getElementById("generate");
const statusEl = document.getElementById("status");

function generate() {
  const prompt = promptInput.value.trim();
  if (!prompt) {
    statusEl.textContent = "Please type a prompt first.";
    promptInput.focus();
    return;
  }

  generateBtn.disabled = true;
  generateBtn.textContent = "Generating...";
  statusEl.textContent = `Creating your ${mode}...`;

  // TODO: replace with a real API call, e.g.
  // fetch("/api/generate", { method: "POST", body: JSON.stringify({ prompt, mode }) })
  setTimeout(() => {
    generateBtn.disabled = false;
    generateBtn.textContent = "Generate";
    statusEl.textContent = `🚧 AI ${mode} generation is coming soon! Your prompt: "${prompt}"`;
  }, 1200);
}

generateBtn.addEventListener("click", generate);
promptInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") generate();
});

document.getElementById("year").textContent = new Date().getFullYear();
