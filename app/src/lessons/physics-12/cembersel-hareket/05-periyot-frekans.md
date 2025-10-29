---
slug: "periyot-frekans"
title: "Periyot (T) ve Frekans (f)"
order: 5
type: "text"
estimatedMinutes: 12
description: "Periyot ve frekans kavramları, birbirleriyle ve açısal hız ile ilişkileri, kapsamlı problem örnekleri"
section: "physics-12"
---

# Periyot (T) ve Frekans (f)

Bir Dünya'nın Güneş etrafında tam bir tur atması 1 yıl sürer. Bir saat akrebi 12 saatte bir tam tur atar. Bir vantilatör saniyede 10 tur yapabilir. Tüm bu ifadelerde ortak olan kavram **periyot** ve **frekans**tır.

Çembersel harekette periyot ve frekans, hareketin ne kadar hızlı tekrarlandığını söyleyen temel kavramlardır. Bu sayfada, bu iki önemli büyüklüğü, birbirleriyle ve daha önce öğrendiğimiz açısal hız kavramıyla ilişkilerini detaylıca öğreneceğiz.

> **[CALLOUT:info|Bu Sayfada Öğrenecekleriniz]**
> - Periyot (T) nedir ve nasıl ölçülür?
> - Frekans (f) nedir ve birim nedir?
> - Periyot ile frekans arasındaki ilişki: f = 1/T
> - Açısal hız ile periyot ve frekans ilişkileri: ω = 2π/T = 2πf
> - Doğrusal hız ile periyot ve frekans ilişkileri: v = 2πr/T = 2πrf
> - RPM (devir/dakika) ve diğer birimler arası dönüşümler

## Periyot (T)

**Periyot**, çembersel hareket yapan bir cismin **bir tam turunu tamamlaması için geçen süredir**.

**[CODEBLOCK: latex, title: Periyot Tanımı]**
```
T = Toplam Zaman / Tur Sayısı

T: Periyot (saniye, s)
```

**[KEYCONCEPTS: Periyot Temelleri]**
- **Sembol:** T (Period)
- **SI Birimi:** saniye (s)
- **Diğer Birimler:** dakika (dk), saat (h), gün, yıl
- **Fiziksel Anlamı:** Bir tam dönüş süresi
- **Özellikleri:** Her zaman pozitiftir, sıfır olamaz

**Günlük Hayat Örnekleri:**

**[COMPARISONTABLE: Farklı Nesnelerin Periyotları]**

| Nesne | Periyot (T) | Açıklama |
|-------|-------------|----------|
| **Dünya (Güneş etrafında)** | 365.25 gün ≈ 3.16×10⁷ s | 1 yıl |
| **Ay (Dünya etrafında)** | 27.3 gün ≈ 2.36×10⁶ s | 1 ay |
| **Dünya (kendi ekseni)** | 24 saat = 86400 s | 1 gün |
| **Saat Akrebi** | 12 saat = 43200 s | Yarım gün |
| **Saat Yelkovanı** | 60 dakika = 3600 s | 1 saat |
| **Saat Saniyesi** | 60 saniye | 1 dakika |
| **Vantilatör (yavaş)** | 0.1 s | 10 tur/s |
| **CD (200 rpm)** | 0.3 s | Dakikada 200 tur |

> **[CALLOUT:tip|Periyot Nasıl Ölçülür?]**
> **Pratik Yöntem:**
> 1. Kronometre başlatın
> 2. Birden fazla tam tur sayın (örn: 10 tur)
> 3. Toplam süreyi tur sayısına bölün
>
> **Örnek:** 10 tur için 5 saniye geçtiyse → T = 5 s / 10 tur = 0.5 s/tur

## Frekans (f)

**Frekans**, birim zamanda (genellikle 1 saniyede) yapılan **tur sayısıdır**.

**[CODEBLOCK: latex, title: Frekans Tanımı]**
```
f = Tur Sayısı / Toplam Zaman

f: Frekans (Hz veya 1/s)
```

**[KEYCONCEPTS: Frekans Temelleri]**
- **Sembol:** f (frequency)
- **SI Birimi:** Hz (Hertz) = 1/s = s⁻¹
- **Diğer Birimler:** rpm (devir/dakika), tur/s
- **Fiziksel Anlamı:** Birim zamandaki dönüş sayısı
- **Özellikleri:** Her zaman pozitiftir, büyük f = hızlı dönüş

