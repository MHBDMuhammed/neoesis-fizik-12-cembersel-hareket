---
slug: "donme-kinetik-enerji"
title: "Dönme Kinetik Enerjisi ve Yuvarlanma"
order: 19
type: "text"
estimatedMinutes: 12
description: "Dönme kinetik enerjisi, yuvarlanma hareketi ve enerji korunumu problemleri"
section: "physics-12"
---

# Dönme Kinetik Enerjisi ve Yuvarlanma

Bir tekerlek eğik düzlemden aşağı yuvarlanırken hızlanır. Ama sadece öteleme hareketi yapmaz - hem ilerler hem döner. Enerjisi nereye gidiyor? Hem **öteleme kinetik enerjisine** hem **dönme kinetik enerjisine** dönüşüyor!

Dönme kinetik enerjisi, dönen bir cismin taşıdığı enerjidir. Tıpkı hareket eden bir cismin kinetik enerjisi (KE = ½mv²) olduğu gibi, dönen bir cismin de kinetik enerjisi vardır: KE_rot = ½Iω². Yuvarlanma hareketi ise her iki enerjinin birleşimidir - bir tekerlek hem ilerler (öteleme) hem döner (dönme).

Bu sayfada, dönme kinetik enerjisini, öteleme ile dönme enerjisinin toplamını, yuvarlanma şartını ve enerji korunumu problemlerini öğreneceğiz. Eğik düzlemde yuvarlanmadan bisiklet pedallarına kadar birçok uygulama göreceğiz.

> **[CALLOUT:info|Dönme Kinetik Enerjisi Nedir?]**
> Dönme kinetik enerjisi (KE_rot), dönen bir cismin hareket enerjisidir. KE_rot = ½Iω² formülüyle hesaplanır. Yuvarlanma hareketi hem öteleme hem dönme içerir: KE_total = ½mv² + ½Iω². Eğik düzlemde potansiyel enerji bu iki enerjiye dönüşür. İçi dolu küre halka'dan daha hızlı yuvarlanır çünkü dönme enerjisi daha azdır (I küçük)!

## Dönme Kinetik Enerjisi Formülü

Dönen bir cismin kinetik enerjisi eylemsizlik momentine ve açısal hızına bağlıdır.

**[KEYCONCEPTS: Dönme Kinetik Enerjisi]**
- **Formül**: KE_rot = ½Iω²
- **I**: Eylemsizlik momenti (kg·m²)
- **ω**: Açısal hız (rad/s)
- **Birim**: Joule (J)
- **Analoji**: KE_trans = ½mv² (I ↔ m, ω ↔ v)
- **Toplam enerji**: Yuvarlanmada KE_total = ½mv² + ½Iω²

### KE_rot = ½Iω² Türetmesi

Rijit bir cismi küçük parçacıklara bölelim.

**[STEPGUIDE: Dönme Kinetik Enerjisi Türetme]**

**Adım 1: Bir Parçacığın Kinetik Enerjisi**
Parçacık i: kütlesi mᵢ, teğetsel hızı vᵢ

KEᵢ = ½mᵢvᵢ²

**Adım 2: Teğetsel Hız - Açısal Hız İlişkisi**
vᵢ = ωrᵢ (tüm parçacıklar aynı ω ile döner)

**Adım 3: Kinetik Enerji Yazılımı**
KEᵢ = ½mᵢ(ωrᵢ)² = ½mᵢω²rᵢ²

**Adım 4: Toplam Kinetik Enerji**
KE_rot = Σ KEᵢ = Σ(½mᵢω²rᵢ²)
KE_rot = ½ω² Σ(mᵢrᵢ²)

**Adım 5: Eylemsizlik Momenti Tanımı**
I = Σ(mᵢrᵢ²)

**Sonuç:** **KE_rot = ½Iω²**

**[COMPARISONTABLE: Öteleme vs Dönme Kinetik Enerjisi]**

| Özellik | Öteleme (Translation) | Dönme (Rotation) |
|---------|----------------------|------------------|
| **Formül** | KE = ½mv² | KE = ½Iω² |
| **Kütle/İnertia** | m (kütle) | I (eylemsizlik momenti) |
| **Hız** | v (doğrusal) | ω (açısal) |
| **Birim** | Joule (J) | Joule (J) |
| **Artış şartı** | v artar veya m artar | ω artar veya I artar |
| **Örnek** | Hareket eden araba | Dönen tekerlek |

