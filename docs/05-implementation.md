# 阶段五：实施开发与里程碑

## 5.1 开发路线图

### Phase 1: MVP（第 1-2 周）

**目标**：一个可访问的静态网站，展示示例数据。

- [x] 创建项目仓库和目录结构
- [x] 编写完整方案文档（就是本文档）
- [x] 搭建静态网站框架（HTML + Tailwind CSS + JS）
- [x] 设计首页 UI（活动卡片、筛选器、搜索）
- [x] 创建示例数据（5-10 个真实活动）
- [ ] 实现前端路由（hash-based SPA）
- [ ] 实现活动列表渲染和筛选
- [ ] 实现活动详情页
- [ ] 响应式适配（移动端优化）
- [ ] 部署到 GitHub Pages

### Phase 2: 内容建设（第 3-4 周）

**目标**：网站有真实、有价值的内容。

- [ ] 收集 30+ 个真实免费 Token 活动
- [ ] 为每个活动编写详细的申请攻略
- [ ] 添加厂商 Logo 和视觉素材
- [ ] 实现分类浏览（按厂商、按类型）
- [ ] 添加"新手指南"页面
- [ ] 设置 GitHub Issue 投稿模板
- [ ] 编写贡献指南（CONTRIBUTING.md）

### Phase 3: 自动化（第 5-6 周）

**目标**：减少人工维护成本。

- [ ] 编写 Python 抓取脚本
- [ ] 配置 GitHub Actions 定时任务
- [ ] 实现数据校验脚本
- [ ] 添加 RSS 订阅功能
- [ ] 实现活动状态自动更新（过期检测）

### Phase 4: 优化与推广（第 7-8 周）

**目标**：提升用户体验，扩大影响力。

- [ ] SEO 优化（meta 标签、sitemap、结构化数据）
- [ ] 性能优化（图片懒加载、JSON 分包）
- [ ] 添加深色模式
- [ ] 多语言支持（中英双语）
- [ ] 社交媒体账号创建
- [ ] 在 V2EX、掘金、知乎等平台推广

## 5.2 代码规范

### JavaScript 规范

```javascript
// 使用 ES6+ 语法
const API_BASE = './data';

// 异步数据加载
async function loadOffers() {
  const response = await fetch(`${API_BASE}/offers.json`);
  if (!response.ok) throw new Error('Failed to load offers');
  return response.json();
}

// 纯函数处理数据
const filterActiveOffers = (offers) => 
  offers.filter(o => o.status === 'active');

// 事件委托优化性能
document.getElementById('offers-list').addEventListener('click', (e) => {
  const card = e.target.closest('.offer-card');
  if (card) navigateToOffer(card.dataset.id);
});
```

### JSON 数据规范

```json
{
  "id": "kebab-case-唯一标识",
  "company": "厂商中文名",
  "companyEn": "English Name",
  "title": "活动标题，简洁明了",
  "description": "一句话描述活动",
  "type": "注册赠送 | 试用额度 | 学生优惠 | 活动奖励 | 其他",
  "tags": ["API", "新用户", "限时"],
  "status": "active | ending-soon | expired | upcoming",
  "featured": false,
  "startDate": "YYYY-MM-DD",
  "endDate": "YYYY-MM-DD",
  "amount": "具体额度描述",
  "requirements": ["条件1", "条件2"],
  "steps": [
    {
      "order": 1,
      "title": "步骤标题",
      "content": "详细说明",
      "image": "步骤截图URL（可选）",
      "link": "相关链接（可选）"
    }
  ],
  "officialLink": "https://...",
  "announcementLink": "https://...",
  "notes": "注意事项",
  "lastVerified": "YYYY-MM-DD",
  "contributor": "GitHub用户名"
}
```

## 5.3 关键代码模块

### 前端路由

```javascript
// router.js
class Router {
  constructor(routes) {
    this.routes = routes;
    window.addEventListener('hashchange', () => this.resolve());
    window.addEventListener('load', () => this.resolve());
  }

  resolve() {
    const hash = window.location.hash.slice(1) || '/';
    const route = this.matchRoute(hash);
    if (route) route.handler();
  }

  matchRoute(hash) {
    // 简单路由匹配
    if (hash === '/') return this.routes.home;
    if (hash.startsWith('/offers/')) {
      const id = hash.split('/')[2];
      return { handler: () => renderOfferDetail(id) };
    }
    return this.routes.notFound;
  }
}
```

### 数据缓存

```javascript
// data.js
const DataStore = {
  cache: null,
  timestamp: 0,
  TTL: 5 * 60 * 1000, // 5分钟缓存

  async getOffers() {
    if (this.cache && Date.now() - this.timestamp < this.TTL) {
      return this.cache;
    }
    const data = await fetch('data/offers.json').then(r => r.json());
    this.cache = data;
    this.timestamp = Date.now();
    return data;
  }
};
```

## 5.4 开发环境

```bash
# 1. 克隆仓库
git clone https://github.com/alandry/free-token-guide.git
cd free-token-guide

# 2. 本地预览（推荐 Python）
cd website
python -m http.server 8000
# 访问 http://localhost:8000

# 或使用 Node.js
npx serve .

# 3. 数据校验
python ../scripts/validate.py

# 4. 提交更改
git add .
git commit -m "feat: 添加 XX 厂商免费 Token 活动"
git push origin main
```
