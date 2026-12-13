# 代尔夫特设计指南

一篇可交互的设计方法随笔，按原书七章收录 71 个方法。首页为《本书使用指南》。

## 直接阅读

解压后双击仓库根目录的 **index.html**，或直接打开 **[docs/index.html](docs/index.html)**。可离线阅读，无需安装开发工具。保留整个 `docs/` 文件夹及内部结构。页内的 HelloLuka 站点导航需要联网。

鼠标移到卡片上可以查看方法名，移动指针可以改变卡片的倾角与高光。点击或按 Enter 选取方法。点击大图可放大，按 Esc 返回。点击「人、商业、科技」光球图可回到使用指南。手机上横滑章节目录即可选卡。

## 文件结构

```text
delft-design-guide/
├── docs/                 可独立运行的静态站点
│   ├── index.html        阅读入口
│   ├── assets/           构建生成的脚本、样式和本地字体
│   ├── images/           按章保存的 71 张主图和 34 张附图
│   └── licenses/         第三方许可与字体授权
├── data/reading.json     方法正文、章序及图片相对路径
├── src/
│   ├── main.tsx          应用入口
│   └── reading/          阅读组件、首页文字、图标、动效与样式
├── scripts/smoke.cjs     本地浏览器回归测试
├── index.html            双击进入站点，也用作 Vite 开发与构建模板
├── luka.svg              页签图标
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── vite.config.ts
```

## 开发与构建

在项目根目录使用 Node.js 24 和 pnpm 11。安装依赖后可按需执行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

修改方法文字请编辑 `data/reading.json`，修改首页请编辑 `src/reading/Introduction.tsx`。修改图片请维护 `docs/images/` 及数据中的对应路径。构建会保留图片和许可文件，勿删除整个 `docs/`。

```sh
pnpm build
pnpm preview
```

完成构建后，已安装 Chrome 的电脑可用 `pnpm test` 执行回归测试，测试截图写入被 Git 忽略的 `raw/`。

## GitHub

以包含 `package.json` 的目录作为仓库根目录，保留 `docs/` 和隐藏文件。若使用 GitHub Pages，可选择仓库发布分支的 `/docs` 目录作为静态站点来源。资源路径均为相对路径。每次修改后重新构建并同步更新生成的文件。

## 内容与授权

方法正文和配图取自《设计方法与策略：代尔夫特设计指南》中文版本，正文由扫描件识别，可能存在识别错误。原书文字与插图的权利归相应权利人。请在公开仓库或发布站点前确认图文的公开授权。第三方软件和字体许可见 [docs/licenses](docs/licenses/)。
