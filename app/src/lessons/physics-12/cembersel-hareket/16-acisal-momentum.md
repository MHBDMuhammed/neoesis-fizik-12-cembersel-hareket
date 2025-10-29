---
slug: "acisal-momentum"
title: "Açısal Momentum - Dönme Hareketi Korunumu"
order: 16
type: "text"
estimatedMinutes: 12
description: "Açısal momentum tanımı, korunum yasası ve gerçek hayat uygulamaları"
section: "physics-12"
---

# Açısal Momentum - Dönme Hareketi Korunumu

Buz pateni yapan bir sporcu kollarını açtığında yavaş dönmeye başlar, kollarını kapatınca hızı artar. Bir jimnastikçi havada dönerken vücudunu topladıkça hızlanır. Dönen bir sandalyede otururken bacaklarınızı içeri çekince sandalye daha hızlı dönmeye başlar. Tüm bu olaylarda gözlemlediğiniz şey **açısal momentumun korunumu** yasasıdır.

Açısal momentum, dönme hareketinin "momentumu"dur - tıpkı doğrusal momentumun (p = mv) öteleme hareketi için olduğu gibi. Açısal momentum korunumu, Newton'un üçüncü yasasının dönen sistemler için karşılığıdır ve evrendeki en önemli korunum yasalarından biridir.

Bu sayfada, açısal momentumun ne olduğunu, nasıl hesaplandığını, ne zaman korunduğunu ve günlük hayatta nasıl karşımıza çıktığını öğreneceğiz. Formül türetmeleri yapacak ve çeşitli problem türlerini çözeceğiz.

> **[CALLOUT:info|Açısal Momentum Nedir?]**
> Açısal momentum (L), bir cismin dönme ekseni etrafındaki "dönme miktarı"dır. Hem cismin eylemsizlik momentine (I) hem de açısal hızına (ω) bağlıdır: L = Iω. Dış tork sıfırsa açısal momentum korunur. Bu yasa, atom fiziğinden galaksi dinamiğine kadar her ölçekte geçerlidir!

## Açısal Momentum Tanımı

Açısal momentum, iki farklı şekilde tanımlanabilir:

**1. Nokta Kütle İçin (Tek Parçacık):**
Bir nokta kütlenin (m) belirli bir eksen etrafında dönerken taşıdığı açısal momentum:

**[KEYCONCEPTS: Nokta Kütle Açısal Momentum]**
- **Tanım**: L = r × p = r × mv (vektörel çarpım)
- **Büyüklük**: L = mvr sin(θ) (θ: r ile v arasındaki açı)
- **Dik durumda**: L = mvr (çembersel harekette θ = 90°)
- **Birim**: kg·m²/s veya J·s
- **Yön**: Sağ el kuralı (parmaklar v yönünde, başparmak L yönünde)

**2. Dönen Cisim İçin (Rijit Cisim):**
Eylemsizlik momenti I olan bir cismin açısal hızı ω ise:

**[KEYCONCEPTS: Rijit Cisim Açısal Momentum]**
- **Tanım**: L = Iω
- **I**: Eylemsizlik momenti (kg·m²)
- **ω**: Açısal hız (rad/s)
- **Analoji**: p = mv gibi (momentum = kütle × hız)
- **Birim**: kg·m²/s

> **[CALLOUT:tip|Doğrusal vs Açısal Analoji]**
> **Doğrusal Hareket:**
> - Momentum: p = mv
> - Kütle: m (eylemsizlik ölçüsü)
> - Hız: v
>
> **Açısal Hareket:**
> - Açısal Momentum: L = Iω
> - Eylemsizlik momenti: I (dönme eylemsizliği)
> - Açısal hız: ω
>
> Her doğrusal kavramın açısal karşılığı var!

## Açısal Momentum Formülü Türetmesi

**Nokta Kütle İçin:**

Çember üzerinde dönen bir nokta kütle (m) düşünelim. Yarıçap r, teğetsel hız v.

**[STEPGUIDE: L = mvr Türetmesi]**

**Adım 1: Doğrusal Momentum**
p = mv (teğetsel yönde)

**Adım 2: Vektörel Çarpım**
L = r × p (konum vektörü × momentum vektörü)

**Adım 3: Büyüklük Hesabı**
|L| = r × p × sin(θ)

Çembersel harekette r ⊥ v (dik) → θ = 90° → sin(90°) = 1

**Adım 4: Final Formül**
L = mvr

**Rijit Cisim İçin:**

