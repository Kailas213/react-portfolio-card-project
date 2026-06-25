# Portfolio Card — React Assignment

A personal profile card built with React, demonstrating core React concepts through a progressively enhanced UI component.

![Portfolio Card Preview](./public/ApplicationPreview.png)

## Project Overview

This project is a hands-on React assignment that builds a portfolio card displaying a user's profile image, name, title, bio, skill badges, and interactive controls. It covers component architecture, props, event handling, and state management.

---

## Assignment Breakdown

### A1 — Component Structure & JSX

The card is split into reusable components rather than one monolithic file:

| Component | File | Responsibility |
|-----------|------|----------------|
| `Header` | [src/componens/Header.js](src/componens/Header.js) | Page-level heading and decoration |
| `Avatar` | [src/componens/Avatar.js](src/componens/Avatar.js) | Profile image display |
| `PersonalInfo` | [src/componens/PersonalInfo.js](src/componens/PersonalInfo.js) | Name, role, location, email |

Each component returns JSX and is composed in [src/index.js](src/index.js) to form the full card layout.

### A2 — Dynamic Content Using Props

Static skill labels are replaced with prop-driven data. A parent component passes an array of skill strings down; the child maps over them and renders individual badge elements. This makes the skills section reusable across different profiles without changing the component code.

**Example pattern:**
```jsx
// Parent passes data
<SkillBadges skills={["React", "TypeScript", "Figma", "Design Systems"]} />

// Child renders dynamically
skills.map(skill => <span className="badge">{skill}</span>)
```

### A3 — Interactivity Using Event Handling

Three interactive controls are wired to `onClick` handlers:

- **Theme toggle** (top-right button) — switches between light and dark card styles
- **Profile photo cycling** (`<` / `>` arrows) — steps through an array of profile images
- **Contact / alert button** — triggers a user-facing alert with contact information

Event handlers are defined inside the component and passed as props or called directly on JSX elements — no external libraries needed.

### A4 — State Management (Likes Feature)

A like counter is managed with `useState`. Clicking the heart icon increments the count and React re-renders only the counter element. This demonstrates the fundamental React pattern: **state drives UI**.

```jsx
const [likes, setLikes] = useState(128);

<button onClick={() => setLikes(likes + 1)}>
  ♡ {likes}
</button>
```

---

## Project Structure

```
src/
├── componens/          # Reusable card components (note: folder name as created)
│   ├── Avatar.js       # Profile image
│   ├── Header.js       # Page header
│   └── PersonalInfo.js # Name, role, location, email
├── App.test.js
├── index.js            # Entry point — composes all components
├── welcomeMessage.js
└── logo.svg
```

---

## Getting Started

**Install dependencies:**
```bash
npm install
```

**Run in development:**
```bash
npm start
```
Opens at [http://localhost:3000](http://localhost:3000). The page hot-reloads on file save.

**Run tests:**
```bash
npm test
```

**Build for production:**
```bash
npm run build
```
Outputs an optimised bundle to the `build/` folder.

---

## Key React Concepts Covered

- JSX syntax and component composition
- Functional components
- Props — passing and consuming data
- `useState` hook for local state
- Event handling with `onClick`
- Conditional rendering (light/dark theme)
- List rendering with `.map()` and `key` props