**Birim Notu:**
- **1 Hz = 1 tur/saniye = 1 devir/s**
- **60 Hz = 60 tur/s = 3600 tur/dk = 3600 rpm**

## Periyot ve Frekans Arasındaki İlişki

Periyot ve frekans **birbirinin tersidir**. Bu mantıklıdır:
- Periyot büyükse (bir tur uzun sürüyorsa) → frekans küçüktür (az sayıda tur)
- Periyot küçükse (bir tur hızlıca bitiyor) → frekans büyüktür (çok sayıda tur)

**[CODEBLOCK: latex, title: Periyot-Frekans İlişkisi, vurgula: 1-2]**
```
f = 1 / T
T = 1 / f

f: Frekans (Hz)
T: Periyot (s)
```

**Matematiksel Kanıt:**

Eğer T saniyede 1 tur atılıyorsa, 1 saniyede kaç tur atılır?
→ 1/T tur atılır → Bu da frekansın tanımıdır!

**Örnek:**
- T = 2 s ise → f = 1/2 = 0.5 Hz (yarım tur/saniye)
- T = 0.1 s ise → f = 1/0.1 = 10 Hz (10 tur/saniye)

> **[CALLOUT:tip|Hızlı Çözüm İpucu]**
> Periyot ve frekans problemlerinde:
> - **T verilmişse, f = 1/T** yapın
> - **f verilmişse, T = 1/f** yapın
> - Her zaman birim kontrolü yapın!

## Açısal Hız ile Periyot ve Frekans İlişkisi

Bir tam tur için:
- **Açısal yer değiştirme:** Δθ = 2π rad
- **Geçen süre:** Δt = T (periyot)

Açısal hız tanımından:

**[CODEBLOCK: latex, title: Açısal Hız - Periyot İlişkisi]**
```
ω = Δθ / Δt = 2π / T

ω: Açısal hız (rad/s)
T: Periyot (s)
```

Frekans cinsinden ise (T = 1/f kullanarak):

**[CODEBLOCK: latex, title: Açısal Hız - Frekans İlişkisi]**
```
ω = 2πf

ω: Açısal hız (rad/s)
f: Frekans (Hz)
```

**[KEYCONCEPTS: Açısal Hız İlişkileri]**
- **Periyot ile:** ω = 2π/T
- **Frekans ile:** ω = 2πf
- **Ters ilişkiler:** T = 2π/ω, f = ω/(2π)

## Doğrusal Hız ile Periyot ve Frekans İlişkisi

Bir tam turda alınan yol = Çevre = 2πr
Bu yol, T sürede alındığına göre:

**[CODEBLOCK: latex, title: Doğrusal Hız - Periyot İlişkisi]**
```
v = Çevre / T = 2πr / T

v: Doğrusal hız (m/s)
r: Yarıçap (m)
T: Periyot (s)
```

Frekans cinsinden:

**[CODEBLOCK: latex, title: Doğrusal Hız - Frekans İlişkisi]**
```
v = 2πrf

v: Doğrusal hız (m/s)
r: Yarıçap (m)
f: Frekans (Hz)
```

**Alternatif türetme:** v = rω ve ω = 2πf kullanarak:
v = r(2πf) = 2πrf ✓

## Tüm Formüllerin Özet Tablosu

**[KEYCONCEPTS: Periyot-Frekans-Hız İlişkileri - Tam Liste]**
- **Temel İlişki:** f = 1/T, T = 1/f
- **Açısal Hız:** ω = 2π/T = 2πf
- **Ters İlişkiler:** T = 2π/ω, f = ω/(2π)
- **Doğrusal Hız (periyot):** v = 2πr/T
- **Doğrusal Hız (frekans):** v = 2πrf
- **Doğrusal Hız (açısal):** v = rω
- **Çoklu Formül:** v = rω = r(2πf) = 2πr/T

**[FIGURE: /images/period-frequency-relationships.png]**
Alt: Periyot, frekans, açısal hız ve doğrusal hız arasındaki tüm ilişkiler
Caption: Şekil 4: Çembersel hareketteki tüm büyüklükler arasındaki ilişkiler

## Problem Örnekleri - Periyot ve Frekans

### ÖRNEK 1: Periyot ↔ Frekans Dönüşümü

