---
slug: "duzgun-cembersel-hareket"
title: "Düzgün Çembersel Hareket"
order: 8
type: "text"
estimatedMinutes: 11
description: "Düzgün çembersel hareketin özellikleri, enerji korunumu ve analiz"
section: "physics-12"
---

# Düzgün Çembersel Hareket

Bir saat ibresi, dönen bir CD, yörüngesindeki Ay... Hepsinin ortak özelliği nedir? Hepsi **düzgün çembersel hareket** yapar - yani sabit bir açısal hızla dönerler. Bu hareket türü doğada ve teknolojide çok yaygındır ve anlaşılması önemlidir.

Bu derste, çembersel hareketin en basit ve en önemli türünü inceleyeceğiz: Düzgün çembersel hareket. "Düzgün" kelimesi burada ne anlama gelir? Hangi büyüklükler sabittir, hangileri değişir? Bu soruların cevaplarını bulacağız.

> **[CALLOUT:info|Düzgün Çembersel Hareket]**
> Düzgün çembersel hareket, açısal hızın (ω) sabit olduğu çembersel harekettir. Bu durumda hızın büyüklüğü (|v|) de sabittir, ancak hız vektörünün yönü sürekli değişir. Açısal ivme sıfır, teğetsel ivme sıfırdır - sadece merkezcil ivme vardır.

## Düzgün Çembersel Hareketin Tanımı

**Matematiksel Tanım:**
- **Açısal hız sabit:** ω = sabit
- **Açısal ivme sıfır:** α = 0
- **Doğrusal hız büyüklüğü sabit:** |v| = rω = sabit
- **Hız yönü değişir:** v vektörü döner
- **Teğetsel ivme sıfır:** aₜ = 0
- **Merkezcil ivme sabit:** aₘ = v²/r = rω² = sabit

**[KEYCONCEPTS: Temel Özellikler]**
- **Sabit Büyüklükler**: ω (açısal hız), |v| (hız büyüklüğü), aₘ (merkezcil ivme), Fₘ (merkezcil kuvvet), Ek (kinetik enerji)
- **Değişen Büyüklükler**: Hız vektörü yönü, konum vektörü
- **Sıfır Olan Büyüklükler**: α (açısal ivme), aₜ (teğetsel ivme)
- **Periyot ve Frekans**: Sabit - her tur aynı sürede tamamlanır

**[CODEBLOCK: latex, title: Düzgün Çembersel Hareket Formülleri]**
```
Düzgün Çembersel Hareket:

ŞARTLAR:
ω = sabit  (açısal hız değişmez)
α = 0      (açısal ivme sıfır)
aₜ = 0     (teğetsel ivme sıfır)

SABİT BÜYÜKLÜKLER:
|v| = rω = sabit           (hız büyüklüğü)
aₘ = v²/r = rω² = sabit    (merkezcil ivme)
Fₘ = mv²/r = sabit         (merkezcil kuvvet)
Ek = ½mv² = sabit          (kinetik enerji)

PERİYOT VE FREKANS:
T = 2π/ω = sabit
f = ω/(2π) = sabit
```

## Düzgün vs Değişen Çembersel Hareket

Düzgün çembersel hareketi daha iyi anlamak için, değişen çembersel hareketle karşılaştıralım:

**[COMPARISONTABLE: Hareket Türleri Karşılaştırması]**

| Özellik | Düzgün Çembersel | Düzgün Değişen Çembersel |
|---------|------------------|-------------------------|
| **Açısal hız (ω)** | Sabit | Değişir (artar veya azalır) |
| **Açısal ivme (α)** | Sıfır | Sabit (sıfırdan farklı) |
| **Hız büyüklüğü** | Sabit | Değişir |
| **Hız yönü** | Değişir | Değişir |
| **Teğetsel ivme (aₜ)** | Yok (sıfır) | Var (aₜ = rα) |
| **Merkezcil ivme (aₘ)** | Var (sabit) | Var (değişir) |
| **Net ivme** | aₘ (merkeze doğru) | √(aₜ² + aₘ²) |
| **Kinetik enerji** | Sabit | Değişir |
| **Örnek** | Saat ibresi, CD player | Hızlanan araba motoru |

