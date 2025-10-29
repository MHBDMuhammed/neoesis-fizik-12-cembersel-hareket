---
slug: "uydu-hareketi"
title: "Uydu Hareketi ve Yörünge Mekaniği"
order: 13
type: "text"
estimatedMinutes: 15
description: "Uydu hareketi, yörünge hızı, Kepler yasaları ve uzay mekaniği"
section: "physics-12"
---

# Uydu Hareketi ve Yörünge Mekaniği

Gökyüzünde parlayan ISS'i (Uluslararası Uzay İstasyonu) hiç gördünüz mü? Veya cep telefonunuzun GPS sinyalini nereden aldığını merak ettiniz mi? Tüm bu uyduların uzayda nasıl durduğunu ve neden düşmediğini hiç düşündünüz mü? Bu sayfada uydu hareketinin fiziğini, yörünge mekaniğini ve Kepler yasalarının çembersel harekete uygulanmasını öğreneceksiniz.

Uydu hareketi, çembersel hareketin en etkileyici ve pratik uygulamasıdır. Bir uydu, yerçekimi kuvvetinin merkezcil kuvvet olarak kullanıldığı devasa bir çembersel harekettir. İlginç olan şu: Uydu sürekli düşüyor ama Dünya'nın eğriliği yüzünden asla yere çarpmıyor!

> **[CALLOUT:info|Uydu Neden Düşmüyor?]**
> Uydu aslında sürekli düşüyor! Ama yatay hızı o kadar yüksek ki, Dünya'nın yüzeyi eğriliği yüzünden "kaçıyor". Her saniye Dünya'ya 5 metre yaklaşsa da Dünya'nın eğriliği de 5 metre uzaklaşıyor - sonuç: Dairesel yörünge! Bu Newton'un ünlü "top deneyi"nin gerçek hayat versiyonudur.

## Yerçekimi Merkezcil Kuvvet Olarak

Uydu hareketinde merkezcil kuvveti **yerçekimi** sağlar. İp, normal kuvvet veya sürtünme yok - sadece yerçekimi!

**[KEYCONCEPTS: Uydu Hareketi Temel Kavramları]**
- **Merkezcil Kuvvet**: Yerçekimi kuvveti (F = GMm/r²)
- **Yörünge Yarıçapı (r)**: Dünya merkezinden uyduya mesafe
- **Yörünge Yüksekliği (h)**: Dünya yüzeyinden uyduya mesafe, h = r - R_Dünya
- **Yörünge Hızı**: v = √(GM/r), yarıçap arttıkça azalır
- **Periyot**: Bir tam tur süresi, yarıçap arttıkça artar

### Newton'un Evrensel Çekim Yasası

**[CODEBLOCK: latex, title: Evrensel Çekim Yasası]**
```
Newton'un Evrensel Çekim Yasası:

Yerçekimi Kuvveti:
F_çekim = G × (M × m) / r²

Burada:
- G: Evrensel çekim sabiti = 6.674 × 10⁻¹¹ N·m²/kg²
- M: Merkezi cismin kütlesi (Dünya: 5.972 × 10²⁴ kg)
- m: Uydu kütlesi (kg)
- r: Merkezler arası mesafe (m)

Dünya için:
M_Dünya = 5.972 × 10²⁴ kg
R_Dünya = 6.371 × 10⁶ m ≈ 6371 km

Yararlı Kombinasyon:
GM_Dünya = μ = 3.986 × 10¹⁴ m³/s²
(Standart yerçekimi parametresi)

Yüzeyde:
g = GM/R² = 9.8 m/s²
```

### Yörünge Dengesi

Uydu yörüngede kalmak için yerçekimi kuvveti ile merkezcil kuvvet eşit olmalıdır.

**[STEPGUIDE: Yörünge Hızı Türetme]**

**Adım 1: Merkezcil Kuvvet Denklemi**
Uydu çembersel hareket yapar:
F_merkezcil = mv²/r

**Adım 2: Yerçekimi Kuvvetini Yaz**
F_yerçekimi = GMm/r²

**Adım 3: İki Kuvveti Eşitle**
Yerçekimi = Merkezcil kuvvet
GMm/r² = mv²/r

**Adım 4: Sadeleştir**
m iptal olur:
GM/r² = v²/r
GM/r = v²

**Adım 5: Yörünge Hızını Bul**
v = √(GM/r)

