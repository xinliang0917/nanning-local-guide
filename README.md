# 南宁地陪 🍜🏛️

> 南宁本地生活指南 - 微信小程序 + Node.js 后端

**南宁地陪**是一个基于地理位置服务的微信小程序，帮你发现南宁好吃好玩的地方。集成高德地图 POI 数据、智能路线规划、AI 对话助手，支持收藏足迹等个性化功能。

---

## ✨ 功能

### 📍 附近推荐
- 基于微信定位获取用户位置
- 按距离排序展示附近 POI（美食/景点/商圈）
- Haversine 公式实时计算距离

### 🗂️ 分类浏览
- 四大分类：美食、景点、商圈、活动
- 支持关键词搜索和标签筛选
- 无限滚动列表

### 🗺️ 路线规划
- 6 条预设南宁特色路线（美食/经典/自然/夜市/文化/购物）
- 路线详情展示全部站点及建议时长
- 点击站点跳转 POI 详情

### 🤖 AI 地陪对话
- 接入大语言模型 API（OpenAI 兼容接口）
- RAG（检索增强生成）技术：根据用户问题检索相关 POI 数据
- SSE 流式响应 / 非流式回退

### 👤 个人中心
- 本地收藏系统（添加 / 取消收藏）
- 浏览历史自动记录
- 收藏 / 足迹数量统计
- 本地数据清除

---

## 🏗️ 技术栈

| 层次 | 技术 | 用途 |
|---|---|---|
| **前端框架** | uni-app (Vue 3 + Vite) | 跨平台小程序开发 |
| **地图 & 定位** | 微信原生 API + 高德 POI | 定位、地图导航 |
| **状态管理** | Vue 3 Composition API (ref/computed) | 响应式数据 |
| **后端框架** | Express.js (Node.js) | RESTful API 服务 |
| **数据库** | MongoDB + Mongoose | POI 数据存储 |
| **AI 对话** | OpenAI SDK + RAG | 智能问答 |
| **进程管理** | PM2 | 生产环境 Node.js 守护进程 |
| **数据来源** | 高德地图开放平台 API | 1,169 条南宁真实 POI 数据 |

---

## 📁 项目结构

```
nanning-local-guide/
├── src/                          # 前端（uni-app）
│   ├── pages/
│   │   ├── index/               # 首页 - 发现附近
│   │   ├── category/            # 探索 - 分类浏览
│   │   ├── list/                # 分类列表 - 搜索筛选
│   │   ├── detail/              # POI 详情页
│   │   ├── route-detail/        # 路线详情
│   │   ├── chat/                # AI 地陪对话
│   │   └── profile/             # 个人中心
│   ├── utils/
│   │   ├── api.js               # HTTP 客户端
│   │   ├── dataService.js       # POI 数据服务（API + Mock 兜底）
│   │   ├── routeService.js      # 路线数据服务
│   │   ├── userService.js       # 用户本地存储服务
│   │   ├── location.js          # 定位 + 距离计算
│   │   └── common.js            # 通用工具函数
│   ├── static/
│   │   ├── mock/                # POI JSON 数据文件
│   │   └── tabbar/              # Tab 图标
│   ├── App.vue
│   ├── main.js
│   ├── pages.json               # 页面路由配置
│   ├── manifest.json            # 应用配置
│   └── uni.scss                 # 全局样式变量
├── server/                      # 后端（Node.js）
│   ├── src/
│   │   ├── index.js             # Express 入口
│   │   ├── config/db.js         # MongoDB 连接
│   │   ├── models/POI.js        # POI 数据模型
│   │   ├── models/User.js       # 用户数据模型
│   │   ├── routes/poi.js        # POI CRUD API
│   │   ├── routes/user.js       # 用户登录/收藏/足迹 API
│   │   ├── routes/chat.js       # AI 对话 API
│   │   ├── routes/route.js      # 路线 API
│   │   ├── middleware/auth.js   # JWT 鉴权中间件
│   │   └── scripts/importData.js # POI 数据导入脚本
│   ├── data/                    # JSON 数据备份
│   ├── ecosystem.config.js      # PM2 配置
│   └── package.json
├── scripts/                     # 工具脚本
│   ├── fetch_poi_data.py        # 高德 API 数据采集
│   ├── fetch_v2.py              # 采集脚本（生产版）
│   └── curate_poi_data.py       # 手动整理 POI
├── dist/build/mp-weixin/        # 微信小程序构建输出
└── package.json                 # 前端依赖
```

---

## 🚀 快速开始

### 前置要求

- Node.js >= 18
- npm >= 9
- 微信开发者工具
- MongoDB（可选，后端需要）

### 前端开发

```bash
# 安装依赖
npm install

# 启动开发服务器（微信小程序）
npm run dev:wx

# 构建生产版本
npm run build:wx
```

用微信开发者工具导入 `dist/build/mp-weixin` 预览。

### 后端部署

```bash
cd server
npm install
# 配置 .env
node src/scripts/importData.js   # 导入 POI 数据到 MongoDB
pm2 start ecosystem.config.js    # 启动服务
```

### 高德地图 API Key

后端部分 POI 数据采集需要高德地图 API Key：

1. 前往 [高德开放平台](https://lbs.amap.com/) 注册
2. 创建应用 → 添加 Key → 勾选 **Web 服务 API**
3. 替换 `scripts/fetch_poi_data.py` 中的 `API_KEY`

---

## 📡 API 文档

服务器地址：`http://8.163.102.155:3000/api`

| 端点 | 方法 | 说明 |
|---|---|---|
| `/health` | GET | 健康检查 |
| `/pois` | GET | POI 列表（支持 `category`, `keyword`, `lat`, `lng`, `page`, `limit`） |
| `/pois/:id` | GET | POI 详情 |
| `/routes` | GET | 路线列表 |
| `/routes/:id` | GET | 路线详情 |
| `/users/login` | POST | 用户登录（传 `openid`） |
| `/users/me` | GET | 用户信息 + 收藏/足迹 |
| `/users/me/favorites` | POST | 添加收藏 |
| `/users/me/favorites/:poiId` | DELETE | 取消收藏 |
| `/users/me/history` | POST | 添加浏览记录 |
| `/chat/message` | POST | AI 对话 |

---

## 📊 数据

- **POI 总量**: 1,169 条
- **数据来源**: 高德地图 POI 搜索 API（Web 服务）
- **覆盖类别**: 美食(583) / 景点(278) / 商圈(300) / 活动(8)
- **预设路线**: 6 条南宁特色路线
- **数据格式**: JSON（前端 Mock）+ MongoDB（后端）

---

## 🔧 环境配置

后端 `.env` 文件：

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/nanning-guide
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=sk-xxx                    # AI 对话（可选）
OPENAI_BASE_URL=https://api.openai.com/v1  # 自定义 API 地址
```

---

## 📝 License

MIT
