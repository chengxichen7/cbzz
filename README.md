# Lantern & Loom — 中国非遗手工艺品独立站

面向欧美市场的英文 DTC 独立站，主营中国非物质文化遗产手工艺品（苏绣、苗族蜡染、南通蓝印花布、景德镇瓷器、龙泉青瓷、建盏、剪纸、油纸伞、景泰蓝），基于 **Next.js 16 + Tailwind CSS 4**，支持 **Stripe**（信用卡 / Apple Pay / Google Pay）和 **PayPal** 收款。不需要数据库，可以免费部署到 Vercel。

> 品牌名、商品、图片、评价、政策文本目前都是**占位内容**，上线前要换成你自己的。

## 已有功能

| 模块 | 说明 |
| --- | --- |
| 页面 | 首页、全部商品、分类页、商品详情、购物车、支付成功页、关于我们、联系、FAQ、4 个政策页、404 |
| 购物车 | 存在浏览器 localStorage，支持多规格（颜色/尺寸）、数量、缺货规格、满额包邮进度条 |
| 支付 | Stripe Checkout（托管收银台，含地址收集、优惠码）+ PayPal 按钮；**价格在服务端重新计算**，用户无法在浏览器篡改价格 |
| 订单通知 | `/api/webhooks/stripe` 接收 Stripe 付款成功事件；PayPal 在扣款接口里处理（两处都留了 `TODO(fulfillment)`） |
| SEO | 每页 title/description/canonical、Open Graph、`sitemap.xml`、`robots.txt`、商品与 FAQ 结构化数据（Google 搜索可显示价格和星级） |
| 邮件订阅 | 页脚订阅框，可转发到 Klaviyo / Mailchimp 等 |
| 响应式 | 手机端菜单、移动端布局 |

## 视觉风格与 3D

- 深色「夜间博物馆」风格：墨黑底、宣纸色文字、金线点缀，朱砂红和青瓷绿是仅有的两个彩色。调色在 `src/app/globals.css` 顶部的 `@theme`。
- 首页 3D 是用代码生成的龙泉青瓷茶碗（`src/components/HeroScene.tsx`，Three.js + React Three Fiber），不需要模型文件，会随鼠标轻微转动。想换成真实产品模型，把 `<Bowl />` 换成加载 .glb 即可。
- 商品页支持可拖动旋转的 3D 查看器：把 `.glb` 文件放到 `public/models/`，在商品里加 `model: "/models/xxx.glb"`，页面会自动显示（基于 Google model-viewer）。模型来源：手机 App（Polycam、Luma AI）扫描实物，或请建模师制作。
- 滚动渐显动画在 `src/components/Reveal.tsx`，系统开启「减少动态效果」时自动关闭。

## 本地运行

**最简单：** 下载代码后，Windows 双击 `start-windows.bat`，Mac 双击 `start-mac.command`（Mac 提示无法打开时：右键 → 打开）。脚本会自动安装 Node.js（如缺少）和依赖，然后打开 http://localhost:3000 。

手动方式：

```bash
npm install
cp .env.example .env.local   # 填写密钥（不填也能跑，只是付款按钮会提示未配置）
npm run dev                  # 打开 http://localhost:3000
```

## 改成你自己的店（按顺序）

1. **品牌和规则**：`src/config/site.ts` —— 店名、域名、客服邮箱、运费（默认满 $59 包邮，否则 $6.99）、可配送国家、退货天数、导航、社媒链接。
2. **商品**：`src/data/products.ts` —— 价格单位是**美分**（`8900` = $89.00）。`variants` 是规格，可单独设价格或标记 `inStock: false`。`heritage` 字段是商品页底部的「The Craft」工艺故事（中文名、拼音、产地、非遗级别、故事）。
   - 工艺介绍是真实的非遗项目，但商品、价格、尺寸是占位的。**只写你能证明的内容**：比如「非遗传承人亲手制作」「Made in Jingdezhen」，在美国受 FTC 广告真实性规定约束，要有供货商凭证或传承人证书。
   - 有真实评价后再填 `rating`（会出现在 Google 搜索结果里，不能编）。
