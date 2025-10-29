---
slug: "eylemsizlik-momenti"
title: "Eylemsizlik Momenti - Dönme Direnci"
order: 18
type: "text"
estimatedMinutes: 13
description: "Eylemsizlik momenti hesaplamaları, basit cisimler ve Steiner (paralel eksen) teoremi"
section: "physics-12"
---

# Eylemsizlik Momenti - Dönme Direnci

İki tekerlek aynı kütlede ama biri içi dolu disk, diğeri halka. İkisini de aynı kuvvetle iterseniz, disk daha hızlı hızlanır. Neden? Çünkü halkanın **eylemsizlik momenti** daha büyüktür - kütlesi merkezden daha uzaktadır.

Eylemsizlik momenti (I), bir cismin dönme hareketindeki "direncini" ölçer. Doğrusal hareketteki kütle (m) ne ise, dönme hareketi için eylemsizlik momenti (I) odur. Ama I sadece kütle değil, aynı zamanda kütlenin dönme eksenine göre **dağılımına** da bağlıdır. Aynı kütleli iki cisim bile farklı I'ye sahip olabilir!

Bu sayfada, eylemsizlik momentinin tanımını, farklı şekiller için formüllerini, paralel eksen teoremini (Steiner teoremi) ve pratik hesaplama yöntemlerini öğreneceğiz. Çubuktan diske, küreden halka kadar çeşitli cisim türlerini inceleyeceğiz.

> **[CALLOUT:info|Eylemsizlik Momenti Nedir?]**
> Eylemsizlik momenti (I), bir cismin dönme ekseni etrafında dönmeye karşı gösterdiği dirençtir. I = Σmr² formülüyle hesaplanır (kütle × mesafe²'nin toplamı). Birim: kg·m². I ne kadar büyükse, cisim o kadar zor döner (daha büyük tork gerekir). Kütle eksenin uzağındaysa I büyük, yakınsa I küçük!

## Eylemsizlik Momenti Tanımı

Eylemsizlik momenti, kütlenin dönme eksenine göre dağılımının bir ölçüsüdür.

**[KEYCONCEPTS: Eylemsizlik Momenti Temel Kavramlar]**
- **Tanım**: I = Σmᵢrᵢ² (her kütle parçacığının m × r² toplamı)
- **Birim**: kg·m²
- **Sürekli cisim**: I = ∫ r² dm (integral formu)
- **Bağımlılık**: Hem kütleye hem dönme eksenine bağlı
- **Analoji**: Kütle (m) gibi - ama dönme için
- **Özellik**: Eksen değişince I değişir (paralel eksen teoremi)

### Nokta Kütle İçin

En basit durum: Tek bir nokta kütle m, eksenden r uzaklıkta.

**I = mr²**

**Örnek:** m = 2 kg kütle, r = 1.5 m mesafede
I = 2 × 1.5² = 2 × 2.25 = **4.5 kg·m²**

### Çoklu Nokta Kütleler

Birden fazla nokta kütle varsa, hepsinin katkısı toplanır.

**I = Σmᵢrᵢ² = m₁r₁² + m₂r₂² + m₃r₃² + ...**

**Örnek:** İki kütle:
- m₁ = 3 kg, r₁ = 1 m → I₁ = 3 × 1² = 3 kg·m²
- m₂ = 2 kg, r₂ = 2 m → I₂ = 2 × 2² = 8 kg·m²
- **I_toplam = 3 + 8 = 11 kg·m²**

> **[CALLOUT:warning|r² Bağımlılığı - Kritik!]**
> Eylemsizlik momenti mesafenin **karesine** bağlıdır!
>
> **Sonuçlar:**
> - Kütle 2 kat uzaklaşırsa I **4 kat** artar
> - Kütle 3 kat uzaklaşırsa I **9 kat** artar
> - Uzak kütlelerin katkısı çok büyüktür!
>
> **Örnek:** Buz patencisi kollarını açınca I çok artar çünkü r² büyür!

## Basit Cisimler için Eylemsizlik Momenti Formülleri

Farklı şekiller için I formülleri integral hesabıyla türetilir. Sınavlarda bu formüller verilir, ezberlemek gerekmez ama bilmek faydalıdır.

**[COMPARISONTABLE: Cisim Türleri ve Eylemsizlik Momentleri]**

| Cisim Türü | Eksen | Eylemsizlik Momenti (I) | Not |
|------------|-------|------------------------|-----|
| **Nokta kütle** | Eksenden r uzaklık | I = mr² | Temel tanım |
| **İnce çubuk** | Merkez, dikine | I = (1/12)ML² | L: uzunluk |
| **İnce çubuk** | Uç, dikine | I = (1/3)ML² | Uçtan 3 kat büyük |
| **Disk (İnce silindir)** | Merkez, dik | I = (1/2)MR² | R: yarıçap |
| **Halka (İnce)** | Merkez, dik | I = MR² | Tüm kütle R'de |
| **Küre (Dolu)** | Merkez | I = (2/5)MR² | En küçük I |
| **Küre (İçi boş kabuk)** | Merkez | I = (2/3)MR² | Dolu küreden büyük |
| **Silindir (Dolu)** | Merkez, eksen boyunca | I = (1/2)MR² | Disk gibi |
| **Silindir (İçi boş, kalın)** | Merkez, eksen boyunca | I = (1/2)M(R₁² + R₂²) | R₁: iç, R₂: dış |

### Önemli Gözlemler

1. **Halka > Disk** (aynı M, R için):
   - Halka: I = MR²
   - Disk: I = (1/2)MR²
   - Halka 2 kat daha büyük I'ye sahip

2. **Uçtan çubuk > Merkezden çubuk**:
   - Uçtan: I = (1/3)ML²
   - Merkezden: I = (1/12)ML²
   - Uçtan 4 kat daha büyük

3. **Küre < Disk < Halka** (aynı M, R):
   - Küre: I = (2/5)MR² = 0.4MR²
   - Disk: I = (1/2)MR² = 0.5MR²
   - Halka: I = MR² = 1.0MR²

**Neden?** Kütle dağılımı! Halka'da tüm kütle uzakta (R'de), disk'te ortalama r, küre'de çoğu içeride.

