const promptInput = document.getElementById("promptInput");
const generateBtn = document.getElementById("generateBtn");
const randomBtn = document.getElementById("randomBtn");
const gallery = document.getElementById("imageGallery");
const quantity = document.getElementById("quantity");
const themeToggle = document.getElementById("themeToggle");
const loader = document.getElementById("loader");
const clearHistory = document.getElementById("clearHistory");

const prompts = [
  "Cyberpunk futuristic city",
  "Cute dog astronaut",
  "Fantasy castle in clouds",
  "Robot walking in forest",
  "Neon glowing sports car",
  "Beautiful sunset beach",
  "Space galaxy art",
  "Abstract digital painting",
  "Anime character portrait",
  "Underwater ocean kingdom",
];

// Load saved history on start
window.onload = () => {
  loadHistory();
};

// RANDOM PROMPT
randomBtn.addEventListener("click", () => {
  promptInput.value = prompts[Math.floor(Math.random() * prompts.length)];
});

// THEME TOGGLE
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const icon = themeToggle.querySelector("i");

  if (document.body.classList.contains("dark")) {
    icon.classList.replace("fa-moon", "fa-sun");
  } else {
    icon.classList.replace("fa-sun", "fa-moon");
  }
});

// GENERATE REAL AI IMAGES
generateBtn.addEventListener("click", async () => {
  const prompt = promptInput.value;

  if (!prompt) {
    alert("Please enter a prompt");
    return;
  }

  loader.classList.remove("hidden");

  let count = parseInt(quantity.value);

  try {
    for (let i = 0; i < count; i++) {
      const result = await puter.ai.txt2img(prompt);

      addImageCard(result, prompt);

      saveToHistory(result, prompt);
    }
  } catch (error) {
    alert("Error generating image. Try again!");
    console.log(error);
  }

  loader.classList.add("hidden");
});

// CREATE IMAGE CARD WITH DOWNLOAD
function addImageCard(imgUrl, prompt) {
  const card = document.createElement("div");
  card.className = "image-card";

  card.innerHTML = `
        <img src="${imgUrl}" />

        <div class="actions">
            <button onclick="downloadImage('${imgUrl}')">
                Download
            </button>

            <button onclick="copyPrompt('${prompt}')">
                Copy Prompt
            </button>
        </div>
    `;

  gallery.prepend(card);
}

// DOWNLOAD FUNCTION
function downloadImage(url) {
  const a = document.createElement("a");
  a.href = url;
  a.download = "ai-image.png";
  a.click();
}

// COPY PROMPT
function copyPrompt(text) {
  navigator.clipboard.writeText(text);
  alert("Prompt copied!");
}

// SAVE TO LOCAL STORAGE
function saveToHistory(url, prompt) {
  let history = JSON.parse(localStorage.getItem("aiHistory")) || [];

  history.unshift({ url, prompt });

  localStorage.setItem("aiHistory", JSON.stringify(history));
}

// LOAD HISTORY
function loadHistory() {
  let history = JSON.parse(localStorage.getItem("aiHistory")) || [];

  history.forEach((item) => {
    addImageCard(item.url, item.prompt);
  });
}

// CLEAR HISTORY
clearHistory.addEventListener("click", () => {
  localStorage.removeItem("aiHistory");
  gallery.innerHTML = "";
});