**[CODEBLOCK: latex, title: Uydu Yörünge Formülleri]**
```
UYDU YÖRÜNGESİ:

Yörünge Hızı:
v = √(GM/r)
v = √(μ/r)  [μ = GM]

Dünya için:
v = √(3.986 × 10¹⁴ / r)  m/s

Periyot (Bir Tam Tur):
T = 2πr / v
T = 2πr / √(GM/r)
T = 2π√(r³/GM)
T = 2π√(r³/μ)

Kepler'in 3. Yasası:
T² ∝ r³
T² = (4π²/GM) × r³

Frekans:
f = 1/T = (1/2π)√(GM/r³)

Açısal Hız:
ω = 2π/T = √(GM/r³)

ÖNEMLİ İLİŞKİLER:
- r artar → v azalır (Yüksekte daha yavaş)
- r artar → T artar (Yüksekte daha uzun periyot)
- Hız ve periyot uydu kütlesinden BAĞIMSIZ!

YÜKSEKLİK İLİŞKİSİ:
r = R_Dünya + h
h: Yüzey üstü yükseklik
```

> **[CALLOUT:tip|Paradoks: Yavaşlamak İçin Hızlan!]**
> Uzayda yavaşlamak isterseniz roketleri **ileri** ateşlemelisiniz! Bu sizi yavaşlatır ve daha alçak yörüngeye düşersiniz - ama daha alçakta hız artar! Tersine, yükselmek için hızlanırsınız ama yükselince yavaşlarsınız. Uzay mekaniği paradoksal görünür!

## Yörünge Tipleri

Uyduların farklı yüksekliklerde farklı özelliklere sahip yörüngeleri vardır.

**[COMPARISONTABLE: Yörünge Tipleri - LEO, MEO, GEO]**

| Özellik | LEO (Low Earth Orbit) | MEO (Medium Earth Orbit) | GEO (Geostationary Orbit) |
|---------|----------------------|-------------------------|--------------------------|
| **Yükseklik (h)** | 200-2,000 km | 2,000-35,786 km | 35,786 km |
| **Yörünge Yarıçapı (r)** | 6,571-8,371 km | 8,371-42,157 km | 42,157 km |
| **Yörünge Hızı** | 7.8-6.9 km/s | 6.9-3.9 km/s | 3.07 km/s |
| **Periyot** | 90-120 dakika | 2-12 saat | 24 saat (1 gün) |
| **Günlük Tur** | 14-16 tur | 2-12 tur | 1 tur |
| **Latency (gecikme)** | ~20 ms | ~100-150 ms | ~600 ms |
| **Kapsama** | Dar bölge | Orta bölge | Geniş bölge (1/3 Dünya) |
| **Kullanım Alanı** | ISS, uydu görüntüleme, Starlink | GPS, GLONASS, Galileo | İletişim, hava durumu, TV |
| **Avantaj** | Düşük latency, net görüntü | Global kapsama, GPS için ideal | Dünya ile senkron, sabit konum |
| **Dezavantaj** | Kısa kapsama, hızlı hareket | Orta latency | Yüksek latency, yüksek enerji |
| **Örnekler** | ISS, Hubble, SpaceX Starlink | GPS uydular (20,200 km) | Türksat, Intelsat |

**[FIGURE: uydu-yörüngeleri.png, alt: LEO, MEO, GEO yörüngelerinin karşılaştırılması]**

**Diyagram Gereksinimleri:**

**Görünüm: Dünya Merkezi + Yörüngeler**
```
           GEO (42,157 km)
     ___________________________
    /                           \
   |                             |
   |        MEO (20,000 km)      |
   |    _____________________    |
   |   /                     \   |
   |  |    LEO (400 km)      |  |
   |  |   _______________    |  |
   |  |  /               \   |  |
   |  | |     DÜNYA       |  |  |
   |  |  \_______________ /  |  |
   |  |                      |  |
   |   \____________________/   |
   |                             |
    \___________________________/

Renkler:
- Dünya: Mavi
- LEO: Yeşil (kalın çizgi, hızlı)
- MEO: Sarı (orta çizgi)
- GEO: Kırmızı (kesikli çizgi, yavaş)

Notlar:
- Yörünge üzerinde uydu simgeleri
- Hız vektörleri (ok) göster
- Yükseklik değerleri yaz
```

