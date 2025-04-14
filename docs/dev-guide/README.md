> 🌐 View in Chinese: [简体中文](./README.zh-CN.md)

## 🚀 Project Setup Instructions

After cloning the repository, run the following commands in the project root directory:

- `npm install`: Installs all project dependencies listed in [`package.json`](../../package.json)
- `npm run dev`: Starts the local development server. You can view the project at `http://localhost:5173/`

## ✅ Git Commit Convention

### 🌱 Angular Commit Convention

This project follows
the [Angular commit message format](https://github.com/angular/angular/blob/22b96b9/CONTRIBUTING.md#-commit-message-guidelines)
for standardized commit messages.

Example format:

```git
type(scope): subject

- detail point 1
- detail point 2

Related to #1234
```

Explanation:

- `type`: The type of this commit (e.g., `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, etc.)
- `scope`: The scope of the changes in this commit (optional)
- `subject`: A concise description of the changes
- `detail point`: More detailed notes about the commit (optional)
- `Related to #1234`: Reference to a related issue number

👉 For more details, refer to:

- [Angular Commit Message Guidelines](https://github.com/angular/angular/blob/22b96b9/CONTRIBUTING.md#-commit-message-guidelines)
- [Simplified Chinese Guide](https://zj-git-guide.readthedocs.io/zh-cn/latest/message/Angular%E6%8F%90%E4%BA%A4%E4%BF%A1%E6%81%AF%E8%A7%84%E8%8C%83/)

### 🔒 Commit Message Check Tools: Husky + Commitlint

To ensure all commit messages follow the Angular convention, this project integrates the following automated tools:

- [Husky](https://typicode.github.io/husky/): Automatically triggers hook scripts when `git commit` is executed
- [Commitlint](https://commitlint.js.org/): Parses and validates commit message format

When you run `git commit -m "..."`, Husky will automatically run Commitlint to check the message format. If the message
is not compliant, the commit will be rejected with suggested corrections.

> 💡 After cloning the project for the first time, run `npm install` to install dependencies and initialize Husky hooks.

## 🌿 Branch Naming Guide

| Branch Name                               | Description                                               |
|-------------------------------------------|-----------------------------------------------------------|
| `main`                                    | Main branch for deployment; must remain stable and tested |
| `dev`                                     | Main development branch; integrates feature branches      |
| `build/1-create-framework`                | Initializes the project structure and directories         |
| `feat/3-page-development-home`            | Development of the `Home` page                            |
| `feat/5-page-development-current`         | Development of the `Current` page                         |
| `feat/6-page-development-search`          | Development of the `Search` page                          |
| `feat/8-page-development-me`              | Development of the `Me` page                              |
| `feat/9-page-development-details`         | Development of the `Details` page                         |
| `feat/10-page-development-login-register` | Development of the `Login/Register` page                  |
| `feat/11-page-development-about`          | Development of the `About` page                           |
| `feat/13-page-router`                     | Project routing maintenance                               |
| `docs/2-documentation-update`             | Documentation updates and maintenance                     |

> ✅ It is recommended to branch off from `dev` for any new feature development and merge back into `dev` upon
> completion.


## 🧭 Routing System Structure

React Router provides a Remix-style declarative routing configuration. Page structures are defined using the `route()` and `index()` functions in `routes.js`, and each route is bound to a corresponding page Presenter. Each Presenter manages the business logic and view rendering for an entire page, following the MVP (Model-View-Presenter) architecture.

- [`src/routes/routes.js`](../../src/routes/routes.js): Defines the overall routing structure of the app. Each route maps to a page Presenter such as `HomePresenter`, `DetailsPresenter`, etc.
- [`src/routes/root.jsx`](../../src/routes/root.jsx): Global layout component that includes the persistent TopBar and SideBar, and renders child pages via `<Outlet />`.
- [`src/routes/entry.client.jsx`](../../src/routes/entry.client.jsx): Client entry point that handles React hydration in the browser, mounting the entire routing system.

To ensure clear separation of concerns, routing logic is centralized under the `src/routes/` directory, page-level logic is handled by `presenters/`, and view styling is maintained in the `views/` directory.

## 🌐 Server-Side Rendering (SSR)

Server-Side Rendering (SSR) refers to rendering React components into HTML strings on the server side and sending them to the browser. This helps avoid blank screens during initial load, improves first paint speed, and enhances SEO performance.

This project leverages SSR support built into React Router v7, combined with Express to render HTML per route. The build process uses the `react-router build` command to simultaneously generate client and server bundles:

- [`react-router.config.js`](../../react-router.config.js): Configures SSR build mode, entry files, and output paths.
- [`vite.config.js`](../../vite.config.js): Integrates the `@react-router/dev/vite` plugin to assist in generating both client and server builds.
- [`package.json`](../../package.json): Defines build commands:
    - `react-router build`: Executes the SSR build process.
    - `node scripts/copySSR.mjs`: Runs the `copySSR` script to copy SSR artifacts into Firebase Cloud Functions’ deployment directory.

After the build, two key directories are generated:

- `.react-router/`: Cache directory for intermediate build artifacts.
- `build/`: Final output directory
    - `build/client/`: Static assets for browser loading.
    - `build/server/`: Server-side rendering entry module, including `index.js` to handle route responses.

The built `build/server/index.js` is automatically copied to the Firebase Cloud Functions deployment path `functions/build/server/` via [`scripts/copySSR.mjs`](../../scripts/copySSR.mjs), enabling SSR deployment on the hosting platform.

## ☁️ Firebase Hosting Deployment (`firebase deploy`)

The project uses Firebase for unified hosting and SSR backend deployment. The full deployment workflow is as follows:

```bash
npm run build         # Build both client and server outputs, and copy them to the Functions deployment directory
cd functions
npm install           # Install dependencies required for Cloud Functions (mandatory)
cd ..
firebase deploy       # Deploy to Firebase Hosting + Cloud Functions
```

### Why is `npm install` in `functions/` required?

Since Firebase Functions is an independently executed subproject, its dependencies (e.g., `express`, `@react-router/express`) are defined in `functions/package.json`.

After the build artifacts are copied, `npm install` must be run within the `functions/` directory to ensure all required modules are present for deployment. Skipping this step will lead to errors like “missing modules” or “failed to load SSR handler”.

### Deployment Configuration Files:

- [`firebase.json`](../../firebase.json): Defines hosting directory (`build/client/`) and rewrite rules (e.g., route all requests to the SSR entry).
- [`.firebaserc`](../../.firebaserc): Records the current Firebase project ID and aliases for use with the CLI.
- [`functions/index.js`](../../functions/index.js): Entry point for the SSR service deployed to Cloud Functions, which imports the route handler from `build/server/index.js`.
- [`functions/package.json`](../../functions/package.json): Defines dependencies and runtime settings (e.g., Node.js version) for Cloud Functions.

After the initial successful deployment, the project can be accessed via Firebase Hosting at: https://anime-vista.web.app/

> 🔐 If you encounter a `403 Forbidden` error on first access, ensure anonymous access to the SSR function is enabled via Google Cloud Console or `gcloud`.