**[STEPGUIDE: Eylemsizlik Momenti Formülü Seçimi]**

**Adım 1: Cisim Türünü Belirle**
Çubuk mu, disk mi, küre mi, halka mı?

**Adım 2: Dönme Eksenini Belirle**
Merkez mi, uç mu, diğer bir nokta mı?

**Adım 3: Tablodan Formül Seç**
Yukarıdaki tabloya bak, uygun formülü seç

**Adım 4: Değerleri Yerine Koy**
M (kütle), R veya L (boyut) değerlerini yaz

**Adım 5: Hesapla**
I'yi bul (birim: kg·m²)

**Adım 6: Paralel Eksen Gerekli mi?**
Eksen merkez değilse, Steiner teoremi kullan

## Paralel Eksen Teoremi (Steiner Teoremi)

Bir cismin merkez kütlesinden geçen eksene göre eylemsizlik momenti I_cm biliniyorsa, buna **paralel** başka bir eksene göre eylemsizlik momentini hesaplamak kolaydır.

**[KEYCONCEPTS: Paralel Eksen Teoremi (Steiner)]**
- **Formül**: I = I_cm + Md²
- **I_cm**: Kütle merkezinden geçen eksene göre eylemsizlik momenti
- **M**: Cismin toplam kütlesi
- **d**: İki paralel eksen arası uzaklık
- **Sonuç**: Eksen kütle merkezinden uzaklaştıkça I artar
- **Özel durum**: d=0 → I = I_cm (merkez eksen)

### Steiner Teoremi Türetmesi

Basit bir kanıt (2 boyutlu):

Kütle merkezi O noktasında, yeni eksen O'dan d uzaklıkta P noktasında.

**Bir parçacık mᵢ için:**
- O'dan uzaklığı: rᵢ
- P'den uzaklığı: rᵢ'

Geometri: rᵢ'² = rᵢ² + d² + 2rᵢd cos(θᵢ)

**Toplam eylemsizlik momenti:**
I_P = Σ mᵢrᵢ'² = Σ mᵢ(rᵢ² + d² + 2rᵢd cos θᵢ)
I_P = Σ mᵢrᵢ² + d² Σ mᵢ + 2d Σ mᵢrᵢ cos θᵢ