**Pedagojik Amaç:**
- Öğrenci yörünge büyüklüklerini görsel olarak karşılaştıracak
- LEO'nun Dünya'ya yakınlığını, GEO'nun uzaklığını kavrayacak
- Hızın yükseklikle değiştiğini anlayacak

### Jeosenkron Yörünge (GEO)

Jeosenkron yörünge, periyodu Dünya'nın dönüş periyoduna (24 saat) eşit olan özel yörüngedir.

**[CODEBLOCK: latex, title: Jeosenkron Yörünge Hesabı]**
```
Jeosenkron Yörünge (GEO):

Koşul:
T_uydu = T_Dünya = 24 saat = 86,400 s

Periyot formülü:
T = 2π√(r³/GM)

T² = 4π²r³/GM
r³ = GMT²/(4π²)

Dünya için (μ = GM = 3.986 × 10¹⁴ m³/s²):
r³ = (3.986 × 10¹⁴ × 86400²) / (4π²)
r³ = (3.986 × 10¹⁴ × 7.464 × 10⁹) / 39.478
r³ = 7.536 × 10²²
r = ∛(7.536 × 10²²)
r ≈ 4.216 × 10⁷ m
r ≈ **42,160 km**

Yüzey üstü yükseklik:
h = r - R_Dünya
h = 42,160 - 6,371
h ≈ **35,786 km**

Yörünge hızı:
v = √(GM/r)
v = √(3.986 × 10¹⁴ / 4.216 × 10⁷)
v ≈ **3,070 m/s** ≈ **3.07 km/s**

Özellikler:
- Dünya ile senkron döner
- Uydu gökyüzünde sabit nokta gibi görünür
- Ekvator üzerinde olmalı (ideal)
- İletişim uydular için ideal
```

> **[CALLOUT:success|GEO Uydular - Sabit Anten]**
> Jeosenkron yörüngedeki uyduları için evinizin çanak anteni sabit kalabilir! Uydu Dünya ile birlikte döndüğünden gökyüzünde hep aynı noktada durur. Türksat, DirecTV gibi TV uydular bu yörüngededir.

## Problem Örnekleri

**Örnek 1: ISS Yörünge Hızı**

Uluslararası Uzay İstasyonu (ISS) ortalama 420 km yükseklikte yörüngededir. Yörünge hızı ne kadardır?

**Çözüm:**
Verilen: h = 420 km = 4.2 × 10⁵ m
Dünya: R = 6.371 × 10⁶ m, μ = 3.986 × 10¹⁴ m³/s²

Yörünge yarıçapı:
r = R + h = 6.371 × 10⁶ + 4.2 × 10⁵
r = 6.791 × 10⁶ m

Yörünge hızı:
v = √(μ/r)
v = √(3.986 × 10¹⁴ / 6.791 × 10⁶)
v = √(5.869 × 10⁷)
v ≈ **7,662 m/s** ≈ **7.66 km/s** ≈ **27,580 km/h**

**Yorum:** ISS saatte yaklaşık 28,000 km hızla hareket eder - ses hızının 23 katı!

---

**Örnek 2: ISS Periyodu**

Yukarıdaki ISS için bir tam tur süresi (periyot) ne kadardır? Günde kaç tur atar?

**Çözüm:**
r = 6.791 × 10⁶ m (önceki örnekten)

T = 2π√(r³/μ)
T = 2π√[(6.791 × 10⁶)³ / (3.986 × 10¹⁴)]
T = 2π√(3.133 × 10²⁰ / 3.986 × 10¹⁴)
T = 2π√(7.863 × 10⁵)
T = 2π × 886.9
T ≈ **5,571 s** ≈ **92.8 dakika** ≈ **1.55 saat**

Günde tur sayısı:
n = 24 saat / 1.55 saat
n ≈ **15.5 tur**

**Yorum:** ISS günde yaklaşık 15-16 kez Dünya'nın etrafında döner!

> **[CALLOUT:tip|ISS Canlı İzleme]**
> ISS'i gökyüzünde çıplak gözle görebilirsiniz! Çok parlak bir yıldız gibi hareket eder. NASA'nın "Spot The Station" web sitesinden üstünüzden geçiş zamanlarını öğrenebilirsiniz.

---

**Örnek 3: GPS Uydu Yörüngesi**

