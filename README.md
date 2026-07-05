# SheElevate 💜

Career tools for women in tech — a free, multipage web app powered by the Gemini API.

<img src="images/home.png" alt="Home" width="900">
<img src="images/ai-coach.png" alt="AI Coach" width="900">
<img src="images/cover-letter-optimizer.png" alt="Cover Letter Optimizer" width="900">
<img src="images/resume-optimizer.png" alt="Resume Optimizer" width="900">
<img src="images/resources.png" alt="Resources" width="900">


## Features
- **Resume Optimizer** — paste your resume + a job description, get an ATS-friendly, tailored rewrite with premade quick prompts
- **Cover Letter Optimizer** — polish a draft or generate one from your resume
- **Scholarships & Conferences** — curated links plus an AI coach for personalized suggestions
- A built-in career-coach persona tailors every answer for women navigating tech hiring (confident language, ATS keywords, career-gap framing)

## 100% free stack
- Plain HTML / CSS / JavaScript — no build tools, no server
- Google Gemini API **free tier**
- Hostable for free on GitHub Pages

## Setup

1. Clone the repository.

2. Get a Gemini API key from Google AI Studio.

3. Create a file named `config.js` using `config.example.js`.

4. Replace

YOUR_GEMINI_API_KEY_HERE

with your own API key.

5. Open `index.html` in your browser.



## Project structure
```
index.html            Home
resume.html           Resume Optimizer
cover-letter.html     Cover Letter Optimizer
opportunities.html    Scholarships & Conferences
css/style.css         Shared styles (light pink + purple theme)
js/app.js             Shared logic: nav, API key, Gemini calls
js/resume.js          Resume page logic
js/cover-letter.js    Cover letter page logic
js/opportunities.js   Opportunities page logic
```

## Note
AI output should always be reviewed — keep your resume truthful, and verify
scholarship/conference deadlines on the official sites.
