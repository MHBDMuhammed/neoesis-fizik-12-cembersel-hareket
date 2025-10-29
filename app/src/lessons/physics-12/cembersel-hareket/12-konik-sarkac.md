---
slug: "konik-sarkac"
title: "Konik Sarkaç"
order: 12
type: "text"
estimatedMinutes: 13
description: "Konik sarkaç hareketi, kuvvet analizi ve periyot hesaplamaları"
section: "physics-12"
---

# Konik Sarkaç

Hiç lunaparkta zincirle asılı salıncakların dönüşünü izlediniz mi? Salıncaklar dönüşte dışarı doğru açılır ve yatay düzlemde çembersel hareket yapar. İşte bu hareket konik sarkaç hareketidir! Veya helikopter rotorlarının dönerken eğik durmasını görmüşsünüzdür. Bu sayfada konik sarkaç fiziğini, kuvvet analizini ve periyot-açı ilişkisini öğreneceksiniz.

Konik sarkaç, bir cismin ipe bağlı olarak yatay düzlemde çembersel hareket yapması ve ipin sabit bir açı (θ) yapmasıdır. Dikey sarkacın aksine cisim yatay düzlemde döner ve sabit açıda kalır.

> **[CALLOUT:info|Konik Sarkaç Nedir?]**
> Konik sarkaç, bir ucundan sabit noktaya bağlanan ipin diğer ucundaki cismin yatay düzlemde düzgün çembersel hareket yapmasıdır. İp, dikey eksenle sabit bir θ açısı yapar ve cismin hareketi bir koni yüzeyi çizer - bu yüzden "konik" adını alır. İp gerilimi hem yerçekimini dengeler (dikey bileşen) hem de merkezcil kuvveti sağlar (yatay bileşen).

## Konik Sarkaç Geometrisi

Konik sarkacın temel geometrik özelliklerini anlamak kritiktir.

**[KEYCONCEPTS: Konik Sarkaç Temel Kavramları]**
- **İp Uzunluğu (L)**: İpin toplam uzunluğu, sabit
- **Açı (θ)**: İpin dikey eksenle yaptığı açı
- **Yarıçap (r)**: Yatay çembersel hareketin yarıçapı, r = L sin(θ)
- **Yükseklik (h)**: Cismin sabit noktaya dikey mesafesi, h = L cos(θ)

### Geometrik İlişkiler

**[CODEBLOCK: latex, title: Konik Sarkaç Geometrisi]**
```
Konik Sarkaç Geometri:

         ● Sabit nokta (asma noktası)
         |\
         | \
       h |  \ L (ip)
         |   \
         | θ  \
         |     \
    -----+------● Cisim (kütle m)
         |<-r->|

Geometrik İlişkiler:

Yarıçap:
r = L sin(θ)

Yükseklik:
h = L cos(θ)

Açı-yarıçap:
tan(θ) = r / h

Pisagor:
L² = r² + h²

Birimler:
- L: m (ip uzunluğu)
- r: m (yarıçap)
- h: m (yükseklik)
- θ: derece veya radyan (açı)

Not:
- θ arttıkça r artar, h azalır
- θ = 0° → r = 0 (dikey sarkaç)
- θ = 90° → r = L (yatay, imkansız)
```

**[FIGURE: konik-sarkac-geometri.png, alt: Konik sarkaç geometrik ilişkileri]**

**Diyagram Gereksinimleri:**

**Görünüm 1: Yan Görünüm (Profil)**
```
         ● Sabit nokta
         |\\
         | \\
       h |  \\ L
         |   \\
         | θ  \\
         |     \\
    -----+------●m
         |  r   |

Vektörler:
- T: İp gerilimi (ip boyunca, aşağı-sağa)
- mg: Ağırlık (dikey aşağı)
- Tₓ: Yatay bileşen (sağa, kırmızı kesikli)
- Tᵧ: Dikey bileşen (yukarı, yeşil kesikli)

Açı θ net gösterilir
```

**Görünüm 2: Üstten Görünüm**
```
         ● Sabit nokta
         |
         |
        /|\\\
       / | \\\
      /  |  \\\
     ●   ●   ●  Cisimler (farklı konumlarda)

    Çembersel yörünge (r yarıçaplı)
    Ok: Dönüş yönü (saat yönü veya tersi)
```

**Pedagojik Amaç:**
- Öğrenci konik yapıyı 3D olarak hayal edebilecek
- Açı θ'nın r ve h'yı nasıl etkilediğini görecek
- İp geriliminin bileşenlerini anlayacak

## Kuvvet Analizi

