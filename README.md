# Full Stack Lab 11

CS-301L Full Stack Web Development Lab 11: React Basics, JSX, Components, Props and Styling.

## Folders

- `lab11/` — graded Lab 11 task project: **Developer Profiles** (`lab11-profiles`). This folder contains the task screenshots in `lab11/screenshots/` and the reflection answers in `lab11/README.md`.
- `lab11-react/` — sir's manual **Course Dashboard** code, enhanced for reusability and interaction with reusable `Button`, `ProgressBar`, `Badge` colours, `CourseControls` search/filter/sort, and enroll interaction.

## Run the Graded Task Project

```bash
cd lab11
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Run Sir's Manual Code

```bash
cd lab11-react
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Important Command Note

Use `npm run build`, not `npm run vite build`. npm runs scripts by name, and the script is named `build`.

If `npm install build` was run by mistake, remove that wrong package first:

```bash
npm uninstall build
npm install
npm run build
```

`node_modules/` and `dist/` are not committed; they are listed in each project's `.gitignore`.