> **[CALLOUT:tip|Hatırlama Kuralı]**
> **DÜZGÜN = HIZLANMA YOK**
> - Düzgün çembersel harekette cisim hızlanmaz ve yavaşlamaz
> - Sadece yön değişir, büyüklük sabit kalır
> - Teğetsel ivme sıfırdır, sadece merkezcil ivme vardır
>
> Benzetme: Arabada sabit hızla (100 km/h) virajı dönmek → Düzgün çembersel hareket

## Hız ve İvme Vektörlerinin Analizi

Düzgün çembersel harekette vektörlerin davranışı çok önemlidir. İşte detaylı analiz:

**[STEPGUIDE: Vektör Analizi Adımları]**

**Adım 1: Hız Vektörü (v)**
- **Büyüklük:** |v| = rω = sabit (değişmez)
- **Yön:** Her an yörüngeye teğet (değişir)
- **Rotasyon:** Sürekli döner, büyüklüğü aynı kalır
- **Görsel:** Çember üzerinde dönen ok, uzunluğu sabit

**Adım 2: Merkezcil İvme Vektörü (aₘ)**
- **Büyüklük:** |aₘ| = v²/r = rω² = sabit (değişmez)
- **Yön:** Her an merkeze doğru (hıza dik)
- **Özellik:** Hız vektörü ile 90° açı yapar
- **Görsel:** Cisimden merkeze işaret eden ok

**Adım 3: Vektörlerin Döngüsü**
- t = 0 anında: v → sağa, aₘ → merkeze
- t = T/4 anında: v → yukarı, aₘ → merkeze
- t = T/2 anında: v → sola, aₘ → merkeze
- t = 3T/4 anında: v → aşağı, aₘ → merkeze

**Adım 4: Teğetsel İvme Yok**
- Teğetsel yönde (hız yönünde) ivme sıfırdır
- Bu yüzden hızın büyüklüğü değişmez
- Eğer aₜ olsaydı, hız artardı veya azalırdı

**2D Animasyon Talebi:**

**[FIGURE: 2D Animation - Vektör Hareketi]**

**Animasyon Gereksinimleri:**

**Sahne:**
- Çember yörüngesi (siyah çizgi, r = 100 px)
- Merkez noktası (kırmızı nokta)
- Dönen cisim (mavi daire, 10 px)

**Vektörler (Framer Motion ile):**
1. **Hız Vektörü (v):** Yeşil ok
   - Başlangıç: Cismin merkezi
   - Yön: Teğet yönde (cisimle birlikte döner)
   - Uzunluk: 60 px (sabit)
   - Animasyon: rotate() ile cisimle senkron döner

2. **Merkezcil İvme (aₘ):** Kırmızı kalın ok
   - Başlangıç: Cismin merkezi
   - Yön: Merkeze doğru (her zaman)
   - Uzunluk: 40 px (sabit)
   - Animasyon: rotate() ile cisimle senkron, ama merkeze işaret eder

3. **İz Efekti:** Hız vektörünün uç noktasının bıraktığı iz
   - Yeşil kesikli çizgi
   - Son 1 turda bırakılan iz gösterilir
   - Bu da bir çember oluşturur (pedagojik!)

**Timeline (10 saniye döngü):**
- 0-10sn: Cisim sabit açısal hızla tam tur atar
- Hız vektörü sürekli teğet yönde kalır
- İvme vektörü sürekli merkeze işaret eder
- Vektör uzunlukları HİÇ değişmez

**Kontroller:**
- Hız kaydırıcı: ω değiştir (0.5-3 rad/s)
- Vektörleri göster/gizle checkbox'ları
- İz efektini göster/gizle
- Yavaş çekim (0.5x) butonu

**Pedagojik Notlar (Animasyonun yanında):**
- "Yeşil ok sürekli döner ama uzunluğu değişmez → Hız büyüklüğü sabit"
- "Kırmızı ok her zaman merkeze işaret eder → Merkezcil ivme"
- "İki vektör birbirine diktir (90°) → v ⊥ aₘ"