**Soru:**
a) Bir çarkın periyodu 0.4 saniyedir. Frekansı kaç Hz'dir?
b) Bir motorun frekansı 50 Hz'dir. Periyodu kaç saniyedir?

**Çözüm:**

**a) T → f dönüşümü:**
T = 0.4 s
f = 1/T = 1/0.4 = 2.5 Hz

**b) f → T dönüşümü:**
f = 50 Hz
T = 1/f = 1/50 = 0.02 s = 20 ms (milisaniye)

**Cevaplar:**
a) 2.5 Hz
b) 0.02 s = 20 ms

---

### ÖRNEK 2: Periyottan Açısal Hız Hesabı

**Soru:**
Bir dönen diskın periyodu 0.5 saniyedir. Açısal hızı kaç rad/s'dir?

**[STEPGUIDE: Periyot → Açısal Hız]**

**Adım 1: Verilenleri Yazın**
- T = 0.5 s
- İstenen: ω = ?

**Adım 2: Formülü Seçin**
ω = 2π/T

**Adım 3: Hesaplayın**
ω = 2π / 0.5 = 4π rad/s ≈ 12.57 rad/s

**Adım 4: Kontrol (Frekans Yoluyla)**
f = 1/T = 1/0.5 = 2 Hz
ω = 2πf = 2π × 2 = 4π rad/s ✓

**Cevap:** ω = 4π rad/s ≈ 12.57 rad/s

---

### ÖRNEK 3: Frekansdan Doğrusal Hız Hesabı

**Soru:**
Yarıçapı 30 cm olan bir disk, 5 Hz frekansla dönüyor. Diskin kenarındaki bir noktanın doğrusal hızı nedir?

**Çözüm:**

Verilen:
- r = 30 cm = 0.3 m
- f = 5 Hz
- İstenen: v = ?

Formül: v = 2πrf

v = 2π × 0.3 m × 5 Hz = 3π m/s ≈ 9.42 m/s

**Alternatif çözüm (ω üzerinden):**
ω = 2πf = 2π × 5 = 10π rad/s
v = rω = 0.3 × 10π = 3π m/s ✓

**Cevap:** v = 3π m/s ≈ 9.42 m/s

---

### ÖRNEK 4: Günlük Hayat - Dünya'nın Dönüşü

**Soru:**
Dünya kendi ekseni etrafında 24 saatte bir tam tur atar.
a) Dünya'nın dönüş frekansı kaç Hz'dir?
b) Açısal hızı kaç rad/s'dir?
c) Ekvatorda (yarıçap ≈ 6400 km) bir noktanın doğrusal hızı nedir?

**[STEPGUIDE: Dünya Dönüşü Problemi]**

**Adım 1: Periyodu SI Birimine Çevirin**
T = 24 saat = 24 × 3600 s = 86400 s

**Adım 2: Frekansı Hesaplayın**
f = 1/T = 1/86400 ≈ 1.157 × 10⁻⁵ Hz

**Adım 3: Açısal Hızı Hesaplayın**
ω = 2π/T = 2π/86400 ≈ 7.27 × 10⁻⁵ rad/s

**Adım 4: Doğrusal Hızı Hesaplayın**
r = 6400 km = 6.4 × 10⁶ m
v = rω = 6.4 × 10⁶ m × 7.27 × 10⁻⁵ rad/s ≈ 465 m/s

Veya: v = 2πr/T = (2π × 6.4 × 10⁶) / 86400 ≈ 465 m/s

**Cevaplar:**
a) f ≈ 1.157 × 10⁻⁵ Hz (yaklaşık 1 dönüş/gün)
b) ω ≈ 7.27 × 10⁻⁵ rad/s
c) v ≈ 465 m/s ≈ 1674 km/h (Ekvatorda bir nokta bu hızla hareket ediyor!)

> **[CALLOUT:tip|İlginç Gerçek]**
> Ekvator'da duran bir insan, Dünya'nın dönüşü nedeniyle saniyede yaklaşık 465 metre hızla hareket ediyor! Bu, ses hızının yaklaşık %38'idir. Ancak biz bunu hissetmeyiz çünkü atmosfer de bizimle birlikte dönüyor.

---

### ÖRNEK 5: Çamaşır Makinesi (RPM Dönüşümü)