Konik sarkacın kuvvet analizi iki boyutta yapılır: dikey (denge) ve yatay (merkezcil).

### İp Geriliminin Bileşenleri

İp gerilimi T, θ açısıyla iki bileşene ayrılır:

**Dikey Bileşen (Tᵧ):**
Tᵧ = T cos(θ) (yukarı doğru)

**Yatay Bileşen (Tₓ):**
Tₓ = T sin(θ) (merkeze doğru)

**[STEPGUIDE: Konik Sarkaç Kuvvet Analizi]**

**Adım 1: Kuvvetleri Belirle**
- İp gerilimi: T (ip boyunca)
- Yerçekimi: mg (dikey aşağı)

**Adım 2: Bileşenlere Ayır**
- Dikey: T cos(θ) yukarı, mg aşağı
- Yatay: T sin(θ) merkeze doğru

**Adım 3: Dikey Dengeyi Yaz**
Dikey ivme yok (cisim sabit h'de):
T cos(θ) = mg
T = mg / cos(θ)

**Adım 4: Yatay (Merkezcil) Denklemi Yaz**
Yatay kuvvet merkezcil kuvvet sağlar:
T sin(θ) = mv²/r

**Adım 5: T'yi Yerine Koy ve Sadeleştir**
(mg / cos(θ)) × sin(θ) = mv²/r
mg tan(θ) = mv²/r
g tan(θ) = v²/r

**[CODEBLOCK: latex, title: Konik Sarkaç Kuvvet Denklemleri]**
```
Konik Sarkaç Kuvvet Analizi:

Kuvvetler:
- İp gerilimi: T (ip boyunca)
- Yerçekimi: W = mg (dikey aşağı)

Bileşenler:
Dikey: Tᵧ = T cos(θ)
Yatay: Tₓ = T sin(θ)

DİKEY DENGE:
T cos(θ) = mg
T = mg / cos(θ)

YATAY (MERKEZCİL):
T sin(θ) = mv²/r

İki denklemi birleştir:
(mg / cos(θ)) × sin(θ) = mv²/r
mg tan(θ) = mv²/r

Basitleştir:
g tan(θ) = v²/r
tan(θ) = v² / (gr)

Hız formülü:
v = √(gr tan(θ))

r = L sin(θ) kullanarak:
v = √(gL sin(θ) tan(θ))
v = √(gL sin²(θ) / cos(θ))

İp gerilimi:
T = mg / cos(θ)

Birimler:
- T: N (newton)
- v: m/s
- g: 9.8 m/s²
- θ: derece (tan için radyan)
```

> **[CALLOUT:tip|Önemli İlişki]**
> tan(θ) = v²/(gr) formülü eğimli virajlarla aynıdır! Fizik prensipleri farklı durumlarda aynı formülleri verir.

## Periyot Formülü

Konik sarkacın periyodu (bir tam tur süresi) açıya ve ip uzunluğuna bağlıdır.

### Periyot Türetme

**[STEPGUIDE: Periyot Formülü Türetme]**

**Adım 1: Periyot Tanımı**
Bir tam tur mesafesi: 2πr
Hız: v
Periyot: T = 2πr / v

**Adım 2: r'yi Yerine Koy**
r = L sin(θ)
T = 2π(L sin(θ)) / v

**Adım 3: v'yi Yerine Koy**
Daha önce bulduk: g tan(θ) = v²/r
v² = gr tan(θ) = g(L sin(θ)) tan(θ)
v² = gL sin(θ) × sin(θ)/cos(θ)
v² = gL sin²(θ) / cos(θ)
v = √[gL sin²(θ) / cos(θ)]

**Adım 4: T Formülüne Yerleştir ve Sadeleştir**
T = 2π(L sin(θ)) / √[gL sin²(θ) / cos(θ)]
T = 2π√[L² sin²(θ) cos(θ) / (gL sin²(θ))]
T = 2π√[L cos(θ) / g]

**[CODEBLOCK: latex, title: Konik Sarkaç Periyot Formülü]**
```
Konik Sarkaç Periyot:

Periyot (T):
T = 2π√(L cos(θ) / g)

Alternatif (h = L cos(θ)):
T = 2π√(h / g)

Frekans (f):
f = 1/T = (1/2π)√(g / (L cos(θ)))

Açısal Hız (ω):
ω = 2π/T = √(g / (L cos(θ)))

Özel Durumlar:

θ = 0° (dikey sarkaç):
T = 2π√(L/g)
(basit sarkaç formülü)

θ arttıkça:
cos(θ) azalır → T azalır
(Daha yatay → Daha hızlı döner)

θ → 90° (yatay):
cos(θ) → 0 → T → 0
(Sonsuz hız, imkansız)

Birimler:
- T: saniye (s)
- L: m
- θ: derece/radyan
- g: 9.8 m/s²

ÖNEMLİ:
Periyot kütleden BAĞIMSIZDIR!
(Basit sarkaç gibi)
```

> **[CALLOUT:success|Periyot Kütle Bağımsız]**
> Konik sarkacın periyodu cismin kütlesine bağlı değildir - sadece ip uzunluğu (L), açı (θ) ve yerçekimi (g)'ye bağlıdır. Bu, basit sarkacın özelliğine benzer!

## Problem Örnekleri

**Örnek 1: Temel Konik Sarkaç**

2 m uzunluğunda bir ipe bağlı 0.5 kg kütle, dikey ile 30° açı yaparak yatay düzlemde dönüyor.
a) Yarıçap ne kadardır?
b) İp gerilimi kaçtır?
c) Cismin hızı kaçtır?

