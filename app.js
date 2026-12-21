// 1. Story & Text Analyzer
const storyInput = document.getElementById("story-input");
const storyWords = document.getElementById("story-words");
const storyParas = document.getElementById("story-paras");
const storyTime = document.getElementById("story-time");

function updateStoryStats() {
  const text = storyInput.value.trim();
  const words = text ? text.split(/\s+/).length : 0;
  const paras = text ? text.split(/\n+/).filter(p => p.trim().length > 0).length : 0;
  const minutes = words === 0 ? 0 : Math.max(1, Math.ceil(words / 200));

  storyWords.textContent = words;
  storyParas.textContent = paras;
  storyTime.textContent = minutes + " min";
}

storyInput.addEventListener("input", updateStoryStats);

document.getElementById("copy-story").addEventListener("click", () => {
  if (!storyInput.value.trim()) return;
  navigator.clipboard.writeText(storyInput.value.trim());
  const btn = document.getElementById("copy-story");
  btn.textContent = "Copied!";
  setTimeout(() => (btn.textContent = "Copy Clean Text"), 1500);
});

document.getElementById("clear-story").addEventListener("click", () => {
  storyInput.value = "";
  updateStoryStats();
});

// 2. Instant QR Code Generator
const qrInput = document.getElementById("qr-input");
const qrResult = document.getElementById("qr-result");
const qrImage = document.getElementById("qr-image");
const downloadQr = document.getElementById("download-qr");

document.getElementById("generate-qr").addEventListener("click", async () => {
  const data = qrInput.value.trim();
  if (!data) return;
  const apiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(data)}`;
  qrImage.src = apiUrl;
  qrResult.style.display = "block";

  try {
    const res = await fetch(apiUrl);
    const blob = await res.blob();
    downloadQr.href = URL.createObjectURL(blob);
  } catch {
    downloadQr.href = apiUrl;
  }
});

// 3. LLM Token & Claude Cost Estimator
const tokenInput = document.getElementById("token-input");
const charCount = document.getElementById("char-count");
const wordCount = document.getElementById("word-count");
const tokenCount = document.getElementById("token-count");
const sonnetCost = document.getElementById("sonnet-cost");

function updateTokenStats() {
  const text = tokenInput.value;
  const chars = text.length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const nonAscii = (text.match(/[^\x00-\x7F]/g) || []).length;
  const ascii = chars - nonAscii;
  const estTokens = Math.ceil(ascii / 4 + nonAscii / 2);
  const cost = (estTokens / 1_000_000) * 3.0;

  charCount.textContent = chars;
  wordCount.textContent = words;
  tokenCount.textContent = estTokens;
  sonnetCost.textContent = cost.toFixed(5);
}

tokenInput.addEventListener("input", updateTokenStats);

// 4. JSON Formatter & Validator
const jsonInput = document.getElementById("json-input");
const jsonStatus = document.getElementById("json-status");

document.getElementById("format-json").addEventListener("click", () => {
  try {
    const parsed = JSON.parse(jsonInput.value);
    jsonInput.value = JSON.stringify(parsed, null, 2);
    jsonStatus.textContent = "Valid JSON formatted successfully.";
    jsonStatus.style.color = "#4ade80";
  } catch (err) {
    jsonStatus.textContent = "Invalid JSON: " + err.message;
    jsonStatus.style.color = "#f87171";
  }
});

document.getElementById("minify-json").addEventListener("click", () => {
  try {
    const parsed = JSON.parse(jsonInput.value);
    jsonInput.value = JSON.stringify(parsed);
    jsonStatus.textContent = "Valid JSON minified.";
    jsonStatus.style.color = "#4ade80";
  } catch (err) {
    jsonStatus.textContent = "Invalid JSON: " + err.message;
    jsonStatus.style.color = "#f87171";
  }
});

// 5. Secure Password Generator
const passOutput = document.getElementById("password-output");
const passLength = document.getElementById("pass-length");
const lengthVal = document.getElementById("length-val");

function generatePassword() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
  const length = Number(passLength.value);
  const array = new Uint32Array(length);
  window.crypto.getRandomValues(array);
  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars[array[i] % chars.length];
  }
  passOutput.value = password;
}

passLength.addEventListener("input", () => {
  lengthVal.textContent = passLength.value;
  generatePassword();
});

document.getElementById("generate-pass").addEventListener("click", generatePassword);
generatePassword();