**Soru:**
Bir çamaşır makinesinin tamburunun sıkma devrinde 1200 rpm (devir/dakika) hızla döndüğü yazıyor.
a) Frekansı kaç Hz'dir?
b) Periyodu kaç saniyedir?
c) Açısal hızı kaç rad/s'dir?
d) Tambur çapı 50 cm ise, kenar noktasının doğrusal hızı nedir?

**Çözüm:**

**a) RPM → Hz:**
1200 devir/dakika = 1200 devir / 60 saniye = 20 devir/saniye = 20 Hz

**b) Periyot:**
T = 1/f = 1/20 = 0.05 s = 50 ms
(Bir tam tur sadece 0.05 saniye sürüyor!)

**c) Açısal Hız:**
ω = 2πf = 2π × 20 = 40π rad/s ≈ 125.66 rad/s

Veya direkt RPM'den:
ω = 1200 × (2π/60) = 1200 × (π/30) = 40π rad/s ✓

**d) Doğrusal Hız:**
r = 50 cm / 2 = 25 cm = 0.25 m (yarıçap!)
v = rω = 0.25 m × 40π rad/s = 10π m/s ≈ 31.42 m/s

Veya:
v = 2πrf = 2π × 0.25 × 20 = 10π m/s ✓

**Cevaplar:**
a) 20 Hz
b) 0.05 s = 50 ms
c) 40π rad/s ≈ 125.66 rad/s
d) 10π m/s ≈ 31.42 m/s (≈ 113 km/h, çok hızlı!)

> **[CALLOUT:warning|RPM Dönüşümü]**
> **RPM → Hz:** Divide by 60
> f(Hz) = RPM / 60
>
> **RPM → rad/s:** Çarp (π/30)
> ω(rad/s) = RPM × (π/30)
>
> **Ezber:** 1 rpm = π/30 rad/s ≈ 0.1047 rad/s

---

### ÖRNEK 6: Karmaşık Çoklu Adımlı Problem

**Soru:**
Bir bisikletin arka tekerleği, bisiklet 5 m/s hızla giderken 600 devir/dakika (rpm) hızla dönüyor.
a) Tekerleğin frekansı kaç Hz'dir?
b) Periyodu kaç saniyedir?
c) Açısal hızı kaç rad/s'dir?
d) Tekerleğin yarıçapı kaç metredir?
e) Bisiklet 10 saniye bu hızla giderse, tekerlek kaç tam tur atar?
f) Bu sürede bisikletin aldığı yol kaç metredir?

**Çözüm:**

**a) RPM → Hz:**
f = 600 rpm / 60 = 10 Hz

**b) Periyot:**
T = 1/f = 1/10 = 0.1 s

**c) Açısal Hız:**
ω = 2πf = 2π × 10 = 20π rad/s ≈ 62.83 rad/s

**d) Yarıçap (v = rω'den):**
v = rω → r = v/ω = 5 m/s / (20π rad/s) = 5/(20π) = 1/(4π) m ≈ 0.0796 m ≈ 8 cm

**e) 10 Saniyede Tur Sayısı:**
Tur sayısı = f × t = 10 Hz × 10 s = 100 tur

Veya: Açısal yer değiştirme = ωt = 20π × 10 = 200π rad
Tur sayısı = 200π / (2π) = 100 tur ✓

**f) Alınan Yol:**
s = v × t = 5 m/s × 10 s = 50 m

Veya: Tur sayısı × Çevre = 100 × (2πr) = 100 × (2π × 1/(4π)) = 100 × 0.5 = 50 m ✓

**Cevaplar:**
a) 10 Hz
b) 0.1 s
c) 20π rad/s ≈ 62.83 rad/s
d) ≈ 0.08 m = 8 cm
e) 100 tur
f) 50 m

**Yorum:** Bu problem, tüm formüllerin birbirine nasıl bağlı olduğunu gösteriyor. Aynı sonuca farklı yollardan ulaşabiliriz!

## Birim Dönüşüm Tablosu

**[COMPARISONTABLE: Frekans ve Açısal Hız Birimleri]**

| Birim | Semboli | SI Karşılığı | Açıklama |
|-------|---------|--------------|----------|
| **Hertz** | Hz | 1/s | Saniyedeki tur sayısı |
| **rpm** | devir/dk | 1/60 Hz | Dakikadaki tur sayısı |
| **rad/s** | rad/s | - | Açısal hız SI birimi |
| **derece/s** | °/s | (π/180) rad/s | Açısal hız (derece) |

