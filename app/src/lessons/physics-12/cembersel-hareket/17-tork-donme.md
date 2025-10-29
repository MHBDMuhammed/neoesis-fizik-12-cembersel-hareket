---
slug: "tork-donme"
title: "Tork ve Dönme - Açısal İvmenin Nedeni"
order: 17
type: "text"
estimatedMinutes: 11
description: "Tork tanımı, τ = Iα ilişkisi, moment kolu ve günlük hayat örnekleri"
section: "physics-12"
---

# Tork ve Dönme - Açısal İvmenin Nedeni

Bir kapıyı açmak için kolu tutarsınız, menteşeye yakın itseniz kapı zor açılır. Vidayı sıkmak için uzun anahtarla daha kolay, kısa anahtarla zor. Terazinin bir kolu daha uzunsa, oradaki az ağırlık bile diğer tarafı kaldırabilir. Tüm bu durumlar **tork** kavramıyla açıklanır.

Tork, döndürme etkisi yaratan fiziksel büyüklüktür. Doğrusal harekette kuvvet (F) nasıl ivme (a) yaratıyorsa, dönme hareketinde tork (τ) açısal ivme (α) yaratır. Tork, hem kuvvetin büyüklüğüne hem de kuvvetin uygulandığı noktanın dönme eksenine olan uzaklığına bağlıdır.

Bu sayfada, torkun tanımını, nasıl hesaplandığını, hangi faktörlere bağlı olduğunu ve Newton'un ikinci yasasının dönme hareketindeki karşılığı olan τ = Iα ilişkisini öğreneceğiz. Kapı kolundan teraziye, vidalama anahtarından çocuk parkındaki tahtaravallıya kadar birçok örnek inceleyeceğiz.

> **[CALLOUT:info|Tork Nedir?]**
> Tork (τ, tau harfi ile gösterilir), bir kuvvetin bir cismi dönme ekseni etrafında döndürme etkisinin ölçüsüdür. Tork = Kuvvet × Moment Kolu (τ = r × F). Birim: N·m (Newton-metre). Tork ne kadar büyükse, döndürme etkisi o kadar güçlüdür. Kapıyı menteşeden uzak tutarsanız daha az kuvvetle dönderürsünüz - çünkü tork artar!

## Tork Tanımı ve Formülü

**Tork**, bir kuvvetin dönme ekseni etrafında yarattığı döndürme etkisidir.

**[KEYCONCEPTS: Tork Temel Kavramlar]**
- **Tanım (Vektörel)**: τ = r × F (konum vektörü × kuvvet vektörü)
- **Büyüklük**: τ = rF sin(θ) (r: kol uzunluğu, F: kuvvet, θ: aralarındaki açı)
- **Dik durumda**: τ = rF (θ = 90° için, en etkili)
- **Birim**: N·m (Newton-metre) veya J (joule - aynı birim, farklı anlam)
- **Yön**: Sağ el kuralı (parmaklar F yönünde, başparmak τ yönünde)
- **İşaret**: Saat yönünde (-), saat yönü tersine (+) (genelde)

### Moment Kolu (Kaldıraç Kolu)

**Moment kolu (r_⊥)**, kuvvetin dönme eksenine olan **dik uzaklığıdır**.

**Üç eşdeğer tanım:**

1. **τ = rF sin(θ)**: r ve F arasındaki açı θ
2. **τ = r_⊥ F**: r_⊥ = r sin(θ) (moment kolu)
3. **τ = rF_⊥**: F_⊥ = F sin(θ) (kuvvetin dik bileşeni)

> **[CALLOUT:tip|Moment Kolu = Dik Mesafe!]**
> Moment kolu, kuvvet doğrultusundan dönme eksenine çizilen **dik mesafedir**.
>
> **Örnek:** Kapı kolu:
> - Menteşe = Dönme ekseni
> - Kuvvet doğrultusu = Tuttuğunuz yön
> - Moment kolu = Menteşeden kuvvet doğrultusuna dik mesafe
>
> Kuvvet menteşeye doğruysa (θ=0°) → r_⊥ = 0 → τ = 0 (kapı dönmez!)

**[STEPGUIDE: Tork Hesaplama Adımları]**

**Adım 1: Dönme Eksenini Belirle**
Cisim hangi nokta etrafında dönüyor? (Menteşe, pivot, temas noktası vb.)