3. **商品图**：放到 `public/images/products/`，在商品里写 `"/images/products/xxx.jpg"`。建议 1:1 方图、至少 1200×1200。换完后可删除占位 SVG 和 `scripts/generate-placeholders.mjs`。首页大图在 `public/images/hero.svg`、`about.svg`。
4. **文案**：首页 `src/app/page.tsx`（标语、卖点、**评价是假的，务必换成真实评价或删除**）、关于我们 `src/app/about/page.tsx`。
5. **政策页**：`src/data/policies.tsx` —— 替换所有 `[方括号]`（公司名、地址、退款时效、适用法律等）。Stripe、PayPal 和 Google Merchant Center 审核都会看这些页面。
6. **配色/字体**：`src/app/globals.css` 顶部 `@theme`，字体在 `src/app/layout.tsx`。

## 接入收款

### Stripe
1. 注册 [Stripe](https://dashboard.stripe.com)（中国大陆主体无法直接开户，常见做法是用香港/美国公司，或通过 Stripe Atlas 注册美国公司）。
2. 在 API keys 复制 `sk_test_...` 填到 `STRIPE_SECRET_KEY`。
3. 用测试卡 `4242 4242 4242 4242`（任意未来日期、任意 CVC）测试下单。
4. 上线后在 Dashboard → Developers → Webhooks 添加 `https://你的域名/api/webhooks/stripe`，监听 `checkout.session.completed`，把签名密钥填到 `STRIPE_WEBHOOK_SECRET`。
5. 建议在 Stripe 设置里打开「成功付款发送收据邮件」，并按需开启 Stripe Tax（欧盟 VAT / 美国销售税）。

### PayPal
1. 注册 PayPal **商家账户**（中国大陆个人/企业都可注册），进入 [Developer Dashboard](https://developer.paypal.com/dashboard/applications) 创建 App。
2. 把 Client ID / Secret 填到 `NEXT_PUBLIC_PAYPAL_CLIENT_ID`、`PAYPAL_CLIENT_SECRET`，`PAYPAL_ENV=sandbox`。
3. 用 Sandbox 测试买家账号走一遍；没问题后换 Live 凭证并设 `PAYPAL_ENV=live`。

## 部署（Vercel，免费）

1. 在 [vercel.com](https://vercel.com) 用 GitHub 登录 → Import 这个仓库 → 直接 Deploy。
2. Project Settings → Environment Variables 填入 `.env.example` 里的变量（`NEXT_PUBLIC_SITE_URL` 填正式域名）。
3. Settings → Domains 绑定你买的域名（Namecheap / Cloudflare 购买 `.com` 约 $10/年），按提示改 DNS。
4. 改完变量后 Redeploy。

## 上线前检查清单

- [ ] 易碎品（瓷器、建盏、装裱作品）包装测试过，运费按实际重量/体积核算
- [ ] 所有占位内容已替换：店名、商品、图片、评价、关于我们、政策页 `[方括号]`
- [ ] `site.ts` 里客服邮箱是真实可收信的（建议用域名邮箱，如 Zoho / Google Workspace）
- [ ] Stripe、PayPal 都已切换到 Live 并各做一笔真实小额订单测试、再退款
- [ ] Stripe Webhook 已配置
- [ ] 想清楚订单履约方式：自发货 / 海外仓 / 代发（Stripe 和 PayPal 后台本身就能看订单和收货地址）
- [ ] 在 Google Search Console 提交 `https://你的域名/sitemap.xml`
- [ ] 如需投广告，再接入 GA4 / Meta Pixel / TikTok Pixel（面向欧盟用户需配合 Cookie 同意弹窗）

## 目录结构

```
src/
  config/site.ts           店铺全局配置
  data/products.ts         商品和分类
  data/policies.tsx        政策页内容
  app/                     页面与 API 路由（api/checkout/*、api/webhooks/stripe、api/newsletter）
  components/              页面组件（购物车、商品卡片、PayPal 按钮等）
  lib/pricing.ts           服务端价格/运费计算（防篡改）
  lib/cart.ts              浏览器端购物车
public/images/             图片
```

## 常用命令

```bash
npm run dev     # 开发
npm run build   # 生产构建
npm run lint    # 代码检查
```