**Hızlı Dönüşüm Formülleri:**

**[KEYCONCEPTS: Birim Dönüşümleri]**
- **rpm → Hz:** f(Hz) = rpm / 60
- **Hz → rpm:** rpm = f(Hz) × 60
- **rpm → rad/s:** ω(rad/s) = rpm × (π/30) ≈ rpm × 0.1047
- **rad/s → rpm:** rpm = ω(rad/s) × (30/π) ≈ ω × 9.549
- **Hz → rad/s:** ω(rad/s) = 2πf
- **rad/s → Hz:** f(Hz) = ω / (2π)

## Problem Çözme Stratejisi

**[STEPGUIDE: Periyot-Frekans Problemlerinde Genel Yaklaşım]**

**Adım 1: Verilenleri Tanımlayın**
Hangi büyüklükler verilmiş? (T, f, ω, v, r, rpm?)

**Adım 2: Birimleri Standartlaştırın**
- T → saniye (s)
- f → Hz
- ω → rad/s
- v → m/s
- r → metre (m)

**Adım 3: İlişkileri Kullanın**
Verilen ve istenen arasındaki bağlantıyı bulun:
- f ↔ T: f = 1/T
- ω ↔ T: ω = 2π/T
- ω ↔ f: ω = 2πf
- v ↔ r,ω: v = rω
- v ↔ r,f: v = 2πrf

**Adım 4: Hesaplayın**
Formülü uygulayın, birim kontrolü yapın.

**Adım 5: Sonucu Yorumlayın**
Mantık kontrolü: Sonuç gerçekçi mi?

> **[CALLOUT:tip|Hangi Formülü Kullanmalı?]**
> **Durum 1:** T verilmiş, f isteniyor → f = 1/T
>
> **Durum 2:** f verilmiş, ω isteniyor → ω = 2πf
>
> **Durum 3:** T verilmiş, ω isteniyor → ω = 2π/T
>
> **Durum 4:** ω verilmiş, v isteniyor → v = rω (r gerekli!)
>
> **Durum 5:** f ve r verilmiş, v isteniyor → v = 2πrf

## Formül Özet Şeması

**[KEYCONCEPTS: Tüm İlişkiler - Tek Bakışta]**

```
Periyot (T) ←→ Frekans (f)
    ↓ 2π/T         ↓ 2πf
Açısal Hız (ω) ←→ (rω) → Doğrusal Hız (v)
    ↓ ×r                      ↑ 2πr/T veya 2πrf
Teğetsel Hız
```

**Merkezi Formüller:**
1. f = 1/T
2. ω = 2πf = 2π/T
3. v = rω = 2πrf = 2πr/T

## Sık Yapılan Hatalar

> **[CALLOUT:warning|Sık Yapılan Hatalar]**
> 1. **Çap-Yarıçap Karışıklığı:** Çap verildiğinde yarıçapa (r = d/2) çevirmeyi unutmak
> 2. **Birim Dönüşümü:** RPM'i direkt Hz gibi kullanmak (60'a bölmeyi unutmak)
> 3. **Zaman Birimi:** Periyot dakika veya saat cinsindeyse saniyeye çevirmeden kullanmak
> 4. **Formül Seçimi:** v = 2πrf formülünde r'yi unutmak
> 5. **ω Birimi:** Açısal hız derece/s cinsindeyse rad/s'ye çevirmeden kullanmak

---

**📌 Sayfa Özeti:**
- Periyot (T), bir tam turunu tamamlama süresidir (s)
- Frekans (f), birim zamandaki tur sayısıdır (Hz)
- Temel ilişki: f = 1/T
- Açısal hız ile: ω = 2π/T = 2πf
- Doğrusal hız ile: v = 2πr/T = 2πrf = rω
- RPM dönüşümü: f(Hz) = rpm/60, ω(rad/s) = rpm × (π/30)
- Tüm formüller birbiriyle tutarlıdır, farklı yollardan aynı sonuca ulaşılabilir

**Batch 1 Tamamlandı!** 🎉

Sonraki batch'lerde merkezcil ivme, merkezcil kuvvet, düzgün ve düzgün değişen çembersel hareket konularını işleyeceğiz.

---

**Sıradaki Sayfa (Batch 2):** Merkezcil İvme (aₘ) ve Merkezcil Kuvvet (Fₘ)