Eylemsizlik momenti I = Σmᵢrᵢ² olan bir cisim ω açısal hızıyla dönüyor.

**[STEPGUIDE: L = Iω Türetmesi]**

**Adım 1: Her Parçacık İçin**
Cismi küçük parçacıklara bölelim. Her biri mᵢ kütleli, rᵢ mesafede.

**Adım 2: Bir Parçacığın Açısal Momentumu**
Lᵢ = mᵢvᵢrᵢ

**Adım 3: v = ωr İlişkisi**
vᵢ = ωrᵢ → Lᵢ = mᵢ(ωrᵢ)rᵢ = mᵢrᵢ²ω

**Adım 4: Toplam Açısal Momentum**
L = ΣLᵢ = Σ(mᵢrᵢ²ω) = ω × Σ(mᵢrᵢ²)

**Adım 5: Eylemsizlik Momenti Tanımı**
I = Σ(mᵢrᵢ²) → **L = Iω**

**[CODEBLOCK: latex, title: Açısal Momentum Formülleri]**
```
AÇISAL MOMENTUM TANIMI:

Nokta Kütle:
L = mvr = r × p
L = mvr sin(θ)   [genel]
L = mvr          [çembersel, θ=90°]

Rijit Cisim:
L = Iω

İlişkiler:
I = Σmr²         [eylemsizlik momenti]
v = ωr           [teğetsel hız]
L = mvr = m(ωr)r = mr²ω = Iω  [nokta kütle özel durum]

Birim:
[L] = kg·m²/s = J·s (joule-saniye)

Yön:
Sağ el kuralı: Parmaklar dönüş yönünde, başparmak L yönünde
```

## Açısal Momentum Korunum Yasası

Açısal momentum korunumu, fiziğin en güçlü ve evrensel yasalarından biridir.

**[KEYCONCEPTS: Açısal Momentum Korunumu]**
- **Yasa**: Dış tork (τ_dış) sıfırsa, sistemin toplam açısal momentumu sabittir
- **Matematiksel**: τ_dış = 0 ⟹ L_i = L_f (korunur)
- **Formül**: I₁ω₁ = I₂ω₂ (eylemsizlik momenti değişirse açısal hız değişir)
- **Koşul**: İzole sistem (dış tork yok)
- **Analoji**: Momentum korunumu (F_dış = 0 ⟹ p_i = p_f)

> **[CALLOUT:warning|Önemli Fark: Momentum vs Açısal Momentum]**
> **Doğrusal Momentum Korunumu:**
> Dış kuvvet sıfırsa: F_dış = 0 → p = sabit
>
> **Açısal Momentum Korunumu:**
> Dış tork sıfırsa: τ_dış = 0 → L = sabit
>
> **Kritik:** Kuvvet olsa bile tork sıfır olabilir! (Kuvvet merkeze doğruysa τ = r×F = 0)

### Açısal Momentum Korunumunun Sonuçları

**I azalırsa → ω artar** (hız artar)
**I artarsa → ω azalır** (hız azalır)

**Örnek Durumlar:**

1. **Buz Patencisi**: Kollar kapalı → I küçük → ω büyük (hızlı dönüş)
2. **Dalışçı**: Vücut toplu → I küçük → ω büyük (hızlı takla)
3. **Gezegen**: Güneşe yakın → r küçük → I küçük → ω büyük (hızlı hareket)

**[COMPARISONTABLE: Eylemsizlik Momenti vs Açısal Hız]**

| Durum | Eylemsizlik Momenti (I) | Açısal Hız (ω) | Açıklama |
|-------|------------------------|---------------|----------|
| **Kollar açık** | Büyük | Küçük | Kütle uzakta, yavaş dönüş |
| **Kollar kapalı** | Küçük | Büyük | Kütle yakında, hızlı dönüş |
| **Vücut açık** | Büyük | Küçük | Yavaş takla |
| **Vücut toplu** | Küçük | Büyük | Hızlı takla |
| **Gezegen (uzak)** | Büyük | Küçük | Yavaş yörünge hareketi |
| **Gezegen (yakın)** | Küçük | Büyük | Hızlı yörünge hareketi |

## Gerçek Hayattan Örnekler

### 1. Buz Pateni - Döngü (Spin)

Bir buz patencisi dönerken kollarını açıp kapatarak hızını kontrol eder.

**Fiziksel Analiz:**

Başlangıç (kollar açık):
- I₁ = büyük (kütlenin büyük kısmı uzakta)
- ω₁ = küçük (yavaş dönüş)
- L₁ = I₁ω₁

