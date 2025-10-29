---
slug: "acisal-ivme"
title: "Açısal İvme (α - Alpha)"
order: 4
type: "text"
estimatedMinutes: 10
description: "Açısal ivmenin tanımı, teğetsel ivme ile ilişkisi, hızlanan ve yavaşlayan çembersel hareket"
section: "physics-12"
---

# Açısal İvme (α - Alpha)

Doğrusal harekette **ivme**, hızın zamana göre değişim oranıydı. Çembersel harekette ise **açısal ivme**, açısal hızın zamana göre değişim oranıdır. Açısal ivme, bir cismin dönüş hızının ne kadar hızlı değiştiğini gösterir.

Bir vantilatör açıldığında yavaştan hızlıya doğru hızlanır. Bir araba virajdan çıkarken lastiklerinin dönüşü yavaşlar. Çamaşır makinesi durmaya başladığında tamburun açısal hızı azalır. Tüm bu durumlarda **açısal ivme** vardır.

Bu sayfada, açısal ivmeyi detaylıca inceleyecek, teğetsel ivme ile ilişkisini öğrenecek ve farklı problem türlerini çözeceğiz.

> **[CALLOUT:info|Bu Sayfada Öğrenecekleriniz]**
> - Açısal ivme nedir ve nasıl hesaplanır?
> - Pozitif ivme (hızlanma) vs negatif ivme (yavaşlama)
> - Teğetsel ivme (aₜ) ile açısal ivme (α) arasındaki ilişki: aₜ = rα
> - Merkezcil ivme (aₘ) ile açısal ivme (α) farkı
> - Hızlanan ve yavaşlayan çembersel hareket problemleri

## Açısal İvmenin Tanımı

**Açısal ivme (α)**, açısal hızın zamana göre değişim oranıdır. Yunanca alpha (α) harfi ile gösterilir.

**[CODEBLOCK: latex, title: Açısal İvme Tanımı]**
```
α = Δω / Δt

α: Açısal ivme (rad/s²)
Δω: Açısal hız değişimi (rad/s)
Δt: Geçen zaman (s)
```

**[KEYCONCEPTS: Açısal İvme Temelleri]**
- **Sembol:** α (Yunanca alpha)
- **SI Birimi:** rad/s² (radyan/saniye kare)
- **Vektörel Büyüklük:** Yönü vardır (+ veya −)
- **Fiziksel Anlamı:** Dönüş hızının ne kadar hızlı değiştiği
- **Sabit Açısal Hız:** Eğer ω sabitse, α = 0

### Ortalama ve Anlık Açısal İvme

Doğrusal ivmeye benzer şekilde:

**1. Ortalama Açısal İvme (αₒᵣₜ):**

**[CODEBLOCK: latex, title: Ortalama Açısal İvme]**
```
αₒᵣₜ = Δω / Δt = (ω₂ - ω₁) / (t₂ - t₁)
```

**2. Anlık Açısal İvme (α):**

**[CODEBLOCK: latex, title: Anlık Açısal İvme (Calculus)]**
```
α = dω / dt = d²θ / dt²
```

Bu derste çoğunlukla **sabit açısal ivmeli** hareketler ele alacağız, bu durumda ortalama ve anlık açısal ivme eşittir.

## Pozitif ve Negatif Açısal İvme

Açısal ivmenin işareti, dönüş hızının nasıl değiştiğini gösterir:

**[COMPARISONTABLE: Açısal İvme İşaretleri]**

| Durum | ω İşareti | α İşareti | Açıklama |
|-------|-----------|-----------|----------|
| **Hızlanma (saat yönü tersi)** | + | + | Pozitif yönde hızlanıyor |
| **Yavaşlama (saat yönü tersi)** | + | − | Pozitif yönde yavaşlıyor |
| **Hızlanma (saat yönü)** | − | − | Negatif yönde hızlanıyor |
| **Yavaşlama (saat yönü)** | − | + | Negatif yönde yavaşlıyor |
| **Sabit Hız** | +/− | 0 | Hız değişmiyor |

> **[CALLOUT:tip|İşaret Kuralı]**
> - **ω ve α aynı işaretliyse:** Cisim hızlanıyor
> - **ω ve α zıt işaretliyse:** Cisim yavaşlıyor
> - **α = 0:** Sabit açısal hızlı hareket (düzgün çembersel hareket)

**Günlük Örnekler:**

**Pozitif Açısal İvme (+α):**
- Vantilatör açıldığında başlangıç hızlanması
- Motorlu bir çarkın start alması
- Hız kazanan bir çark

**Negatif Açısal İvme (−α):**
- Vantilatör kapatıldığında yavaşlama
- Frenlenen bir tekerlek
- Durmakta olan bir çamaşır makinesi tamburunun yavaşlaması

