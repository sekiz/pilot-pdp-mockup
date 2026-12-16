# Pilot ürün sayfası mockup'ı

## Yerelde açmak
Klasörde: `python3 -m http.server 8000` → http://localhost:8000

## Vercel'e yükleme
1. `npm i -g vercel` (bir kez)
2. Bu klasörde: `vercel` (ilk kurulum), sonra `vercel --prod`
3. Vercel > Project > Settings > Environment Variables:
   - `DEMO_USER` = demo (istediğin kullanıcı adı)
   - `DEMO_PASSWORD` = güçlü bir şifre
4. Değişkenleri ekledikten sonra tekrar `vercel --prod`.
   DEMO_PASSWORD tanımlı değilse site hiç açılmaz (güvenli varsayılan).

## Özelleştirme
- Header görseli: sitenin üst kısmının ekran görüntüsünü `header.jpg` olarak bu klasöre koy, HTML header'ın yerine geçer.
- Ürün adı / fiyat / marka: `data.js`
- Direkt ürün linki: `/#p=07` gibi.
