# BU111 Midterm Deck

Study notes with the course diagrams built in, flashcards, a multiple-choice bank, short-answer practice and a progress dashboard. People can sign up, their progress saves to their account, and the deck adapts to what each person keeps missing.

## Deploy on Vercel (about 5 minutes)

### Option A: no terminal (GitHub + Vercel website)

1. Go to **github.com/new** and create a **private** repository (for example `bu111-deck`).
2. On the new repo's page, click **uploading an existing file** and drag in everything inside this folder (`api`, `index.html`, `login.html`, `package.json`, `package-lock.json`, `vercel.json`, `README.md`, `.gitignore`). Click **Commit changes**.
3. Go to **vercel.com/new**, pick that repository and click **Import**. Leave the framework preset on **Other** and click **Deploy**.
4. In the new Vercel project, open the **Storage** tab, choose **Create Database**, pick **Neon** (serverless Postgres, free tier), and connect it to this project for all environments. This adds the `DATABASE_URL` setting automatically.
5. Open **Deployments**, click the **⋯** menu on the latest deployment and choose **Redeploy**, so the site picks up the database.
6. Visit `https://<your-project>.vercel.app`, click **Sign up**, and you're in. The database tables are created on the first request.

### Option B: terminal

```bash
cd bu111-deck
npx vercel          # log in when the browser opens, accept the defaults
# then add Neon from the project's Storage tab in the Vercel dashboard (step 4 above)
npx vercel --prod
```

## Settings (optional)

Set these under **Settings → Environment Variables**, then redeploy.

| Name | What it does | Default |
|---|---|---|
| `ALLOWED_EMAIL_DOMAINS` | Comma-separated email domains allowed to sign up. Use `*` to let anyone sign up. | `mylaurier.ca,wlu.ca` |
| `AUTH_SECRET` | Key used to sign login sessions. If unset, one is derived from the database URL. Changing it logs everyone out. | derived |
| `ANTHROPIC_API_KEY` | Turns on AI marking for short answers ("Mark my answer"). Without it, people get the built-in keyword check. | not set |
| `MARK_MODEL` | Claude model used for AI marking. | `claude-haiku-4-5-20251001` |
| `MARK_DAILY_LIMIT` | AI markings each person can use per day (keeps API costs predictable). | `25` |

## How it works

- **Pages:** `index.html` is the deck; `login.html` is the login and sign-up page. Visitors without a session are sent to `/login`, where they can also continue as a guest (progress then stays in that browser only).
- **API** (`/api`, Vercel serverless functions): `signup`, `login`, `logout`, `reset` (forgotten password, with a recovery code), `account` (change password, new recovery code), `me` (current user and saved progress), `progress` (save), `stats` (pooled answer counts), `mark` (AI marking), `config` (allowed domains).
- **Storage:** Neon Postgres: `bu_users` (name, email, bcrypt hashes of the password and recovery code), `bu_progress` (one JSON document of study progress per user), `bu_qstats` (anonymous right/wrong totals per multiple-choice question), `bu_limits` (rate-limit log) and `bu_usage` (daily AI marking counts).
- **Forgotten passwords:** the site doesn't send email, so everyone gets a recovery code at sign-up. **Forgot password?** on the login page takes the email, the code and a new password, then issues a fresh code. Signed-in people can change their password or make a new code under Progress → Account settings.
- **Rate limits:** stored in the database, so they apply across all server instances: 10 login attempts per email and 40 per IP per 15 minutes, 5 resets per email per 15 minutes, 10 sign-ups per IP per hour.
- **Short-answer feedback:** with `ANTHROPIC_API_KEY` set, answers are marked by Claude against the model points (capped per person per day). Without it, or if the AI call fails, the keyword check scores each part by how many model points and slide terms the answer covers.
- **Sessions:** a signed, httpOnly, SameSite=Lax cookie that lasts 30 days.
- **Sync:** progress is merged with the account when you log in (so guest progress carries over), saved a few seconds after changes and again when the tab is closed. Logging out clears the progress cached in that browser.

### How it adapts to each person

- **Spaced review:** every flashcard has a recall level from 0 to 5. "Got it" moves it up and pushes the next review further out (10 min, 1 h, 6 h, 1 day, 3 days); "Again" drops it to 0. **Smart review** shows due cards first, then new cards from your weakest topics.
- **Smart practice:** multiple-choice questions are picked with weights that favour ones you've never tried, ones you got wrong, topics where your mastery is low, and questions classmates commonly miss.
- **Mastery and readiness:** per topic, flashcard recall (40%), multiple-choice accuracy (45%, fully counted after 6 answers) and whether you've read the notes (15%).
- **Study next:** the Progress tab ranks what to do next from all of the above, including reading time per topic.

## Good to know

- If someone loses both their password and recovery code, delete their row in `bu_users` from the Neon console and they can sign up again.
- The keyword check can't judge how well a point is explained, so it tells people to compare with the model answer.
