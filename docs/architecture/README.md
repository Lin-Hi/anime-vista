> 🌐 View in Chinese: [简体中文](./README.zh-CN.md)

## 🧱 Project Structure

This project follows a responsibility-based structure using the Model-View-Presenter (MVP) architecture.

For detailed mapping between the frontend UI and project files, refer to [`relationship.pptx`](./relationship.pptx).

```txt
anime-vista/
├── docs/
│   └── architecture.md
├── public/
│   └── vite.svg
├── src/
│   ├── app/
│   │   ├── router.jsx
│   │   └── store.js
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── card/
│   │   │   └── ...
│   │   └── layout/
│   │       └── ...
│   ├── firebase/
│   │   └── ...
│   ├── models/
│   │   ├── authentication/
│   │   │   └── ...
│   │   ├── current/
│   │   │   └── ...
│   │   ├── details/
│   │   │   └── ...
│   │   ├── developer/
│   │   │   └── ...
│   │   ├── home/
│   │   │   └── ...
│   │   ├── rank/
│   │   │   └── ...
│   │   ├── search/
│   │   │   └── ...
│   │   └── user/
│   │       └── ...
│   ├── presenters/
│   │   └── ...
│   ├── styles/
│   │   └── global.css
│   └── views/
│       ├── About/
│       │   └── ...
│       ├── Current/
│       │   └── ...
│       ├── Details/
│       │   └── ...
│       ├── Home/
│       │   └── ...
│       ├── LoginRegister/
│       │   └── ...
│       ├── Me/
│       │   └── ...
│       ├── Rank/
│       │   └── ...
│       ├── Search/
│       │   └── ...
│       ├── App.css
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
├── .env
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

---

### 📁 docs/

Documentation folder, storing architecture notes, component guides, API docs, etc.

Guidelines:

1. Each topic gets a separate folder, containing markdown files and related assets.
2. The main file in each folder has English and Chinese versions, English version is `README.md`, Chinese version is `README.zh-CN.md`. Other files can be named as needed.
3. Each title in document can begin with an emoji to indicate its theme to reduce visual fatigue.

---

### 📁 public/

Stores static resources that are not processed by the build tool (Vite/Webpack). Files here are directly copied to the
final build and can be accessed via root path `/`.

Typical use cases:

- Files used directly by [`index.html`](../../index.html)
- `favicon.ico` for browser tabs
- Static images accessible via `<img src="/logo.png" />`
- SEO files such as `robots.txt`, `manifest.json`

📌 Do NOT store image assets used in dynamic components here. Use `src/assets/` instead.

---

### 📁 src/

Main source code directory, contains all React-related code, assets, and business logic.

This project uses the **Model-View-Presenter (MVP)** architecture:

- 🧠 Model → [`src/models/`](../../src/models)
    - Manages application state using Redux Toolkit slices
    - Each page/module has its own state model
    - All update logic is encapsulated in reducers, avoiding state mutation in views

- 🎨 View → [`src/views/`](../../src/views) + [`src/components/`](../../src/components)
    - Handles UI and user interaction
    - No direct state logic inside view components
    - Pages reside in `views/`, each with its own subfolder (e.g. [`Home/`](../../src/views/Home), [
      `Current/`](../../src/views/Current))
    - Reusable components go into `components/`

- 🧭 Presenter → [`src/presenters/`](../../src/presenters)
    - Manages interaction between Model and View
    - Handles complex logic such as pagination, data fetching, combining states
    - View components call Presenter methods to modify state indirectly

#### 📁 src/app/

Global configurations:

- [`router.jsx`](../../src/app/router.jsx): React Router config
- [`store.js`](../../src/app/store.js): Redux store setup

#### 📁 src/assets/

Assets used in React components, such as images, icons, fonts. These are processed by the build tool.

Use `import` to reference, e.g.:

```js
import loading from '../assets/loading.jpg';

