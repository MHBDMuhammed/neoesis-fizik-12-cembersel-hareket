---
slug: "duzgun-degisen-cembersel-hareket"
title: "Düzgün Değişen Çembersel Hareket"
order: 9
type: "text"
estimatedMinutes: 13
description: "Düzgün değişen çembersel hareket, açısal ivme, teğetsel ve merkezcil ivme bileşenleri"
section: "physics-12"
---

# Düzgün Değişen Çembersel Hareket

Bir araba motorunun devri yavaş yavaş artar, bir bisiklet tekerleği yavaşlar ve durur, bir CD player başlangıçta hızlanır... Bunların hepsi **düzgün değişen çembersel hareket** örnekleridir. Gerçek hayatta çoğu dönme hareketi sabit hızla değil, değişen hızla olur.

Önceki sayfada düzgün çembersel hareketi gördük - orada sadece merkezcil ivme vardı. Şimdi ise hem merkezcil hem de teğetsel ivmenin birlikte bulunduğu, daha karmaşık ama daha gerçekçi durumu inceleyeceğiz.

> **[CALLOUT:info|Düzgün Değişen Çembersel Hareket]**
> Düzgün değişen çembersel hareket, açısal ivmenin (α) sabit olduğu çembersel harekettir. Bu durumda açısal hız (ω) ve doğrusal hız (v) zamanla değişir. Cisimde hem teğetsel ivme (hız büyüklüğünü değiştiren) hem de merkezcil ivme (hız yönünü değiştiren) vardır.

## Tanım ve Temel Özellikler

**Matematiksel Tanım:**
- **Açısal ivme sabit:** α = sabit (≠ 0)
- **Açısal hız değişir:** ω = ω₀ + αt
- **Doğrusal hız büyüklüğü değişir:** |v| = rω (değişir)
- **Teğetsel ivme var:** aₜ = rα ≠ 0
- **Merkezcil ivme var ve değişir:** aₘ = v²/r = rω² (değişir)
- **Net ivme:** a_net = √(aₜ² + aₘ²)

**[KEYCONCEPTS: Temel Kavramlar]**
- **Düzgün Değişen Hareket**: Açısal ivme (α) sabittir
- **İki İvme Bileşeni**: Teğetsel (aₜ) + Merkezcil (aₘ)
- **Teğetsel İvme (aₜ)**: Hızın büyüklüğünü değiştirir, yörüngeye teğet
- **Net İvme**: İki ivme bileşeninin vektörel toplamı
- **Kinetik Enerji Değişir**: Hız değiştiği için enerji de değişir

**[CODEBLOCK: latex, title: Düzgün Değişen Çembersel Hareket Formülleri]**
```
TEMEL ŞART:
α = sabit (açısal ivme sabit, sıfır değil)

AÇISAL KİNEMATİK (Batch 1'den hatırlayın):
ω = ω₀ + αt
θ = θ₀ + ω₀t + ½αt²
ω² = ω₀² + 2αθ

TEĞETSEL İVME:
aₜ = r × α        (yörüngeye teğet, hız yönünde)

MERKEZCİL İVME:
aₘ = v²/r = rω²   (merkeze doğru, değişir!)

NET İVME:
a_net = √(aₜ² + aₘ²)
tan(θ) = aₜ / aₘ  (ivme açısı)

TEĞETSEL KUVVET:
Fₜ = m × aₜ = m × r × α

MERKEZCİL KUVVET:
Fₘ = m × aₘ = m × v²/r

NET KUVVET:
F_net = √(Fₜ² + Fₘ²)
```

## Düzgün vs Düzgün Değişen: Detaylı Karşılaştırma

**[COMPARISONTABLE: Hareket Türleri Detaylı Karşılaştırma]**

| Özellik | Düzgün Çembersel | Düzgün Değişen Çembersel |
|---------|------------------|-------------------------|
| **Açısal hız (ω)** | Sabit | Düzgün değişir (ω = ω₀ + αt) |
| **Açısal ivme (α)** | Sıfır | Sabit (≠ 0) |
| **Doğrusal hız büyüklüğü** | Sabit (v = rω) | Değişir (artar/azalır) |
| **Teğetsel ivme (aₜ)** | Yok (0) | Var (aₜ = rα) |
| **Merkezcil ivme (aₘ)** | Var, sabit | Var, değişir (ω değiştiği için) |
| **Net ivme yönü** | Merkeze doğru | Merkez ile teğet arasında |
| **Kinetik enerji** | Sabit | Değişir (artar/azalır) |
| **İş yapılır mı?** | Hayır (W = 0) | Evet (W ≠ 0) |
| **Hareket denklemi** | Basit (trigonometri) | Kinematik denklemler gerekli |
| **Örnek** | Saat ibresi, CD (sabit hız) | Hızlanan araba, fren yapan tekerlek |

