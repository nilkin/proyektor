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
