# 阶段六：部署上线与运营推广

## 6.1 GitHub Pages 部署配置

### 步骤一：仓库设置

1. 在 GitHub 创建仓库 `alandry/free-token-guide`
2. 将代码推送到仓库
3. 进入 Settings > Pages
4. Source 选择 "Deploy from a branch"
5. Branch 选择 "main"，文件夹选择 "/ (root)"

### 步骤二：自定义域名（可选）

1. 购买域名（如 freetokenguide.com）
2. 在仓库根目录创建 `CNAME` 文件，内容：
   ```
   freetokenguide.com
   ```
3. 在 DNS 提供商添加 CNAME 记录：
   - 主机记录：`www`
   - 记录值：`alandry.github.io`
4. 在 GitHub Pages 设置中启用 "Enforce HTTPS"

### 步骤三：自动部署工作流

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      
      - name: Setup Pages
        uses: actions/configure-pages@v4
      
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './website'
      
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

## 6.2 SEO 优化

### 基础 SEO

每个页面必须包含：

```html
<!-- 首页 -->
<title>Free Token Guide - AI 免费额度一站式攻略</title>
<meta name="description" content="汇集 DeepSeek、OpenAI、Claude 等厂商的免费 Token 计划和申请攻略">
<meta name="keywords" content="免费Token, AI API, DeepSeek, OpenAI, Claude, 免费额度">
<link rel="canonical" href="https://alandry.github.io/free-token-guide/">

<!-- Open Graph -->
<meta property="og:title" content="Free Token Guide">
<meta property="og:description" content="发现所有 AI 厂商的免费 Token 活动">
<meta property="og:image" content="./assets/og-image.png">

<!-- 结构化数据 -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Free Token Guide",
  "url": "https://alandry.github.io/free-token-guide/",
  "description": "AI 免费额度一站式攻略"
}
</script>
```

### Sitemap

创建 `website/sitemap.xml`：

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://alandry.github.io/free-token-guide/</loc>
    <lastmod>2024-03-15</lastmod>
    <priority>1.0</priority>
  </url>
  <!-- 动态生成的活动页面 -->
</urlset>
```

## 6.3 数据分析

### 免费分析工具

| 工具 | 用途 | 接入方式 |
|---|---|---|
| Google Analytics 4 | 流量分析 | 嵌入 JS 追踪代码 |
| Google Search Console | SEO 监控 | 验证网站所有权 |
| Plausible (自托管) | 隐私友好分析 | 轻量脚本 |
| Hotjar | 热力图 | 免费版足够 |

### 关键指标

- 总访问量 / 独立访客
- 热门活动页面 TOP 10
- 搜索关键词分布
- 用户停留时长
- GitHub Stars 增长曲线

## 6.4 内容运营策略

### 日常运营

| 频率 | 任务 |
|---|---|
| 每日 | 检查各厂商公告，发现新活动 |
| 每周 | 审核用户投稿，更新活动状态 |
| 每月 | 发布月度汇总文章 |
| 每季 | 整理季度报告，回顾活动效果 |

### 推广渠道

**国内渠道**：
- V2EX 分享创造板块
- 掘金 / 知乎技术专栏
- 微信公众号（可注册一个专门推送更新）
- 即刻 App 圈子

**国际渠道**：
- Reddit r/LocalLLaMA, r/OpenAI
- Twitter / X（创建官方账号）
- Hacker News Show
- Product Hunt 发布

**开发者社区**：
- GitHub Trending（争取上榜）
- Awesome 系列列表投稿
- 相关开源项目的 Discussion 区

## 6.5 变现可能性（可选）

**注意**：变现应该在项目有一定影响力后考虑，且不能损害用户体验。

| 方式 | 说明 | 风险 |
|---|---|---|
| GitHub Sponsors | 接受赞助 | 无风险，推荐 |
| 厂商合作 | 帮助推广新活动 | 需标注"赞助"，保持中立 |
|  affiliate 链接 | 部分厂商有推荐计划 | 可能影响内容客观性 |
| 周边产品 | 贴纸、T恤等 | 需要投入 |

**建议**：前期专注内容和用户增长，不急于变现。

## 6.6 风险预案

| 风险 | 应对措施 |
|---|---|
| 被厂商要求下架信息 | 立即配合，移除相关内容，发布公告说明 |
| 数据被恶意篡改 | 所有数据通过 Git 版本控制，可回滚 |
| 网站被攻击 | GitHub Pages 自带 DDoS 防护，无需担心 |
| 活跃度下降 | 定期举办社区活动，如"最佳攻略"评选 |
| 信息过时 | 建立过期自动检测机制，每周人工复核 |

---

## 附录：清单总结

### 上线前检查清单

- [ ] 网站在 GitHub Pages 正常访问
- [ ] 所有链接可点击且有效
- [ ] 移动端显示正常
- [ ] 至少 10 条真实活动数据
- [ ] 投稿入口可用
- [ ] SEO meta 标签完整
- [ ] Google Analytics 已接入
- [ ] README 和贡献文档完整
- [ ] 开源许可证已添加
- [ ] 社交媒体账号已创建

### 上线后第一周任务

- [ ] 在 3 个以上平台发布介绍
- [ ] 邀请朋友试用并收集反馈
- [ ] 处理第一批用户投稿
- [ ] 监控网站访问数据
- [ ] 修复发现的 Bug
