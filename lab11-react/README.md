# Course Dashboard

Lab 11 manual project for CS-301L Full Stack Web Development. It demonstrates React components, JSX, props and styling with fixed course data.

## How to Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

Do not use `npm run vite build`; npm runs scripts by name, and the build script is named `build`.

## Reusability and Interaction Changes

- `ProgressBar` is a reusable component. It receives `percent`, `label` and `color` as props, so the same bar can be reused with different values.
- `Button` is a reusable component. Its text comes from `children`, while `disabled` and `onClick` come from props.
- `Badge` colours now come from a tag-colour map in `CourseCard`; unknown tags still use the Badge default colour.
- `CourseList` passes a featured note as `children` to the CS-301 card, showing how one card can receive extra content without changing `CourseCard`.
- Interaction stays in Lab 11 scope: open courses show an enabled Enroll button that calls `onEnroll(code)`, closed courses show a disabled button, and cards lift on hover through CSS Modules.
- `CourseControls` adds visible interaction: search by code/title/instructor/tag, filter open or closed courses, and sort by title, progress or credit hours.
- Enrolling a course updates the summary count and changes that card's button to `Enrolled`, so the same `CourseCard` and `Button` components are reused with new prop values.

## Component Tree

```text
App
├── Header
├── CourseControls
├── CourseList
│   └── CourseCard
│       ├── Badge
│       ├── ProgressBar
│       └── Button
└── Footer
```