> **[CALLOUT:tip|Hızlı Tanıma]**
> **"Düzgün değişen" = "Hızlanan veya yavaşlayan"**
> - Eğer problemde "hızlanıyor", "yavaşlıyor", "durdu", "başladı" gibi kelimeler varsa → Düzgün değişen hareket
> - Eğer "sabit hız", "düzgün", "aynı hızda" varsa → Düzgün hareket

## Teğetsel ve Merkezcil İvmenin Birlikte Analizi

Düzgün değişen çembersel harekette cisim üzerinde iki farklı yönde ivme vardır. Bunları ayrı ayrı ve birlikte anlamak çok önemlidir.

**[STEPGUIDE: İvme Bileşenlerini Bulma Adımları]**

**Adım 1: Teğetsel İvmeyi Bulun (aₜ)**
- Teğetsel ivme açısal ivmeye bağlıdır: **aₜ = rα**
- Yön: Yörüngeye teğet (hız yönünde veya ters yönde)
- Hızlanıyorsa: aₜ hız yönünde (→)
- Yavaşlıyorsa: aₜ hızın ters yönünde (←)
- Büyüklük: Yarıçap arttıkça artar

**Adım 2: Merkezcil İvmeyi Bulun (aₘ)**
- Merkezcil ivme anlık hıza bağlıdır: **aₘ = v²/r = rω²**
- Yön: Her zaman merkeze doğru (⊙)
- Düzgün değişen harekette ω değiştiği için aₘ de değişir
- Zaman içinde artabilir veya azalabilir

**Adım 3: Net İvmeyi Hesaplayın**
- İki ivme birbirine diktir (90° açı)
- Pisagor teoremi: **a_net = √(aₜ² + aₘ²)**
- Açı: **tan(φ) = aₜ/aₘ** (teğet yönle yapılan açı)

**Adım 4: Net Kuvveti Bulun**
- F_net = m × a_net
- Veya: F_net = √(Fₜ² + Fₘ²)

**Görsel Analiz:**

```
        aₜ (teğetsel)
         ↑
         |
         |
    -----o-----→ aₘ (merkezcil)

    a_net = √(aₜ² + aₘ²)

    Hızlanıyorsa: aₜ ve v aynı yönde
    Yavaşlıyorsa: aₜ ve v zıt yönde
```

> **[CALLOUT:warning|Dikkat - Vektörel İşlem!]**
> aₜ ve aₘ'yi toplarken **skaler toplama yapmayın!** Yani a_net ≠ aₜ + aₘ
> İki ivme birbirine dik olduğu için **vektörel toplama** yapılır: a_net = √(aₜ² + aₘ²)
> Bu çok sık yapılan bir hatadır!

## Problem Örnekleri

**Örnek 1: Hızlanan Disk**

Başlangıçta duran bir disk 2 rad/s² sabit açısal ivme ile hızlanıyor. Disk yarıçapı 0.5 m'dir. t = 3 s anında merkezden 0.4 m uzaklıktaki bir noktanın teğetsel ivmesi, merkezcil ivmesi ve net ivmesi nedir?

**Çözüm:**
Verilen: ω₀ = 0, α = 2 rad/s², r = 0.4 m, t = 3 s
İstenen: aₜ = ?, aₘ = ?, a_net = ?

**Teğetsel ivme:**
aₜ = rα = 0.4 × 2 = **0.8 m/s²** (sabit, zamana bağlı değil!)

**Açısal hız t = 3 s'de:**
ω = ω₀ + αt = 0 + 2×3 = 6 rad/s

**Merkezcil ivme t = 3 s'de:**
aₘ = rω² = 0.4 × (6)² = 0.4 × 36 = **14.4 m/s²**

**Net ivme:**
a_net = √(aₜ² + aₘ²) = √(0.8² + 14.4²) = √(0.64 + 207.36) = √208 = **14.42 m/s²**

**İvme açısı:**
tan(φ) = aₜ/aₘ = 0.8/14.4 = 0.0556
φ = arctan(0.0556) ≈ **3.2°** (merkez yönüne göre)

---

**Örnek 2: Yavaşlayan Çark**

20 rad/s açısal hızla dönen bir çark -4 rad/s² açısal ivme ile yavaşlıyor (fren yapıyor). Yarıçapı 0.6 m olan çarkın kenarındaki bir noktanın t = 2 s anındaki ivmelerini bulun.

**Çözüm:**
Verilen: ω₀ = 20 rad/s, α = -4 rad/s² (eksi işareti yavaşlama), r = 0.6 m, t = 2 s

**Teğetsel ivme:**
aₜ = rα = 0.6 × (-4) = **-2.4 m/s²**
(Eksi işareti: hızın ters yönünde, yavaşlatıyor)
Büyüklük: |aₜ| = 2.4 m/s²