**İlk terim:** I_cm (merkez eylemsizlik momenti)
**İkinci terim:** Md² (toplam kütle × mesafe²)
**Üçüncü terim:** 0 (kütle merkezi tanımı gereği)

**Sonuç:** **I = I_cm + Md²**

**[CODEBLOCK: latex, title: Paralel Eksen Teoremi (Steiner)]**
```
PARALEL EKSEN TEOREMİ (STEINER):

I = I_cm + Md²

I: Yeni eksene göre eylemsizlik momenti
I_cm: Kütle merkezi eksenine göre eylemsizlik momenti
M: Toplam kütle
d: İki paralel eksen arası mesafe

ÖRNEK UYGULAMALAR:

1. Çubuk (uçtan):
   I_merkez = (1/12)ML²
   d = L/2 (merkez → uç)
   I_uç = (1/12)ML² + M(L/2)²
   I_uç = (1/12)ML² + (1/4)ML²
   I_uç = (1/3)ML² ✓

2. Disk (kenardan):
   I_merkez = (1/2)MR²
   d = R (merkez → kenar)
   I_kenar = (1/2)MR² + MR²
   I_kenar = (3/2)MR²

3. Küre (yüzeyden):
   I_merkez = (2/5)MR²
   d = R
   I_yüzey = (2/5)MR² + MR²
   I_yüzey = (7/5)MR²

ÖNEMLİ:
- d = 0 → I = I_cm (merkez eksen)
- d > 0 → I > I_cm (merkez dışı eksen)
- Eksen merkezden uzaklaştıkça I artar
```

> **[CALLOUT:tip|Steiner Teoremi - Pratik İpuçları]**
> **Ne zaman kullan?**
> - Eksen kütle merkezinden geçmiyorsa
> - Merkez I'si biliniyorsa (tabloda var)
> - Paralel eksen için I gerekiyorsa
>
> **Nasıl kullan?**
> 1. Tabloda I_cm'i bul
> 2. d mesafesini hesapla (merkez → yeni eksen)
> 3. I = I_cm + Md² uygula
>
> **Örnek:** Çubuk uçtan döndürülüyor
> → I_cm = (1/12)ML², d = L/2
> → I = (1/12)ML² + M(L/2)² = (1/3)ML²

## Problem Örnekleri

**Örnek 1: İki Nokta Kütle - Çubuk**

İki kütle (m₁ = 2 kg, m₂ = 3 kg) arasında L = 1.6 m uzunluğunda kütlesiz çubuk var. Sistem kütle merkezinden geçen dik eksene göre döndürülüyor. Eylemsizlik momenti kaçtır?

**Çözüm:**

**Kütle merkezi:**
x_cm = (m₁ × 0 + m₂ × 1.6) / (m₁ + m₂)
x_cm = (0 + 4.8) / 5 = 0.96 m (m₁'den)

**Mesafeler:**
r₁ = 0.96 m (m₁'in merkeze uzaklığı)
r₂ = 1.6 - 0.96 = 0.64 m (m₂'nin merkeze uzaklığı)

**Eylemsizlik momenti:**
I = m₁r₁² + m₂r₂²
I = 2 × 0.96² + 3 × 0.64²
I = 2 × 0.922 + 3 × 0.410
I = 1.84 + 1.23 = **3.07 kg·m²**

---

**Örnek 2: Disk - Merkez vs Kenar**

M = 10 kg, R = 0.5 m yarıçaplı disk şeklinde tekerlek var.
a) Merkezden geçen eksene göre I kaçtır?
b) Kenardaki bir noktadan geçen eksene göre I kaçtır? (Steiner)

**Çözüm:**

**a) Merkez:**
I_merkez = (1/2)MR² = (1/2) × 10 × 0.5²
I_merkez = 5 × 0.25 = **1.25 kg·m²**

**b) Kenar (Steiner):**
d = R = 0.5 m (merkez → kenar)
I_kenar = I_merkez + Md²
I_kenar = 1.25 + 10 × 0.5²
I_kenar = 1.25 + 2.5 = **3.75 kg·m²**