Bitiş (kollar kapalı):
- I₂ = küçük (kütlenin tamamı merkeze yakın)
- ω₂ = büyük (hızlı dönüş)
- L₂ = I₂ω₂

**Korunum:** L₁ = L₂ → I₁ω₁ = I₂ω₂

**Sonuç:** I₂ < I₁ ise ω₂ > ω₁ (hız artar)

**Tipik Değerler:**
- Kollar açık: I₁ ≈ 5 kg·m², ω₁ = 2 rad/s → L = 10 kg·m²/s
- Kollar kapalı: I₂ ≈ 1 kg·m², ω₂ = ? → 1 × ω₂ = 10 → ω₂ = 10 rad/s (5 kat hızlandı!)

### 2. Dönen Sandalye Deneyi

Döner sandalyede otururken bir ağırlık tutup kollarınızı açıp kapatın.

**Deney:**
1. Sandalyeye oturun, her iki elde 2 kg ağırlık tutun
2. Kollarınızı uzatın (r ≈ 0.7 m)
3. Birisi sizi döndürsün (ω₁ ≈ 1 rad/s)
4. Kollarınızı içeri çekin (r ≈ 0.2 m)
5. Hızınız artar! (ω₂ ≈ 3-5 rad/s)

**Neden?** I₁ω₁ = I₂ω₂, I azaldı → ω arttı

> **[CALLOUT:success|Kendiniz Deneyin!]**
> Döner sandalye bulamazsanız:
> - Yerde oturup ayaklarınızı kaldırın
> - Kollarınızı açın, birisi sizi döndürsün
> - Kollarınızı kapatın → Hızlanırsınız!
> - Fizik kanunlarını kendi vücudunuzla hissedin!

### 3. Gezegen Hareketi - Kepler'in İkinci Yasası

Gezegenler Güneş etrafında eliptik yörüngede döner. Güneşe yakınken hızlanır, uzakken yavaşlar.

**Fiziksel Açıklama:**

**Güneşe yakın (perihelion):**
- r küçük → I = mr² küçük → ω büyük → v = ωr büyük

**Güneşten uzak (aphelion):**
- r büyük → I = mr² büyük → ω küçük → v = ωr küçük

**Kepler'in 2. Yasası:** Gezegen Güneş'e bakan açısal momentum korunur → Alan hızı sabittir (eşit sürelerde eşit alan tarar).

### 4. Jimnastikçi Havada Takla

Jimnastikçi havadayken dış tork yoktur (yerçekimi merkeze doğru, τ = 0). Açısal momentum korunur.

**Strateji:**
- **Havaya zıpla:** Vücut düz, hafif dönüş başlat (ω₁ küçük)
- **Havadayken:** Vücudu topla (I azalır → ω artar) → Hızlı takla
- **İnişten önce:** Vücudu aç (I artar → ω azalır) → Yavaş, kontrollü iniş

**Hesap Örneği:**
- Düz duruş: I₁ = 15 kg·m², ω₁ = 1 rad/s → L = 15 kg·m²/s
- Toplu duruş: I₂ = 3 kg·m², ω₂ = ? → 3ω₂ = 15 → ω₂ = 5 rad/s (5 kat hızlandı!)

### 5. Kedi Havada Nasıl Düşer?

Kediler sırt üstü düşse bile havada dönüp ayaklarının üzerine düşer. Nasıl?

**Açıklama:**
- Başlangıç açısal momentumu sıfır (L = 0)
- Hava sürtünmesi ihmal edilir (τ_dış ≈ 0) → L korunmalı
- Kedi vücudunun ön ve arka kısmını zıt yönde döndürür
- Ön kısım: I küçük, ω büyük (kompakt, hızlı dönüş)
- Arka kısım: I büyük, ω küçük (uzun, yavaş dönüş)
- Toplam açısal momentum: L = I_ön × ω_ön - I_arka × ω_arka ≈ 0 (korundu!)
- Ama net dönüş oldu: Kedi ayaklarının üzerine düştü

**Fizik:** Açısal momentum korunumu + dahili tork kullanımı

## Problem Örnekleri

**Örnek 1: Buz Patencisi - Temel Hesaplama**

Bir buz patencisi kolları açıkken I₁ = 4.5 kg·m², ω₁ = 3 rad/s hızla dönüyor. Kollarını kapatınca I₂ = 1.2 kg·m² oluyor. Yeni açısal hızı kaçtır?

