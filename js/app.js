/* ============================================================
   SheElevate — shared logic
   The API key lives in js/config.js (developer-only).
   Users never see or manage anything API-related.
   ============================================================ */

const GEMINI_MODEL = "gemini-2.5-flash";

/* The "secret sauce": every request is wrapped in this coach persona,
   so answers are tailored for women in tech — not generic Gemini output. */
const COACH_SYSTEM_PROMPT = `You are SheElevate, an encouraging, expert career coach
who specializes in helping women succeed in the tech industry.

Always follow these principles in your answers:
- Use confident, achievement-forward language (avoid hedging words like "helped with" — prefer "led", "built", "drove").
- Optimize for ATS (applicant tracking systems): mirror keywords from the job description naturally.
- Quantify impact wherever possible (numbers, percentages, scale).
- Address common challenges women face in tech hiring (career gaps, returnships, underselling accomplishments) constructively and without stereotyping.
- Keep formatting clean and copy-paste ready: plain text with clear section headings, no markdown tables.
- Never invent facts, employers, dates, or credentials the user didn't provide.
Be warm and empowering, but concrete and specific.`;

function getApiKey() {
  const key = (window.SHEVATE_CONFIG && window.SHEVATE_CONFIG.GEMINI_API_KEY) || "";
  return key !== "PASTE_YOUR_KEY_HERE" ? key : "";
}

/* Injects the nav into every page. */
function renderChrome(activePage) {
  const nav = `
  <nav>
    <div class="nav-inner">
      <a class="logo" href="index.html">She<span>Elevate</span></a>
      <div class="nav-links">
        <a href="index.html" ${activePage === "home" ? 'class="active"' : ""}>Home</a>
      </div>
    </div>
  </nav>`;
  document.body.insertAdjacentHTML("afterbegin", nav);
}

/* ---------- Gemini call ---------- */
async function callGemini(userPrompt) {
  const key = getApiKey();
  if (!key) {
    throw new Error("This tool isn't configured yet. (Developer: add your Gemini key in js/config.js.)");
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

  const body = {
    system_instruction: { parts: [{ text: COACH_SYSTEM_PROMPT }] },
    contents: [{ role: "user", parts: [{ text: userPrompt }] }],
    generationConfig: { temperature: 0.5, maxOutputTokens: 8192 }
  };

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": key
    },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    let apiMsg = "";
    try {
      const errJson = await res.json();
      apiMsg = errJson?.error?.message || "";
    } catch (_) { /* body wasn't JSON */ }

    if (res.status === 400 || res.status === 403) {
      throw new Error("Something's wrong with the service configuration. " + apiMsg);
    }
    if (res.status === 404) {
      throw new Error("Model not found — the model name in js/app.js may be outdated. " + apiMsg);
    }
    if (res.status === 429) {
      throw new Error("The service is busy right now — please try again in a minute. (" + (apiMsg || "quota reached") + ")");
    }
    throw new Error("Service error (" + res.status + "): " + (apiMsg || "unknown error"));
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text).join("") || "";
  if (!text) throw new Error("No response received. Please try again.");
  return text;
}

/* ---------- Small UI helpers used by tool pages ---------- */
function showSpinner(show) {
  document.getElementById("spinner")?.classList.toggle("visible", show);
}

function showError(msg) {
  const box = document.getElementById("errorBox");
  if (!box) return;
  box.textContent = msg;
  box.style.display = msg ? "block" : "none";
}

function showOutput(text) {
  const out = document.getElementById("outputText");
  const wrap = document.getElementById("output");
  if (!out || !wrap) return;
  out.textContent = text;
  wrap.classList.add("visible");
  wrap.scrollIntoView({ behavior: "smooth", block: "start" });
}

function copyOutput() {
  const out = document.getElementById("outputText");
  navigator.clipboard.writeText(out.textContent).then(() => {
    const btn = document.getElementById("copyBtn");
    btn.textContent = "Copied ✓";
    setTimeout(() => (btn.textContent = "Copy"), 1500);
  });
}

function downloadOutput(filename) {
  const out = document.getElementById("outputText");
  const blob = new Blob([out.textContent], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}