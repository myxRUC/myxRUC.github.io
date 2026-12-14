# 马咏翔 · 个人主页

这是一个不依赖构建工具的静态网站。参考 `jedward225.github.io` 的单页分区方式，页面内容和样式为独立实现。

## 本地预览

直接用浏览器打开 `index.html`。也可以在本目录运行 `python3 -m http.server 8000`，然后访问 `http://localhost:8000/`。

## 发布到 GitHub Pages

1. 把 `index.html`、`style.css`、`theme.js`、`portrait.jpg`、`monogram.svg`、`README.md` 和 `.nojekyll` 放到 [myxRUC/myxRUC.github.io](https://github.com/myxRUC/myxRUC.github.io) 的仓库根目录。不上传原始照片 `myself.jpg` 或外层 CCSP 目录。
2. 打开仓库的 **Settings → Pages**，在 **Build and deployment** 中选 **Deploy from a branch**，选择 `main` 和 `/ (root)`，保存。
3. 部署完成后访问 [myxruc.github.io](https://myxruc.github.io/)。

## 修改内容

- `index.html`：修改姓名拼写、简介、经历、项目，并添加 GitHub、邮箱或简历链接。
- `style.css`：修改配色、字体和布局。
- `monogram.svg`：浏览器标签页图标。
- `portrait.jpg`：首页使用的公开头像。若本地保留原始照片 `myself.jpg`，发布时不要上传原图。