**Çözüm:**

**a) Yarıçap:**
r = L sin(θ)
r = 2 × sin(30°)
r = 2 × 0.5
r = **1 m**

**b) İp gerilimi:**
T = mg / cos(θ)
T = (0.5 × 9.8) / cos(30°)
T = 4.9 / 0.866
T ≈ **5.66 N**

**c) Hız:**
v = √(gr tan(θ))
v = √(9.8 × 1 × tan(30°))
v = √(9.8 × 1 × 0.577)
v = √(5.65)
v ≈ **2.38 m/s**

---

**Örnek 2: Periyot Hesabı**

3 m uzunluğunda ipe bağlı bir cisim, dikey ile 45° açı yaparak konik sarkaç hareketi yapıyor. Periyodu ne kadardır?

**Çözüm:**
Verilen: L = 3 m, θ = 45°, g = 9.8 m/s²

T = 2π√(L cos(θ) / g)
T = 2π√(3 × cos(45°) / 9.8)
T = 2π√(3 × 0.707 / 9.8)
T = 2π√(2.12 / 9.8)
T = 2π√(0.216)
T = 2π × 0.465
T ≈ **2.92 s**

Bir tam tur yaklaşık 3 saniye sürer.

---

**Örnek 3: Açı-Hız İlişkisi**

1.5 m uzunluğunda ipe bağlı cisim 4 m/s hızla konik sarkaç hareketi yapıyor. İp dikey ile kaç derece açı yapar?

**Çözüm:**
Verilen: L = 1.5 m, v = 4 m/s, g = 9.8 m/s²

Önce r'yi bulalım:
tan(θ) = v² / (gr)

Ama r = L sin(θ) olduğundan:
tan(θ) = v² / (gL sin(θ))
tan(θ) × sin(θ) = v² / (gL)
sin²(θ) / cos(θ) = v² / (gL)
sin²(θ) / cos(θ) = 16 / (9.8 × 1.5)
sin²(θ) / cos(θ) = 16 / 14.7
sin²(θ) / cos(θ) ≈ 1.09

Bu denklemi çözmek için:
sin²(θ) = 1 - cos²(θ) kullan
(1 - cos²(θ)) / cos(θ) = 1.09
1/cos(θ) - cos(θ) = 1.09

cos(θ) = x dersek:
1/x - x = 1.09
1 - x² = 1.09x
x² + 1.09x - 1 = 0

x = [-1.09 ± √(1.09² + 4)] / 2
x = [-1.09 ± √5.19] / 2
x = [-1.09 ± 2.28] / 2
x = 0.595 veya -1.69 (negatif olmaz)

cos(θ) = 0.595
θ = arccos(0.595)
θ ≈ **53.5°**

---

**Örnek 4: Lunapark Zincirli Salıncak**

Lunapark salıncağı 6 m uzunluğunda zincirlerle asılıdır. Salıncak dikey ile 50° açı yaparak dönüyor.
a) Salıncağın periyodu ne kadardır?
b) Salıncağın hızı kaçtır?
c) 70 kg yolcu için zincir gerilimi kaçtır?

**Çözüm:**

**a) Periyot:**
T = 2π√(L cos(θ) / g)
T = 2π√(6 × cos(50°) / 9.8)
T = 2π√(6 × 0.643 / 9.8)
T = 2π√(3.858 / 9.8)
T = 2π√(0.394)
T = 2π × 0.628
T ≈ **3.94 s**

