// 1. LLM Token & Claude Cost Estimator
const tokenInput = document.getElementById("token-input");
const charCount = document.getElementById("char-count");
const wordCount = document.getElementById("word-count");
const tokenCount = document.getElementById("token-count");
const sonnetCost = document.getElementById("sonnet-cost");

function updateTokenStats() {
  const text = tokenInput.value;
  const chars = text.length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  // Estimate ~4 chars per token for English, ~2 chars for non-ASCII/Arabic
  const nonAscii = (text.match(/[^\x00-\x7F]/g) || []).length;
  const ascii = chars - nonAscii;
  const estTokens = Math.ceil(ascii / 4 + nonAscii / 2);
  // Claude Sonnet input rate (~$3.00 per 1M tokens)
  const cost = (estTokens / 1_000_000) * 3.0;

  charCount.textContent = chars;
  wordCount.textContent = words;
  tokenCount.textContent = estTokens;
  sonnetCost.textContent = cost.toFixed(5);
}

tokenInput.addEventListener("input", updateTokenStats);

// 2. JSON Formatter & Validator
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

// 3. Secure Password Generator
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
