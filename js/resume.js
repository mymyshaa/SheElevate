/* Resume Optimizer page logic */

document.addEventListener("DOMContentLoaded", () => {
  // Premade question chips fill the instruction field
  document.querySelectorAll("#chips .chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#chips .chip").forEach(c => c.classList.remove("selected"));
      chip.classList.add("selected");
      document.getElementById("instruction").value = chip.textContent;
    });
  });
});

async function optimizeResume() {
  const resume = document.getElementById("resumeInput").value.trim();
  const job = document.getElementById("jobInput").value.trim();
  const instruction = document.getElementById("instruction").value.trim()
    || "Optimize my resume for this job.";

  showError("");
  if (!resume) return showError("Please paste your resume first.");
  if (!job) return showError("Please paste the job description so I can tailor your resume to it.");

  const prompt = `You are rewriting a real resume. Your output MUST be a complete,
ready-to-submit resume — not advice, not commentary, not a partial example.

USER'S GOAL: ${instruction}

STRICT REQUIREMENTS:
1. Output the FULL resume, top to bottom, including every standard section present
   in the original (contact info, summary, skills, experience, education, projects,
   certifications, etc.). Do not drop, merge, or abbreviate sections.
2. Keep ALL real facts from the original (employers, titles, dates, schools, tools).
   Never invent experience, metrics, or credentials. If a bullet would benefit from a
   number the user didn't provide, write it strongly without fabricating one.
3. Rewrite every bullet with strong action verbs and keywords mirrored naturally
   from the job description below (for ATS).
4. Format as clean plain text with clear section headings in CAPS, ready to paste
   into a document. No markdown symbols like ** or #.
5. AFTER the complete resume, add a short section titled "WHAT I CHANGED AND WHY"
   with 4-6 bullets. The resume itself must come first and be complete.

=== ORIGINAL RESUME ===
${resume}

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
