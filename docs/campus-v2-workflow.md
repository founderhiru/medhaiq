# MedhaIQ Campus (v2) — Operating Workflow

Audience: AIROCK (founder). Branch: `campus-v2-staging`. Never touch `main` or the reconcile branches until you decide to release.

## A. One-time setup (staging)
1. Render > New Web Service > repo `founderhiru/medhaiq`, branch `campus-v2-staging`, region Singapore.
2. Build `npm install && npm run build`; Start `node server.js`.
3. Environment: copy from the Campus Ready service, then add `CAMPUS_V2_ENABLED=on` and `CAMPUS_V2_SHOW_DRAFT_CONTENT=on`.
4. `DATABASE_URL` must be a staging database that already has the existing schema. It must NOT be the production database.
5. Check the build log for `[migrate] done: 040_campus_v2_phase1` and `041_campus_v2_phase2`.
6. Open the site, log in: the sidebar shows "Campus" between Resume Intelligence and Settings.

## B. Student journey (what to test yourself)
1. `/campus` > onboarding (college, branch, year, goal, target role).
2. Baseline assessment (14 questions) > readiness scores and recommendations on the dashboard.
3. Dashboard pathway card > Continue.
4. `/campus/learn/syllabus` — the 12-week plan: prerequisites, outcomes, hours per week, status per week.
5. `/campus/learn` — modules with progress. Open a lesson, read, "Mark as complete".
6. Module page > save the practical exercise response.
7. Knowledge check (pass mark 70%). Answers are scored on the server; failed attempts are recorded and can be retaken.
8. Dashboard shows overall progress and the next activity.

## B2. Certifications and interview preparation (student view)
1. `/campus/certifications` lists six global credentials in three tiers: Microsoft Azure AI Fundamentals (AI-901), AWS Certified AI Practitioner (AIF-C01), Google Cloud Generative AI Leader, NVIDIA NCA-GENL, Databricks Generative AI Engineer Associate, and the IBM AI Engineering Professional Certificate (Coursera).
2. Each card shows how many core MedhaIQ modules the student has passed against that certification. "Foundation covered" means those knowledge checks are passed; it is not a prediction of exam results.
3. A certification page shows what it covers, the format, an official link, which MedhaIQ modules overlap, what the student still needs to study, and a 5-step prep plan.
4. `/campus/interview-prep` offers five fresher role presets (Generative AI Developer, Machine Learning Engineer, AI Engineer Intern, AI-enabled Data Analyst, AI Project Walkthrough). Each has related modules and six "be ready to answer" prompts.
5. The student presses "Copy job description", opens the normal `/interview` setup, enters the role title, chooses the earliest career stage, pastes the job description and starts. The interview engine is unchanged and uses the student's normal interview minutes.
6. Fees are deliberately not stored because they vary by country. Founder review: open each official link and re-check exam names and codes before launch; Microsoft retired AI-900 on 30 June 2026 in favour of AI-901, and Databricks changed its exam on 18 March 2026.

## C. Founder workflow: content review and approval
Content is in `content/campus/ai_genai_foundations/` and every lesson/module is `status: 'draft'`.
1. With `CAMPUS_V2_SHOW_DRAFT_CONTENT=on` (staging only), read every lesson; a "draft" banner is shown.
2. Open each reference link on the lesson; confirm it works and supports the claim. Then set the source to `verified: true` in `sources.js`.
3. Have a subject expert (faculty or an AI engineer) review the modules.
4. Ask Claude to change lessons that need edits; Claude commits a patch, you apply it (section D).
5. When a module is reviewed, Claude sets its lessons and module to `status: 'approved'` and bumps the pathway version.
6. Production rule: leave `CAMPUS_V2_SHOW_DRAFT_CONTENT` unset. Only `approved` content then shows; everything else is hidden.

## D. Delivery workflow (each change)
1. Tell Claude what you want.
2. Claude builds and tests on `campus-v2-staging`, and sends a `.patch` file with exact terminal commands.
3. In terminal: `cd` to your repo folder, make sure you are on `campus-v2-staging`, run `git am` with the patch, then `git push origin campus-v2-staging`.
4. Render auto-deploys the staging service. Watch the build log for `[migrate] done` lines.
5. Test on staging (section B). Report anything wrong back to Claude.

## E. Going live (later, when you decide)
1. Back up the production database.
2. Merge `campus-v2-staging` into a release branch; deploy to a production-like preview first.
3. Production env: `CAMPUS_V2_ENABLED=on`, draft flag unset.
4. Migrations are additive. If needed, roll back with `node db/campus-v2-learning-migration.js down` then `node db/campus-v2-migration.js down`.
5. Switch `CAMPUS_V2_ENABLED` off at any time to hide Campus (`/campus` returns 404) without removing data.

## F. Not built yet
Guided projects and Career Readiness Passport (Phase 5), accessibility, performance and cost controls (Phase 6). The AI Learning Mentor was dropped by decision.