> **[CALLOUT:tip|Enerji Dönüşüm Analogları]**
> **Öteleme:** m = 2 kg, v = 10 m/s → KE = ½(2)(10²) = 100 J
> **Dönme:** I = 2 kg·m², ω = 10 rad/s → KE = ½(2)(10²) = 100 J
>
> **Aynı formül yapısı!** I → m, ω → v

## Yuvarlanma Hareketi

Yuvarlanma, bir cismin kayma olmadan hem ilerlemesi hem dönmesidir. Tekerlek, top, silindir gibi cisimler yuvarlana bilir.

**[KEYCONCEPTS: Yuvarlanma Şartları]**
- **Tanım**: Öteleme + Dönme (kayma yok)
- **Şart**: v_cm = ωR (kütle merkezi hızı = çevresel hız)
- **Toplam KE**: KE_total = ½mv² + ½Iω²
- **Enerji**: Potansiyel enerji her iki enerjiye dönüşür
- **Sürtünme**: Statik sürtünme kayma engeller (ama enerji kaybettirmez!)
- **Örnek**: Tekerlek, top, silindir eğik düzlemde

### Yuvarlanma Şartı: v = ωR

Bir tekerlek kayma olmadan yuvarlanıyorsa, kütle merkezi hızı (v) ile açısal hız (ω) arasında sabit ilişki vardır:

**v = ωR**

- v: Kütle merkezi hızı (m/s)
- ω: Açısal hız (rad/s)
- R: Yarıçap (m)

**Neden?** Tekerlek bir tur attığında (2πR mesafe), açısal yer değiştirme 2π radyan. Aynı sürede v hızıyla 2πR mesafe gider.

**Mantık kontrolü:**
- ω = 10 rad/s, R = 0.5 m → v = 10 × 0.5 = 5 m/s
- Tekerlek saniyede 10/2π ≈ 1.6 tur atıyor
- Çevre = 2πR ≈ 3.14 m
- Mesafe/saniye = 1.6 × 3.14 ≈ 5 m/s ✓

### Yuvarlanma Toplam Kinetik Enerjisi

Yuvarlanma hareketi hem öteleme hem dönme içerir:

**KE_total = KE_trans + KE_rot**
**KE_total = ½mv² + ½Iω²**

v = ωR kullanarak:
**KE_total = ½mv² + ½I(v/R)²**
**KE_total = ½mv²[1 + I/(mR²)]**

**Basitleştirme:**
**KE_total = ½mv²[1 + β]**

β = I/(mR²) (şekil faktörü)

**Farklı cisimler için β:**

- **Halka (İnce):** I = mR² → β = 1 → KE = ½mv²(2) = mv²
- **Disk:** I = ½mR² → β = 1/2 → KE = ½mv²(3/2) = ¾mv²
- **Küre (Dolu):** I = ⅖mR² → β = 2/5 → KE = ½mv²(7/5) = 7/10 mv²

**[CODEBLOCK: latex, title: Yuvarlanma Kinetik Enerjisi Formülleri]**
```
YUVARLANMA KİNETİK ENERJİSİ:

Genel Form:
KE_total = KE_trans + KE_rot
KE_total = (1/2)mv² + (1/2)Iω²

Yuvarlanma Şartı (v = ωR):
KE_total = (1/2)mv² + (1/2)I(v/R)²
KE_total = (1/2)mv²[1 + I/(mR²)]

Şekil Faktörü β = I/(mR²):
KE_total = (1/2)mv²(1 + β)

CİSİM TÜRLERİNE GÖRE:

Halka (İnce):
I = mR², β = 1
KE = mv²

Disk / Silindir:
I = (1/2)mR², β = 1/2
KE = (3/4)mv²

Küre (Dolu):
I = (2/5)mR², β = 2/5
KE = (7/10)mv²

Küre (İçi Boş Kabuk):
I = (2/3)mR², β = 2/3
KE = (5/6)mv²

ENERJİ KORUNUMU (Eğik Düzlem):
mgh = (1/2)mv² + (1/2)Iω²
mgh = (1/2)mv²(1 + β)

Hız Çözümü:
v = √[2gh / (1 + β)]

SIRALAMA (aynı h, hızlar):
v_küre > v_silindir > v_halka
(β küçük → v büyük)

√(10gh/7) > √(4gh/3) > √(gh)
1.20√(gh) > 1.15√(gh) > 1.00√(gh)
```

