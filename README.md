# lduc.tech — Góc ứng dụng của Lê Đức (Cloudflare Pages)

Website giới thiệu và tải xuống phần mềm miễn phí cho tên miền **`lduc.tech`**, bắt đầu với **Keepframe v2.2.0** (MacBook, Windows & Ubuntu).

## Công nghệ

- **Astro 7.5** (Static SSG + native `<ClientRouter />` View Transitions)
- **React 19.3** (Islands cho Keepframe Widget 2.0, Cửa sổ chính Noel Ấm Áp, Hướng dẫn Mac theo phiên bản & Command Palette)
- **Tailwind CSS v4.3** (`@tailwindcss/vite`)
- **Vite 8.4** (Rolldown)
- **Motion 15** + **Lucide React 1.96**
- **Cloudflare Pages** (không giới hạn băng thông tĩnh, cấu hình qua `wrangler.jsonc`, `public/_redirects`, `public/_headers`)

## Cấu trúc chính

- `/` & `/en` — Trang chủ `lduc.tech` (hiện tập trung vào **Keepframe**)
- `/download/keepframe` & `/en/download/keepframe` — Trang Showcase & Download Keepframe (kèm Widget 2.0 & Cửa sổ chính HTML/CSS/JS thật + tự nhận diện HĐH + đồng bộ live GitHub Releases)
- `/docs/keepframe` & `/en/docs/keepframe` — Hướng dẫn cài MacBook riêng theo từng phiên bản (Sequoia 15, Tahoe 26, Sonoma 14, Ventura 13, 1 dòng lệnh Terminal)
- `/changelog` & `/en/changelog` — Nhật ký cập nhật
- `/download` — Trung tâm tải về

## Lệnh phát triển & deploy

```powershell
# Phát triển cục bộ
npm install
npm run dev

# Build static ra dist/
npm run build

# Xem thử giống môi trường Cloudflare Pages
npm run cf:preview

# Deploy lên Cloudflare Pages bằng Wrangler CLI
npm run deploy
```

## Đăng nhập CLI (làm 1 lần trên máy)

```powershell
# 1. Cloudflare CLI (Wrangler)
wrangler login
wrangler whoami

# 2. GitHub CLI
gh auth login --web
gh auth status
```

## Tạo project & gắn tên miền `lduc.tech`

```powershell
# Tạo project lần đầu (chọn branch main)
wrangler pages project create lduc-tech --production-branch=main

# Deploy bản production
cd e:\PROJECT\lduc-tech
npm run deploy
```

Sau đó vào **Cloudflare Dashboard → Workers & Pages → `lduc-tech` → Custom domains → Set up a custom domain** và nhập `lduc.tech` (cùng `www.lduc.tech` nếu muốn).

## Shortlink sẵn có (`public/_redirects`)

- `lduc.tech/keepframe` → `/download/keepframe`
- `lduc.tech/kf` → `/download/keepframe`
- `lduc.tech/dl` → `/download`
