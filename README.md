# The Bug Museum
Next.js (App Router, TypeScript). Guess the cause of famous software failures.

## Setup
1. npx create-next-app@latest bug-museum --typescript --app --eslint --no-src-dir --import-alias "@/*"
2. Copy these folders and files into it, replacing existing ones.
3. Edit lib/student.ts with your name and registration number.
4. Create .env.local containing: CURATOR_NOTE=Welcome, visitor. Please touch the exhibits.
5. npm run dev, then npm run build

## GitHub
git add . && git commit -m "Build the Bug Museum"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/bug-museum.git
git push -u origin main

## Vercel
Add New > Project > import the repo. Add CURATOR_NOTE under Environment Variables. Deploy.

## Automatic redeploy
Change the heading in app/page.tsx, then: git commit -am "Update heading" && git push

## Screenshots to take
1. create-next-app output
2. Local site running
3. Successful npm run build
4. git push output and GitHub repository
5. Vercel import screen
6. Environment variable in Vercel (also in Settings)
7. Successful deployment and live URL
8. Home, Exhibits (with a filter), one exhibit answered, About
9. /api/exhibits JSON
10. The 404 page (visit /nothing)
11. Heading before, the commit, the new Vercel deployment, heading after

## Requirements
1 create-next-app; 2 /, /exhibits, /about; 3 app/layout.tsx; 4 app/exhibits/[id];
5 app/exhibits/page.tsx (local JSON); 6 Gallery and Diagnose; 7 app/api/exhibits/route.ts;
8 CURATOR_NOTE in app/page.tsx; 9 app/not-found.tsx; 10 footer in layout.tsx
