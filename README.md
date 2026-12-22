# Urban Broccoli Web Utilities

A collection of free, lightweight, open-source web tools designed for speed, privacy, and accessibility. All processing happens locally in the browser with zero backend tracking.

# Urban Broccoli — AI Prompt Lab & Logic Flowchart Engine

[English](#english) | [العربية](#العربية)

---

## English

**Urban Broccoli** is a lightweight, zero-dependency web engineering suite built for developers, prompt engineers, and system architects. It runs directly in the browser using native HTML5 Canvas and vanilla JavaScript.

### Core Modules

1. **Prompt Architect & Version Diff Tester**
   - **Structured Prompt Builder:** Organizes system roles, task contexts, and output constraints cleanly.
   - **Live Token & Cost Estimator:** Calculates real-time character count, word count, approximate LLM token usage, and estimated API cost.
   - **Line-by-Line Version Diffing:** Captures prompt snapshots and highlights additions (`+`) and deletions (`-`) visually to help iterate on AI instructions systematically.

2. **Logic-to-Flowchart Interactive Engine**
   - **Text-to-Diagram Parser:** Converts plain-text algorithmic steps into visual flowcharts automatically (lines ending with `?` or `؟` render as conditional decision diamonds).
   - **Interactive Canvas Manipulation:** Drag and rearrange nodes freely on an HTML5 Canvas grid.
   - **Multi-Format Export:** Export diagrams instantly as high-resolution `PNG` images or structured `JSON` graphs.

### Roadmap
- [x] Structured Prompt Builder & Live Token Telemetry
- [x] Line-by-Line Prompt Diff Engine
- [x] Interactive Logic-to-Flowchart Canvas with PNG/JSON Export
- [ ] Smart JSON Schema & Regex Sandbox Validator
- [ ] WCAG Color Contrast & CSS Variable Generator

---

## العربية

**Urban Broccoli** هي حزمة أدوات هندسية تفاعلية خفيفة تعمل مباشرة على المتصفح بدون أي مكتبات خارجية معقدة، صُممت لمساعدة المطورين ومهندسي الأوامر (Prompt Engineers) ومصممي الأنظمة.

### الأدوات المتوفرة حالياً

1. **مختبر هندسة الأوامر ومقارنة النسخ (Prompt Architect & Diff Tester)**
   - **بناء الأوامر المنظمة:** تقسيم الأمر إلى دور النظام (Role)، السياق والمهمة (Task)، والقيود وصيغة المخرج (Constraints).
   - **حساب التوكنز والتكلفة الفوري:** قياس عدد الأحرف والكلمات والتوكنز التقديرية وتكلفة الطلب بشكل لحظي أثناء الكتابة.
   - **مقارنة الفروقات بين النسخ (Diff View):** حفظ لقطات مرجعية للأوامر وعرض الإضافات والحذوفات بالألوان لتطوير دقة النتائج.

2. **محول المنطق إلى مخططات تدفق تفاعلية (Logic-to-Flowchart Engine)**
   - **تحويل النص إلى مخطط:** كتابة خطوات الخوارزمية كنص بسيط وتحويلها تلقائياً إلى مخطط تدفق بصري (الأسطر المنتهية بعلامة استفهام `?` أو `؟` تتحول تلقائياً إلى عقدة قرار شرطية).
   - **لوحة تفاعلية قابلة للسحب:** إمكانية سحب العُقد وإعادة ترتيبها بحرية على لوحة `HTML5 Canvas`.
   - **تصدير متعدد الصيغ:** حفظ المخطط كصورة `PNG` أو تصدير بياناته البرمجية بصيغة `JSON`.

### خارطة التطوير القادمة (Roadmap)
- [x] مختبر هندسة الأوامر وحساب التوكنز
- [x] محرك مقارنة نسخ الأوامر (Diff Engine)
- [x] محول الخوارزميات إلى مخططات تفاعلية وتصديرها
- [ ] مدقق ومصلح الـ JSON والتعابير النمطية (Regex Sandbox)
- [ ] مولد لوحات الألوان وفاحص التباين البصري (WCAG)

## Features
- **JSON Formatter & Validator:** Instantly format, indent, or minify raw JSON payloads with real-time syntax error detection.
- **Cryptographic Password Generator:** Uses the Web Crypto API (`crypto.getRandomValues`) to generate secure passwords locally.
- **Zero Dependencies:** Built with pure HTML5, CSS3, and Vanilla JavaScript.

## Usage
Open `index.html` in any modern web browser or access the live deployment via GitHub Pages.

## License
Distributed under the MIT License. See `LICENSE` for more information.