## Enerji Korunumu

Düzgün çembersel harekette çok önemli bir özellik: **Kinetik enerji sabittir!**

**Neden?**
Kinetik enerji formülü: Ek = ½mv²

Düzgün çembersel harekette |v| = sabit olduğundan, Ek de sabittir.

> **[CALLOUT:info|Enerji ve Kuvvet]**
> Merkezcil kuvvet hıza dik yönde olduğu için **iş yapmaz** (W = F·d·cosθ, θ = 90° → cos90° = 0).
> İş yapılmadığı için enerji değişmez. Bu yüzden düzgün çembersel hareketi sürdürmek için enerji harcaması gerekmez (sürtünme yoksa).

**Fiziksel Sonuçlar:**
- Yörüngedeki uydu sürekli düşer ama hızı değişmez
- Saat ibresi enerji harcamadan döner (mekanik enerji korunur)
- İdeal şartlarda sarkaç sonsuza kadar sallanır

**[CODEBLOCK: latex, title: Enerji Analizi]**
```
Düzgün Çembersel Harekette Enerji:

Kinetik Enerji:
Ek = ½mv² = ½m(rω)² = ½mr²ω² = sabit

Merkezcil Kuvvetin İşi:
W = F · d · cosθ
θ = 90° (F ⊥ v)
W = F · d · cos(90°) = 0

İş-Enerji Teoremi:
W_net = ΔEk
0 = ΔEk
ΔEk = 0  →  Ek = sabit
```

## Problem Örnekleri

**Örnek 1: Temel Düzgün Çembersel Hareket**

Bir cisim 5 m yarıçaplı çemberde düzgün çembersel hareket yapıyor. Periyodu 4 saniyedir. Hızının büyüklüğü ve merkezcil ivmesi nedir?

**Çözüm:**
Verilen: r = 5 m, T = 4 s
İstenen: v = ?, aₘ = ?

v = 2πr/T = (2π × 5) / 4 = 10π/4 = **2.5π ≈ 7.85 m/s**

aₘ = v²/r = (2.5π)² / 5 = 6.25π² / 5 ≈ 61.7 / 5 = **12.3 m/s²**

Alternatif: aₘ = 4π²r/T² = 4π² × 5 / 16 = 20π²/16 = **12.3 m/s²**

---

**Örnek 2: Enerji Hesabı**

0.8 kg kütleli bir cisim 6 m/s sabit hızla çembersel hareket yapıyor. Kinetik enerjisi ve 5 saniye sonraki kinetik enerjisi nedir?

**Çözüm:**
Ek = ½mv² = ½ × 0.8 × 6² = 0.4 × 36 = **14.4 J**

5 saniye sonra: Düzgün çembersel harekette hız sabittir, dolayısıyla:
Ek' = **14.4 J** (aynı!)

> **[CALLOUT:tip|Önemli Nokta]**
> Düzgün çembersel harekette kinetik enerji zamana bağlı değildir. İster 5 saniye sonra ister 5 dakika sonra olsun, enerji aynı kalır (sürtünme yoksa).

---

**Örnek 3: Açısal Büyüklüklerden Hesaplama**

Bir disk 120 rpm (devir/dakika) sabit hızla dönüyor. Merkezden 20 cm uzaklıktaki bir noktanın doğrusal hızı ve merkezcil ivmesi nedir?

**Çözüm:**
Önce açısal hızı rad/s'ye çevirelim:
ω = 120 rpm = 120/60 rev/s = 2 rev/s = 2 × 2π rad/s = **4π rad/s**

v = rω = 0.2 × 4π = **0.8π ≈ 2.51 m/s**

aₘ = rω² = 0.2 × (4π)² = 0.2 × 16π² ≈ 0.2 × 157.9 = **31.6 m/s²**

---

**Örnek 4: Karşılaştırma**

Aynı çemberde (r = 10 m) iki cisim düzgün çembersel hareket yapıyor:
- Cisim A: T = 5 s
- Cisim B: T = 10 s