## Teğetsel İvme ile Açısal İvme İlişkisi

Çembersel hareket yapan bir cismin iki türlü ivmesi olabilir:

1. **Merkezcil İvme (aₘ):** Her zaman vardır, merkeze doğrudur, yön değişiminden kaynaklanır
2. **Teğetsel İvme (aₜ):** Sadece hız büyüklüğü değişiyorsa vardır, hareket yönünde/tersindedir

**Teğetsel ivme**, doğrusal hızın zamana göre değişim oranıdır ve açısal ivme ile şu şekilde ilişkilidir:

**[CODEBLOCK: latex, title: Teğetsel İvme - Açısal İvme İlişkisi, vurgula: 1]**
```
aₜ = rα

aₜ: Teğetsel ivme (m/s²)
r: Yarıçap (m)
α: Açısal ivme (rad/s²)
```

### Formül Türetmesi

**[STEPGUIDE: aₜ = rα Formülünün Türetilmesi]**

**Adım 1: Doğrusal ve Açısal Hız İlişkisini Hatırlayın**
v = rω

**Adım 2: Her İki Tarafın Zamana Göre Türevini Alın**
dv/dt = r × (dω/dt)

**Adım 3: Tanımları Uygulayın**
- Sol taraf: dv/dt = aₜ (teğetsel ivme)
- Sağ taraf: dω/dt = α (açısal ivme)

**Adım 4: Sonuç**
aₜ = rα ✓

> **[CALLOUT:warning|ÖNEMLİ: Teğetsel İvme ≠ Merkezcil İvme]**
> - **Teğetsel İvme (aₜ):** Hız büyüklüğünün değişiminden kaynaklanır, hareket yönündedir
> - **Merkezcil İvme (aₘ):** Yön değişiminden kaynaklanır, her zaman merkeze doğrudur
> - **Toplam İvme:** Bu ikisinin vektörel toplamıdır
>
> **Dikkat:** α (alfa) açısal ivme, aₘ merkezcil ivme DEĞİLDİR!

## Problem Örnekleri - Açısal İvme

### ÖRNEK 1: Basit Açısal İvme Hesabı

**Soru:** Bir çark 2 saniyede açısal hızını 5 rad/s'den 15 rad/s'ye çıkarıyor. Açısal ivmesi nedir?

**[STEPGUIDE: Basit Açısal İvme Problemi]**

**Adım 1: Verilenleri Yazın**
- ω₁ = 5 rad/s (başlangıç açısal hızı)
- ω₂ = 15 rad/s (son açısal hızı)
- Δt = 2 s
- İstenen: α = ?

**Adım 2: Formülü Yazın**
α = Δω / Δt = (ω₂ - ω₁) / Δt

**Adım 3: Hesaplayın**
α = (15 - 5) rad/s / 2 s = 10 rad/s / 2 s = 5 rad/s²

**Adım 4: Yorumlayın**
Pozitif değer → Cisim hızlanıyor.

**Cevap:** α = 5 rad/s² (pozitif, hızlanma)

---

### ÖRNEK 2: Teğetsel İvme Hesabı

**Soru:** Yarıçapı 0.4 m olan bir disk, 3 rad/s² açısal ivme ile hızlanıyor. Diskin kenarındaki bir noktanın teğetsel ivmesi nedir?

**Çözüm:**

Verilen:
- r = 0.4 m
- α = 3 rad/s²
- İstenen: aₜ = ?

Formül: aₜ = rα

aₜ = 0.4 m × 3 rad/s² = 1.2 m/s²

**Cevap:** Teğetsel ivme 1.2 m/s²'dir. Bu ivme, hareket yönünde (teğet doğrultusunda) olup, diskin kenarındaki noktanın doğrusal hızını artırır.

---

### ÖRNEK 3: Hızlanan Disk Problemi

**Soru:**
Durgun haldeki bir disk, 2 rad/s² sabit açısal ivme ile hızlanıyor.
a) 5 saniye sonra açısal hızı kaç rad/s olur?
b) Bu sürede kaç radyan döner?

**Çözüm:**

Verilen:
- ω₀ = 0 (durgun halde başlıyor)
- α = 2 rad/s²
- t = 5 s

**a) Son Açısal Hız:**

Doğrusal hareketteki v = v₀ + at formülüne benzer:

**[CODEBLOCK: latex, title: Açısal Hız Formülü (Sabit İvme)]**
```
ω = ω₀ + αt
```

ω = 0 + 2 rad/s² × 5 s = 10 rad/s

**b) Açısal Yer Değiştirme:**

Doğrusal hareketteki x = x₀ + v₀t + ½at² formülüne benzer:

