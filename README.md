# Ronilab - 3D Baskı Web Sitesi

Modern 3D baskı hizmetleri için profesyonel vitrin web sitesi.

## 🚀 Özellikler

### Kullanıcı Tarafı
- ✅ Modern ve responsive tasarım
- ✅ Ürün galerisi ve detay sayfaları
- ✅ Gelişmiş filtreleme ve arama
- ✅ Online sipariş formu
- ✅ STL dosya yükleme desteği
- ✅ Mobil uyumlu tasarım

### Admin Paneli
- ✅ Güvenli giriş sistemi
- ✅ Ürün yönetimi (CRUD)
- ✅ Sipariş yönetimi
- ✅ İstatistik dashboard
- ✅ CSV import/export
- ✅ Görsel yükleme (drag & drop)

## 🛠️ Teknolojiler

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Deployment**: GitHub Pages
- **Data Storage**: JSON (localStorage)

## 📦 Kurulum

### Gereksinimler
- Node.js (v18 veya üzeri)
- npm veya yarn
- Git

### Adım 1: Repository'yi Klonlayın
```bash
git clone https://github.com/kullaniciadi/ronilab.git
cd ronilab
```

### Adım 2: Bağımlılıkları Yükleyin
```bash
npm install
```

### Adım 3: Geliştirme Sunucusunu Başlatın
```bash
npm run dev
```

Tarayıcınızda `http://localhost:3000` adresini açın.

## 🌐 GitHub Pages'e Deployment

### 1. Repository Ayarları

`vite.config.js` dosyasındaki `base` değerini güncelleyin:
```javascript
export default defineConfig({
  base: '/ronilab/', // Repository adınız
  // ...
})
```

### 2. GitHub Repository Oluşturun
```bash
git init
git add .
git commit -m "Initial commit - Ronilab website"
git branch -M main
git remote add origin https://github.com/kullaniciadi/ronilab.git
git push -u origin main
```

### 3. GitHub Pages Ayarlarını Yapın
1. GitHub repository'nizde **Settings** > **Pages** bölümüne gidin
2. **Source**: GitHub Actions seçin
3. Workflow otomatik çalışacaktır

### 4. Deploy
```bash
git push origin main
```

Her `main` branch'e push yaptığınızda otomatik deploy olur.

Site URL'niz: `https://kullaniciadi.github.io/ronilab/`

## 👤 Admin Paneli Giriş Bilgileri

**E-posta**: `admin@ronilab.com`  
**Şifre**: `ronilab2025`

⚠️ **ÖNEMLİ**: Production'da mutlaka şifreyi değiştirin!

## 📁 Proje Yapısı

```
ronilab/
├── public/
│   ├── data/
│   │   ├── products.json      # Ürün verileri
│   │   └── orders.json        # Sipariş verileri
│   └── images/                # Statik görseller
├── src/
│   ├── components/            # Reusable componentler
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   └── ...
│   ├── pages/                 # Sayfa componentleri
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Order.jsx
│   │   └── Admin.jsx
│   ├── admin/                 # Admin panel componentleri
│   │   ├── Dashboard.jsx
│   │   ├── ProductManager.jsx
│   │   └── OrderManager.jsx
│   ├── utils/                 # Yardımcı fonksiyonlar
│   │   └── dataManager.js
│   ├── App.jsx               # Ana component
│   └── main.jsx              # Entry point
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions
├── vite.config.js
├── tailwind.config.js
├── package.json
└── README.md
```

## 🎨 Renk Paleti

- **Primary**: #1e40af (Koyu Mavi)
- **Secondary**: #06b6d4 (Turkuaz)
- **Accent**: #f97316 (Turuncu)
- **Background**: #f8fafc (Açık Gri)
- **Text**: #1e293b (Koyu Gri)

## 📝 Veri Yönetimi

### Ürün Ekleme
1. Admin paneline giriş yapın (admin@ronilab.com / ronilab2025)
2. "Ürün Yönetimi" > "Yeni Ürün Ekle"
3. Formu doldurun ve görselleri yükleyin
4. "Kaydet" butonuna tıklayın

### Sipariş Yönetimi
1. Admin paneline giriş yapın
2. "Sipariş Yönetimi"
3. Siparişleri görüntüleyin ve durum güncelleyin

### CSV Import/Export
- **Export**: Tüm verileri CSV formatında indirin
- **Import**: CSV dosyasından toplu veri yükleyin

## 🔒 Güvenlik Notları

⚠️ **UYARI**: Bu sistem localStorage kullanır ve basit bir authentication mekanizması içerir. Production için:

1. Backend API entegrasyonu ekleyin
2. Gerçek authentication sistemi kullanın (JWT, OAuth)
3. Dosya yüklemeler için güvenli storage servisi kullanın
4. HTTPS kullanın
5. Admin şifresini environment variable olarak saklayın

## 🐛 Bilinen Sorunlar

- localStorage 5MB ile sınırlıdır
- Çok büyük görseller performans sorununa yol açabilir
- Dosya yüklemeleri client-side'da saklanır

## 🚀 Gelecek Geliştirmeler

- [ ] Backend API entegrasyonu
- [ ] Ödeme sistemi entegrasyonu (iyzico/Stripe)
- [ ] Email bildirimleri
- [ ] Kullanıcı hesap sistemi
- [ ] Gerçek zamanlı sipariş takibi
- [ ] Çoklu dil desteği
- [ ] PWA desteği
- [ ] Image optimization

## 📞 İletişim

**Ronilab**  
Email: info@ronilab.com  
Website: https://ronilab.github.io

## 📄 Lisans

MIT License

## 👨‍💻 Geliştirici

Ronilab - 2025

---

**Not**: Bu proje eğitim ve demo amaçlıdır. Production kullanımı için ek güvenlik ve performans iyileştirmeleri gereklidir.