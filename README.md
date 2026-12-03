# Renuka M. — Personal Portfolio

Personal portfolio website for Renuka M., second-year B.Tech Computer Science and Engineering (AIML) student at REVA University, Bengaluru.

## Updating Placeholders

All personal details, project entries, resume settings, and contact placeholders are centralized in `src/data/portfolio.ts`:

- **Resume PDF**: Place your resume PDF in `public/resume.pdf` and set `resume.resumePdfUrl` to `'/resume.pdf'` in `src/data/portfolio.ts`.
- **Contact Details**: Update the `contact.channels` entries in `src/data/portfolio.ts` with your email address and LinkedIn profile URL.
- **Education & Projects**: Add coursework, graduation year, or new projects directly inside `src/data/portfolio.ts`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Deployment

```bash
npm run build
```

Includes `vercel.json` for zero-configuration deployment on Vercel from GitHub.