**b) Hız:**
r = L sin(θ) = 6 × sin(50°) = 6 × 0.766 ≈ 4.60 m
v = √(gr tan(θ))
v = √(9.8 × 4.60 × tan(50°))
v = √(9.8 × 4.60 × 1.192)
v = √(53.7)
v ≈ **7.33 m/s** (≈ 26.4 km/h)

**c) Zincir Gerilimi:**
T = mg / cos(θ)
T = (70 × 9.8) / cos(50°)
T = 686 / 0.643
T ≈ **1067 N**

---

**Örnek 5: Yarıçap Değişiminin Etkisi**

2 m uzunluğunda ipe bağlı cisim, 0.5 m yarıçaplı çemberde dönüyorken periyodu T₁'dir. Yarıçap 1 m olunca periyot T₂ olur. T₂/T₁ oranı nedir?

**Çözüm:**

**Durum 1:** r₁ = 0.5 m
sin(θ₁) = r₁/L = 0.5/2 = 0.25
θ₁ = arcsin(0.25) ≈ 14.48°
cos(θ₁) ≈ 0.968

T₁ = 2π√(L cos(θ₁) / g) = 2π√(2 × 0.968 / 9.8)

**Durum 2:** r₂ = 1 m
sin(θ₂) = r₂/L = 1/2 = 0.5
θ₂ = arcsin(0.5) = 30°
cos(θ₂) = 0.866

T₂ = 2π√(L cos(θ₂) / g) = 2π√(2 × 0.866 / 9.8)

**Oran:**
T₂/T₁ = √(cos(θ₂) / cos(θ₁))
T₂/T₁ = √(0.866 / 0.968)
T₂/T₁ = √(0.895)
T₂/T₁ ≈ **0.946**

Yarıçap artınca periyot azalır (daha hızlı döner).

> **[CALLOUT:tip|Yarıçap-Periyot İlişkisi]**
> Yarıçap arttıkça (θ artar) → cos(θ) azalır → Periyot azalır. Daha dışarıda olan salıncaklar daha hızlı döner!

---

**Örnek 6: Karşılaştırmalı Problem**

İki konik sarkaç:
A: L = 2 m, θ = 30°
B: L = 4 m, θ = 30°

Periyot oranı T_B/T_A nedir?

**Çözüm:**

T = 2π√(L cos(θ) / g)

θ aynı olduğundan cos(θ) faktörü iptal olur:

T_A = 2π√(2 cos(30°) / g)
T_B = 2π√(4 cos(30°) / g)

T_B/T_A = √(4/2) = √2 ≈ **1.414**

Sonuç: İp uzunluğu 2 kat artınca periyot √2 kat artar.

> **[CALLOUT:success|Periyot-Uzunluk İlişkisi]**
> Aynı açıda iki konik sarkaç için periyot oranı √(L₂/L₁) şeklindedir - basit sarkaç ile aynı ilişki!

## Helikopter Rotoru Analojisi

Helikopter rotorunun dönüşü konik sarkaç prensibine benzer.

**[COMPARISONTABLE: Konik Sarkaç vs Helikopter Rotoru]**

| Özellik | Konik Sarkaç | Helikopter Rotoru |
|---------|--------------|-------------------|
| **Sabit Nokta** | İpin bağlandığı nokta | Rotor mili |
| **İp/Kanat** | Esnek ip | Rijit kanat |
| **Açı θ** | Dikey ile açı | Rotor açısı (flapping) |
| **Merkezcil Kuvvet** | T sin(θ) | Kanat kaldırma kuvveti bileşeni |
| **Denge** | T cos(θ) = mg | Kaldırma kuvveti dikey bileşeni |
| **Dönüş Nedeni** | Dış kuvvet (el ile itme) | Motor torku |
| **Periyot** | T = 2π√(L cos(θ)/g) | RPM ile belirlenir |

**Helikopter Rotoru Özellikleri:**
- Hızlı dönüşte kanatlar dışarı açılır (θ artar)
- Flapping hareketi konik sarkaç prensibine benzer
- Döngüsel perdeyi sağlar (cyclic pitch)

## Gerçek Hayat Uygulamaları

**1. Lunapark Zincirli Salıncak (Chain Swing Ride)**
- 6-10 m uzunluk
- 30-60° açı
- 3-5 saniye periyot
- Merkezkaç kuvvet hissi

**2. Kurutma Makinesi (Spin Dryer)**
- Su damlacıkları konik yörüngede
- Merkezkaç kuvvet ile su atılır
- Yüksek açı = hızlı döngü

**3. Helikopter Rotor Flapping**
- Kanatlar konik yüzey çizer
- Kararlılık sağlar
- Yük değişimine adapte olur