## Eğik Düzlemde Yuvarlanma

En klasik uygulama: Cisim eğik düzlemden yuvarlanarak iniyor (sürtünme var, kayma yok).

**[STEPGUIDE: Eğik Düzlem Yuvarlanma Problemi]**

**Adım 1: Başlangıç Enerjisi**
Potansiyel enerji: PE = mgh (h: yükseklik)

**Adım 2: Bitiş Enerjisi**
Kinetik enerji (yuvarlanma):
KE = ½mv² + ½Iω²

**Adım 3: Enerji Korunumu**
PE_i = KE_f (sürtünme enerji kaybettirmiyor, sadece yuvarlanma sağlıyor)
mgh = ½mv² + ½Iω²

**Adım 4: v = ωR Kullan**
mgh = ½mv² + ½I(v/R)²

**Adım 5: Hızı Çöz**
gh = ½v²[1 + I/(mR²)]
v² = 2gh / [1 + I/(mR²)]
**v = √{2gh / [1 + β]}**

**Adım 6: Cisim Türüne Göre Hesapla**
- Küre: β = 2/5 → v = √(10gh/7)
- Disk: β = 1/2 → v = √(4gh/3)
- Halka: β = 1 → v = √(gh)

> **[CALLOUT:warning|Sürtünme Enerji Kaybettirmiyor!]**
> **Garip ama doğru:**
> - Statik sürtünme yuvarlanmayı sağlar
> - Ama iş yapmaz! (Temas noktası hareket etmiyor)
> - Dolayısıyla enerji korunur: mgh = KE_total
>
> **Kinetik sürtünme olsaydı:**
> - Kayma olurdu
> - Enerji ısıya dönüşürdü
> - mgh > KE_total (kayıp var)

**[COMPARISONTABLE: Farklı Cisimlerin Yuvarlanma Hızları]**

| Cisim | I/(mR²) | β | v (aynı h için) | Göreceli Hız |
|-------|---------|---|-----------------|--------------|
| **Küre (dolu)** | 2/5 | 0.40 | √(10gh/7) ≈ 1.20√(gh) | En hızlı |
| **Silindir (dolu)** | 1/2 | 0.50 | √(4gh/3) ≈ 1.15√(gh) | Orta |
| **Küre (kabuk)** | 2/3 | 0.67 | √(10gh/8) ≈ 1.12√(gh) | Yavaş |
| **Halka (ince)** | 1 | 1.00 | √(gh) | En yavaş |
| **Kayarak inen** | 0 | 0 | √(2gh) ≈ 1.41√(gh) | Referans (sürtünmesiz) |

**Gözlem:** β ne kadar küçükse (I küçük), hız o kadar büyük!

**Neden?** Potansiyel enerji dönme enerjisine daha az gidiyor → Öteleme enerjisi daha fazla → Daha hızlı iniyor!

## Problem Örnekleri

**Örnek 1: Disk - Dönme Kinetik Enerjisi**

m = 5 kg, R = 0.4 m yarıçaplı disk ω = 20 rad/s açısal hızla dönüyor. Dönme kinetik enerjisi kaçtır?

**Çözüm:**

**Eylemsizlik momenti:**
I = ½mR² = ½ × 5 × 0.4² = 0.4 kg·m²

**Kinetik enerji:**
KE_rot = ½Iω² = ½ × 0.4 × 20²
KE_rot = 0.2 × 400 = **80 J**

**Alternatif - Teğetsel hız:**
v = ωR = 20 × 0.4 = 8 m/s (kenardaki nokta)

Her parçacık için KE = ½mv² ama parçacıklar farklı hızda (merkeze yakın yavaş).
Doğrudan I kullanmak daha kolay!

---

**Örnek 2: Yuvarlanma - Disk**

m = 10 kg, R = 0.5 m yarıçaplı disk v = 6 m/s hızla yuvarlanıyor. Toplam kinetik enerjisi kaçtır?

**Çözüm:**

**Yöntem 1: İki Enerjiyi Topla**
Öteleme: KE_trans = ½mv² = ½ × 10 × 6² = 180 J

Dönme:
ω = v/R = 6/0.5 = 12 rad/s
I = ½mR² = ½ × 10 × 0.5² = 1.25 kg·m²
KE_rot = ½Iω² = ½ × 1.25 × 12² = 90 J