**Çözüm:**
Dış tork yok (buz sürtünmesiz) → Açısal momentum korunur

L₁ = L₂
I₁ω₁ = I₂ω₂

ω₂ = (I₁/I₂) × ω₁
ω₂ = (4.5/1.2) × 3
ω₂ = 3.75 × 3
ω₂ = **11.25 rad/s**

**Yorum:** Eylemsizlik momenti 3.75 kat azaldı, açısal hız 3.75 kat arttı!

---

**Örnek 2: Döner Platform - İki Kişi**

Döner platform (I_platform = 200 kg·m²) ω₀ = 0.5 rad/s hızla dönüyor. Üzerinde m = 60 kg kütleli bir kişi r = 2 m mesafede duruyor. Kişi merkeze yürüyüp r = 0.5 m mesafeye gelirse açısal hız ne olur?

**Çözüm:**

**Başlangıç:**
I_kişi_1 = mr₁² = 60 × 2² = 240 kg·m²
I_toplam_1 = I_platform + I_kişi_1 = 200 + 240 = 440 kg·m²
L₁ = I₁ω₀ = 440 × 0.5 = 220 kg·m²/s

**Bitiş:**
I_kişi_2 = mr₂² = 60 × 0.5² = 15 kg·m²
I_toplam_2 = 200 + 15 = 215 kg·m²

**Açısal momentum korunumu:**
L₁ = L₂
440 × 0.5 = 215 × ω_f
220 = 215ω_f
ω_f = 220/215 ≈ **1.02 rad/s**

**Yorum:** Kişi merkeze yaklaştı, I azaldı, ω arttı (2 katına çıktı).

---

**Örnek 3: Nokta Kütle Çembersel Hareket**

m = 2 kg kütle r = 1.5 m yarıçaplı çemberde v = 4 m/s hızla dönüyor. Açısal momentumu kaçtır?

**Çözüm:**
L = mvr
L = 2 × 4 × 1.5
L = **12 kg·m²/s**

**Alternatif yöntem:**
ω = v/r = 4/1.5 = 2.67 rad/s
I = mr² = 2 × 1.5² = 4.5 kg·m²
L = Iω = 4.5 × 2.67 = **12 kg·m²/s** ✓

---

**Örnek 4: İp Kısalması**

Bir cisim ipe bağlı çemberde dönüyor. İp delikten çekilerek yarıçap r₁ = 0.8 m'den r₂ = 0.4 m'ye düşüyor. Başlangıç hızı v₁ = 3 m/s ise son hız v₂ kaçtır? [m = 1 kg]

**Çözüm:**
İp gerilmesi merkeze doğru, tork oluşturmaz (τ = r × T = 0, paralel) → L korunur

**Yöntem 1: L = mvr**
L₁ = L₂
m v₁ r₁ = m v₂ r₂
v₂ = v₁ × (r₁/r₂)
v₂ = 3 × (0.8/0.4)
v₂ = 3 × 2
v₂ = **6 m/s**

**Yöntem 2: L = Iω**
I₁ω₁ = I₂ω₂
mr₁² × (v₁/r₁) = mr₂² × (v₂/r₂)
r₁v₁ = r₂v₂
v₂ = v₁(r₁/r₂) = 6 m/s ✓

**Yorum:** Yarıçap yarıya indi, hız 2 katına çıktı!

---

**Örnek 5: Kinetik Enerji Değişimi**

Örnek 4'teki cismin başlangıç ve bitiş kinetik enerjilerini karşılaştırın. Enerji korunuyor mu?

**Çözüm:**

**Başlangıç:**
KE₁ = ½mv₁² = ½ × 1 × 3² = 4.5 J

**Bitiş:**
KE₂ = ½mv₂² = ½ × 1 × 6² = 18 J

**Enerji farkı:**
ΔKE = KE₂ - KE₁ = 18 - 4.5 = **13.5 J arttı!**

**Açıklama:**
Enerji korunmuyor! İp çekme işi yapıldı (W = ΔKE = 13.5 J). İp çekmek için kuvvet gerekir, bu kuvvet iş yapar ve kinetik enerji artar.

**Önemli:** Açısal momentum korunur, ama enerji korunmaz (dış iş yapılıyor)!

