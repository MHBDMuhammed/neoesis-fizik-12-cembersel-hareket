---
slug: "acisal-hiz"
title: "Açısal Hız (ω - Omega)"
order: 3
type: "text"
estimatedMinutes: 12
description: "Açısal hızın tanımı, ortalama ve anlık açısal hız, doğrusal hız ile ilişkisi ve problem örnekleri"
section: "physics-12"
---

# Açısal Hız (ω - Omega)

Doğrusal harekette **hız**, konumun zamana göre değişim hızıydı. Çembersel harekette ise **açısal hız**, açısal konumun zamana göre değişim hızıdır. Açısal hız, bir cismin ne kadar hızlı döndüğünü söyler.

Bir vantilatör yavaş mı, yoksa hızlı mı dönüyor? Bir arabanın tekerleği saniyede kaç tur atıyor? Dünya kendi ekseni etrafında ne kadar hızla dönüyor? Tüm bu soruların cevabı **açısal hız** kavramında saklıdır.

Bu sayfada, açısal hızı detaylıca inceleyecek, doğrusal hız ile ilişkisini kuracak ve çok sayıda problem çözeceğiz.

> **[CALLOUT:info|Bu Sayfada Öğrenecekleriniz]**
> - Açısal hız nedir ve nasıl tanımlanır?
> - Ortalama açısal hız vs anlık açısal hız
> - Doğrusal hız (v) ile açısal hız (ω) arasındaki ilişki: v = rω
> - RPM (devir/dakika) ve rad/s arasındaki dönüşümler
> - Farklı yarıçaplardaki noktaların doğrusal hızları nasıl farklılaşır?

## Açısal Hızın Tanımı

**Açısal hız (ω)**, açısal yer değiştirmenin zamana oranıdır. Yunanca omega (ω) harfi ile gösterilir.

**[CODEBLOCK: latex, title: Açısal Hız Tanımı]**
```
ω = Δθ / Δt

ω: Açısal hız (rad/s)
Δθ: Açısal yer değiştirme (rad)
Δt: Geçen zaman (s)
```

**[KEYCONCEPTS: Açısal Hız Temelleri]**
- **Sembol:** ω (Yunanca omega)
- **SI Birimi:** rad/s (radyan/saniye)
- **Diğer Birimler:** devir/dk (rpm), derece/s
- **Vektörel Büyüklük:** Yönü vardır (+ veya −)
- **Sağ El Kuralı:** Dönüş yönüne göre vektör yönü belirlenir

### Ortalama Açısal Hız vs Anlık Açısal Hız

Doğrusal hareketle benzer şekilde, iki tür açısal hız vardır:

**1. Ortalama Açısal Hız (ωₒᵣₜ):**

Belirli bir zaman aralığındaki ortalama dönme hızıdır.

**[CODEBLOCK: latex, title: Ortalama Açısal Hız]**
```
ωₒᵣₜ = Δθ / Δt = (θ₂ - θ₁) / (t₂ - t₁)
```

**2. Anlık Açısal Hız (ω):**

Belirli bir andaki dönme hızıdır. Calculus ile:

**[CODEBLOCK: latex, title: Anlık Açısal Hız (Calculus)]**
```
ω = dθ / dt

(Zaman aralığı sıfıra yaklaştığında)
```

Bu derste çoğunlukla **sabit açısal hızlı** çembersel hareketler ele alacağız, bu durumda ortalama ve anlık açısal hız eşit olur.

> **[CALLOUT:tip|Pozitif vs Negatif Açısal Hız]**
> - **ω > 0 (Pozitif):** Saat yönünün tersi dönüş
> - **ω < 0 (Negatif):** Saat yönü dönüş
> - **ω = 0:** Dönmüyor (durağan)

## Doğrusal Hız ile Açısal Hız İlişkisi

Çembersel hareket yapan bir cismin iki türlü hızı vardır:
1. **Açısal hız (ω):** Ne kadar hızlı **döndüğü** (rad/s)
2. **Doğrusal hız (v):** Ne kadar hızlı **hareket ettiği** (m/s)

Bu iki hız arasında çok önemli bir ilişki vardır:

**[CODEBLOCK: latex, title: Temel İlişki - Doğrusal ve Açısal Hız, vurgula: 1]**
```
v = rω

v: Doğrusal hız (m/s)
r: Yarıçap (m)
ω: Açısal hız (rad/s)
```

### Formül Türetmesi

Bu formülü, yay uzunluğu formülünden türetebiliriz:

**[STEPGUIDE: v = rω Formülünün Türetilmesi]**

**Adım 1: Yay Uzunluğu Formülünü Hatırlayın**
Önceki sayfadan: s = rθ

**Adım 2: Her İki Tarafı Zamana Bölün**
s/Δt = (rθ)/Δt = r(θ/Δt)

**Adım 3: Tanımları Uygulayın**
- Sol taraf: s/Δt = v (doğrusal hız)
- Sağ taraf: θ/Δt = ω (açısal hız)

**Adım 4: Sonuç**
v = rω ✓

> **[CALLOUT:warning|ÖNEMLİ: Birim Kontrolü]**
> Bu formülde ω **mutlaka rad/s** cinsinden olmalıdır! Eğer açısal hız devir/dk (rpm) veya derece/s cinsindeyse, önce rad/s'ye çevirin.

### Farklı Yarıçaplarda Doğrusal Hız

v = rω formülünden çok önemli bir sonuç çıkar:

**Aynı açısal hızla dönen bir cismin farklı noktalarındaki doğrusal hızlar, yarıçapla doğru orantılıdır.**

**[COMPARISONTABLE: Farklı Yarıçaplarda Hız Karşılaştırması]**

| Nokta | Yarıçap | Açısal Hız | Doğrusal Hız |
|-------|---------|------------|--------------|
| Merkez | r = 0 | ω | v = 0 |
| İç nokta | r = R/2 | ω | v = (R/2)ω |
| Dış nokta | r = R | ω | v = Rω |

**Sonuç:** Dış noktalar daha hızlı hareket eder!

**Günlük Hayat Örneği:**
Bir karıncayı dönen bir plaklara düşünün. Plak dönerken:
- Merkezde olan karınca neredeyse hareket etmez (v ≈ 0)
- Kenarda olan karınca çok hızlı hareket eder (v = Rω, maksimum)

**[FIGURE: /images/angular-vs-linear-velocity.png]**
Alt: Dönen disk üzerinde farklı yarıçaplardaki noktaların hızları
Caption: Şekil 3: Aynı açısal hızda (ω), dış noktaların doğrusal hızı (v) daha büyüktür

## Problem Örnekleri - Açısal Hız

### ÖRNEK 1: Basit Açısal Hız Hesabı

**Soru:** Bir cisim 4 saniyede 8π radyan açısal yer değiştirme yapıyor. Açısal hızı nedir?

**[STEPGUIDE: Basit Açısal Hız Problemi]**

**Adım 1: Verilenleri Yazın**
- Δθ = 8π rad
- Δt = 4 s
- İstenen: ω = ?

**Adım 2: Formülü Yazın**
ω = Δθ / Δt

**Adım 3: Değerleri Yerleştirin**
ω = 8π rad / 4 s = 2π rad/s ≈ 6.28 rad/s

**Adım 4: Yorumlayın**
Cisim saniyede 2π radyan (tam 1 tur) dönüyor.

**Cevap:** ω = 2π rad/s ≈ 6.28 rad/s

---

### ÖRNEK 2: Doğrusal Hız ↔ Açısal Hız Dönüşümü

**Soru:** Yarıçapı 0.5 m olan bir çark, 4 rad/s açısal hızla dönüyor. Çarkın kenarındaki bir noktanın doğrusal hızı nedir?

**Çözüm:**

Verilen:
- r = 0.5 m
- ω = 4 rad/s
- İstenen: v = ?

Formül: v = rω

v = 0.5 m × 4 rad/s = 2 m/s

**Cevap:** Çarkın kenarındaki noktanın doğrusal hızı 2 m/s'dir.

---

### ÖRNEK 3: Farklı Yarıçaplarda Doğrusal Hız

**Soru:** Yarıçapı 10 m olan bir dönme dolap, 0.2 rad/s açısal hızla dönüyor.
a) Kenar noktadaki bir yolcunun doğrusal hızı nedir?
b) Yarıçapın ortasında (r = 5 m) bir nokta olsaydı, doğrusal hızı ne olurdu?

