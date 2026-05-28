# Free Token Guide — AI 免费额度一站式攻略

> 从想法到落地的完整实现方案与开源网站

## 项目简介

**Free Token Guide** 是一个专注于收集、整理、汇总各大 AI 公司（如 DeepSeek、OpenAI、Anthropic、Google 等）免费 Token / 免费额度 / 试用计划的信息聚合网站。

目标：让用户一站式发现所有可用的 AI 免费资源，并提供详细的申请攻略和使用指南。

---

## 核心功能

- 实时聚合多家 AI 厂商的免费 Token 活动
- 按公司、类型、有效期分类展示
- 提供详细的申请步骤图文攻略
- 支持用户投稿和社区众包
- 邮件 / RSS 订阅更新提醒
- API 接口供第三方调用

---

## 从想法到落地的完整方案

本项目包含 6 个阶段的详细方案文档：

| 阶段 | 文档 | 内容 |
|---|---|---|
| 1. 想法验证 | [docs/01-idea.md](docs/01-idea.md) | 需求分析、竞品调研、价值定位 |
| 2. 需求定义 | [docs/02-requirements.md](docs/02-requirements.md) | 功能清单、用户画像、用例设计 |
| 3. 架构设计 | [docs/03-architecture.md](docs/03-architecture.md) | 技术选型、系统架构、数据流 |
| 4. 数据收集 | [docs/04-data-collection.md](docs/04-data-collection.md) | 合规抓取策略、数据源、自动化流程 |
| 5. 实施开发 | [docs/05-implementation.md](docs/05-implementation.md) | 开发计划、里程碑、代码规范 |
| 6. 部署运营 | [docs/06-deployment.md](docs/06-deployment.md) | GitHub Pages 部署、SEO、推广策略 |

---

## 快速开始

```bash
# 克隆项目
git clone https://github.com/alandry/free-token-guide.git
cd free-token-guide

# 进入网站目录
cd website

# 本地预览（Python）
python -m http.server 8000

# 或 Node.js
npx serve .
```

访问 http://localhost:8000 查看网站。

---

## 项目结构

```
free-token-guide/
├── docs/                    # 方案文档
├── website/                 # 网站源码（GitHub Pages）
│   ├── index.html
│   ├── css/style.css
│   ├── js/app.js
│   └── data/offers.json
├── .github/workflows/       # CI/CD 自动化
├── scripts/                 # 数据抓取脚本
└── README.md
```

---

## 技术栈

| 层级 | 技术 | 说明 |
|---|---|---|
| 前端 | HTML5 + CSS3 + Vanilla JS | 轻量级，无框架依赖，GitHub Pages 原生支持 |
| 样式 | Tailwind CSS（CDN） | 快速构建响应式界面 |
| 数据 | JSON 静态文件 | 简单高效，易于版本控制 |
| 抓取 | Python + GitHub Actions | 定时任务，自动化更新 |
| 部署 | GitHub Pages | 免费、稳定、自带 CDN |

---

## 合规声明

本项目严格遵守相关法律法规：

1. **数据来源**：优先使用官方公开 API、RSS、官方公告页面
2. **版权尊重**：不直接抓取付费内容，仅聚合官方已公开的免费活动信息
3. ** robots.txt**：遵守目标网站的爬虫协议
4. **免责声明**：所有活动信息以官方最新公告为准，本项目仅做信息汇总

---

## 贡献指南

欢迎通过以下方式参与：

- **提交新活动**：发现新的免费 Token 活动？请提交 Issue 或 PR
- **完善攻略**：补充申请步骤细节、截图说明
- **改进代码**：优化网站体验、添加新功能
- **翻译内容**：将攻略翻译成多语言版本

---

## 许可证

MIT License — 自由使用、修改和分发。

---

> 由 [alandry](https://github.com/alandry) 发起构建。