GPS uydular 20,200 km yükseklikte yörüngededir. Yörünge hızı ve periyodu ne kadardır?

**Çözüm:**
h = 20,200 km = 2.02 × 10⁷ m
r = R + h = 6.371 × 10⁶ + 2.02 × 10⁷ = 2.657 × 10⁷ m

**Hız:**
v = √(μ/r)
v = √(3.986 × 10¹⁴ / 2.657 × 10⁷)
v ≈ **3,874 m/s** ≈ **3.87 km/s**

**Periyot:**
T = 2π√(r³/μ)
T = 2π√[(2.657 × 10⁷)³ / (3.986 × 10¹⁴)]
T ≈ **43,080 s** ≈ **11.97 saat** ≈ **12 saat**

**Yorum:** GPS uydular günde 2 tur atar. Tam 24 saatlik GPS ağı için en az 24 uydu gerekir.

---

**Örnek 4: Farklı Yüksekliklerde Hız Karşılaştırması**

İki uydu:
A: h = 200 km (düşük yörünge)
B: h = 35,786 km (jeosenkron)

Hız oranı v_A/v_B nedir?

**Çözüm:**

**Uydu A:**
r_A = 6.371 × 10⁶ + 2 × 10⁵ = 6.571 × 10⁶ m
v_A = √(3.986 × 10¹⁴ / 6.571 × 10⁶) ≈ 7,784 m/s

**Uydu B:**
r_B = 6.371 × 10⁶ + 3.5786 × 10⁷ = 4.216 × 10⁷ m
v_B = √(3.986 × 10¹⁴ / 4.216 × 10⁷) ≈ 3,074 m/s

**Oran:**
v_A/v_B = 7,784 / 3,074 ≈ **2.53**

Düşük yörünge uydular jeosenkron uyduların 2.5 katı hızla hareket eder!

---

**Örnek 5: Kepler'in 3. Yasası Kontrolü**

İki uydu:
A: r_A = 8,000 km, T_A = 2 saat
B: r_B = 16,000 km, T_B = ?

Kepler'in 3. yasasını kullanarak T_B'yi bulun.

**Çözüm:**

Kepler'in 3. Yasası:
T² ∝ r³
T_A²/r_A³ = T_B²/r_B³

T_B² = T_A² × (r_B³/r_A³)
T_B² = T_A² × (r_B/r_A)³
T_B = T_A × (r_B/r_A)^(3/2)

T_B = 2 × (16,000/8,000)^(3/2)
T_B = 2 × (2)^(3/2)
T_B = 2 × 2.828
T_B ≈ **5.66 saat**

**Kontrol:** Yarıçap 2 kat artınca periyot 2^(3/2) ≈ 2.83 kat artar.

---

**Örnek 6: Kaçış Hızı**

Dünya'nın yerçekiminden tamamen kurtulmak için bir roketin yüzeyden fırlatılma hızı ne olmalıdır? (Kaçış hızı)

**Çözüm:**

Kaçış hızı, kinetik enerjinin yerçekimi potansiyel enerjisine eşit olduğu hızdır:

½mv² = GMm/R
v² = 2GM/R
v_kaçış = √(2GM/R)

Dünya için:
v_kaçış = √(2 × 3.986 × 10¹⁴ / 6.371 × 10⁶)
v_kaçış = √(1.251 × 10⁸)
v_kaçış ≈ **11,186 m/s** ≈ **11.2 km/s** ≈ **40,270 km/h**

**İlişki:** v_kaçış = √2 × v_yörünge
(Yüzeyde yörünge hızı 7.9 km/s olurdu, kaçış hızı √2 ≈ 1.41 katı)

> **[CALLOUT:warning|Kaçış Hızı - Enerji İhtiyacı]**
> 11.2 km/s kaçış hızı devasa enerji demektir! Bu yüzden uzay roketleri çok fazla yakıt taşır. Roket kütlesinin %90'dan fazlası yakıttır!

---

**Örnek 7: Uydu Çarpışma Riski**

İki uydu aynı yörünge yüksekliğinde (h=500 km) ama farklı konumlarda. Biri 1000 m ileride. Ne kadar süre sonra karşılaşırlar? (Hız farkı olması)

**Çözüm:**

Aynı yükseklikte hızları aynıdır (v = √(μ/r)), bu yüzden birbirlerini yakalayamazlar!