**Toplam:** KE_total = 180 + 90 = **270 J**

**Yöntem 2: Formül**
KE_total = ½mv²(1 + β)
Disk: β = 1/2
KE_total = ½ × 10 × 36 × (1 + 0.5)
KE_total = 180 × 1.5 = **270 J** ✓

---

**Örnek 3: Eğik Düzlem - Küre**

m = 2 kg, R = 0.1 m yarıçaplı dolu küre h = 5 m yükseklikten yuvarlanarak iniyor. En alttaki hızı kaçtır?

**Çözüm:**

**Enerji korunumu:**
mgh = ½mv² + ½Iω²

Küre: I = ⅖mR², ω = v/R

mgh = ½mv² + ½(⅖mR²)(v/R)²
mgh = ½mv² + ⅕mv²
mgh = 7/10 mv²

**Hız:**
gh = 7/10 v²
v² = 10gh/7 = 10 × 9.8 × 5 / 7 = 490/7 = 70
v = √70 ≈ **8.37 m/s**

**Kontrol:** Sürtünmesiz kayma olsaydı v = √(2gh) = √(98) ≈ 9.9 m/s (daha hızlı)

---

**Örnek 4: Karşılaştırma - Küre vs Halka**

Aynı kütleli (m = 3 kg) ve yarıçaplı (R = 0.2 m) dolu küre ve ince halka h = 8 m'den yuvarlanıyor. Hangisi daha hızlı iner? Hız farkı kaçtır?

**Çözüm:**

**Küre:**
v_küre = √(10gh/7) = √(10 × 9.8 × 8 / 7) = √(112) ≈ **10.58 m/s**

**Halka:**
v_halka = √(gh) = √(9.8 × 8) = √(78.4) ≈ **8.85 m/s**

**Fark:**
Δv = 10.58 - 8.85 ≈ **1.73 m/s**

**Yorum:** Küre %20 daha hızlı (10.58/8.85 ≈ 1.20)!

---

**Örnek 5: Enerji Dağılımı - Disk**

Örnek 2'deki disk için (KE_total = 270 J), enerjinin yüzde kaçı ötelemeye, yüzde kaçı dönmeye gidiyor?

**Çözüm:**

KE_trans = 180 J
KE_rot = 90 J

**Yüzdeler:**
Öteleme: 180/270 × 100% = **66.7%**
Dönme: 90/270 × 100% = **33.3%**

**Genel formül (disk için):**
β = 1/2 → Öteleme/(Toplam) = 1/(1+β) = 1/1.5 = 2/3 ≈ 66.7% ✓

**Halka için:**
β = 1 → 1/(1+1) = 50% öteleme, 50% dönme

**Küre için:**
β = 2/5 → 1/(1+2/5) = 5/7 ≈ 71.4% öteleme, 28.6% dönme

---

**Örnek 6: Yuvarlanma Duruyor**

m = 5 kg, R = 0.3 m yarıçaplı disk v₀ = 10 m/s hızla yuvarlanırken yatay yüzeyde duruyor (kinetik sürtünme μ_k = 0.15). Kaç metre sonra durur?

**Çözüm:**

**Başlangıç toplam kinetik enerjisi:**
KE₀ = ½mv₀²(1 + β) = ½ × 5 × 100 × 1.5 = 375 J

**Sürtünme kuvveti:**
f_k = μ_k × mg = 0.15 × 5 × 9.8 = 7.35 N

**İş-enerji teoremi:**
W_f = -KE₀
f_k × d = KE₀
d = KE₀ / f_k = 375 / 7.35 ≈ **51 m**

**Yorum:** Disk 51 m sonra durur (hem dönme hem öteleme durur).

---

**Örnek 7: Çift Eğik Düzlem - Enerji Korunumu**

Küre h₁ = 10 m yükseklikten yuvarlanarak iniyor, sonra h₂ yüksekliğine kadar çıkıyor (sürtünme yok). h₂ kaç metredir?

**Çözüm:**

**Başlangıç:** PE₁ = mgh₁, KE₁ = 0 (durgun)

**Altta:** PE = 0, KE = ½mv² + ½Iω² (maksimum hız)

**Yukarıda:** PE₂ = mgh₂, KE₂ = 0 (durur)

**Enerji korunumu:**
mgh₁ = mgh₂

**h₂ = h₁ = 10 m**

**Yorum:** Sürtünme yoksa başladığı yüksekliğe geri çıkar! (Yuvarlanma olsa da)