**Yorum:** Kenardan döndürmek 3 kat daha zor (3.75 / 1.25 = 3)!

---

**Örnek 3: Çubuk - Uçtan Dönme**

Kütlesi M = 4 kg, uzunluğu L = 2 m olan düzgün çubuk bir ucundan döndürülüyor. Eylemsizlik momenti kaçtır?

**Yöntem 1: Direkt Formül**
I_uç = (1/3)ML² = (1/3) × 4 × 2² = (1/3) × 16 = **5.33 kg·m²**

**Yöntem 2: Steiner**
I_merkez = (1/12)ML² = (1/12) × 4 × 4 = 1.33 kg·m²
d = L/2 = 1 m (merkez → uç)
I_uç = 1.33 + 4 × 1² = 1.33 + 4 = **5.33 kg·m²** ✓

---

**Örnek 4: Halka vs Disk - Karşılaştırma**

Aynı kütleli (M = 5 kg) ve yarıçaplı (R = 0.4 m) halka ve disk yan yana yuvarlanıyor. Her ikisine de kenarından F = 15 N kuvvet uygulanıyor. Hangisi daha hızlı açısal ivme kazanır?

**Disk:**
I_disk = (1/2)MR² = (1/2) × 5 × 0.4² = 0.4 kg·m²
τ = RF = 0.4 × 15 = 6 N·m
α_disk = τ/I = 6/0.4 = **15 rad/s²**

**Halka:**
I_halka = MR² = 5 × 0.4² = 0.8 kg·m²
τ = 6 N·m (aynı)
α_halka = 6/0.8 = **7.5 rad/s²**

**Sonuç:** Disk 2 kat daha hızlı ivme kazanır (I_disk < I_halka)!

---

**Örnek 5: Küre vs Silindir - Yuvarlanma Yarışı**

Aynı kütleli (M) ve yarıçaplı (R) dolu küre ve dolu silindir eğik düzlemden yuvarlanıyor. Hangisi daha önce iner?

**Enerji Yaklaşımı:**
Potansiyel enerji hem ötelemeye hem dönmeye dönüşür.

Mgh = (1/2)Mv² + (1/2)Iω²
Mgh = (1/2)Mv² + (1/2)I(v/R)²   [ω = v/R]
gh = (1/2)v² + (1/2)(I/MR²)v²
gh = (1/2)v²[1 + I/(MR²)]

**Küre:**
I_küre = (2/5)MR² → I/(MR²) = 2/5
gh = (1/2)v²[1 + 2/5] = (1/2)v²(7/5)
v_küre = √(10gh/7) ≈ 1.20√(gh)

**Silindir:**
I_silindir = (1/2)MR² → I/(MR²) = 1/2
gh = (1/2)v²[1 + 1/2] = (1/2)v²(3/2)
v_silindir = √(4gh/3) ≈ 1.15√(gh)

**Sonuç:** Küre daha hızlı! (v_küre > v_silindir)

**Genel Kural:** I/(MR²) küçük olan daha hızlı yuvarlanır.
**Sıralama:** Küre > Silindir > Halka (yuvarlanma hızı)

---

**Örnek 6: Kompozit Cisim - T Şekli**

T şeklinde bir cisim var: Dikey çubuk (M₁ = 3 kg, L₁ = 1 m) ve yatay çubuk (M₂ = 2 kg, L₂ = 0.8 m). T'nin merkezinden (dikey çubuğun alt ucu) geçen eksene göre I kaçtır?

**Çözüm:**

**Dikey çubuk (alt uçtan):**
I₁ = (1/3)M₁L₁² = (1/3) × 3 × 1² = 1 kg·m²

**Yatay çubuk:**
Kütle merkezi: Dikey çubuğun üst ucunda (d = L₁ = 1 m)

Yatay çubuğun kendi eksenine göre:
I_cm = (1/12)M₂L₂² = (1/12) × 2 × 0.8² = 0.107 kg·m²

Steiner ile yeni eksene taşı:
I₂ = I_cm + M₂d² = 0.107 + 2 × 1² = 2.107 kg·m²

**Toplam:**
I_total = I₁ + I₂ = 1 + 2.107 = **3.11 kg·m²**

