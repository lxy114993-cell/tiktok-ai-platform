# TikTok AI 内容生成平台 - 项目任务书

## 项目根目录
`/home/liu_114/.openclaw/workspace/teams/网站/projects/tiktok-ai-platform/`

## 技术栈
- **前端**: Next.js 14+ + TailwindCSS v4 + Framer Motion + Zustand + Lucide React
- **后端**: Supabase (Auth + PostgreSQL + Storage + Edge Functions)
- **AI**: Nano Banana / Gemini Image / Veo (通过 API)
- **支付**: Stripe
- **UI参考**: https://github.com/lxy114993-cell/my-AI-V2V (暖橙色主题, 毛玻璃风格, 亮暗模式)

## 数据模型
```sql
-- profiles: 用户信息
-- credit_accounts: 积分账户
-- credit_transactions: 积分流水
-- image_generations: 生图记录
-- video_generations: 生视频记录
-- generation_tasks: 异步任务管理
-- payment_orders: 支付订单
```

## API设计
- POST /api/auth/send-code - 发送邮箱验证码
- POST /api/auth/verify - 验证码登录/注册
- POST /api/image/generate - 生图
- GET /api/image/history - 生图历史
- POST /api/video/generate - 生视频
- GET /api/video/history - 生视频历史
- GET /api/video/status/:id - 视频任务状态轮询
- POST /api/payment/create-checkout - Stripe支付
- POST /api/payment/webhook - Stripe webhook
- GET /api/credits/balance - 查询积分余额
- GET /api/credits/transactions - 积分流水

## 积分定价
- 普通生图: 2积分
- 高清生图: 5积分
- 文生视频: 30积分
- 图生视频: 40积分
- 套餐: 100积分/$9.9, 300积分/$29, 1000积分/$79

## 页面结构 (参考用户GitHub UI)
- / → HomeView (首页)
- /image → ImageGenView (生图)
- /video → VideoGenView (生视频)
- /history → HistoryView (历史记录)
- /pricing → PricingView (定价充值)
- /profile → ProfileView (个人中心)
- /settings → SettingsView (设置)
- 全局: TopNav + Sidebar(侧边栏: 生图/生视频/历史记录)
- 注册弹窗: RegisterView (邮箱验证码)
