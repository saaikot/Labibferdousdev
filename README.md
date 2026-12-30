# MLF — 3D Developer Portfolio

A monochrome, generative-art portfolio starter built with Next.js, React Three Fiber, Three.js and Framer Motion.

## Requirements
- Node.js 20.9+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production check
```bash
npm run build
npm start
```

## Customize before publishing
1. Update the profile, email and social links in `src/data/site.js`.
2. Replace project URLs and descriptions in the same file.
3. Add your real CV at `public/resume/cv.pdf`.
4. Replace project preview placeholders with real screenshots in `public/projects/`.
5. Review every skill and project claim. Do not publish placeholder links or claims as facts.

## 3D performance
The hero uses a procedural particle flow field rendered with React Three Fiber. It responds subtly to pointer movement and respects reduced-motion preferences. On small screens, particle count is reduced.