> **[CALLOUT:warning|Kritik Nokta: L Korunur, E Korunmaz!]**
> Açısal momentum korunduğunda (τ_dış = 0) enerji korunmak zorunda değildir!
> - İç kuvvetler iş yapabilir (kas kuvveti, ip çekme, vb.)
> - Bu iş kinetik enerjiyi değiştirir
> - Ama açısal momentum korunur (tork sıfır ise)
>
> **Analoji:** Döner sandalyede kollarınızı çekerken kas iş yapar, enerji artar, ama L korunur!

## Problem Çözme Stratejileri

**[STEPGUIDE: Açısal Momentum Problemleri İçin Adımlar]**

**Adım 1: Sistem Tanımlama**
- Hangi objeler dönüyor?
- Hangi eksen etrafında dönme var?
- İzole sistem mi? (Dış tork var mı?)

**Adım 2: Dış Tork Kontrolü**
- Dış tork sıfır mı? → τ_dış = ΣrF sin(θ)
- Kuvvetler merkeze doğru mu? → τ = 0
- Sürtünme var mı? (Varsa τ ≠ 0, L korunmaz)

**Adım 3: Eylemsizlik Momentleri Hesapla**
- Başlangıç: I₁ = ?
- Bitiş: I₂ = ?
- Formüller: I = mr² (nokta), I = Σmr² (sistem)

**Adım 4: Açısal Momentum Korunumu Uygula**
- L₁ = L₂
- I₁ω₁ = I₂ω₂
- veya m₁v₁r₁ = m₂v₂r₂

**Adım 5: İstenen Değeri Bul**
- ω₂ = (I₁/I₂)ω₁
- v₂ = v₁(r₁/r₂)
- T₂ = T₁(I₂/I₁)

**Adım 6: Enerji Kontrolü (Gerekirse)**
- KE = ½Iω² (dönme)
- ΔKE = KE₂ - KE₁
- İş yapıldı mı? W = ΔKE

## Özet ve Formül Kartı

**[KEYCONCEPTS: Öğrendikleriniz]**
- **Açısal momentum**: L = Iω (rijit cisim), L = mvr (nokta kütle)
- **Korunum yasası**: τ_dış = 0 → L_i = L_f
- **Sonuç**: I azalırsa ω artar, I artarsa ω azalır
- **Gerçek hayat**: Buz pateni, jimnastik, gezegen hareketi
- **Önemli**: L korunur, ama E korunmayabilir (iş yapılırsa)
- **Uygulama**: Dönen sistemlerde hız kontrolü

**[CODEBLOCK: latex, title: Açısal Momentum Formülleri - Hızlı Referans]**
```
AÇISAL MOMENTUM:

Tanım:
L = Iω              [rijit cisim]
L = mvr             [nokta kütle, çembersel]
L = r × p           [vektörel form]

Korunum Yasası:
τ_dış = 0  →  L_i = L_f

I₁ω₁ = I₂ω₂         [eylemsizlik değişimi]
m₁v₁r₁ = m₂v₂r₂     [nokta kütle]

Eylemsizlik Momenti:
I = mr²             [nokta kütle]
I = Σmᵢrᵢ²          [sistem]

İlişkiler:
v = ωr              [teğetsel hız]
T = 2π/ω            [periyot]
KE_rot = ½Iω²       [dönme kinetik enerjisi]

Sonuç:
I ↓ → ω ↑           [eylemsizlik azalırsa hız artar]
I ↑ → ω ↓           [eylemsizlik artarsa hız azalır]

Enerji Değişimi:
ΔKE = ½I₂ω₂² - ½I₁ω₁²
W = ΔKE             [iş-enerji teoremi]

Birim:
[L] = kg·m²/s = J·s
[I] = kg·m²
[ω] = rad/s
```

> **[CALLOUT:success|Açısal Momentum Tamamlandı!]**
> Dönme hareketinin momentumunu öğrendiniz! Artık buz patencilerin neden hızlandığını, jimnastikçilerin havada nasıl takla attığını ve gezegenlerin neden Güneşe yakınken hızlandığını biliyorsunuz. Bir sonraki sayfada **Tork ve Dönme** ilişkisini inceleyeceğiz - açısal momentumun nasıl değiştiğini öğreneceğiz!

**Sonraki Sayfa:** Tork ve Dönme (τ = Iα) →

---

**📌 Özet:**
- Açısal momentum: L = Iω (dönme "momentumu")
- Korunum yasası: Dış tork sıfırsa L sabittir
- Sonuç: I azalırsa ω artar (buz pateni etkisi)
- Enerji korunmayabilir, ama L korunur (tork sıfırsa)
- Gerçek hayat: Buz pateni, jimnastik, gezegen, kedi düşüşü