**Adım 2: Konum Vektörünü Bul**
r = Dönme ekseninden kuvvetin uygulandığı noktaya vektör

**Adım 3: Kuvvet Vektörünü Belirle**
F = Uygulanan kuvvetin büyüklüğü ve yönü

**Adım 4: Açıyı Bul**
θ = r ve F arasındaki açı

**Adım 5: Tork Hesapla**
- **Yöntem 1**: τ = rF sin(θ)
- **Yöntem 2**: Moment kolunu bul (r_⊥ = r sin θ), τ = r_⊥ F
- **Yöntem 3**: Kuvvetin dik bileşenini bul (F_⊥ = F sin θ), τ = rF_⊥

**Adım 6: İşareti Belirle**
Saat yönü tersine (+), saat yönünde (-)

## Tork Örnekleri - Günlük Hayat

### 1. Kapı Açma

Bir kapının menteşesi dönme eksenidir. Kapı genişliği d = 0.8 m.

**Durum A: Kolu Tutma (r = 0.8 m, F = 20 N, θ = 90°)**
τ = rF sin(90°) = 0.8 × 20 × 1 = **16 N·m**

**Durum B: Ortadan İtme (r = 0.4 m, F = 20 N, θ = 90°)**
τ = 0.4 × 20 × 1 = **8 N·m** (Yarı etkili!)

**Durum C: Menteşeye Yakın (r = 0.1 m, F = 20 N, θ = 90°)**
τ = 0.1 × 20 × 1 = **2 N·m** (Çok zayıf!)

**Durum D: Menteşeye Doğru İtme (r = 0.8 m, F = 20 N, θ = 0°)**
τ = 0.8 × 20 × sin(0°) = 0.8 × 20 × 0 = **0 N·m** (Kapı dönmez!)

**Sonuç:** Kapı kolu neden dışarıda? Maksimum tork için (r maksimum)!

### 2. Vidalama Anahtarı (Tornavida)

Bir vidayı sıkmak için gerekli tork τ = 30 N·m.

**Kısa anahtar (r = 0.15 m):**
τ = rF → F = τ/r = 30/0.15 = **200 N** (Çok güçlü tutmalısınız!)

**Uzun anahtar (r = 0.30 m):**
F = 30/0.30 = **100 N** (Yarı kuvvet yeter!)

**Elektrikli vidalama (tork sınırlı):**
Elektrikli vidalama anahtarları 50-100 N·m tork verebilir. Elle ulaşılmaz!

> **[CALLOUT:success|Mühendislik Tasarımı]**
> **Neden uzun kol?**
> - τ = rF → Sabit τ için r arttıkça F azalır
> - İnsan kuvveti sınırlı (~50-100 N)
> - Uzun kol ile daha az kuvvetle daha fazla tork
> - Mekanik avantaj: MA = r_uzun / r_kısa
>
> **Örnekler:**
> - Vidalama anahtarı: Uzun sap
> - İngiliz anahtarı: Ayarlanabilir uzunluk
> - Cırcır: Küçük dönme, büyük tork
> - Kaldıraç: "Dünyayı yerinden oynatırım" (Arşimet)

### 3. Tekerlek - Sürtünme Torku

Bir bisiklet tekerleği (r = 0.35 m) duruyorken pedala F = 150 N kuvvet uygulanıyor. Zincir tekerlek dişlisine (r_dişli = 0.08 m) bağlı. Tekerlek üzerinde tork kaçtır?

**Pedal torku:**
τ_pedal = r_pedal × F_pedal = 0.17 m × 150 N = 25.5 N·m (pedal kolunun yarısı)

**Dişli sistemi:**
Zincir kuvveti: F_zincir = τ_pedal / r_dişli_pedal
(Gerçekte dişli oranına bağlı, basit model)

Tekerlek torku: τ_tekerlek = F_zincir × r_dişli_tekerlek

**Mekanik avantaj:** Dişli oranı ile tork değişir (küçük dişli → yüksek hız, büyük dişli → yüksek tork)

### 4. Tahtaravalli (Denge)

Bir tahtaravallının ortası (fulcrum) dönme eksenidir. Soldaki çocuk m₁ = 30 kg, r₁ = 2 m mesafede. Sağdaki çocuk m₂ = 40 kg. Denge için r₂ kaç olmalı?

**Denge şartı:** Σ τ = 0 (net tork sıfır)

