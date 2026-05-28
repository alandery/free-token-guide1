# 阶段四：数据收集策略与合规方案

## 4.1 核心原则

**合法、合规、尊重版权** 是本项目数据收集的底线。

1. 优先使用官方公开渠道和 API
2. 遵守目标网站的 robots.txt 和 Terms of Service
3. 不抓取付费/受保护内容，仅汇总免费活动信息
4. 对疑似侵权内容立即下架

## 4.2 数据源分级策略

### Tier 1: 官方公开 API（最优先）

| 厂商 | 渠道 | 状态 |
|---|---|---|
| OpenAI | 官方博客 RSS + API 文档 | 稳定 |
| Anthropic | 官方博客 + 公告页 | 稳定 |
| Google AI | Google Developers Blog | 稳定 |
| DeepSeek | 官网公告页 | 需监控 |
| 阿里云 | 官方文档更新日志 | 稳定 |
| 百度智能云 | 官网公告 | 需监控 |

**方法**：使用 Python `requests` + `BeautifulSoup` 或 `feedparser` 读取 RSS。

### Tier 2: 官方网页公告

许多厂商没有专门的 API，但会在官网发布活动公告。

**方法**：
- 定时检查特定 URL 的 DOM 变化
- 使用 `requests-html` 或 Playwright 渲染 JS 页面
- 对比页面 hash，发现变化时通知维护者

**示例脚本逻辑**：

```python
import hashlib
import requests

def check_website(url, selector):
    response = requests.get(url, headers={'User-Agent': 'FreeTokenGuide-Bot/1.0'})
    content = response.text
    # 提取特定区域内容
    current_hash = hashlib.md5(content.encode()).hexdigest()
    # 与上次记录的 hash 对比
    if current_hash != last_hash:
        notify_maintainer(f"页面有更新: {url}")
```

### Tier 3: 社交媒体监控（辅助）

| 平台 | 方法 | 备注 |
|---|---|---|
| Twitter/X | 官方账号 RSS (nitter) / 列表监控 | 可能受 API 限制 |
| 微信公众号 | 搜狗微信搜索 / 官方网页版 | 反爬严格，需谨慎 |
| Discord | 官方服务器公告频道 | 需 Webhook |
| Reddit | r/LocalLLaMA 等子版块 | 社区信息 |

### 微信公众号的特殊处理

微信公众号是反爬最严格的平台之一，建议采用以下合规方式：

1. **搜狗微信搜索**（搜狗已停止服务，此路不通）
2. **微信公众平台的官方网页版**（需登录，不稳定）
3. **RSSHub**（社区维护的 RSS 生成服务，有封号风险）
4. **✅ 推荐：人工订阅 + 手动录入**
   - 维护者关注目标公众号
   - 收到推送后手动录入关键信息
   - 虽然低效，但最稳定、最合规

5. **✅ 次选：用户投稿**
   - 用户在阅读公众号文章后，将活动信息提交到本网站
   - 我们仅存储活动的结构化信息（名称、时间、链接），不存储全文内容
   - 引导用户阅读原文，保护版权

## 4.3 自动化架构

```
┌────────────────────────────────────────────────────────┐
│              GitHub Actions (每日 UTC 00:00)           │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐      │
│  │ 抓取官方RSS │ │ 检查公告页  │ │ 扫描Twitter │      │
│  └──────┬──────┘ └──────┬──────┘ └──────┬──────┘      │
│         └───────────────┼───────────────┘              │
│                         ▼                              │
│              ┌─────────────────────┐                   │
│              │   变化检测与去重     │                   │
│              └──────────┬──────────┘                   │
│                         ▼                              │
│              ┌─────────────────────┐                   │
│              │  创建 GitHub Issue   │                   │
│              │  "[待审核] 发现新活动"│                   │
│              └─────────────────────┘                   │
└────────────────────────────────────────────────────────┘
```

## 4.4 数据质量控制

### 审核 checklist

- [ ] 活动是否真实存在？（点击链接验证）
- [ ] 信息是否完整？（时间、条件、步骤）
- [ ] 是否涉及虚假宣传？
- [ ] 活动是否已过期？
- [ ] 分类和标签是否准确？

### 自动化校验脚本

```python
# validate.py
import json
from datetime import datetime

def validate_offer(offer):
    errors = []
    required = ['id', 'company', 'title', 'status', 'officialLink']
    for field in required:
        if field not in offer:
            errors.append(f"缺少必填字段: {field}")
    
    # 检查链接可访问性
    if not check_url_alive(offer.get('officialLink')):
        errors.append("官方链接无法访问")
    
    # 检查日期格式
    if 'endDate' in offer:
        try:
            datetime.strptime(offer['endDate'], '%Y-%m-%d')
        except ValueError:
            errors.append("结束日期格式错误")
    
    return errors
```

## 4.5 内容版权保护

我们严格遵循"最小使用原则"：

- 不转载公众号全文，仅提取**活动名称、有效期、领取条件**等事实信息
- 提供原文链接，引导用户到官方渠道阅读详情
- 如厂商提出异议，立即下架相关内容
- 所有数据以 CC BY-NC 4.0 协议共享（注明出处，非商业使用）