**Çözüm:**

Verilen: ω = 0.2 rad/s

**a) Kenar noktası (r = 10 m):**
v = rω = 10 m × 0.2 rad/s = 2 m/s

**b) Orta nokta (r = 5 m):**
v = rω = 5 m × 0.2 rad/s = 1 m/s

**Yorum:** Kenar noktası, orta noktadan 2 kat daha hızlı hareket eder. Açısal hız aynı olsa da, yarıçap iki kat büyük olduğu için doğrusal hız da iki kat büyüktür.

**Cevap:**
a) 2 m/s
b) 1 m/s

> **[CALLOUT:tip|Önemli Nokta]**
> Aynı cismin farklı noktaları aynı açısal hıza sahiptir, ancak farklı doğrusal hızlara sahiptir!

---

### ÖRNEK 4: Günlük Hayat - Araba Lastiği

**Soru:** Bir arabanın tekerleği 60 km/saat hızla giderken, 50 cm çapındaki lastiğin açısal hızı kaç rad/s'dir?

**[STEPGUIDE: Gerçek Hayat Problemi - Araba Tekerleği]**

**Adım 1: Birimleri Standart Hale Getirin**
- v = 60 km/h → m/s'ye çevir
  - 60 km/h = 60 × (1000 m / 3600 s) = 16.67 m/s
- Çap = 50 cm → Yarıçap = 25 cm = 0.25 m

**Adım 2: Formülü Yazın**
v = rω  →  ω = v/r

**Adım 3: Hesaplayın**
ω = 16.67 m/s / 0.25 m = 66.68 rad/s

**Adım 4: Yorumlayın**
66.68 rad/s / (2π rad/tur) ≈ 10.6 tur/s ≈ 636 tur/dk

**Cevap:** Lastiğin açısal hızı yaklaşık 66.68 rad/s veya 636 rpm'dir.

---

### ÖRNEK 5: CD Okuyucu

**Soru:** Bir CD, 200 devir/dakika (rpm) hızla dönüyor. Yarıçapı 6 cm olan CD'nin kenarındaki bir noktanın doğrusal hızı nedir?

**Çözüm:**

**Adım 1: rpm'i rad/s'ye Çevirin**

1 devir = 2π rad
1 dakika = 60 s

ω = 200 devir/dk × (2π rad/devir) × (1 dk / 60 s)
ω = 200 × 2π / 60 rad/s
ω = 400π / 60 rad/s = 20π/3 rad/s ≈ 20.94 rad/s

**Adım 2: Doğrusal Hızı Hesaplayın**

r = 6 cm = 0.06 m

v = rω = 0.06 m × (20π/3) rad/s = 0.4π m/s ≈ 1.26 m/s

**Cevap:** CD'nin kenarındaki bir noktanın doğrusal hızı yaklaşık 1.26 m/s'dir.

> **[CALLOUT:tip|RPM ↔ rad/s Dönüşümü]**
> **RPM → rad/s:**
> ω(rad/s) = RPM × (2π/60) = RPM × (π/30)
>
> **rad/s → RPM:**
> RPM = ω(rad/s) × (60/2π) = ω(rad/s) × (30/π)
>
> **Hızlı formül:** RPM × 0.1047 ≈ rad/s

---

### ÖRNEK 6: Karmaşık Çoklu Adımlı Problem

**Soru:**
Bir bisiklet, 8 m/s hızla düz bir yolda gidiyor. Bisikletin arka tekerleğinin çapı 70 cm'dir.
a) Tekerleğin açısal hızı kaç rad/s'dir?
b) 10 saniye içinde tekerlek kaç tam tur atar?
c) Bu sürede tekerleğin açısal yer değiştirmesi kaç radyandır?

**Çözüm:**

**a) Açısal Hız:**

Yarıçap: r = 70 cm / 2 = 35 cm = 0.35 m
Doğrusal hız: v = 8 m/s

ω = v / r = 8 m/s / 0.35 m ≈ 22.86 rad/s

**b) Tur Sayısı:**

