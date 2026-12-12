# ✅ Görev Takip – React TODO Uygulaması

Web Geliştirme (JavaScript) eğitimi proje yönergesine göre hazırlanmış, **React + TypeScript + Tailwind CSS** ile geliştirilmiş bir görev (TODO) uygulamasıdır. Veriler tarayıcının **LocalStorage** alanında saklanır; sunucu gerektirmez ve **Netlify** üzerinde doğrudan yayına alınabilir.

📦 **GitHub:** https://github.com/eylemkurt/gorev-takip  
🔗 **Canlı Demo:** https://SITE-ADINIZ.netlify.app  <!-- Netlify linkini buraya yazın -->

![Uygulama ekran görüntüsü](docs/screenshot.png)

## 🚀 Özellikler (CRUD)

| İşlem | Açıklama |
|---|---|
| **Ekle** | Başlık, açıklama ve öncelik (Düşük / Orta / Yüksek) ile yeni görev oluşturma |
| **Listele** | Görevleri listeleme, *Tümü / Aktif / Tamamlanan* filtreleri ve arama |
| **Güncelle** | Modal pencerede görevi düzenleme, tamamlandı / tamamlanmadı işaretleme |
| **Sil** | Onay penceresi ile görev silme, tamamlananları toplu temizleme |

Ek olarak: ilerleme çubuğu ve istatistikler, mobil uyumlu (responsive) tasarım, sayfa yenilense de veriler kaybolmaz.

![Düzenleme penceresi](docs/screenshot-edit.png)

## 🛠️ Kullanılan Teknolojiler

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) (geliştirme sunucusu ve build aracı)
- [Tailwind CSS 4](https://tailwindcss.com/)
- LocalStorage (veri saklama)
- [Netlify](https://www.netlify.com/) (yayınlama)

## 📁 Proje Yapısı

```
gorev-takip/
├── docs/                    # Ekran görüntüleri
├── public/                  # Statik dosyalar (favicon)
├── src/
│   ├── components/          # Tekrar kullanılabilir arayüz bileşenleri
│   │   ├── Header.tsx
│   │   ├── Modal.tsx
│   │   ├── StatsBar.tsx
│   │   ├── TaskForm.tsx     # Ekle & Güncelle formu
│   │   ├── TaskItem.tsx
│   │   ├── TaskList.tsx     # Listeleme
│   │   ├── TaskToolbar.tsx  # Filtre & arama
│   │   └── priority.ts
│   ├── hooks/
│   │   └── useTasks.ts      # CRUD işlemlerini yöneten React hook
│   ├── interfaces/
│   │   └── ITask.ts         # TypeScript tipleri / arayüzleri
│   ├── pages/
│   │   ├── HomePage.tsx     # Görevler sayfası
│   │   └── AboutPage.tsx    # Hakkında sayfası
│   ├── services/
│   │   └── taskService.ts   # LocalStorage CRUD fonksiyonları
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── netlify.toml             # Netlify build ayarları
├── package.json
└── vite.config.ts
```

## 💻 Kurulum ve Çalıştırma

Gereksinim: [Node.js](https://nodejs.org/) 20 veya üzeri

```bash
# Repoyu klonla
git clone https://github.com/eylemkurt/gorev-takip.git
cd gorev-takip

# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat (http://localhost:5173)
npm run dev

# Production build al (çıktı: dist/)
npm run build

# Build çıktısını önizle
npm run preview
```

## 🌐 Netlify ile Yayına Alma

1. Projeyi GitHub'da **public** bir repoya yükleyin (önerilen repo adı: `gorev-takip` → https://github.com/eylemkurt/gorev-takip).
2. [app.netlify.com](https://app.netlify.com/) → **Add new site → Import an existing project** → **GitHub** seçip repoyu seçin.
3. Ayarlar `netlify.toml` dosyasından otomatik gelir:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. **Deploy** butonuna basın. Birkaç dakika sonra site `https://<site-adi>.netlify.app` adresinde yayında olur.
5. Linki bu README'deki *Canlı Demo* satırına ekleyin.

> Alternatif: `npm run build` sonrası oluşan `dist` klasörünü [app.netlify.com/drop](https://app.netlify.com/drop) sayfasına sürükleyip bırakabilirsiniz.

## 👤 Geliştirici

**Eylem Kurt** – Web Geliştirme (JavaScript) Eğitimi Projesi

- GitHub: [@eylemkurt](https://github.com/eylemkurt)
