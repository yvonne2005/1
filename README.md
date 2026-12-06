# money 校园零花钱网站

这是一个可直接部署的静态网站目录，页面文件为 `index.html`，样式和脚本位于 `assets/`。

## Cloudflare Workers 部署

- Root directory：`/`
- Build command：`npm run build`
- Deploy command：`npm run deploy`
- 环境变量：`NODE_VERSION=22.16.0`

`wrangler.jsonc` 已将 Worker 名称设置为 `flower`，静态资源目录设置为当前目录。

## GitHub 上传

将本目录中的全部内容上传到 GitHub 仓库根目录，不要把外层 `money-site-upload` 文件夹再套一层。

## 本地预览

在安装了 Node.js 的电脑上执行：

```bash
npm install
npx wrangler dev
```

然后打开终端显示的本地地址。
