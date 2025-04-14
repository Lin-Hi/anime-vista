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

React Router provides a declarative routing configuration similar to Remix. Page structures are defined in `routes.js`
using the `route()` and `index()` functions, and each route is bound to a corresponding Presenter. Each Presenter
handles the business logic and view rendering of a full page, following the MVP (Model-View-Presenter) architecture.

- [`src/routes/routes.js`](../../src/routes/routes.js): Defines the global routing structure. Each route maps to a page
  Presenter (e.g., `HomePresenter`, `DetailsPresenter`,
  etc.).

- [`src/routes/root.jsx`](../../src/routes/root.jsx): The global layout component that defines persistent UI elements
  like `TopBar` and `SideBar`, and renders child routes
  using `<Outlet />`.

- [`src/routes/entry.client.jsx`](../../src/routes/entry.client.jsx): The client entry point that handles React
  hydration in the browser and mounts the routing system for SSR activation.

To ensure clear separation of concerns, routing logic is centralized in the `src/routes/` directory, while page behavior
is handled in `presenters/` and UI styles are maintained in `views/`.

## 🌐 Server-Side Rendering (SSR)

Server-Side Rendering (SSR) refers to rendering React components into HTML on the server side before sending them to the
browser. This reduces white screen time before the client loads, improves initial load speed, and enhances SEO
friendliness.

This project implements SSR using the built-in support from React Router v7 (via `@react-router/express`) in combination
with Express.js:

- [`server.js`](../../server.js): The Express server entry point. Uses `createRequestHandler` to load SSR output from
  `build/server/index.js`, and
  dynamically renders HTML based on the incoming route.

- [`react-router.config.js`](../../react-router.config.js): Declares this as an SSR project and sets the routes
  directory.

- [`vite.config.js`](../../vite.config.js): Integrates the `@react-router/dev/vite` plugin to generate both client and
  server build outputs.

- [`package.json`](../../package.json): Includes dependencies such as `@react-router/express`, `@react-router/dev`, and
  `react-router`. Uses `npm run build` to run the SSR build process.

The build process generates two key output directories:

- `.react-router/`: A cache directory used internally by the build system for analyzing and transforming routes.

- `build/`: The final build output.
    - `build/client/`: Static assets for the browser (JS, CSS, images, etc.)
    - `build/server/`: Server modules, including `index.js` as the entry point for handling routing on the server

SSR shares the same routing configuration as client-side rendering, reducing development and deployment complexity.
It is ideal for production environments where performance and user experience are critical.
