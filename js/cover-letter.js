/* Cover Letter Optimizer page logic */

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("#chips .chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#chips .chip").forEach(c => c.classList.remove("selected"));
      chip.classList.add("selected");
      document.getElementById("instruction").value = chip.textContent;
    });
  });
});

async function optimizeLetter() {
  const letter = document.getElementById("letterInput").value.trim();
  const job = document.getElementById("jobInput").value.trim();
  const instruction = document.getElementById("instruction").value.trim()
    || "Optimize my cover letter for this job.";

  showError("");
  if (!letter) return showError("Please paste your cover letter draft (or your resume) first.");
  if (!job) return showError("Please paste the job description so the letter can be tailored to it.");

  const prompt = `You are writing a real cover letter. Your output MUST be a complete,
ready-to-send letter — not advice or commentary.

USER'S GOAL: ${instruction}

STRICT REQUIREMENTS:
1. Output the FULL cover letter: greeting, 3-4 body paragraphs, closing, sign-off.
2. Use only real facts from the user's material below — never invent experience,
   employers, or achievements.
3. Mirror key language from the job description naturally, and make the first
   line specific and engaging (no "I am writing to apply for...").
4. Keep it under one page. Clean plain text, no markdown symbols.
5. AFTER the complete letter, add a short "WHAT I CHANGED AND WHY" section with
   3-5 bullets. The letter itself must come first and be complete.

=== USER'S DRAFT / MATERIAL ===
${letter}

=== JOB DESCRIPTION ===
${job}`;

  const btn = document.getElementById("goBtn");
  btn.disabled = true;
  showSpinner(true);
  try {
    const result = await callGemini(prompt);
    showOutput(result);
  } catch (err) {
    showError(err.message);
  } finally {
    btn.disabled = false;
    showSpinner(false);
  }
}