**Cevap:** Asla karşılaşmazlar (aynı hızda hareket ederler).

**Ancak:** Farklı yüksekliklerde olsalardı, alçakta olan hızlı gidip yukarıda olana yetişirdi - ama o sırada yükseklere çıkardı ve yavaşlardı (orbital mekanik paradoksu).

## Kepler Yasaları ve Çembersel Hareket

Johannes Kepler'in gezegen hareketi yasaları uydu yörüngeleri için de geçerlidir.

**[KEYCONCEPTS: Kepler Yasaları]**
- **1. Yasa (Elips Yasası)**: Gezegenler eliptik yörüngede döner (özel durum: çember)
- **2. Yasa (Eşit Alanlar Yasası)**: Gezegen eşit zamanda eşit alan tarar (açısal momentum korunumu)
- **3. Yasa (Harmonik Yasa)**: T² ∝ r³ (periyodun karesi yarıçapın küpüyle orantılı)

**Çembersel Yörüngede Kepler'in 3. Yasası:**

**[CODEBLOCK: latex, title: Kepler'in 3. Yasası - Türetme]**
```
Kepler'in 3. Yasası (Çembersel Yörünge):

Başlangıç: Yörünge dengesi
GMm/r² = mv²/r
v = √(GM/r)

Periyot:
T = 2πr/v = 2πr / √(GM/r)
T = 2π√(r³/GM)

Her iki tarafın karesi:
T² = 4π²r³/GM

Orantı:
T² ∝ r³

Kepler Sabiti (k):
T²/r³ = 4π²/GM = k (her gezegen/uydu için aynı)

Dünya için:
k = 4π² / (3.986 × 10¹⁴)
k ≈ 9.90 × 10⁻¹⁴ s²/m³

Kullanım:
T₁²/r₁³ = T₂²/r₂³

(r₁, T₁) biliniyorsa (r₂, T₂) bulunabilir
```

**[STEPGUIDE: Kepler'in 3. Yasasını Kullanma]**

**Adım 1: İki Yörünge Belirle**
Yörünge 1: r₁, T₁ (biliniyor)
Yörünge 2: r₂, T₂ (bir tanesi bilinmiyor)

**Adım 2: Orantı Yaz**
T₁²/r₁³ = T₂²/r₂³

**Adım 3: İsteneni Çöz**
T₂ isteniyor: T₂ = T₁ × (r₂/r₁)^(3/2)
r₂ isteniyor: r₂ = r₁ × (T₂/T₁)^(2/3)

**Adım 4: Birimleri Kontrol Et**
- T: saniye veya saat (tutarlı olmalı)
- r: metre veya km (tutarlı olmalı)

## Gerçek Hayat Uygulamaları

**[COMPARISONTABLE: Ünlü Uydu ve Uzay Araçları]**

| Uydu/Araç | Yörünge Tipi | Yükseklik | Hız | Periyot | Amaç |
|-----------|--------------|-----------|-----|---------|------|
| **ISS** | LEO | 420 km | 7.66 km/s | 93 dk | Uzay araştırma, laboratuvar |
| **Hubble** | LEO | 540 km | 7.59 km/s | 97 dk | Uzay teleskopu, gözlem |
| **Starlink** | LEO | 550 km | 7.57 km/s | 95 dk | İnternet bağlantısı |
| **GPS** | MEO | 20,200 km | 3.87 km/s | 12 saat | Konum belirleme |
| **Türksat** | GEO | 35,786 km | 3.07 km/s | 24 saat | TV, iletişim |
| **Ay** | Doğal uydu | 384,400 km | 1.02 km/s | 27.3 gün | Doğal uydu |

> **[CALLOUT:info|Günlük Hayat: Uydu Teknolojileri]**
> **GPS**: En az 4 GPS uydusu (MEO) konumunuzu 3D olarak belirler
> **İletişim**: GEO uydular TV yayınları ve internet sağlar
> **Hava Durumu**: LEO/GEO uydular bulut görüntüleri çeker
> **Görüntüleme**: LEO uydular yüksek çözünürlüklü yer görüntüleri alır
> **Starlink**: 5000+ LEO uydu ile global internet

## Problem Çözme Stratejileri

**[STEPGUIDE: Uydu Problemleri İçin Yaklaşım]**

**Adım 1: Verilen ve İsteneni Belirle**
- h (yükseklik) veya r (yarıçap)? → r = R_Dünya + h
- v, T, veya başka bir değer isteniyor?

**Adım 2: Uygun Formülü Seç**

**Hız sorusu:**
v = √(GM/r) = √(μ/r)

**Periyot sorusu:**
T = 2π√(r³/GM) = 2π√(r³/μ)

**Kepler ilişkisi:**
T₁²/r₁³ = T₂²/r₂³

**Kaçış hızı:**
v_kaçış = √(2GM/R)

**Adım 3: Birimleri Standartlaştır**
- r, R: metre (10⁶ çarpanına dikkat!)
- v: m/s
- T: saniye (saate dönüştürme: ×3600)
- μ = GM = 3.986 × 10¹⁴ m³/s² (Dünya)

**Adım 4: Hesapla ve Kontrol Et**
- LEO hız: ~7-8 km/s
- GEO hız: ~3 km/s
- LEO periyot: ~90-120 dk
- GEO periyot: 24 saat

**Adım 5: Fiziksel Anlamı Yorumla**
- Yüksek yörünge → düşük hız, uzun periyot
- Alçak yörünge → yüksek hız, kısa periyot
- Kütle formülde iptal olur (hız ve periyot kütleden bağımsız)

> **[CALLOUT:warning|Sık Yapılan Hatalar]**
> 1. **r vs h karışıklığı**: r = R_Dünya + h (merkez mesafesi!)
> 2. **Birim hatası**: km'yi m'ye çevirmek (×10³), saati saniyeye (×3600)
> 3. **Kütleyi formüle katma**: v ve T kütleden bağımsız!
> 4. **G vs g karışıklığı**: G = 6.67×10⁻¹¹ (evrensel), g = 9.8 m/s² (yüzeyde)
> 5. **Kaçış hızı formülü**: √2 faktörünü unutma!

## Özet ve Formül Kartı

**[KEYCONCEPTS: Öğrendikleriniz]**
- **Yörünge dengesi**: Yerçekimi = Merkezcil kuvvet → GMm/r² = mv²/r
- **Yörünge hızı**: v = √(GM/r), yarıçap arttıkça azalır
- **Periyot**: T = 2π√(r³/GM), yarıçap arttıkça artar
- **Kepler'in 3. yasası**: T² ∝ r³, her yörünge için geçerli
- **GEO yörünge**: 35,786 km yükseklik, 24 saat periyot, 3.07 km/s hız
- **Kaçış hızı**: v_kaçış = √(2GM/R) ≈ 11.2 km/s (Dünya yüzeyinden)

**[CODEBLOCK: latex, title: Uydu Hareketi Formülleri - Hızlı Referans]**
```
UYDU HAREKETİ:

TEMEL FORMÜLLER:

Yörünge Hızı:
v = √(GM/r) = √(μ/r)

Periyot:
T = 2πr/v = 2π√(r³/GM)

Kepler'in 3. Yasası:
T² = (4π²/GM) × r³
T₁²/r₁³ = T₂²/r₂³

Kaçış Hızı:
v_kaçış = √(2GM/R)
v_kaçış = √2 × v_yörünge

DÜNYA SABİTLERİ:

M_Dünya = 5.972 × 10²⁴ kg
R_Dünya = 6.371 × 10⁶ m ≈ 6371 km
μ = GM = 3.986 × 10¹⁴ m³/s²
g_yüzey = GM/R² = 9.8 m/s²

ÖZEL YÖRÜNGELER:

LEO (400 km):
v ≈ 7.7 km/s, T ≈ 90 dk

MEO - GPS (20,200 km):
v ≈ 3.9 km/s, T ≈ 12 saat

GEO (35,786 km):
v ≈ 3.07 km/s, T = 24 saat
r_GEO = 42,157 km

İLİŞKİLER:

r = R_Dünya + h
r artar → v azalır, T artar
Hız ve periyot kütle bağımsız
```

> **[CALLOUT:success|Tebrikler!]**
> Uydu hareketi ve yörünge mekaniğini tamamladınız! Artık GPS uydularının, ISS'in ve iletişim uydularının fiziğini, Kepler yasalarını ve uzay mekaniğinin temellerini anlıyorsunuz. Bir sonraki sayfada enerji yaklaşımı ile çembersel hareket problemlerini çözeceğiz!
