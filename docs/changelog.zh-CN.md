# Arco Design Pro Vue v2.0

## v2.7.7

`2026-11-30`

### 💎 功能优化

- 使用 `axios-mock-adapter` 替代长期未维护的 `mockjs` 请求拦截。
- 简化模板中的静态 Mock 数据，并移除未使用的 Mock.js 类型定义。

## v2.7.6

`2026-11-30`

### 💎 功能优化

- 使用 `stylelint-config-recess-order` 替代已长期未维护的 `stylelint-config-rational-order`。
- 移除已不适配当前 Stylelint 版本的 `stylelint-config-prettier`，并现代化 Stylelint 工具链。
- 新增 `postcss-less` Less 解析支持，并修复模板中的 Stylelint 样式警告。

## v2.7.5

`2026-11-12`

### 🆕 新增功能

- 新增独立 CLI 入口，支持通过 `pnpx @ekworp/arco-design-pro-vue init` 一键创建项目。
- 新增交互式和非交互式项目生成选项，支持模板、包管理器、依赖安装、Git 初始化、覆盖和强制生成等配置。

### 💎 功能优化

- 模板组件库依赖更新至 `@ekworp/arco-design-vue` `2.59.4`。
- 优化生成项目名称，并根据选择的包管理器清理不匹配的锁文件。
- 更新模板生成器，适配 `.cjs` 配置文件和 Prettier 3 异步格式化。
- 补充已发布 CLI 包的 Vite 和 Vite Simple 使用说明。

## v2.7.4

`2026-11-11`

### 🆕 新增功能

- 支持根据浏览器语言自动选择语言，并持久化用户手动选择的语言。
- 业务语言包和 Arco 组件语言包支持动态加载。
- 新增构建期路由图标扫描，路由配置仍只需填写 `icon: 'icon-dashboard'` 等字符串。
- 将导航实际使用的图标合并为独立的 `icons` 公共资源包。
- 新增 GitHub Actions 检查流程和 npm Trusted Publishing 发布配置。

### 💎 功能优化

- 更新 Vue 模板工具链和依赖版本，支持 Vite 8、Vue 3.5 及 pnpm 11。
- 生产环境组件库切换为 `@ekworp/arco-design-vue` fork 版本。
- 优化 Arco 组件自动导入，移除不必要的全局组件注册。
- 图表资源按需加载，避免 ECharts 进入首屏预加载资源。
- 适配当前 ESM 工具链，整理 Vite 配置和 CommonJS 工具配置。
- 移除模板开发依赖中未直接使用的 `esbuild`。

### 🐛 问题修复

- 移除已废弃的路由守卫回调，修复运行时导航警告。
- 使用 VNode 渲染替代运行时模板编译，修复动态菜单和表格内容渲染问题。
- 修复动态菜单图标和标签组件未解析导致的运行时警告。
- 修复工作台热门内容表格初始化和 API 响应数据解包问题。
- 更新请求、通知和加载状态逻辑，统一使用 fork 版本的 Arco 组件模块。

## v2.7.3

`2023-04-26`

### 🐛 问题修复

- 使用 'admin' 替代名称。

## v2.7.2

`2023-04-11`

### 🐛 问题修复

- 使用 @arco-plugins/vite-vue 替代 vite-plugin-style-import。

## v2.7.1

`2023-04-04`

### 🐛 问题修复

