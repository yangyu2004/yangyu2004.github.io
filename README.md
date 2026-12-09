# yangyutopia.cv — 羊羽的个人主页

极简、深色优先、零构建依赖的纯静态个人主页与在线简历页（托管于 GitHub Pages，自定义域名 `https://yangyutopia.cv`）。

## 目录结构

```text
.
├── index.html      # 页面骨架与语义化结构
├── styles.css      # 深色/浅色主题变量、响应式排版与打印样式
├── site-data.js    # 所有展示文案与数据的唯一配置文件（改内容只改这里）
├── app.js          # 轻量原生 JS 渲染与交互（主题切换、复制邮箱、打印 PDF）
├── favicon.svg     # 站点图标
├── CNAME           # GitHub Pages 自定义域名绑定（yangyutopia.cv）
├── .nojekyll       # 跳过 Jekyll 构建，直接托管纯静态文件
└── README.md       # 维护与部署说明
```

## 如何修改页面内容

绝大多数更新只需编辑 **`site-data.js`**：

1. **个人简介 / 联系方式**：修改 `profile` 对象中的 `tagline`、`bio`、`email`、`github`。
2. **技术栈**：在 `stack` 数组中增删分类或关键词。
3. **项目列表**：在 `projects` 数组中增删对象；填了 `url` 会自动显示外链箭头 `↗`，留空则作为纯展示卡片。
4. **兴趣方向**：修改 `interests` 数组。

> **隐私提醒**：本仓库为公开仓库，修改前请勿写入手机号、住址、身份证号或未脱敏的企业敏感信息。

## 本地预览

在项目根目录启动任意静态服务器（例如 Python 内置服务器）：

```bash
python3 -m http.server 8080
```

浏览器打开 `http://localhost:8080` 即可预览（支持深/浅色切换与 `⌘P` / `Ctrl+P` 打印简历 PDF）。

## 如何重新部署

站点托管在 GitHub Pages（`main` 分支根目录），修改并推送后约 **30–60 秒**自动生效：

```bash
git add .
git commit -m "update profile content"
git push origin main
```

## 域名 DNS 记录参考（ola.cv 后台）

| 类型 | 主机名（Host） | 记录值（Value） | 用途 |
|---|---|---|---|
| `A` | `@` | `185.199.108.153` | 根域名指向 GitHub Pages |
| `A` | `@` | `185.199.109.153` | 根域名指向 GitHub Pages |
| `A` | `@` | `185.199.110.153` | 根域名指向 GitHub Pages |
| `A` | `@` | `185.199.111.153` | 根域名指向 GitHub Pages |
| `CNAME` | `www` | `yangyu2004.github.io` | `www` 自动 301 跳转至 `https://yangyutopia.cv` |

> 配置完 DNS 并等待生效后，在仓库 `Settings → Pages` 中保持 **Enforce HTTPS** 开启即可。
