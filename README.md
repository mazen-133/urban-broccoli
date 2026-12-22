# 🥦 urban-broccoli

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Zero Telemetry](https://img.shields.io/badge/Privacy-100%25%20Client--Side-success)](#privacy--architecture)

**urban-broccoli** is a fast, open-source, privacy-first collection of essential developer utilities running **100% client-side** in the browser. Built to eliminate the need for ad-heavy, tracking-bloated online tools when formatting data, debugging tokens, or testing expressions.

---

## ✨ Core Utilities Included

1. **JSON / YAML Formatter & Validator**
   - Instantly prettify, minify, and validate JSON or YAML payloads with clear syntax error line detection and one-click conversion between formats.
2. **Live Regex Tester & Debugger**
   - Real-time regular expression matching with capture group highlighting, flag toggles (`g`, `i`, `m`, `s`), and common developer presets.
3. **Client-Side JWT Decoder & Inspector**
   - Safely inspect JSON Web Token headers, payloads, and expiration timestamps locally—ensuring sensitive auth tokens never leave your machine.
4. **Side-by-Side Code & Text Diff Checker**
   - Compare two snippets of code or configuration files with line-by-line highlighting for additions, deletions, and modifications.
5. **Encoding & Cryptographic Hash Suite**
   - Instant Base64/URL encoding and decoding, alongside local cryptographic hash generation (`SHA-256`, `SHA-512`, `MD5`) via the Web Crypto API.
6. **Cron Expression Parser & Generator**
   - Translate complex cron schedules into human-readable descriptions and preview upcoming execution timestamps.

---

## 🔒 Privacy & Architecture

- **Zero Server Processing:** All parsing, decoding, and hashing happen directly in your browser's memory.
- **No Tracking or Ads:** Completely free of analytics scripts, cookies, or third-party trackers.
- **Offline Ready:** Works seamlessly without an active internet connection once loaded.

---

## 🚀 Quick Start (Local Development)

```bash
# Clone the repository
git clone [https://github.com/YOUR_USERNAME/urban-broccoli.git](https://github.com/YOUR_USERNAME/urban-broccoli.git)

# Navigate into the project directory
cd urban-broccoli

# Open index.html directly in your browser or serve locally
npx serve .
