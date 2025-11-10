# 📚 Panduan Publish ke GitHub & Vercel

## 🎯 Langkah 1: Setup Git

Jalankan command berikut di terminal (PowerShell):

```powershell
# Masuk ke folder project
cd "C:\Users\Cikande-Marketing\Desktop\Riyant Adhitya Adji Portofolio"

# Initialize git repository
git init

# Add semua file
git add .

# Commit pertama
git commit -m "Initial commit: Portfolio Riyant Adhitya Adji"
```

---

## 🌐 Langkah 2: Upload ke GitHub

### A. Buat Repository Baru di GitHub
1. Buka https://github.com
2. Login ke akun GitHub Anda
3. Klik tombol **"+"** di pojok kanan atas → **"New repository"**
4. Isi detail:
   - **Repository name**: `riyant-portfolio` (atau nama lain yang Anda suka)
   - **Description**: "Portfolio website Riyant Adhitya Adji, S.Kom"
   - **Public** (centang ini)
   - JANGAN centang "Initialize with README"
5. Klik **"Create repository"**

### B. Push ke GitHub
Setelah repository dibuat, GitHub akan menampilkan instruksi. Atau jalankan:

```powershell
# Ganti <username> dengan username GitHub Anda
git remote add origin https://github.com/<username>/riyant-portfolio.git

# Rename branch ke main
git branch -M main

# Push ke GitHub
git push -u origin main
```

**Contoh:**
Jika username GitHub Anda: `riyantadji`
```powershell
git remote add origin https://github.com/riyantadji/riyant-portfolio.git
git branch -M main
git push -u origin main
```

---

## 🚀 Langkah 3: Deploy ke Vercel

### A. Buka Vercel
1. Buka https://vercel.com
2. Klik **"Sign Up"** atau **"Login"**
3. **Login dengan GitHub** (Pilih "Continue with GitHub")
4. Authorize Vercel untuk akses GitHub Anda

### B. Import Project
1. Setelah login, klik **"Add New..."** → **"Project"**
2. Cari repository `riyant-portfolio` yang baru Anda buat
3. Klik **"Import"**

### C. Configure Project
Vercel akan otomatis detect Next.js. Setting yang sudah benar:
- **Framework Preset**: Next.js
- **Root Directory**: ./
- **Build Command**: `next build`
- **Output Directory**: `.next`

4. Klik **"Deploy"**

### D. Tunggu Deployment
- Vercel akan build project Anda (± 2-5 menit)
- Setelah selesai, Anda akan dapat URL seperti:
  `https://riyant-portfolio.vercel.app`

---

## ✅ Selesai!

Website Anda sekarang sudah LIVE dan bisa diakses oleh siapa saja!

### 🔗 Link Anda:
- **GitHub Repository**: https://github.com/<username>/riyant-portfolio
- **Live Website**: https://riyant-portfolio.vercel.app (atau custom domain dari Vercel)

---

## 📝 Update Portfolio di Masa Depan

Setiap kali Anda update code:

```powershell
git add .
git commit -m "Deskripsi perubahan"
git push
```

Vercel akan otomatis re-deploy website Anda! 🎉

---

## 🆘 Troubleshooting

### Jika ada error saat git push:
```powershell
git config --global user.email "email@example.com"
git config --global user.name "Nama Anda"
```

### Jika foto profile belum muncul setelah deploy:
Pastikan file `profile.jpg` ada di folder `public/`

---

## 🎨 Custom Domain (Opsional)

Jika Anda ingin domain custom (misal: riyant.com):
1. Beli domain di provider (Namecheap, GoDaddy, dll)
2. Di Vercel dashboard → Project Settings → Domains
3. Add custom domain dan ikuti instruksi DNS settings

---

**Selamat! Portfolio Anda sudah online! 🚀**
