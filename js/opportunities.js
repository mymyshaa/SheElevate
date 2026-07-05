/* Opportunities page — AI coach Q&A */

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("#chips .chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#chips .chip").forEach(c => c.classList.remove("selected"));
      chip.classList.add("selected");
      document.getElementById("askInput").value = chip.textContent;
    });
  });
});

async function askCoach() {
  const question = document.getElementById("askInput").value.trim();
  showError("");
  if (!question) return showError("Type a question first (or tap one of the suggestions).");

  const prompt = `The user is exploring scholarships, fellowships, and conferences for women in tech.

Her question: "${question}"

Give personalized, practical suggestions: which types of programs fit her situation,
what to prioritize, and how to make her applications stand out.
Name well-known, real programs where relevant, but remind her to verify current
deadlines on official sites. Keep it encouraging and concrete.`;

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