## Problem Çözme Stratejileri

**[STEPGUIDE: Eylemsizlik Momenti Problemleri]**

**Adım 1: Cisim Türünü Belirle**
Basit mi (çubuk, disk, küre) yoksa kompozit mi?

**Adım 2: Dönme Eksenini Belirle**
Kütle merkezinden mi, başka bir noktadan mı?

**Adım 3: Basit Cisimler İçin**
- Tablodan formül seç
- Değerleri yerine koy
- Steiner gerekiyorsa uygula

**Adım 4: Kompozit Cisimler İçin**
- Her parçayı ayrı hesapla
- Her parça için I_parça bul
- Steiner uygula (gerekirse)
- Topla: I_total = ΣI_parça

**Adım 5: Nokta Kütleler İçin**
- Her kütle için mᵢrᵢ²
- Topla: I = Σmᵢrᵢ²

**Adım 6: Kontrol Et**
- Birim kg·m² mi?
- Mantıklı mı? (uzak kütle → büyük I)

## Özet ve Formül Kartı

**[KEYCONCEPTS: Öğrendikleriniz]**
- **Eylemsizlik momenti**: I = Σmr² (dönme direnci)
- **r² bağımlılığı**: Uzak kütlelerin etkisi çok büyük
- **Basit cisimler**: Çubuk, disk, küre, halka (formüller tabloda)
- **Steiner teoremi**: I = I_cm + Md² (paralel eksen)
- **Uygulama**: Halka > Disk > Küre (yuvarlanma)
- **Kompozit**: Parçaları topla (Steiner ile)

**[CODEBLOCK: latex, title: Eylemsizlik Momenti - Hızlı Referans]**
```
EYLEMSİZLİK MOMENTİ:

Tanım:
I = Σmᵢrᵢ²            [nokta kütleler]
I = ∫ r² dm           [sürekli cisim]

Birim:
[I] = kg·m²

BASİT CİSİMLER (Tabloda):

Nokta kütle: I = mr²
Çubuk (merkez): I = (1/12)ML²
Çubuk (uç): I = (1/3)ML²
Disk: I = (1/2)MR²
Halka: I = MR²
Küre (dolu): I = (2/5)MR²
Küre (kabuk): I = (2/3)MR²
Silindir: I = (1/2)MR²

PARALEL EKSEN (STEINER):
I = I_cm + Md²

d: Merkez eksen → Yeni eksen mesafesi

KOMPOZİT CİSİMLER:
I_total = Σ I_parça

Her parça için:
1. I_cm bul (tablodan)
2. Steiner uygula (gerekirse)
3. Topla

İLİŞKİLER:
τ = Iα              [Newton II]
L = Iω              [açısal momentum]
KE = (1/2)Iω²       [dönme kinetik enerjisi]

SIRALAMA (aynı M, R):
I_halka > I_disk > I_küre
MR² > (1/2)MR² > (2/5)MR²
1.0 > 0.5 > 0.4

Yuvarlanma hızı (tersine):
v_küre > v_silindir > v_halka
```

> **[CALLOUT:success|Eylemsizlik Momenti Tamamlandı!]**
> Dönme direncini hesaplamayı öğrendiniz! Artık hangi cisimlerin daha kolay döndüğünü, Steiner teoremini nasıl uygulayacağınızı ve kompozit cisimleri nasıl analiz edeceğinizi biliyorsunuz. Bir sonraki sayfada **Dönme Kinetik Enerjisi** konusuna geçeceğiz - dönen cisimlerin enerjisini ve yuvarlanma hareketini inceleyeceğiz!

**Sonraki Sayfa:** Dönme Kinetik Enerjisi (KE = ½Iω², yuvarlanma) →

---

**📌 Özet:**
- Eylemsizlik momenti: I = Σmr² (dönme direnci)
- Basit cisimler: Formüller tabloda (çubuk, disk, küre, halka)
- Steiner teoremi: I = I_cm + Md² (paralel eksen)
- r² bağımlılığı: Uzak kütle → Büyük I
- Halka > Disk > Küre (eylemsizlik sıralaması)
- Küre > Silindir > Halka (yuvarlanma hızı)
