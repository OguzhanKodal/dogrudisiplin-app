# Doğru Disiplin — mobil uygulama

@dogrudisiplin (Instagram/YouTube) için kalisteniks + alışkanlık + kilo takibi uygulaması. Expo SDK 58, Expo Router, Zustand (cihazda SQLite kv-store), hesap yok.

## Çalıştırma
```bash
npm install
npx expo start        # telefonda Expo Go ile QR'ı okut
```

## Yapı
- `src/app/(tabs)`: Bugün · Programlar · Alışkanlık · İstatistik
- `src/app/oynatici/[id].tsx`: sesli "birlikte yap" oynatıcısı (YouTube #01 gibi)
- `src/app/program/[id].tsx`: kısa program, 30 günlük program, rehber
- `src/data/`: programlar, hazır alışkanlık paketleri, açılış sözleri
- `src/store/`: tüm kullanıcı verisi
- `assets/images/hareket/`: GPT (gpt-image-2) çizimleri. Karakterle aynı tarzda, hareket başına 2 poz + çalışan kaslar kartı

## Saatler ve katlanabilir telefonlar
Saat uygulamaları yerel koddur; Expo Go'da çalışmaz, geliştirme derlemesi gerekir.

- **Apple Watch** (`targets/saat`, `targets/saat-komplikasyon`, SwiftUI, `@bacons/apple-targets`): Bugün (disiplin günü + alışkanlık işaretleme, basılı tut = küçük hâli), bilekte antrenman (HealthKit oturumu: nabız, Etkinlik halkaları, titreşimli geçişler), kadran komplikasyonu. Saat uygulaması telefon uygulamasının içine gömülü gelir. App Group `group.com.kodal.dogrudisiplin` ve HealthKit yetkileri Apple Developer'da ilk cihaz derlemesinde (Apple hesabıyla giriş yapılınca) EAS tarafından açılır.
- **Wear OS** (`wear/`, Kotlin + Compose for Wear OS): aynı özellikler + karo (Tile) + komplikasyon. `plugins/wear-os.js` modülü prebuild'de Android projesine ekler. `eas build -p android --profile saat-android` → aynı Play kaydına "Wear OS" form faktörü olarak yüklenir. İmza EAS'teki telefon anahtarıyla aynıdır (`wear/build.gradle` `credentials.json`'u okur). Her yeni saat sürümünde `wear/build.gradle` içindeki `versionCode` elle artırılır.
- **Köprü** (`modules/saat-baglanti`, `src/lib/saat.ts`): telefon tek doğru kaynak. Durum telefondan saate (iOS `applicationContext`, Android DataClient `/durum`); saatteki işaret ve antrenmanlar olay olarak geri gelir (iOS `transferUserInfo`, Android `/olay/<id>`), uygulama kapalıyken de kuyruğa alınır.
- **Katlanabilir / tablet / yatay**: `src/lib/duzen.ts`. İçerik en fazla 760 genişlikte ortalanır, 600'den geniş ekranda programlar iki sütun, yatay ekranda oynatıcıda çizim solda sayaç sağda. Katlayıp açınca antrenman kaldığı yerden sürer.
- Simülatörde telefonsuz deneme: Apple Watch `-ornek -ekran antrenman|aliskanlik`, Wear OS `am start ... --ez ornek true` (yalnız deneme sürümü).

## Derleme (EAS)
Bu Mac'teki Xcode, Expo 58'in istediğinden eski; iOS derlemeleri EAS'te yapılır.

| Profil | Ne için |
|---|---|
| `development` | Gerçek cihaza geliştirme derlemesi (saat uygulamaları dahil), `npx expo start --dev-client` ile açılır |
| `development-simulator` | iOS simülatörü için aynısı, Apple girişi gerekmez |
| `preview` | Test için iç dağıtım (Android APK) |
| `production` | Mağaza |
| `saat-android` | Wear OS uygulamasının Play paketi |

`expo.name` bilerek ASCII ("Dogru Disiplin"): EAS iOS şema adını bu addan türetiyor ve "ğ"yi silip yanlış ad buluyordu. Telefonda görünen ad `plugins/gorunen-ad.js` ile "Doğru Disiplin".

Powered by [Nüve Dijital](https://nuvedigital.com)