Sol taraf torku (saat yönü tersine, +):
τ₁ = r₁ × m₁g = 2 × 30 × 9.8 = 588 N·m

Sağ taraf torku (saat yönünde, -):
τ₂ = r₂ × m₂g = r₂ × 40 × 9.8 = 392r₂ N·m

**Denge:**
τ₁ = τ₂
588 = 392r₂
r₂ = 588/392 = **1.5 m**

**Sonuç:** Daha ağır çocuk merkeze daha yakın oturmalı!

**Genel kural:** m₁r₁ = m₂r₂ (kütle × kol = sabit)

## Newton'un İkinci Yasası - Dönme Formu

Doğrusal harekette: F = ma (kuvvet = kütle × ivme)

Dönme hareketinde: **τ = Iα** (tork = eylemsizlik momenti × açısal ivme)

**[KEYCONCEPTS: τ = Iα İlişkisi]**
- **Tork (τ)**: Dönme eksenine etki eden net tork (N·m)
- **Eylemsizlik momenti (I)**: Dönme direnci (kg·m²)
- **Açısal ivme (α)**: Açısal hızın değişim hızı (rad/s²)
- **Analoji**: F = ma gibi (kuvvet → tork, kütle → I, ivme → α)
- **Sonuç**: Tork büyükse α büyük (hızlı açısal ivme), I büyükse α küçük (zor hızlanır)

### τ = Iα Türetmesi

Rijit bir cisim dönme ekseni etrafında dönüyor. Cismi küçük parçacıklara bölelim.

**[STEPGUIDE: τ = Iα Formülü Türetme]**

**Adım 1: Bir Parçacık İçin**
Parçacık i: kütlesi mᵢ, ekseneden uzaklığı rᵢ

Teğetsel kuvvet: Fₜ,ᵢ = mᵢaₜ,ᵢ
Teğetsel ivme: aₜ,ᵢ = rᵢα (tüm cisim α ile döner)

**Adım 2: Kuvvet ve İvme İlişkisi**
Fₜ,ᵢ = mᵢ(rᵢα) = mᵢrᵢα

**Adım 3: Parçacığın Torku**
τᵢ = rᵢFₜ,ᵢ = rᵢ(mᵢrᵢα) = mᵢrᵢ²α

**Adım 4: Toplam Tork**
τ_toplam = Σ τᵢ = Σ(mᵢrᵢ²α) = α × Σ(mᵢrᵢ²)

**Adım 5: Eylemsizlik Momenti**
I = Σ(mᵢrᵢ²) → **τ = Iα**

**[COMPARISONTABLE: Doğrusal vs Dönme - Newton II]**

| Kavram | Doğrusal Hareket | Dönme Hareketi |
|--------|------------------|----------------|
| **Neden** | Kuvvet (F) | Tork (τ) |
| **Direnç** | Kütle (m) | Eylemsizlik momenti (I) |
| **Sonuç** | İvme (a) | Açısal ivme (α) |
| **Newton II** | F = ma | τ = Iα |
| **Birim** | N = kg·m/s² | N·m = kg·m²·rad/s² |
| **Örnek** | 10 N kuvvet, 2 kg cisim → a = 5 m/s² | 10 N·m tork, 2 kg·m² cisim → α = 5 rad/s² |

**[CODEBLOCK: latex, title: Tork ve Dönme Formülleri]**
```
TORK TANIMI:

Vektörel Form:
τ = r × F  (vektörel çarpım)

Skaler Büyüklük:
τ = rF sin(θ)       [genel]
τ = rF              [dik, θ=90°]
τ = r_⊥ × F         [moment kolu kullanarak]
τ = r × F_⊥         [dik bileşen kullanarak]

Moment Kolu:
r_⊥ = r sin(θ)      [dik mesafe]

NEWTON'UN İKİNCİ YASASI (Dönme):
τ = Iα

τ: Net tork (N·m)
I: Eylemsizlik momenti (kg·m²)
α: Açısal ivme (rad/s²)

Sonuç:
α = τ / I           [tork büyük → ivme büyük]
                    [I büyük → ivme küçük]

İlişkiler:
α = Δω / Δt
ω = ω₀ + αt
θ = θ₀ + ω₀t + ½αt²
v_t = rω            [teğetsel hız]
a_t = rα            [teğetsel ivme]

Denge Şartı:
Σ τ = 0             [net tork sıfır, dönüş yok]

Birim:
[τ] = N·m = kg·m²/s²
[I] = kg·m²
[α] = rad/s²
```