Yöntem 1: Açısal yer değiştirmeden
- 10 saniyede: Δθ = ω × Δt = 22.86 rad/s × 10 s = 228.6 rad
- Tur sayısı = 228.6 rad / (2π rad/tur) ≈ 36.4 tur

Yöntem 2: Doğrusal mesafeden
- 10 saniyede alınan yol: s = v × t = 8 m/s × 10 s = 80 m
- Tekerlek çevresi: C = 2πr = 2π × 0.35 m ≈ 2.2 m
- Tur sayısı = 80 m / 2.2 m ≈ 36.4 tur

**c) Açısal Yer Değiştirme:**

Δθ = ω × Δt = 22.86 rad/s × 10 s ≈ 228.6 rad

Veya: Δθ = 36.4 tur × 2π rad/tur ≈ 228.6 rad

**Cevaplar:**
a) ≈ 22.86 rad/s
b) ≈ 36.4 tur (yaklaşık 36 tam tur)
c) ≈ 228.6 rad

## Formül Özeti ve İlişkiler

**[KEYCONCEPTS: Açısal Hız - Formül Özeti]**
- **Açısal Hız Tanımı:** ω = Δθ / Δt
- **Doğrusal-Açısal İlişki:** v = rω
- **Ters İlişki:** ω = v / r
- **RPM Dönüşümü:** ω(rad/s) = RPM × (π/30)
- **Yay Uzunluğu ile:** s = vt = rωt
- **Açısal Yer Değiştirme ile:** Δθ = ωΔt (sabit ω için)

## Doğrusal vs Açısal Büyüklükler Karşılaştırması

**[COMPARISONTABLE: Doğrusal ve Açısal Büyüklükler]**

| Kavram | Doğrusal | Açısal | İlişki |
|--------|----------|--------|--------|
| **Konum** | x (m) | θ (rad) | x = rθ (yay boyunca) |
| **Yer Değiştirme** | Δx (m) | Δθ (rad) | Δx = rΔθ |
| **Hız** | v (m/s) | ω (rad/s) | v = rω |
| **İvme** | a (m/s²) | α (rad/s²) | aₜ = rα (teğetsel) |

## Problem Çözme Stratejileri

**[STEPGUIDE: Açısal Hız Problemlerinde Genel Yaklaşım]**

**Adım 1: Verilenleri ve İsteneni Belirleyin**
Hangi büyüklükler veriliyor? (v, r, ω, Δθ, Δt, RPM?)

**Adım 2: Birimleri Kontrol Edin**
- ω için → rad/s
- v için → m/s
- r için → m
- Gerekirse dönüşüm yapın (RPM → rad/s, km/h → m/s)

**Adım 3: Uygun Formülü Seçin**
- Açısal hız tanımı: ω = Δθ / Δt
- Doğrusal-açısal ilişki: v = rω
- Açısal yer değiştirme: Δθ = ωΔt

**Adım 4: Hesaplayın ve Birimi Yazın**
Sonucu doğru birimle ifade edin.

**Adım 5: Mantık Kontrolü Yapın**
Sonuç mantıklı mı? (Örn: Bir bisiklet tekerleği saniyede 1000 tur atamaz!)

> **[CALLOUT:warning|Sık Yapılan Hatalar]**
> 1. **RPM'i direkt kullanmak:** RPM'i rad/s'ye çevirmeden formüle koymak
> 2. **Çap-yarıçap karışıklığı:** Çap verildiğinde yarıçapa çevirmeyi unutmak
> 3. **Birim dönüşümü:** km/h'yi m/s'ye çevirmeden kullanmak
> 4. **v = rω'da birim:** ω'nın derece/s değil, rad/s olması gerektiğini unutmak

---

**📌 Sayfa Özeti:**
- Açısal hız (ω), açısal yer değiştirmenin zamana oranıdır: ω = Δθ / Δt
- Doğrusal hız ile açısal hız arasındaki ilişki: v = rω
- Aynı açısal hızla dönen cismin farklı noktaları farklı doğrusal hızlara sahiptir
- Yarıçap büyüdükçe doğrusal hız artar (v ∝ r)
- RPM (devir/dk), rad/s'ye çevrilmeli: ω(rad/s) = RPM × (π/30)

**Sıradaki Sayfa:** Açısal İvme (α) - Açısal hızın zamana göre değişimi
