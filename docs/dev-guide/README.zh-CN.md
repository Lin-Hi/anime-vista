> 🌐 查看英文版: [English](./README.md)

## 🚀 项目运行说明

克隆项目后，在项目根目录下执行以下命令：

- `npm install`：读取 [`package.json`](../../package.json) 文件，自动安装项目所需的全部依赖库
- `npm run dev`：启动本地开发服务器，访问 `http://localhost:5173/` 即可查看项目

## ✅ Git 提交规范

### 🌱 Angular 提交规范

本项目采用 [Angular 提交信息格式](https://github.com/angular/angular/blob/22b96b9/CONTRIBUTING.md#-commit-message-guidelines)
进行规范化提交。

示例格式如下：

```git
type(scope): subject

- detail point 1
- detail point 2

Related to #1234
```

其中：

- `type`：本次提交的类型（例如 `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore` 等）
- `scope`：本次提交影响的模块范围（可选）
- `subject`：简明扼要的变更内容
- `detail point`：详细描述本次提交的变更内容（可选）
- `Related to #1234`：关联的 issue 编号

👉 更多格式说明可参考：

- [Angular Commit Message 原文](https://github.com/angular/angular/blob/22b96b9/CONTRIBUTING.md#-commit-message-guidelines)
- [中文简明指南](https://zj-git-guide.readthedocs.io/zh-cn/latest/message/Angular%E6%8F%90%E4%BA%A4%E4%BF%A1%E6%81%AF%E8%A7%84%E8%8C%83/)

### 🔒 Commit Message 检查工具：Husky + Commitlint

为了确保所有提交信息都符合上述 Angular 提交规范，项目已集成以下自动化校验工具：

- [Husky](https://typicode.github.io/husky/)：用于在执行 `git commit` 时自动触发钩子（hook）脚本
- [Commitlint](https://commitlint.js.org/)：用于解析并检查提交信息格式是否合规

当执行 `git commit -m "..."` 时，`husky` 会自动运行 `commitlint`，校验提交信息格式。如果格式不符合规范，提交将被拒绝，并提示修正建议。

> 💡 若首次克隆项目，请先运行 `npm install` 以自动安装依赖并初始化 Husky 钩子。

## 🌿 分支说明

| Branch 名称                                 | 功能介绍                   |
|-------------------------------------------|------------------------|
| `main`                                    | 主分支，部署和发布用，代码必须稳定、通过测试 |
| `dev`                                     | 开发主线，用于集成各个功能分支的代码     |
| `build/1-create-framework`                | 创建项目文件和目录框架            |
| `feat/3-page-development-home`            | `Home` 页面开发            |
| `feat/5-page-development-current`         | `Current` 页面开发         |
| `feat/6-page-development-search`          | `Search` 页面开发          |
| `feat/8-page-development-me`              | `Me` 页面开发              |
| `feat/9-page-development-details`         | `Details` 页面开发         |
| `feat/10-page-development-login-register` | `Login/Register` 页面开发  |
| `feat/11-page-development-about`          | `About` 页面开发           |
| `feat/13-page-router`                     | 项目路由维护                 |
| `docs/2-documentation-update`             | 项目文档维护                 |

> ✅ 所有新功能建议从 `dev` 分支拉出新分支进行开发，完成后合并回 `dev`。

## 🧭 路由系统结构

React Router 提供了类似 Remix 的声明式路由配置，使用 `routes.js` 中的 `route()` 和 `index()` 函数定义页面结构，并与各页面的
Presenter 进行绑定。每个 Presenter 负责一整个页面的业务逻辑与视图展示（符合 MVP 架构）。

- [`src/routes/routes.js`](../../src/routes/routes.js)：定义全站的路由结构，每条路由对应一个页面 Presenter（如
  `HomePresenter`、`DetailsPresenter` 等）。
- [`src/routes/root.jsx`](../../src/routes/root.jsx)：全局布局组件（Layout），定义了固定存在的 TopBar 和 SideBar，并通过
  `<Outlet />` 渲染子页面。
- [`src/routes/entry.client.jsx`](../../src/routes/entry.client.jsx)：客户端入口文件，用于在浏览器端执行 React
  Hydration（激活服务端渲染的 HTML），挂载整个路由系统。

为了保持清晰的职责分离，路由相关逻辑集中在 `src/routes/` 目录中，页面具体内容由 `presenters/` 控制，视图样式在 `views/`
中维护。

## 🌐 服务端渲染（SSR）

服务端渲染（Server Side Rendering）指在服务端将 React 组件直接渲染为 HTML 字符串返回给浏览器，避免客户端白屏等待、提升首屏加载速度，并改善
SEO 效果。

本项目基于 React Router v7 内建的 SSR 支持，配合 Express 实现路由级 HTML 渲染。构建流程通过 `react-router build`
命令一次性生成客户端和服务端产物：

- [`react-router.config.js`](../../react-router.config.js)：配置 SSR 构建模式、路由入口文件、构建输出路径。
- [`vite.config.js`](../../vite.config.js)：集成 `@react-router/dev/vite` 插件，辅助生成双端构建内容。
- [`package.json`](../../package.json)：通过 `npm run build` 执行的具体内容：
    - `react-router build`：执行 SSR 构建。
    - `node scripts/copySSR.mjs`：执行 `copySSR` 脚本，将 SSR 产物复制到 Firebase Cloud Functions 的部署目录。

构建完成后，会生成两个关键目录：

- `.react-router/`：构建缓存目录，存放内部中间产物。
- `build/`：最终构建产物
    - `build/client/`：静态资源，供浏览器加载。
    - `build/server/`：SSR 服务端入口模块，包括 `index.js`，用于响应路由请求。

构建后的 `build/server/index.js` 会通过 [`scripts/copySSR.mjs`](../../scripts/copySSR.mjs) 自动复制至 Firebase Cloud
Functions 的部署目录 `functions/build/server/`，以支持托管平台的 SSR 部署。

## ☁️ Firebase 托管部署（firebase deploy）

项目使用 Firebase 托管部署，实现一站式前端与 SSR 后端发布流程。完整部署流程如下：

```bash
npm run build         # 构建前后端产物并复制至 Functions 部署目录
cd functions
npm install           # 安装 Cloud Functions 所需依赖（必需）
cd ..
firebase deploy       # 部署至 Firebase Hosting + Cloud Functions
```

### 为什么需要单独 `npm install`？

由于 Firebase Functions 是一个独立运行的子项目，其依赖（如 `express`、`@react-router/express` 等）定义在
`functions/package.json` 中。

构建产物被复制进去后，必须在 `functions/` 目录下执行 `npm install`，确保 Cloud Functions 部署时有完整依赖，否则部署时会出现
“missing modules” 或 “failed to load SSR handler” 等错误。

### 部署相关配置说明：

- [`firebase.json`](../../firebase.json)：定义托管目录（如 `build/client/`）、重写规则（如所有请求代理到 SSR 入口）。
- [`.firebaserc`](../../.firebaserc)：记录当前 Firebase 项目 ID 及别名，供 CLI 工具使用。
- [`functions/index.js`](../../functions/index.js)：部署到 Cloud Functions 的 SSR 服务入口，会引入 `build/server/index.js`
  中导出的路由处理函数。
- [`functions/package.json`](../../functions/package.json)：定义 Cloud Functions 环境所需依赖及运行时（Node.js）版本。

首次部署成功后，可通过 Firebase 提供的托管域名访问：https://anime-vista.web.app/

> 🔐 若首次访问报错 `403 Forbidden`，请确保已通过 Google Cloud Console 或 `gcloud` 为 SSR 函数开放匿名访问权限。