**t = 2 s'de açısal hız:**
ω = ω₀ + αt = 20 + (-4)×2 = 20 - 8 = 12 rad/s

**Merkezcil ivme:**
aₘ = rω² = 0.6 × (12)² = 0.6 × 144 = **86.4 m/s²**

**Net ivme:**
a_net = √(aₜ² + aₘ²) = √(2.4² + 86.4²) = √(5.76 + 7464.96) = √7470.72 = **86.43 m/s²**

**Yorum:** Merkezcil ivme çok daha büyük (86.4 >> 2.4), bu yüzden net ivme neredeyse merkeze doğrudur.

---

**Örnek 3: İvme Bileşenlerinin Karşılaştırması**

Bir tekerlek 5 rad/s² açısal ivme ile hızlanıyor. Hangi yarıçapta teğetsel ivme ile merkezcil ivme eşit olur? (ω = 10 rad/s anında)

**Çözüm:**
İstenen: aₜ = aₘ olacak yarıçap

aₜ = rα = r × 5
aₘ = rω² = r × (10)² = r × 100

Eşitlik: aₜ = aₘ
rα = rω²
5 = 100 (Bu mümkün değil!)

**Yeniden düşünelim:**
aₜ = rα (r'ye bağlı, ω'ya bağlı değil)
aₘ = rω² (r ve ω'ya bağlı)

Belirli bir ω için (10 rad/s):
rα = rω²
α = ω²
5 = 100 (Yine mümkün değil!)

**Sonuç:** Bu örnekte aₜ ve aₘ hiçbir zaman eşit olamaz çünkü α < ω².

Eşitlik için gerekli şart: α = ω² → 5 = ω² → ω = √5 ≈ 2.24 rad/s

**Cevap:** ω = 2.24 rad/s anında her yarıçapta aₜ = aₘ olur.

> **[CALLOUT:info|Genel Kural]**
> Teğetsel ve merkezcil ivmelerin eşit olması için: **α = ω²**
> - Düşük hızlarda (küçük ω): aₜ > aₘ (teğetsel baskın)
> - Yüksek hızlarda (büyük ω): aₘ > aₜ (merkezcil baskın)

---

**Örnek 4: Kuvvet Bileşenleri**

2 kg kütleli bir cisim 0.8 m yarıçaplı çemberde 3 rad/s² açısal ivme ile hızlanıyor. ω = 5 rad/s anında teğetsel kuvvet, merkezcil kuvvet ve net kuvveti hesaplayın.

**Çözüm:**
Verilen: m = 2 kg, r = 0.8 m, α = 3 rad/s², ω = 5 rad/s

**Teğetsel ivme:**
aₜ = rα = 0.8 × 3 = 2.4 m/s²

**Teğetsel kuvvet:**
Fₜ = maₜ = 2 × 2.4 = **4.8 N**

**Merkezcil ivme:**
aₘ = rω² = 0.8 × (5)² = 0.8 × 25 = 20 m/s²

**Merkezcil kuvvet:**
Fₘ = maₘ = 2 × 20 = **40 N**

**Net kuvvet:**
F_net = √(Fₜ² + Fₘ²) = √(4.8² + 40²) = √(23.04 + 1600) = √1623.04 = **40.29 N**

**Kuvvet açısı:**
tan(θ) = Fₜ/Fₘ = 4.8/40 = 0.12
θ ≈ **6.8°** (merkez yönüne göre)

---

**Örnek 5: Gerçek Hayat - Araba Hızlanması**

Bir araba 50 m yarıçaplı dairesel bir yolda 20 m/s hızla gidiyor. Araba 2 m/s² teğetsel ivme ile hızlanıyor. Bu andaki merkezcil ivmesi ve net ivmesi nedir?

**Çözüm:**
Verilen: r = 50 m, v = 20 m/s, aₜ = 2 m/s²

**Merkezcil ivme:**
aₘ = v²/r = (20)²/50 = 400/50 = **8 m/s²**

**Net ivme:**
a_net = √(aₜ² + aₘ²) = √(2² + 8²) = √(4 + 64) = √68 = **8.25 m/s²**

**Yorum:** Araba hem hızlanıyor (teğetsel) hem de virajı dönüyor (merkezcil). Sürücü her iki ivmeyi de hisseder.

---

**Örnek 6: Durma Problemi**

15 rad/s açısal hızla dönen 0.4 m yarıçaplı bir tekerlek sabit açısal ivme ile yavaşlıyor ve 5 saniyede duruyor. Durma anındaki teğetsel ivmesi ve başlangıçtaki merkezcil ivmesi nedir?

**Çözüm:**
Verilen: ω₀ = 15 rad/s, ω = 0 (durdu), t = 5 s, r = 0.4 m

**Açısal ivme:**
ω = ω₀ + αt
0 = 15 + α×5
α = -15/5 = **-3 rad/s²** (yavaşlama)

**Teğetsel ivme:**
aₜ = rα = 0.4 × (-3) = **-1.2 m/s²**
(Her anda aynı, durma anında da -1.2 m/s²)

**Başlangıçtaki merkezcil ivme:**
aₘ₀ = rω₀² = 0.4 × (15)² = 0.4 × 225 = **90 m/s²**

**Durma anındaki merkezcil ivme:**
aₘ = rω² = 0.4 × 0² = **0 m/s²** (durduğu için sıfır!)

**Önemli:** Cisim durduktan sonra çembersel hareket biter, dolayısıyla merkezcil ivme de sıfır olur.

---

**Örnek 7: Enerji Değişimi**

1.5 kg kütleli bir cisim 0.6 m yarıçaplı çemberde 4 rad/s² açısal ivme ile 10 rad/s'den 16 rad/s'ye çıkıyor. Kinetik enerji değişimi nedir?

**Çözüm:**
Verilen: m = 1.5 kg, r = 0.6 m, ω₁ = 10 rad/s, ω₂ = 16 rad/s

**Başlangıç hızı:**
v₁ = rω₁ = 0.6 × 10 = 6 m/s

**Son hız:**
v₂ = rω₂ = 0.6 × 16 = 9.6 m/s

**Başlangıç kinetik enerjisi:**
Ek₁ = ½mv₁² = ½ × 1.5 × 6² = 0.75 × 36 = 27 J

**Son kinetik enerji:**
Ek₂ = ½mv₂² = ½ × 1.5 × (9.6)² = 0.75 × 92.16 = 69.12 J

**Enerji değişimi:**
ΔEk = Ek₂ - Ek₁ = 69.12 - 27 = **42.12 J**

**Yorum:** Düzgün değişen çembersel harekette kinetik enerji değişir. Teğetsel kuvvet iş yapar ve enerji kazandırır veya kaybettirir.

## Açısal Kinematik Denklemlerinin Kullanımı

Düzgün değişen çembersel harekette Batch 1'de öğrendiğiniz açısal kinematik denklemler çok kullanışlıdır:

**[CODEBLOCK: latex, title: Kinematik Denklemler ve Uygulamalar]**
```
Düzgün Değişen Harekette (α = sabit):

1) ω = ω₀ + αt
   → Belirli zamandaki açısal hızı bulmak için

2) θ = θ₀ + ω₀t + ½αt²
   → Belirli zamandaki açısal konumu bulmak için

3) ω² = ω₀² + 2αθ
   → Zaman bilinmediğinde hız bulmak için

Doğrusal karşılıkları:
v = v₀ + at       →  v = rω = r(ω₀ + αt)
s = v₀t + ½at²    →  s = rθ
v² = v₀² + 2as    →  v² = r²ω² = r²(ω₀² + 2αθ)

Teğetsel ivme:
aₜ = rα = sabit   (düzgün değişen harekette)
```

> **[CALLOUT:tip|Problem Çözme Stratejisi]**
> 1. Önce α'yı (açısal ivme) bulun veya verilenlerden hesaplayın
> 2. Uygun kinematik denklemi seçin (3 denklemden biri)
> 3. Açısal büyüklükleri bulun (ω, θ)
> 4. Doğrusal büyüklüklere dönüştürün (v = rω, aₜ = rα)
> 5. Merkezcil büyüklükleri hesaplayın (aₘ = rω²)
> 6. Gerekirse net büyüklükleri bulun (a_net = √(aₜ² + aₘ²))

## Özet ve Karşılaştırma

**[KEYCONCEPTS: Öğrendikleriniz]**
- **Düzgün değişen çembersel hareket**: α = sabit ≠ 0, ω değişir
- **İki ivme**: Teğetsel (aₜ = rα) + Merkezcil (aₘ = rω²)
- **Net ivme**: a_net = √(aₜ² + aₘ²) (vektörel toplam)
- **Teğetsel ivme sabit**: α sabit olduğu için aₜ de sabit
- **Merkezcil ivme değişir**: ω değiştiği için aₘ de değişir
- **Enerji değişir**: Kinetik enerji artar veya azalır
- **Kinematik denklemler**: Doğrusal hareketteki gibi kullanılır

> **[CALLOUT:success|Tebrikler!]**
> Düzgün değişen çembersel hareketi başarıyla tamamladınız! Artık virajlardaki arabaların hareketini incelemeye hazırsınız - gerçek hayattan heyecan verici uygulamalar sizi bekliyor!

**Sonraki Sayfa:** Virajlarda Hareket ve Eğim Açısı - Arabalar nasıl virajı döner?