## Problem Örnekleri

**Örnek 1: Kapı Kolu - Tork Hesabı**

Kapı genişliği 90 cm. Koldan 15 N kuvvetle dik açıyla itiyorsunuz. Tork kaçtır?

**Çözüm:**
r = 0.9 m, F = 15 N, θ = 90° (dik)
τ = rF sin(θ) = 0.9 × 15 × 1 = **13.5 N·m**

**Yorum:** Bu tork, kapının açılmasını sağlar.

---

**Örnek 2: Açılı Kuvvet**

Kapı koluyla 45° açıyla 20 N kuvvet uyguluyorsunuz. Kapı genişliği 80 cm. Tork kaçtır?

**Çözüm:**
r = 0.8 m, F = 20 N, θ = 45°

τ = rF sin(θ) = 0.8 × 20 × sin(45°)
τ = 16 × 0.707 ≈ **11.3 N·m**

**Karşılaştırma:**
Dik itseydik (θ=90°): τ = 16 N·m olurdu.
45° ile %29 daha az etkili (sin 45° = 0.707)

---

**Örnek 3: Tekerlek İvmesi - τ = Iα**

Yarıçapı r = 0.4 m, kütlesi M = 10 kg olan disk şeklinde bir tekerlek (I = ½Mr²) durgun durumdayken kenarına F = 50 N teğet kuvvet uygulanıyor. Açısal ivme kaçtır?

**Çözüm:**

**Eylemsizlik momenti:**
I = ½Mr² = ½ × 10 × 0.4² = 0.8 kg·m²

**Tork:**
τ = rF = 0.4 × 50 = 20 N·m (teğet, θ=90°)

**Açısal ivme:**
τ = Iα
α = τ/I = 20/0.8 = **25 rad/s²**

**Yorum:** Tekerlek saniyede 25 rad/s hızlanır (yaklaşık 4 devir/s²).

---

**Örnek 4: Çoklu Tork - Net Tork**

Bir çubuk (uzunluk L = 2 m) menteşe ile bir ucundan tutturulmuş. Sol ucunda (r₁ = 2 m) F₁ = 10 N aşağı, ortasında (r₂ = 1 m) F₂ = 15 N yukarı kuvvet uygulanıyor. Net tork kaçtır?

**Çözüm:**

**Sol uç (aşağı, saat yönünde, -):**
τ₁ = r₁F₁ = 2 × 10 = 20 N·m (-)

**Orta (yukarı, saat yönü tersine, +):**
τ₂ = r₂F₂ = 1 × 15 = 15 N·m (+)

**Net tork:**
τ_net = τ₂ - τ₁ = 15 - 20 = **-5 N·m**

**Yorum:** Net tork saat yönünde (negatif), çubuk saat yönünde dönmeye başlar.

---

**Örnek 5: Tekerlek Durduruluyor**

Yarıçapı r = 0.5 m, I = 2 kg·m² olan bir tekerlek ω₀ = 20 rad/s hızla dönüyor. Kenarına sabit sürtünme kuvveti f = 8 N uygulanarak duruduruluyor. Kaç saniyede durur?

**Çözüm:**

**Tork (sürtünme, ters yönde):**
τ = -rf = -0.5 × 8 = -4 N·m (negatif, yavaşlatır)

**Açısal ivme:**
α = τ/I = -4/2 = **-2 rad/s²** (yavaşlama)

**Durma zamanı:**
ω = ω₀ + αt
0 = 20 + (-2)t
2t = 20
t = **10 saniye**

**Dönüş açısı:**
θ = ω₀t + ½αt² = 20(10) + ½(-2)(10²) = 200 - 100 = **100 radyan** (yaklaşık 16 tam tur)

---

**Örnek 6: Karşılaştırma - Disk vs Halka**

Aynı kütleli (M = 5 kg) ve yarıçaplı (r = 0.3 m) bir disk ve bir halka var. Her ikisine de kenarından F = 20 N teğet kuvvet uygulanıyor. Hangisi daha hızlı açısal ivme kazanır?

**Disk:**
I_disk = ½Mr² = ½ × 5 × 0.3² = 0.225 kg·m²
τ = rF = 0.3 × 20 = 6 N·m
α_disk = τ/I = 6/0.225 = **26.7 rad/s²**