Hızlarını ve merkezcil ivmelerini karşılaştırın.

**Çözüm:**
vₐ = 2πr/Tₐ = 2π×10/5 = 4π m/s
vᵦ = 2πr/Tᵦ = 2π×10/10 = 2π m/s
**vₐ = 2vᵦ** (A cismi 2 kat hızlı)

aₘₐ = vₐ²/r = (4π)²/10 = 16π²/10 m/s²
aₘᵦ = vᵦ²/r = (2π)²/10 = 4π²/10 m/s²
**aₘₐ = 4aₘᵦ** (A cismi 4 kat fazla ivme)

**Sonuç:** Periyot yarıya inerse hız 2 kat, ivme 4 kat artar.

---

**Örnek 5: Gerçek Hayat - Dünya'nın Dönüşü**

Dünya ekvatorunda bir nokta (r ≈ 6400 km) yaklaşık 24 saatte bir tur atar (düzgün çembersel hareket). Bu noktanın doğrusal hızı ve merkezcil ivmesi nedir?

**Çözüm:**
r = 6400 km = 6.4 × 10⁶ m
T = 24 saat = 24 × 3600 = 86400 s

v = 2πr/T = (2π × 6.4 × 10⁶) / 86400
v ≈ (40.2 × 10⁶) / 86400 ≈ **465 m/s** (yaklaşık 1674 km/h!)

aₘ = v²/r = (465)² / (6.4 × 10⁶) ≈ 216225 / (6.4 × 10⁶) ≈ **0.034 m/s²**

Bu çok küçük bir ivme (yerçekiminin ~1/300'ü) - bu yüzden Dünya'nın dönüşünü hissetmeyiz.

## Özel Durumlar

**[STEPGUIDE: Düzgün Çembersel Hareket Analiz Adımları]**

**Problem verildiğinde:**

**Adım 1:** Hareket düzgün mü kontrol edin
- "Sabit hız", "düzgün", "α = 0" gibi ifadeler → Düzgün hareket

**Adım 2:** Hangi formülleri kullanacağınızı belirleyin
- Periyot veya frekans verilmişse: v = 2πr/T veya v = 2πrf
- Açısal hız verilmişse: v = rω, aₘ = rω²
- Doğrusal hız verilmişse: aₘ = v²/r

**Adım 3:** Düzgün harekette sıfır olanları hatırlayın
- α = 0 (açısal ivme)
- aₜ = 0 (teğetsel ivme)
- ΔEk = 0 (enerji değişimi)
- W = 0 (merkezcil kuvvetin işi)

**Adım 4:** Sabit olanları vurgulayın
- ω, |v|, aₘ, Fₘ, Ek → Hepsi sabit

> **[CALLOUT:warning|Dikkat!]**
> Düzgün çembersel harekette "ivme yok" demeyin! Merkezcil ivme vardır ve sabittir. "Teğetsel ivme yok" demek doğrudur.

## Özet

**[KEYCONCEPTS: Öğrendikleriniz]**
- **Düzgün çembersel hareket**: ω = sabit, α = 0, |v| = sabit
- **Sabit büyüklükler**: Açısal hız, hız büyüklüğü, merkezcil ivme, kinetik enerji
- **Değişen yön**: Hız vektörü sürekli döner ama uzunluğu sabit
- **Sadece merkezcil ivme**: Teğetsel ivme sıfır, açısal ivme sıfır
- **Enerji korunur**: Merkezcil kuvvet iş yapmaz (v ⊥ Fₘ)
- **Örnekler**: Saat ibresi, CD, yörüngedeki uydu, Dünya'nın dönüşü

> **[CALLOUT:success|Tebrikler!]**
> Düzgün çembersel hareketi başarıyla tamamladınız! Artık hızlanan ve yavaşlayan çembersel hareketleri incelemeye hazırsınız. Bir sonraki sayfada görüşmek üzere!

**Sonraki Sayfa:** Düzgün Değişen Çembersel Hareket - Açısal ivme nedir?
