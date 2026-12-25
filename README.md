# Eternity in Vain — Evren Kodeksi (Wiki)

Pale Lantern Studios yapımı *Eternity in Vain* (v0.5.0 Playtest) için hazırlanmış statik, backend gerektirmeyen, **1026 ↔ 2026 çağ geçişli** ve **Spoiler Kalkanlı** evren wiki iskeleti.

## Klasör Yapısı
- `index.html` — Ana arayüz ve üst kontrol çubuğu
- `style.css` — Karanlık gotik tema (1026 kehribar/altın ↔ 2026 neon buz mavisi)
- `app.js` — Çağ geçişi, spoiler filtresi, sekme yönetimi ve anlık arama
- `data/lore_data.json` — Tüm karakterler, mekânlar, fraksiyonlar, HUD statları ve yetenek ağacı
- `assets/comics/` — `sayi1.pdf` (NotebookLM Sayı 1) dosyasını buraya bırakın
- `assets/img/` — Karakter/mekân görselleri (hafif WebP/JPG önerilir)

## GitHub Pages ile Yayınlama (`Vindicate35`)
1. GitHub'da **Public** olarak `eternity-in-vain-wiki` reposunu açın. (Oyun kodlarını **ayrı ve Private** bir repoda tutun!)
2. Bu klasörün içindeki dosyaları kök dizine yükleyip `main` dalına push edin.
3. Repo ayarlarından **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `/ (root)`)** seçip kaydedin.
4. Siteniz `https://vindicate35.github.io/eternity-in-vain-wiki/` adresinde yayına girer.

## `yazlikdc.gg` Alt Alan Adı Bağlama (Opsiyonel)
`yazlikdc.gg` DNS panelinden (Cloudflare vb.) `wiki` (veya `eiv`) adında bir **CNAME** kaydı açıp hedefi `vindicate35.github.io` yapın; ardından GitHub Pages ayarlarındaki **Custom domain** kutusuna `wiki.yazlikdc.gg` yazın.