<img src={loading} alt="loading"/>;
```

Use cases:

- Images used in components (e.g. covers, avatars, icons)
- On-demand loaded assets (e.g. theme icons)
- Fonts, SVGs, and other frontend assets

📌 Do NOT store assets used by `index.html` here. Use `public/` instead.

#### 📁 src/components/

Reusable components, further divided by function:

- [`card/`](../../src/components/card): Shared card components like `IntroCard`, used in multiple views
- [`layout/`](../../src/components/layout): Layout components such as `TopBar`, `SideBar`

#### 📁 src/firebase/

Encapsulates all Firebase-related logic, such as config, auth, and Firestore interaction.

- [`config.js`](../../src/firebase/config.js): Initializes and exports Firebase App. Configs injected via `.env`.
- [`auth.js`](../../src/firebase/auth.js): Handles login, logout, register, get current user.
- [`db.js`](../../src/firebase/db.js): CRUD operations with Firestore, like favorites and user data submission.

#### 📁 src/models/

Handles global state, organized by module:

- `authentication/`: Login and Register pages
- `current/`: Current season anime & timeline
- `details/`: Anime detail info, characters, etc.
- `developer/`: About Us page, contains static text
- `home/`: Home page recommended anime
- `rank/`: Anime ranking page
- `search/`: Filtering, searching, and results
- `user/`: User collections and activities

Use lowercase for folder names; prioritize readability over strict matching with view names.

#### 📁 src/presenters/

Middle business logic layer between Model and View. Ensures decoupling.

Each page has exactly one Presenter, which handles all logic for that page.

#### 📁 src/styles/

Global styles. Only one file: [`global.css`](../../src/styles/global.css).

#### 📁 src/views/

Page-level view components. Each subfolder corresponds to a page.

- [`Home/`](../../src/views/Home)
- [`Current/`](../../src/views/Current)
- [`Search/`](../../src/views/Search)
- [`Rank/`](../../src/views/Rank)
- [`Details/`](../../src/views/Details)
- [`LoginRegister/`](../../src/views/LoginRegister)
- [`Me/`](../../src/views/Me)
- [`About/`](../../src/views/About)

Each page subdirectory typically contains the following:

- `[Prefix]View.jsx`: Usually there is only one main view file.

  If the page includes multiple subviews (e.g. toggleable layouts), there will be a main `[PageName]View.jsx` file acting as the entry point, and multiple `[PageName][SubViewSuffix]View.jsx` files representing each subview. The main view determines which subview to render based on state or props.

  Currently, pages with multiple view files include: `Current/` and `Me/`.

- `components/`: Contains components that are used only within this specific page. This directory may include nested folders and multiple files. Folder and file names inside should use PascalCase (start with an uppercase letter). Other naming conventions are up to the developer in charge of the page.

- `xxx.module.css`:

  CSS Module files used within the page. Naming follows the pattern `[ComponentName].module.css`, and the CSS file should be placed in the same directory as the component it styles (either directly beside the component or within the `components/` subfolder).

  The `.module.css` extension enables CSS Modules, which scope styles locally to each component. This prevents naming collisions and ensures styles only apply to their respective components.


Example from [`Current/`](../../src/views/Current):

```txt
├── Current/
│   ├── components/
│   │   ├── ListCard.jsx
│   │   ├── Timeline.jsx
│   │   └── TimelineCard.jsx
│   ├── CurrentListView.jsx
│   ├── CurrentTimelineView.jsx
│   ├── CurrentView.jsx
│   └── CurrentView.module.css
```

Additional files:

- `main.jsx`: App entry point
- `App.jsx`: Main container with:
    - [`TopBar`](../../src/components/layout/TopBar.jsx)
    - [`SideBar`](../../src/components/layout/SideBar.jsx)
    - All Presenters
- `App.css`, `index.css`: Main style files

---

### 📄 Other Root Files

| Filename                                       | Description                                                                   |
|------------------------------------------------|-------------------------------------------------------------------------------|
| [`.env`](../../.env)                           | Environment variables (e.g. Firebase API key), accessed via `import.meta.env` |
| [`.gitignore`](../../.gitignore)               | Lists files/folders to ignore in Git (e.g. `node_modules`, `.env`)            |
| [`eslint.config.js`](../../eslint.config.js)   | ESLint configuration for code style consistency                               |
| [`index.html`](../../index.html)               | HTML entry point, Vite injects React app into `<div id="root">`               |
| [`package.json`](../../package.json)           | Project config file, includes dependencies, scripts, metadata                 |
| [`package-lock.json`](../../package-lock.json) | Lock file to ensure consistent dependency versions                            |
| [`README.md`](../../README.md)                 | Project introduction, usage guide, tech stack                                 |
| [`vite.config.js`](../../vite.config.js)       | Vite config file (aliases, plugins, proxies, etc.)                            |