Enerji dönme-öteleme arasında gider gelir ama kaybolmaz.

## Problem Çözme Stratejileri

**[STEPGUIDE: Yuvarlanma Problemleri İçin Rehber]**

**Adım 1: Yuvarlanma mı, Sadece Dönme mi?**
- Yuvarlanma: v = ωR şartı var
- Sadece dönme: Eksende sabit, ω var ama v=0

**Adım 2: Enerji Türlerini Belirle**
- Potansiyel: mgh
- Öteleme kinetik: ½mv²
- Dönme kinetik: ½Iω²

**Adım 3: Enerji Korunumunu Yaz**
E_i = E_f (sürtünme yoksa veya statik sürtünme)
veya
E_i = E_f + E_kayıp (kinetik sürtünme)

**Adım 4: v = ωR Kullan**
½Iω² = ½I(v/R)² formuna dönüştür

**Adım 5: Cisim Türüne Göre I Yaz**
Disk, küre, halka - tablodan seç

**Adım 6: Çöz**
v veya h'yi bul

**Adım 7: Kontrol Et**
- Birim m/s veya J mi?
- Mantıklı mı? (kayma > yuvarlanma hızı)

## Özet ve Formül Kartı

**[KEYCONCEPTS: Öğrendikleriniz]**
- **Dönme KE**: KE_rot = ½Iω²
- **Yuvarlanma**: KE_total = ½mv² + ½Iω²
- **Şart**: v = ωR (kayma yok)
- **Eğik düzlem**: v = √{2gh/(1+β)}, β = I/(mR²)
- **Sıralama**: Küre > Silindir > Halka (yuvarlanma hızı)
- **Enerji**: Statik sürtünme enerji kaybettirmez!

**[CODEBLOCK: latex, title: Dönme Kinetik Enerjisi - Hızlı Referans]**
```
DÖNME KİNETİK ENERJİSİ:
KE_rot = (1/2)Iω²

YUVARLANMA:
Toplam: KE_total = (1/2)mv² + (1/2)Iω²
Şart: v = ωR
Basitleştirme: KE = (1/2)mv²(1 + β)
β = I/(mR²)

EĞİK DÜZLEM (h yükseklikten):
mgh = (1/2)mv² + (1/2)Iω²

Hız çözümü:
v = √[2gh / (1 + β)]

CİSİM TÜRÜ - β - HIZ:
Küre (dolu): β=2/5, v=√(10gh/7) ≈1.20√(gh)
Silindir: β=1/2, v=√(4gh/3) ≈1.15√(gh)
Halka: β=1, v=√(gh) =1.00√(gh)
Kayma (ref): β=0, v=√(2gh) ≈1.41√(gh)

ENERJİ DAĞILIMI:
Öteleme%: 100%/(1+β)
Dönme%: β/(1+β)

Disk (β=1/2): 66.7% öteleme, 33.3% dönme
Halka (β=1): 50% öteleme, 50% dönme
Küre (β=2/5): 71.4% öteleme, 28.6% dönme

İŞ-ENERJİ:
W_net = ΔKE_total
W = ΔKE_trans + ΔKE_rot

KUVVET-TORK İLİŞKİSİ:
F = ma (öteleme)
τ = Iα (dönme)

Yuvarlanma için:
a = αR (ivmeler bağlı)
f_s ≤ μ_s N (statik sürtünme)
```

> **[CALLOUT:success|Dönme Kinetik Enerjisi Tamamlandı!]**
> Yuvarlanma hareketini başarıyla öğrendiniz! Artık eğik düzlemde hangi cismin daha hızlı ineceğini, enerjinin nasıl dağıldığını ve yuvarlanma şartını biliyorsunuz. Bir sonraki sayfada **Formül Özeti** ile tüm çembersel hareket konusunu tek sayfada toparlayacağız - master cheat sheet!

**Sonraki Sayfa:** Formül Özeti (TÜM formüller, stratejiler, cheat sheet) →

---

**📌 Özet:**
- Dönme KE: KE_rot = ½Iω²
- Yuvarlanma: KE_total = ½mv² + ½Iω², şart v = ωR
- Eğik düzlem: v = √{2gh/(1+β)}
- Küre > Silindir > Halka (hız sıralaması)
- Statik sürtünme enerji kaybettirmez
- β küçük → Daha hızlı yuvarlanır