**4. Santrifüj**
- Numuneler konik yörüngede
- Yüksek hız = büyük açı
- Ayrıştırma işlemi

> **[CALLOUT:info|Günlük Hayat: Bucket Swing]**
> Bir kova suyu ipe bağlayıp başınızın üstünde çevirin - konik sarkaç! Yeterince hızlı döndürürseniz su dökülmez, daha yavaş döndürürsenç açı azalır ve su dökülür.

## Problem Çözme Stratejileri

**[STEPGUIDE: Konik Sarkaç Problemleri İçin Yaklaşım]**

**Adım 1: Verilen ve İsteneni Belirle**
- L, θ, m, v, T, r hangisi verili?
- Ne soruluyor? (T, v, θ, T_periyot, r, ...)

**Adım 2: Geometrik İlişkileri Kullan**
- r = L sin(θ)
- h = L cos(θ)
- Bu ilişkiler çoğu problemde kullanılır

**Adım 3: Uygun Formülü Seç**

**İp gerilimi sorusu:**
T = mg / cos(θ)

**Hız sorusu:**
v = √(gr tan(θ)) veya v = √(gL sin(θ) tan(θ))

**Periyot sorusu:**
T_periyot = 2π√(L cos(θ) / g)

**Açı sorusu:**
tan(θ) = v² / (gr)

**Adım 4: Birimleri Kontrol Et**
- Açı derece mi radyan mı? (Hesap makinesine dikkat!)
- Hız m/s mi km/h mi?
- Periyot saniye mi?

**Adım 5: Fiziksel Anlamı Kontrol Et**
- θ = 0-90° arasında mı?
- T (gerilim) > mg mi? (Olmalı!)
- v mantıklı mı? (1-50 m/s arası tipik)
- Periyot mantıklı mı? (1-10 s arası tipik)

> **[CALLOUT:warning|Sık Yapılan Hatalar]**
> 1. **Açı birim hatası**: Derece/radyan karışıklığı (tan, sin, cos hesaplarında)
> 2. **Periyot-frekans karışıklığı**: T (periyot) ile T (gerilim) farklı şeyler!
> 3. **r = L hatası**: r = L sin(θ), sadece θ=90° ise r=L
> 4. **Kütle bağımlılığı**: Periyot kütleden bağımsız, ama T (gerilim) kütle ile orantılı

## Özet ve Formül Kartı

**[KEYCONCEPTS: Öğrendikleriniz]**
- **Konik sarkaç**: Cisim yatay düzlemde çembersel hareket, ip sabit θ açısı yapar
- **Yarıçap**: r = L sin(θ), açı arttıkça yarıçap artar
- **İp gerilimi**: T = mg/cos(θ), açı arttıkça gerilim artar
- **Hız**: v = √(gr tan(θ)), açı arttıkça hız artar
- **Periyot**: T = 2π√(L cos(θ)/g), açı arttıkça periyot azalır
- **Kütle bağımsız**: Periyot kütleden bağımsız, sadece L ve θ'ya bağlı

**[CODEBLOCK: latex, title: Konik Sarkaç Formülleri - Hızlı Referans]**
```
KONİK SARKAÇ:

GEOMETRİ:
Yarıçap: r = L sin(θ)
Yükseklik: h = L cos(θ)
tan(θ) = r / h

KUVVET ANALİZİ:
Dikey denge: T cos(θ) = mg
İp gerilimi: T = mg / cos(θ)

Yatay (merkezcil): T sin(θ) = mv²/r
Birleştir: g tan(θ) = v²/r

HIZ:
v = √(gr tan(θ))
v = √(gL sin(θ) tan(θ))

PERİYOT:
T_periyot = 2π√(L cos(θ) / g)
Alternatif: T = 2π√(h / g)

FREKANS:
f = 1/T = (1/2π)√(g / (L cos(θ)))

AÇISAL HIZ:
ω = 2π/T = √(g / (L cos(θ)))

İLİŞKİLER:
- θ artar → r artar, h azalır
- θ artar → v artar, T artar
- θ artar → T_periyot azalır (daha hızlı)

ÖZEL DURUM:
θ = 0° → Dikey sarkaç (T = 2π√(L/g))

SABİTLER:
g = 9.8 m/s²
```

> **[CALLOUT:success|Tebrikler!]**
> Konik sarkaç konusunu tamamladınız! Artık lunapark salıncaklarının fiziğini, helikopter rotor mekaniğini ve açı-hız-periyot ilişkilerini anlıyorsunuz. Bir sonraki sayfada uydu hareketi ve yörünge mekaniğine geçeceğiz!