**[CODEBLOCK: latex, title: Açısal Yer Değiştirme Formülü (Sabit İvme)]**
```
θ = θ₀ + ω₀t + ½αt²
```

θ = 0 + 0 + ½ × 2 rad/s² × (5 s)² = 1 × 25 = 25 rad

**Cevaplar:**
a) ω = 10 rad/s
b) θ = 25 rad (yaklaşık 4 tur)

> **[CALLOUT:tip|Sabit İvmeli Hareket Formülleri]**
> Doğrusal hareketteki kinematik denklemlerin **tam karşılıkları** çembersel harekette de vardır:
>
> **Doğrusal** → **Çembersel**
> - v = v₀ + at → ω = ω₀ + αt
> - x = x₀ + v₀t + ½at² → θ = θ₀ + ω₀t + ½αt²
> - v² = v₀² + 2aΔx → ω² = ω₀² + 2αΔθ

---

### ÖRNEK 4: Yavaşlayan Çark Problemi

**Soru:**
30 rad/s açısal hızla dönen bir çark, fren yaparak 6 saniye içinde duruyor. Açısal ivmesi nedir?

**Çözüm:**

Verilen:
- ω₀ = 30 rad/s (başlangıç)
- ω = 0 (durdu)
- t = 6 s
- İstenen: α = ?

Formül: ω = ω₀ + αt

0 = 30 + α × 6
α × 6 = −30
α = −30 / 6 = −5 rad/s²

**Yorum:**
Negatif işaret, yavaşlama (frenleme) olduğunu gösterir. Başlangıçta pozitif yönde dönen çark, negatif ivme ile yavaşlayarak durdu.

**Cevap:** α = −5 rad/s² (yavaşlama)

---

### ÖRNEK 5: Farklı Yarıçaplarda Teğetsel İvme

**Soru:**
Yarıçapı 20 cm olan bir disk, 4 rad/s² açısal ivme ile hızlanıyor.
a) Merkezden 10 cm uzaklıktaki bir noktanın teğetsel ivmesi nedir?
b) Kenar noktasının (r = 20 cm) teğetsel ivmesi nedir?
c) Bu iki noktanın açısal ivmeleri farklı mıdır?

**Çözüm:**

Verilen: α = 4 rad/s²

**a) İç nokta (r = 10 cm = 0.1 m):**
aₜ = rα = 0.1 m × 4 rad/s² = 0.4 m/s²

**b) Kenar nokta (r = 20 cm = 0.2 m):**
aₜ = rα = 0.2 m × 4 rad/s² = 0.8 m/s²

**c) Açısal İvme:**
Tüm disk bir bütün olarak döndüğü için, her noktasının açısal ivmesi **aynıdır**: α = 4 rad/s²

**Yorum:**
Aynı cismin farklı noktaları aynı açısal ivmeye sahiptir, ancak farklı teğetsel ivmelere sahiptir! Kenar noktası, iç noktadan 2 kat daha büyük teğetsel ivmeye sahiptir.

**Cevaplar:**
a) 0.4 m/s²
b) 0.8 m/s²
c) Hayır, açısal ivme tüm disk için aynıdır (4 rad/s²)

## Sabit Açısal İvmeli Hareket Formülleri

Doğrusal hareketin kinematik denklemlerinin çembersel karşılıkları:

**[KEYCONCEPTS: Açısal Kinematik Denklemleri (Sabit α)]**
- **1. Denklem:** ω = ω₀ + αt
- **2. Denklem:** θ = θ₀ + ω₀t + ½αt²
- **3. Denklem:** ω² = ω₀² + 2αΔθ
- **4. Denklem:** θ = θ₀ + ½(ω₀ + ω)t (ortalama hız)

**[COMPARISONTABLE: Doğrusal vs Açısal Kinematik]**

| Doğrusal Hareket | Çembersel Hareket | Ortak Özellik |
|------------------|-------------------|---------------|
| v = v₀ + at | ω = ω₀ + αt | Hız değişimi |
| x = x₀ + v₀t + ½at² | θ = θ₀ + ω₀t + ½αt² | Konum değişimi |
| v² = v₀² + 2aΔx | ω² = ω₀² + 2αΔθ | Zamandan bağımsız |
| x = x₀ + ½(v₀+v)t | θ = θ₀ + ½(ω₀+ω)t | Ortalama hız |

> **[CALLOUT:tip|Hangi Formülü Kullanmalı?]**
> **Eğer zaman (t) bilinmiyorsa veya sorulmuyorsa:** 3. denklemi kullanın (ω² = ω₀² + 2αΔθ)
>
> **Eğer son hız (ω) bilinmiyorsa:** 2. denklemi kullanın (θ = θ₀ + ω₀t + ½αt²)
>
> **Eğer ivme (α) bilinmiyorsa:** 4. denklemi kullanın (ortalama hız)