- 环境参数调整。[#253](https://github.com/arco-design/arco-design-pro-vue/pull/253)
- 更新 unplugin-vue-components 插件及组件库。[#275](https://github.com/arco-design/arco-design-pro-vue/issues/275)

## v2.7.0

`2023-03-21`

### 🆕 新增功能

- 使用 pnpm 替换 yarn。[#247](https://github.com/arco-design/arco-design-pro-vue/pull/247)

### 🐛 问题修复

- i18n 增加 legacy 配置。[#253](https://github.com/arco-design/arco-design-pro-vue/pull/253)

## v2.6.1

`2023-02-07`

### 💎 功能优化

- 增添顶部导航栏语言切换按钮状态。[#243](https://github.com/arco-design/arco-design-pro-vue/pull/243)

### 🐛 问题修复

- 使用 Npm 安装依赖失败问题。
- 插件构建报错问题。[#224](https://github.com/arco-design/arco-design-pro-vue/pull/244)
- MenuCollapse 配置不生效 [#232](https://github.com/arco-design/arco-design-pro-vue/issues/232)

## v2.6.0

`2023-01-10`

### 🆕 新增功能

- 添加顶部菜单栏。[#236](https://github.com/arco-design/arco-design-pro-vue/pull/236)

### 🐛 问题修复

- 依赖升级导致的 Commit 失败问题。[#235](https://github.com/arco-design/arco-design-pro-vue/issues/235)
- 升级 Vite 导致的构建资源未注入 Html 问题。[#225](https://github.com/arco-design/arco-design-pro-vue/issues/225)

## v2.5.15

`2022-12-20`

### 🐛 问题修复

- 多级菜单展开问题。[#177](https://github.com/arco-design/arco-design-pro-vue/pull/177)
- 相关依赖及打包配置更新。[#224](https://github.com/arco-design/arco-design-pro-vue/pull/224)

## v2.5.14

`2022-11-15`

### 🐛 问题修复

- 菜单数据拷贝 route 对象中的函数属性丢失。[#200](https://github.com/arco-design/arco-design-pro-vue/pull/200)
- 图表数据内容不匹配。[#189](https://github.com/arco-design/arco-design-pro-vue/pull/189)

## v2.5.13

`2022-10-17`

### 🐛 问题修复

- yarn.lock 源修改。[#188](https://github.com/arco-design/arco-design-pro-vue/issues/188)
- import.meta.glob 迁移。[#187](https://github.com/arco-design/arco-design-pro-vue/pull/187)

## v2.5.12

`2022-10-11`

### 💎 功能优化

- 查询表格页面功能补充。[#181](https://github.com/arco-design/arco-design-pro-vue/pull/181)

### 🐛 问题修复

- 更新依赖包版本。[#179](https://github.com/arco-design/arco-design-pro-vue/issues/179)

## v2.5.11

`2022-09-14`

### 🐛 问题修复

- 修复图表组件缩放问题。[#174](https://github.com/arco-design/arco-design-pro-vue/pull/174)
- 多次路由改变监听。[#162](https://github.com/arco-design/arco-design-pro-vue/pull/162)

## v2.5.10

`2022-08-16`

### 🐛 问题修复

- 补充页面重载的缓存清理。[#159](https://github.com/arco-design/arco-design-pro-vue/issues/159)
- 登录按钮点击后加载时可以重复点击发送请求。[#160](https://github.com/arco-design/arco-design-pro-vue/pull/160)

## v2.5.9

`2022-08-10`

### 💎 功能优化

- 多页签页面重载功能。[#150](https://github.com/arco-design/arco-design-pro-vue/issues/150)
- 用户信息错误捕获重定向的前置处理。[#153](https://github.com/arco-design/arco-design-pro-vue/pull/153)

## v2.5.8

`2022-08-02`

### 💎 功能优化

- 组件库依赖升级。
- 增加 useVisible hook。

## v2.5.7

`2022-07-05`

### 💎 功能优化

- 多页签优化，增加左键操作。

## v2.5.6

`2022-06-28`

### 💎 功能优化

- 完善路由配置项 Typescript 类型定义。

## v2.5.5

`2022-06-21`

### 🐛 问题修复

- 多页签 Tag 样式调整。
- 移除多余 Mock 数据。

## v2.5.4

`2022-06-14`

### 🐛 问题修复

- 服务端菜单功能不生效问题。[#121](https://github.com/arco-design/arco-design-pro-vue/pull/121)
- 变量命名校正。[#122](https://github.com/arco-design/arco-design-pro-vue/pull/122)

## v2.5.3

`2022-06-07`

### 💎 功能优化

- 调整 ts 接口导入方式。[#110](https://github.com/arco-design/arco-design-pro-vue/pull/110)

### 🐛 问题修复

- 点击外链后菜单项无法点击问题。[#111](https://github.com/arco-design/arco-design-pro-vue/pull/111)
- 菜单展开及配置问题修复。[#114](https://github.com/arco-design/arco-design-pro-vue/pull/114)

## v2.5.2

`2022-05-31`

### 💎 功能优化

- 一级菜单外链调整及 DEMO。[#102](https://github.com/arco-design/arco-design-pro-vue/pull/102)
- 页面跳转，自动打开对应父级菜单。[#97](https://github.com/arco-design/arco-design-pro-vue/pull/97)

### 🐛 问题修复

- 组件库升级导致的构建报错。[#101](https://github.com/arco-design/arco-design-pro-vue/pull/101)

## v2.5.1

`2022-05-24`

### 💎 功能优化

- 菜单支持外链。[#83](https://github.com/arco-design/arco-design-pro-vue/pull/91)

### 🐛 问题修复

- 修复色弱模式选项初始值始终为 false 的问题。[#87](https://github.com/arco-design/arco-design-pro-vue/pull/87)
- 切换角色报错问题。[#84](https://github.com/arco-design/arco-design-pro-vue/issues/84)

## v2.5.0

`2022-05-17`

### 🆕 新增功能

- 新增全屏功能。[#83](https://github.com/arco-design/arco-design-pro-vue/pull/83)
- 增加打包产物预览命令。

### 💎 功能优化

- 增加 activeMenu 配置。[#76](https://github.com/arco-design/arco-design-pro-vue/issues/76)[#80](https://github.com/arco-design/arco-design-pro-vue/issues/80)

### 🐛 问题修复

- 隐藏子级菜单项问题。[#76](https://github.com/arco-design/arco-design-pro-vue/issues/76)
- 更新 vue-tsc 版本。[#61](https://github.com/arco-design/arco-design-pro-vue/issues/61)

## v2.4.1

`2022-05-10`

### 🐛 问题修复

- 简易模式菜单文本展示问题

## v2.4.0

`2022-05-10`

### 🆕 新增功能

- 新增服务端菜单配置功能。[#75](https://github.com/arco-design/arco-design-pro-vue/pull/75)

### 💎 功能优化

- 路由层级扁平化，支持页面缓存。[#74](https://github.com/arco-design/arco-design-pro-vue/pull/74)

### 🐛 问题修复

- arco 组件库升级导致的构建 TS 报错问题。[#74](https://github.com/arco-design/arco-design-pro-vue/pull/74)
- arco 组件库升级导致的文件找不到问题。[#71](https://github.com/arco-design/arco-design-pro-vue/issues/71)

## v2.3.6

`2022-04-26`

### 🆕 新增功能

- 登录页记住密码功能。

### 💎 功能优化

- 菜单组件增加顶层单项支持。[#59](https://github.com/arco-design/arco-design-pro-vue/pull/59)

### 🐛 问题修复

- 修复 tab bar 首项点击无效。[#64](https://github.com/arco-design/arco-design-pro-vue/issues/64)
- 修复 not found 页面跳转问题。

## v2.3.4

`2022-04-12`

### 💎 功能优化

- 登录路由配置调整。[#50](https://github.com/arco-design/arco-design-pro-vue/pull/50)

## v2.3.3

`2022-03-29`

### 🆕 新增功能

- 增加自定义上传案例。

### 🐛 问题修复

- 修复 页面缓存不生效 问题。
- 修复 tab bar 滚动样式问题。[#44](https://github.com/arco-design/arco-design-pro-vue/pull/44)

## v2.3.2

`2022-03-22`

### 🆕 新增功能

- 增加多页签及页面缓存功能。

### 🐛 问题修复

- 修复 全局设置开关不展示 问题。
- 避免 @keyup.enter 情况下的多次提交. [#42](https://github.com/arco-design/arco-design-pro-vue/pull/42)

## v2.3.1

`2022-03-15`

### 🐛 问题修复

- 修复 vite-plugin-imagemin 导致的初始化不成功问题。

## v2.3.0

`2022-03-15`

### 🆕 新增功能

- 使用 setup script 进行代码重构。
- 路由自动导入。

### 💎 功能优化

- 项目打包优化。
- 响应式处理和小屏显示优化。

## v2.2.5

`2022-03-08`

### 🆕 新增功能

- 增加了根据不同的运行环境设置相应的 api base URL 功能。[#29](https://github.com/arco-design/arco-design-pro-vue/pull/29)

### 💎 功能优化

- 响应式处理和小屏显示优化。
- 路由监听性能优化。

### 🐛 问题修复

- 可选链导致项目初始化失败。[#31](https://github.com/arco-design/arco-design-pro-vue/issues/31)
- 修复了 i18n 未设置 allowComposition，在 win 下无法启动的 bug。[#32](https://github.com/arco-design/arco-design-pro-vue/pull/32)

## v2.2.4

`2022-03-01`

### 🐛 问题修复

- 修复切换语言后组件内不生效问题。[#27](https://github.com/arco-design/arco-design-pro-vue/issues/27)
- 删除简易模式遗漏文件。

### 💎 功能优化

- vite 基础配置抽离。

## v2.2.3

`2022-02-22`

### 💎 功能优化

- 路由配置增加 hideInMenu 字段。

### 🆕 新增功能

- 初始化项目支持简易模式。 (**需要将 `@arco-design/arco-cli` 升级至 `1.26.0`**)

## v2.2.0

`2022-01-25`

### 💎 功能优化

- icon 替换。

### 🆕 新增功能

- 增加权限管理。
- 支持 jsx 语法。

## v2.1.0

`2022-01-18`

### 💎 功能优化

- 图表配置 hook 用法优化。
- 项目初始化 eslint 报错。

### 🆕 新增功能

- 使用 Pinia 替换 Vuex ([#7](https://github.com/arco-design/arco-design-pro-vue/pull/7))
