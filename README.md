# Link TV

TV brauzeri üçün link pleyeri: video (mp4), canlı yayım (m3u8), M3U playlist, YouTube və saytlar.
Telefondan QR kodla TV-yə link göndərmək və pult kimi idarə etmək olur.

## GitHub Pages (server lazım deyil)

1. Bu qovluğu GitHub-da yeni repoya yüklə (`index.html`, `phone.html`, `.nojekyll` kifayətdir).
2. Repo → **Settings → Pages** → *Source: Deploy from a branch* → `main` / `(root)` → **Save**.
3. Bir neçə dəqiqədən sonra: `https://<istifadəçi>.github.io/<repo>/`

TV-də bu ünvanı aç, ekrandakı QR-ı telefonla oxut. Telefon və TV **eyni Wi-Fi-da olmaya da bilər**:
mesajlar [ntfy.sh](https://ntfy.sh) relayı üzərindən gedir. Hər TV-yə təsadüfi otaq kodu verilir
(`localStorage`-da saxlanır), QR bu kodu daşıyır.

Məhdudiyyətlər:
- Səhifə HTTPS-dir, ona görə `http://` ilə başlayan yayımları brauzer bloklaya bilər (mixed content).
- M3U playlist yalnız onu verən server CORS icazəsi verirsə yüklənir.
- Göndərilən linklər ntfy.sh-dan keçir və otaq kodunu bilən hər kəs onları oxuya bilər.

## Yerli server (Node.js və ya Docker)

```
node server.js            # və ya start.bat / start.command / start.sh
docker compose up -d      # http://<kompüter-IP>:8090/
```

Bu rejimdə hər şey yerli şəbəkədə qalır, xarici relay istifadə olunmur.

### Səhifə linkindən video tapmaq (yalnız server/Docker rejimi)

Telefondan filmin **səhifəsinin** linkini göndər (Paylaş → Linki kopyala): server
[yt-dlp](https://github.com/yt-dlp/yt-dlp) ilə səhifədən stream linkini (m3u8/mp4) çıxarır və TV-də açır.
TV səhifə linkini də yadda saxlayır: stream linki köhnələndə (20 dəqiqədən sonra açılanda) avtomatik yenidən tapılır.
Docker obrazında yt-dlp var; `node server.js` ilə işlədəndə onu ayrıca qur. Saytlar dəyişəndə yt-dlp-ni yenilə:
`docker compose build --no-cache && docker compose up -d`.

## VR (telefon + Cardboard tipli eynək)

Səhifəni telefonda aç, videonu başlat və **🥽 VR** düyməsinə bas (klaviaturada **V**): ekran hər göz üçün ikiyə bölünür.
Bir də basanda yan-yana (SBS) 3D film rejimi açılır, üçüncü dəfə VR bağlanır. Ekrana toxunmaq videonu dayandırır/davam etdirir.
Aşağıdakı **Ölçü** və **Məsafə** düymələri şəkli gözə uyğunlaşdırır (yadda qalır, **↺** sıfırlayır).
iPhone-da səhifə tam ekran olmur: Safari → Paylaş → **Ana ekrana əlavə et** ilə aç.
Yalnız birbaşa video linklərində (mp4, m3u8) işləyir; YouTube və saytlarda düymə görünmür.
Bəzi iPhone-larda m3u8 yayımı VR-da qara görünə bilər (Safari xətası): mp4 ilə yoxla.

## Köhnə TV brauzerləri (LG webOS, Samsung Tizen)

TV səhifəsi (`index.html`) ES5 ilə yazılıb və köhnə brauzerlər (webOS 1–6, Chrome 26–79) üçün uyğunlaşdırılıb:
`inset` və flex `gap` istifadə olunmur, flex-in `-webkit-` prefiksləri var, `new URL`, `xhr.timeout` və `style.display='flex'`
üçün ehtiyat variantlar var. Dəyişiklikdən sonra yoxla:

```
npm install      # yalnız ilk dəfə
npm run check    # problem tapılsa, sətri göstərir
```
