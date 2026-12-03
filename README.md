# DocBind 官网

合页 DocBind 的静态官网，部署在 GitHub Pages。

- 线上地址：<https://liuqiu111.github.io/docbind-site/>
- 主项目：<https://github.com/LIUQiu111/docbind>
- 下载：<https://github.com/LIUQiu111/docbind/releases>

## 本地预览

```powershell
python -m http.server 8765
```

打开 <http://127.0.0.1:8765/>。没有构建步骤，修改 `index.html` / `styles.css` / `script.js` 即可。

## 目录

```
index.html          页面结构与文案
styles.css          视觉与响应式布局
script.js           顶栏状态、SHA 复制
assets/             界面截图、OG 封面、图标
```

## 部署

仓库 `main` 分支根目录直接由 GitHub Pages 发布，无需 Jekyll（`.nojekyll`）。推送后 Pages 会自动重建。

## 自定义域名

如果绑定二级域名（例如 `docbind.example.com`），在仓库 Settings → Pages → Custom domain 填入域名，并在 DNS 添加：

```
CNAME  docbind  liuqiu111.github.io
```

开启 Enforce HTTPS 即可。GitHub Pages 仓库根目录也可以放 `CNAME` 文件固定域名。
