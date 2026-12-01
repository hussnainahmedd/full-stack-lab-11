# Developer Profiles

Lab 11 project for CS-301L Full Stack Web Development. It is a Vite + React page that shows developer profile cards using JSX, functional components, props, CSS Modules and inline styles.

## How to Run

```bash
npm install
npm run dev
```

To create and preview the production build:

```bash
npm run build
npm run preview
```

## Component Tree

```text
App
├── Header
├── AboutMe
├── ProfileList
│   └── ProfileCard
│       ├── SkillList
│       │   └── SkillBadge
│       └── children (Mentor of the month on one card)
└── Footer
```

## Reflection Questions

1. **What is JSX, and why can the browser not run it directly?**  
   JSX is a syntax extension that lets us write HTML-like code inside JavaScript. Browsers understand JavaScript and HTML separately, so JSX must first be transformed into normal JavaScript function calls by a tool such as Vite/Babel.

2. **Why must a component start with a capital letter, and why can it return only one root element?**  
   React treats lowercase tags as built-in HTML elements and capitalised names as components. A component returns one root element so React receives a single tree; Fragments are used when we do not want an extra wrapper element.

3. **What is the difference between a prop and a normal variable? Why must a component never change its props?**  
   A prop is data passed from a parent component to a child component, while a normal variable is created inside the component itself. Props must stay read-only so data flows one way and the parent remains responsible for the values it passes.

4. **Why does every item in a map() list need a key, and why is the array index a poor key when items can be reordered?**  
   A key helps React identify which item changed, moved or was removed during re-rendering. The array index is a poor key when items can be reordered because the same index may suddenly point to a different item, causing wrong reuse of elements.

5. **When would you choose a CSS Module, and when an inline style?**  
   I would choose a CSS Module for component styles that need classes, hover effects or media queries because the styles stay scoped to that component. I would use an inline style for a small dynamic value, such as a badge colour or a level-bar width calculated from a prop.