**Halka:**
I_halka = Mr² = 5 × 0.3² = 0.45 kg·m²
τ = 6 N·m (aynı)
α_halka = 6/0.45 = **13.3 rad/s²**

**Sonuç:** Disk 2 kat daha hızlı açısal ivme kazanır! (I_disk < I_halka)

> **[CALLOUT:tip|Eylemsizlik Momenti ve İvme İlişkisi]**
> α = τ/I → Aynı tork için:
> - I küçük → α büyük (hızlı hızlanır)
> - I büyük → α küçük (zor hızlanır)
>
> Disk < Silindir < Halka (kütle dağılımı)
> Disk en çabuk hızlanır, halka en yavaş!

## Problem Çözme Stratejileri

**[STEPGUIDE: Tork Problemleri İçin Rehber]**

**Adım 1: Dönme Eksenini Belirle**
- Menteşe, pivot, temas noktası?
- Eksen sabit mi, hareket ediyor mu?

**Adım 2: Tüm Kuvvetleri Göster**
- Serbest cisim diyagramı çiz
- Yerçekimi, normal, sürtünme, uygulanan kuvvetler

**Adım 3: Her Kuvvet İçin Tork Hesapla**
- τᵢ = rᵢFᵢ sin(θᵢ)
- İşaretleri belirle (+/-)

**Adım 4: Net Tork Bul**
- τ_net = Σ τᵢ
- Denge ise τ_net = 0

**Adım 5: τ = Iα veya Denge Kullan**
- Dinamik: α = τ_net / I
- Statik: Σ τ = 0

**Adım 6: İstenen Değeri Çöz**
- Kinematik: ω = ω₀ + αt, θ = ω₀t + ½αt²

## Özet ve Formül Kartı

**[KEYCONCEPTS: Öğrendikleriniz]**
- **Tork**: Döndürme etkisi, τ = rF sin(θ) veya τ = r_⊥ F
- **Moment kolu**: Kuvvet doğrultusundan eksene dik mesafe
- **τ = Iα**: Newton'un ikinci yasası (dönme formu)
- **Denge**: Σ τ = 0 (net tork sıfır, dönüş yok)
- **Uygulama**: Kapı, vidalama, tekerlek, terazı, kaldıraç
- **Prensip**: Uzun kol → Az kuvvet, çok tork (mekanik avantaj)

**[CODEBLOCK: latex, title: Tork Formülleri - Hızlı Referans]**
```
TORK:
τ = r × F = rF sin(θ)
τ = r_⊥ F              [moment kolu]
τ = r F_⊥              [dik bileşen]

NEWTON İKİNCİ YASA (Dönme):
τ = Iα

α = τ / I              [açısal ivme]

KİNEMATİK (Sabit α):
ω = ω₀ + αt
θ = ω₀t + ½αt²
ω² = ω₀² + 2αθ

DENGE:
Σ τ = 0                [statik denge]
Σ F = 0                [öteleme dengesi]

TAHTARAVALLI:
m₁r₁ = m₂r₂            [denge şartı]

MEKANİK AVANTAJ:
MA = r_uzun / r_kısa   [kaldıraç avantajı]
F_giriş × r_giriş = F_çıkış × r_çıkış

Birim:
[τ] = N·m
[α] = rad/s²
[I] = kg·m²
```

> **[CALLOUT:success|Tork Konusu Tamamlandı!]**
> Döndürme etkisinin kaynağını öğrendiniz! Kapı kolunun neden dışarıda olduğunu, uzun anahtarın neden daha etkili olduğunu ve τ = Iα ilişkisini kavradınız. Bir sonraki sayfada **Eylemsizlik Momenti** konusunu derinlemesine işleyeceğiz - farklı şekiller için I formüllerini ve paralel eksen teoremini (Steiner) öğreneceğiz!

**Sonraki Sayfa:** Eylemsizlik Momenti (I hesaplamaları, Steiner teoremi) →

---

**📌 Özet:**
- Tork: Döndürme etkisi, τ = rF sin(θ)
- Moment kolu: Dik mesafe (r_⊥)
- τ = Iα: Dönme dinamiği (Newton II)
- Uzun kol → Büyük tork (mekanik avantaj)
- Denge: Σ τ = 0 (tahtaravalli)