### ÖRNEK 6: Karmaşık Problem - Kinematik Denklemler

**Soru:**
Durgun haldeki bir çark, sabit açısal ivme ile hızlanarak 50 rad döndüğünde 20 rad/s hızına ulaşıyor.
a) Açısal ivmesi nedir?
b) Bu süre ne kadar sürmüştür?
c) Yarıçapı 30 cm ise, kenar noktasının teğetsel ivmesi nedir?

**Çözüm:**

**a) Açısal İvme:**

Verilen:
- ω₀ = 0 (durgun)
- ω = 20 rad/s
- Δθ = 50 rad

Zaman bilinmediği için 3. denklemi kullanırız:
ω² = ω₀² + 2αΔθ

(20)² = 0² + 2α(50)
400 = 100α
α = 4 rad/s²

**b) Geçen Süre:**

Şimdi 1. denklemi kullanabiliriz:
ω = ω₀ + αt
20 = 0 + 4t
t = 5 s

Kontrol (2. denklem ile):
θ = ω₀t + ½αt² = 0 + ½(4)(5)² = 50 rad ✓

**c) Teğetsel İvme:**

aₜ = rα = 0.3 m × 4 rad/s² = 1.2 m/s²

**Cevaplar:**
a) α = 4 rad/s²
b) t = 5 s
c) aₜ = 1.2 m/s²

## Açısal İvme vs Merkezcil İvme

Bu iki kavram sıkça karıştırılır, ancak tamamen farklıdırlar:

**[COMPARISONTABLE: Açısal İvme vs Merkezcil İvme]**

| Özellik | Açısal İvme (α) | Merkezcil İvme (aₘ) |
|---------|----------------|---------------------|
| **Tanım** | Açısal hızın değişim oranı | Yön değişiminden kaynaklanan ivme |
| **Birim** | rad/s² | m/s² |
| **Yön** | Dönüş eksenine paralel | Merkeze doğru (radyal) |
| **Ne zaman var?** | Sadece ω değişiyorsa | Her zaman (sabit hızda bile) |
| **İlişkisi** | aₜ = rα (teğetsel) | aₘ = v²/r = rω² |
| **Fiziksel Anlamı** | Hız büyüklüğü değişimi | Yön değişimi |

> **[CALLOUT:warning|ÇOK ÖNEMLİ]**
> - **α (alfa):** Açısal ivme (rad/s²)
> - **aₘ:** Merkezcil ivme (m/s²)
>
> Bunlar farklı büyüklüklerdir! α olduğunda aₘ'den bahsetmiyoruz.
>
> **Sabit hızlı çembersel hareket:**
> - α = 0 (hız değişmiyor)
> - aₘ ≠ 0 (yön değişiyor, merkeze doğru ivme var)

## Formül Özeti

**[KEYCONCEPTS: Açısal İvme - Formül Özeti]**
- **Açısal İvme Tanımı:** α = Δω / Δt
- **Teğetsel-Açısal İlişki:** aₜ = rα
- **Kinematik 1:** ω = ω₀ + αt
- **Kinematik 2:** θ = θ₀ + ω₀t + ½αt²
- **Kinematik 3:** ω² = ω₀² + 2αΔθ
- **Ters İlişki:** α = aₜ / r

## Sık Yapılan Hatalar

> **[CALLOUT:warning|Sık Yapılan Hatalar]**
> 1. **α ile aₘ karıştırılması:** Açısal ivme (α) ile merkezcil ivme (aₘ) farklıdır!
> 2. **Teğetsel ivme yönü:** aₜ, hızlanıyorsa hareket yönünde, yavaşlıyorsa tersindedir
> 3. **İşaret unutulması:** Yavaşlamada α negatiftir
> 4. **Birim hatası:** α'nın birimi rad/s², aₜ'nin birimi m/s²
> 5. **Sabit hız yanılgısı:** Sabit açısal hızda α = 0'dır, ama aₘ ≠ 0'dır

---

**📌 Sayfa Özeti:**
- Açısal ivme (α), açısal hızın zamana göre değişim oranıdır: α = Δω / Δt
- Teğetsel ivme ile açısal ivme ilişkisi: aₜ = rα
- Pozitif α hızlanma, negatif α yavaşlamadır
- Açısal ivme (α) ile merkezcil ivme (aₘ) farklı kavramlardır
- Sabit açısal ivmeli harekette kinematik denklemler kullanılır

**Sıradaki Sayfa:** Periyot (T) ve Frekans (f) - Tam tur süresi ve dönüş sıklığı
