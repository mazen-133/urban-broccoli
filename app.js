document.addEventListener("DOMContentLoaded", () => {
  // --- Tab Switching ---
  const tabButtons = document.querySelectorAll(".tab-btn");
  const toolPanels = document.querySelectorAll(".tool-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      toolPanels.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });

  // Helper to update status bars safely
  function setStatus(el, msg, type = "") {
    el.textContent = msg;
    el.className = "status-bar" + (type ? ` ${type}` : "");
  }

  // Helper to escape HTML safely
  function escapeHTML(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==========================================
  // 1. JSON Formatter & Validator
  // ==========================================
  const jsonInput = document.getElementById("json-input");
  const jsonOutput = document.getElementById("json-output");
  const jsonStatus = document.getElementById("json-status");

  function processJSON(indent) {
    const raw = jsonInput.value.trim();
    if (!raw) {
      setStatus(jsonStatus, "Please enter JSON input first.", "error");
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      jsonOutput.value = JSON.stringify(parsed, null, indent);
      setStatus(jsonStatus, "Valid JSON! Formatted successfully.", "success");
    } catch (err) {
      setStatus(jsonStatus, `Syntax Error: ${err.message}`, "error");
    }
  }

  document.getElementById("json-format-btn").addEventListener("click", () => processJSON(2));
  document.getElementById("json-minify-btn").addEventListener("click", () => processJSON(0));
  document.getElementById("json-copy-btn").addEventListener("click", async () => {
    if (!jsonOutput.value) return;
    await navigator.clipboard.writeText(jsonOutput.value);
    setStatus(jsonStatus, "Copied formatted JSON to clipboard!", "success");
  });
  document.getElementById("json-clear-btn").addEventListener("click", () => {
    jsonInput.value = "";
    jsonOutput.value = "";
    setStatus(jsonStatus, "Cleared.");
  });

  // ==========================================
  // 2. Live Regex Tester
  // ==========================================
  const regexPattern = document.getElementById("regex-pattern");
  const regexFlags = document.getElementById("regex-flags");
  const regexText = document.getElementById("regex-text");
  const regexPreview = document.getElementById("regex-preview");
  const regexStatus = document.getElementById("regex-status");

  function runRegex() {
    const pattern = regexPattern.value;
    const text = regexText.value;
    const flags = regexFlags.value;

    if (!pattern) {
      regexPreview.textContent = text;
      setStatus(regexStatus, "Enter a regex pattern above.");
      return;
    }

    try {
      const safeFlags = flags.includes("g") ? flags : flags + "g";
      const regex = new RegExp(pattern, safeFlags);
      let matchCount = 0;
      let lastIndex = 0;
      let highlighted = "";
      let match;

      while ((match = regex.exec(text)) !== null) {
        if (match[0].length === 0) {
          regex.lastIndex++;
          continue;
        }
        matchCount++;
        highlighted += escapeHTML(text.slice(lastIndex, match.index));
        highlighted += `<mark>${escapeHTML(match[0])}</mark>`;
        lastIndex = match.index + match[0].length;
      }
      highlighted += escapeHTML(text.slice(lastIndex));

      regexPreview.innerHTML = highlighted;
      setStatus(regexStatus, `${matchCount} match${matchCount === 1 ? "" : "es"} found.`, "success");
    } catch (err) {
      regexPreview.textContent = text;
      setStatus(regexStatus, `Invalid Regex: ${err.message}`, "error");
    }
  }

  [regexPattern, regexFlags, regexText].forEach((el) => el.addEventListener("input", runRegex));

  document.getElementById("regex-sample-btn").addEventListener("click", () => {
    regexPattern.value = "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}";
    regexFlags.value = "g";
    regexText.value = "Contact contributors at dev@urban-broccoli.org or support@example.com for PR reviews.";
    runRegex();
  });

  // ==========================================
  // 3. Client-Side JWT Decoder
  // ==========================================
  const jwtInput = document.getElementById("jwt-input");
  const jwtHeader = document.getElementById("jwt-header");
  const jwtPayload = document.getElementById("jwt-payload");
  const jwtStatus = document.getElementById("jwt-status");

  function decodeBase64Url(str) {
    let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
    while (base64.length % 4) base64 += "=";
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }

  function parseJWT() {
    const token = jwtInput.value.trim();
    if (!token) {
      jwtHeader.value = "";
      jwtPayload.value = "";
      setStatus(jwtStatus, "Tokens are decoded locally in memory and never sent over the network.");
      return;
    }

    const parts = token.split(".");
    if (parts.length < 2) {
      setStatus(jwtStatus, "Invalid JWT format. Expected at least Header.Payload.", "error");
      return;
    }

    try {
      const headerObj = JSON.parse(decodeBase64Url(parts[0]));
      const payloadObj = JSON.parse(decodeBase64Url(parts[1]));

      jwtHeader.value = JSON.stringify(headerObj, null, 2);
      jwtPayload.value = JSON.stringify(payloadObj, null, 2);

      if (payloadObj.exp) {
        const expDate = new Date(payloadObj.exp * 1000);
        const isExpired = Date.now() > payloadObj.exp * 1000;
        setStatus(
          jwtStatus,
          `Decoded locally • Expiration: ${expDate.toUTCString()} (${isExpired ? "EXPIRED" : "ACTIVE"})`,
          isExpired ? "error" : "success"
        );
      } else {
        setStatus(jwtStatus, "JWT decoded successfully in browser memory.", "success");
      }
    } catch (err) {
      setStatus(jwtStatus, `Failed to decode JWT: ${err.message}`, "error");
    }
  }

  jwtInput.addEventListener("input", parseJWT);
  document.getElementById("jwt-sample-btn").addEventListener("click", () => {
    jwtInput.value =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1cmJhbi1icm9jY29saSIsIm5hbWUiOiJPcGVuIFNvdXJjZSBEZXYiLCJpYXQiOjE3MzUwMDAwMDAsImV4cCI6MTk5OTk5OTk5OX0.signature_placeholder";
    parseJWT();
  });
  document.getElementById("jwt-clear-btn").addEventListener("click", () => {
    jwtInput.value = "";
    parseJWT();
  });

  // ==========================================
  // 4. Side-by-Side Line Diff Checker
  // ==========================================
  const diffOld = document.getElementById("diff-old");
  const diffNew = document.getElementById("diff-new");
  const diffOutput = document.getElementById("diff-output");
  const diffStatus = document.getElementById("diff-status");

  document.getElementById("diff-compare-btn").addEventListener("click", () => {
    const oldLines = diffOld.value.split("\n");
    const newLines = diffNew.value.split("\n");
    const maxLen = Math.max(oldLines.length, newLines.length);

    let added = 0;
    let removed = 0;
    let html = "";

    for (let i = 0; i < maxLen; i++) {
      const a = oldLines[i];
      const b = newLines[i];

      if (a === b) {
        html += `<div class="diff-line diff-same">  ${escapeHTML(a || "")}</div>`;
      } else {
        if (a !== undefined) {
          removed++;
          html += `<div class="diff-line diff-del">- ${escapeHTML(a)}</div>`;
        }
        if (b !== undefined) {
          added++;
          html += `<div class="diff-line diff-add">+ ${escapeHTML(b)}</div>`;
        }
      }
    }

    diffOutput.innerHTML = html;
    setStatus(diffStatus, `Comparison complete: +${added} added, -${removed} removed.`, "success");
  });

  document.getElementById("diff-clear-btn").addEventListener("click", () => {
    diffOld.value = "";
    diffNew.value = "";
    diffOutput.innerHTML = "";
    setStatus(diffStatus, "Cleared.");
  });

  // ==========================================
  // 5. Encoding & Web Crypto Hash Suite
  // ==========================================
  const cryptoInput = document.getElementById("crypto-input");
  const cryptoOutput = document.getElementById("crypto-output");
  const cryptoStatus = document.getElementById("crypto-status");

  async function computeHash(algo, text) {
    const data = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest(algo, data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  async function updateHashes() {
    const text = cryptoInput.value;
    if (!text) {
      document.getElementById("hash-sha1").value = "";
      document.getElementById("hash-sha256").value = "";
      document.getElementById("hash-sha512").value = "";
      return;
    }
    document.getElementById("hash-sha1").value = await computeHash("SHA-1", text);
    document.getElementById("hash-sha256").value = await computeHash("SHA-256", text);
    document.getElementById("hash-sha512").value = await computeHash("SHA-512", text);
  }

  cryptoInput.addEventListener("input", updateHashes);

  document.getElementById("b64-encode-btn").addEventListener("click", () => {
    try {
      const bytes = new TextEncoder().encode(cryptoInput.value);
      const binString = Array.from(bytes, (b) => String.fromCodePoint(b)).join("");
      cryptoOutput.value = btoa(binString);
      setStatus(cryptoStatus, "Base64 encoded successfully.", "success");
    } catch (e) {
      setStatus(cryptoStatus, `Error: ${e.message}`, "error");
    }
  });

  document.getElementById("b64-decode-btn").addEventListener("click", () => {
    try {
      const binString = atob(cryptoInput.value.trim());
      const bytes = Uint8Array.from(binString, (m) => m.codePointAt(0));
      cryptoOutput.value = new TextDecoder().decode(bytes);
      setStatus(cryptoStatus, "Base64 decoded successfully.", "success");
    } catch (e) {
      setStatus(cryptoStatus, "Invalid Base64 string.", "error");
    }
  });

  document.getElementById("url-encode-btn").addEventListener("click", () => {
    cryptoOutput.value = encodeURIComponent(cryptoInput.value);
    setStatus(cryptoStatus, "URL encoded.", "success");
  });

  document.getElementById("url-decode-btn").addEventListener("click", () => {
    try {
      cryptoOutput.value = decodeURIComponent(cryptoInput.value);
      setStatus(cryptoStatus, "URL decoded.", "success");
    } catch (e) {
      setStatus(cryptoStatus, "Malformed URI sequence.", "error");
    }
  });

  // ==========================================
  // 6. Cron Expression Parser & Preview
  // ==========================================
  const cronInput = document.getElementById("cron-input");
  const cronDescription = document.getElementById("cron-description");
  const cronNextRuns = document.getElementById("cron-next-runs");

  function matchCronField(field, value) {
    if (field === "*") return true;
    return field.split(",").some((part) => {
      if (part.startsWith("*/")) {
        const step = parseInt(part.slice(2), 10);
        return step > 0 && value % step === 0;
      }
      if (part.includes("-")) {
        const [start, end] = part.split("-").map(Number);
        return value >= start && value <= end;
      }
      return parseInt(part, 10) === value;
    });
  }

  function parseCron() {
    const expr = cronInput.value.trim();
    const parts = expr.split(/\s+/);

    if (parts.length !== 5) {
      setStatus(cronDescription, "Invalid Cron: Must contain exactly 5 space-separated fields.", "error");
      cronNextRuns.innerHTML = "";
      return;
    }

    const [minF, hourF, domF, monF, dowF] = parts;
    setStatus(
      cronDescription,
      `Schedule: Minute [${minF}] • Hour [${hourF}] • Day [${domF}] • Month [${monF}] • Weekday [${dowF}]`,
      "success"
    );

    const runs = [];
    const cursor = new Date();
    cursor.setSeconds(0, 0);
    cursor.setMinutes(cursor.getMinutes() + 1);

    let safety = 0;
    while (runs.length < 5 && safety < 525600) {
      safety++;
      if (
        matchCronField(minF, cursor.getMinutes()) &&
        matchCronField(hourF, cursor.getHours()) &&
        matchCronField(domF, cursor.getDate()) &&
        matchCronField(monF, cursor.getMonth() + 1) &&
        matchCronField(dowF, cursor.getDay())
      ) {
        runs.push(new Date(cursor));
      }
      cursor.setMinutes(cursor.getMinutes() + 1);
    }

    cronNextRuns.innerHTML = runs.length
      ? runs.map((d, idx) => `<li>#${idx + 1} — ${d.toLocaleString()}</li>`).join("")
      : "<li>No matching execution found within the next year.</li>";
  }

  cronInput.addEventListener("input", parseCron);
  document.querySelectorAll(".cron-preset").forEach((btn) => {
    btn.addEventListener("click", () => {
      cronInput.value = btn.dataset.cron;
      parseCron();
    });
  });

  // Initialize default Cron view
  parseCron();
});
