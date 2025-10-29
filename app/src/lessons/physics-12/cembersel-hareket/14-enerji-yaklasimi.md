---
slug: "enerji-yaklasimi"
title: "Enerji Yaklaşımı ile Çembersel Hareket Problemleri"
order: 14
type: "text"
estimatedMinutes: 13
description: "Mekanik enerji korunumu, iş-enerji teoremi ve çembersel hareket problemleri"
section: "physics-12"
---

# Enerji Yaklaşımı ile Çembersel Hareket Problemleri

Roller coaster'lar nasıl tasarlanır? Lunapark treninin döngüyü tamamlaması için minimum hangi yükseklikten başlatılmalıdır? Sürtünmeli bir virajda ne kadar enerji kaybedilir? Bu tür soruları cevaplamak için Newton'un yasalarının yanı sıra bir başka güçlü araç daha var: **Enerji korunumu**. Bu sayfada mekanik enerji yaklaşımıyla çembersel hareket problemlerini çözmeyi öğreneceksiniz.

Enerji yaklaşımı, özellikle yükseklik değişimi olan problemlerde Newton'un yasalarından çok daha kolay ve hızlı sonuç verir. Bazen her iki yaklaşımı birlikte kullanmak gerekir.

> **[CALLOUT:info|Enerji Yaklaşımı Neden Kullanılır?]**
> Newton yasaları (F = ma) her noktada kuvvet analizi gerektirir ve vektörel hesaplamalar içerir. Enerji yaklaşımı ise skaler büyüklüklerle çalışır ve sadece başlangıç-bitiş noktalarına bakar. Özellikle yükseklik değişimli, karmaşık yörüngelerde ve sürtünmeli sistemlerde enerji korunumu çok daha pratiktir!

## Mekanik Enerji Korunumu

Sürtünme ve hava direnci olmadığında toplam mekanik enerji korunur.

**[KEYCONCEPTS: Enerji Korunumu Temel Kavramları]**
- **Kinetik Enerji (KE)**: KE = ½mv², hareket enerjisi
- **Potansiyel Enerji (PE)**: PE = mgh, konum enerjisi (yerçekimi)
- **Mekanik Enerji (E)**: E = KE + PE = ½mv² + mgh
- **Enerji Korunumu**: E_başlangıç = E_bitiş (sürtünme yoksa)
- **İş-Enerji Teoremi**: W_net = ΔKE (sürtünme varsa)

### Temel Enerji Formülleri

**[CODEBLOCK: latex, title: Mekanik Enerji Formülleri]**
```
Mekanik Enerji:

Kinetik Enerji:
KE = ½mv²

Potansiyel Enerji (Yerçekimi):
PE = mgh
(h: referans noktasından yükseklik)

Toplam Mekanik Enerji:
E = KE + PE = ½mv² + mgh

Enerji Korunumu (Sürtünmesiz):
E_i = E_f
½mv_i² + mgh_i = ½mv_f² + mgh_f

Sadeleştirilmiş (m iptal):
½v_i² + gh_i = ½v_f² + gh_f

Hız İlişkisi:
v_f² = v_i² + 2g(h_i - h_f)

Özel Durum (h_i > h_f, iniş):
v_f² = v_i² + 2gΔh
(ΔH = h_i - h_f, pozitif)

Özel Durum (h_i < h_f, çıkış):
v_f² = v_i² - 2gΔh
(ΔH = h_f - h_i, pozitif)

Birimler:
- E, KE, PE: Joule (J) = kg·m²/s²
- m: kg
- v: m/s
- h: m
- g: 9.8 m/s²
```

> **[CALLOUT:tip|Referans Noktası Seçimi]**
> Potansiyel enerji hesabında referans noktası seçimi önemlidir. Genellikle:
> - En alt nokta h=0 (uygun çoğu problemde)
> - Zemin seviyesi h=0 (yapısal problemlerde)
> - Başlangıç noktası h=0 (göreceli problemlerde)
> Sonuç hangi referans seçilirse seçilsin aynı çıkar, farklar iptal olur!

## Dikey Düzlemde Enerji Yaklaşımı

Dikey düzlemde çembersel hareket için enerji korunumu kullanarak hızları ve minimum yükseklikleri bulabiliriz.

**[STEPGUIDE: Dikey Düzlem - Enerji Yöntemi]**

**Adım 1: Referans Noktası Belirle**
En alt noktayı h=0 referansı yap.
- En alt nokta: h = 0
- Yan nokta: h = r
- En üst nokta: h = 2r

**Adım 2: Başlangıç Enerjisini Yaz**
E_i = ½mv_i² + mgh_i

**Adım 3: Bitiş Enerjisini Yaz**
E_f = ½mv_f² + mgh_f

**Adım 4: Eşitle ve Sadeleştir**
½mv_i² + mgh_i = ½mv_f² + mgh_f
½v_i² + gh_i = ½v_f² + gh_f (m iptal)

**Adım 5: İsteneni Çöz**
v_f veya h bulunur.

**[CODEBLOCK: latex, title: Dikey Düzlem Enerji Formülleri]**
```
Dikey Düzlemde Enerji:

Referans: En alt nokta (h=0)

En Alt → En Üst:
½mv_alt² + 0 = ½mv_üst² + mg(2r)
v_alt² = v_üst² + 4gr

En Üst Kritik Hız (v_üst = √(gr)):
v_alt² = gr + 4gr = 5gr
v_alt = √(5gr)

Genel İlişki:
v² = v_0² + 2g(h_0 - h)

Minimum Başlangıç Yüksekliği:
Döngüyü tamamlamak için en üstte v_üst = √(gr)

Eğik düzlemden bırakılan cisim:
mgh_başlangıç = ½m(gr) + mg(2r)
gh_başlangıç = ½gr + 2gr
h_başlangıç = 2.5r

Sonuç:
Topu en az 2.5r yüksekliğinden bırakmalısınız!

Lunapark Treni:
Rayın üst noktasından minimum bırakma yüksekliği:
h_min = 0.5r (üst noktadan)
veya
h_min_zemin = 2.5r (zemin seviyesinden)
```

> **[CALLOUT:success|Enerji vs Kuvvet Yaklaşımı]**
> **Enerji yaklaşımı:**
> - Sadece başlangıç ve bitiş noktalarına bakar
> - Ara noktalar önemli değil
> - Skaler hesaplama (vektör yok)
> - Yükseklik değişimi varsa idealdir
>
> **Kuvvet yaklaşımı (Newton):**
> - Her noktada kuvvet analizi gerekir
> - İp gerilimi, normal kuvvet bulunur
> - Vektörel hesaplama
> - Belirli bir noktadaki kuvvet sorusu varsa gereklidir

## Sürtünmeli Yüzeylerde Enerji Kaybı

Sürtünme varsa mekanik enerji korunmaz - bir kısmı ısıya dönüşür.

**[STEPGUIDE: Sürtünmeli Sistemlerde Enerji Analizi]**

**Adım 1: İş-Enerji Teoremini Uygula**
W_net = ΔKE
W_diğer + W_sürtünme = KE_f - KE_i

**Adım 2: Sürtünme İşini Yaz**
W_sürtünme = -f_k × d = -μ_k × N × d
(Negatif, çünkü harekete ters yönde)

**Adım 3: Enerji Denklemini Kur**
E_i = E_f + E_kayıp
½mv_i² + mgh_i = ½mv_f² + mgh_f + μ_k × N × d

**Adım 4: N'yi Belirle**
- Yatay yüzeyde: N = mg
- Eğik yüzeyde: N = mg cos(θ)

**Adım 5: Çöz**
v_f veya d bulunur.

**[CODEBLOCK: latex, title: Sürtünmeli Sistem Formülleri]**
```
Sürtünmeli Sistemler:

İş-Enerji Teoremi:
W_net = ΔKE

Sürtünme İşi:
W_f = -f_k × d = -μ_k × N × d
(Negatif: Enerjiden kaybedilir)

Enerji Korunumu (Modifiye):
E_i = E_f + E_kayıp
½mv_i² + mgh_i = ½mv_f² + mgh_f + μ_k × N × d

Yatay Yüzey (N = mg):
½mv_i² + mgh_i = ½mv_f² + mgh_f + μ_k × mg × d

Eğik Yüzey (N = mg cos(θ)):
E_kayıp = μ_k × mg cos(θ) × d

Sürtünmeli Viraj:
Yatay virajda enerji kaybı:
E_kayıp = μ_k × mg × (2πr) × n
(n: tur sayısı, 2πr: bir tur mesafesi)

Hız Azalması:
½m(v_i² - v_f²) = μ_k × mg × d
v_f² = v_i² - 2μ_k × g × d

Durma Mesafesi:
v_f = 0 → d_durma = v_i² / (2μ_k × g)
```

> **[CALLOUT:warning|Sürtünme Katsayısı]**
> Sürtünme katsayısı yüzey tipine göre değişir:
> - μ_k ≈ 0.02-0.05: Çok düzgün yüzey (buz, teflonlu yüzey)
> - μ_k ≈ 0.1-0.3: Yağlı, ıslak yüzey
> - μ_k ≈ 0.4-0.7: Kuru, pürüzlü yüzey
> - μ_k ≈ 0.8-1.5: Lastik-asfalt (yarış lastikleri)

## Problem Örnekleri

**Örnek 1: Roller Coaster - Minimum Yükseklik**

Bir roller coaster 10 m yarıçaplı dikey bir döngüye sahiptir. Vagon döngüyü tamamlamak için döngü başlangıcından (en alt nokta) minimum kaç m/s hızla geçmelidir?

**Çözüm:**
Verilen: r = 10 m, g = 9.8 m/s²

En üst noktada kritik hız:
v_üst = √(gr) = √(9.8 × 10) = √98 ≈ 9.90 m/s

En alt noktada minimum hız (enerji korunumu):
v_alt = √(5gr) = √(5 × 9.8 × 10) = √490 ≈ **22.1 m/s** (≈ 80 km/h)

Bu hızın altında başlarsa en üste kritik hızın altında ulaşır ve raydan düşer!

---

**Örnek 2: Eğik Düzlemden Başlama**

Yukarıdaki roller coaster için vagon, döngüden önce h yüksekliğinden durgun olarak bırakılıyor. Döngüyü tamamlamak için minimum h kaçtır?

**Çözüm:**

Referans: Döngünün en alt noktası (h=0)

Başlangıç (h yüksekliğinde, v=0):
E_i = 0 + mgh = mgh

En üst nokta (2r yüksekliğinde, v_üst = √(gr)):
E_f = ½m(gr) + mg(2r) = ½mgr + 2mgr = 2.5mgr

Enerji korunumu:
mgh = 2.5mgr
h = **2.5r = 2.5 × 10 = 25 m**

Vagonun en az 25 m yükseklikten bırakılması gerekir!

> **[CALLOUT:tip|2.5r Kuralı]**
> Dikey döngü problemlerinde sık kullanılan bir kural: Döngüyü tamamlamak için başlangıç yüksekliği en az 2.5r olmalıdır (sürtünmesiz durumda).

---

**Örnek 3: Sürtünmeli Eğik Düzlem + Döngü**

Yukarıdaki sistemde eğik düzlemde μ_k = 0.1 sürtünme varsa ve eğik düzlemin uzunluğu d = 30 m ise, minimum başlangıç yüksekliği ne olmalıdır?

**Çözüm:**

Enerji kaybı (eğik düzlemde):
E_kayıp = μ_k × N × d

Eğik düzlem açısı θ bilinmediği için yaklaşık hesap yapalım. Genellikle N ≈ mg cos(θ) ama ortalama olarak N ≈ 0.8mg alalım.

E_kayıp ≈ 0.1 × 0.8mg × 30 = 2.4mg (joule)

Enerji dengesi:
E_başlangıç = E_döngü_sonu + E_kayıp
mgh = 2.5mgr + 2.4mg
h = 2.5r + 2.4
h = 2.5 × 10 + 2.4
h ≈ **27.4 m**

Sürtünme yüzünden ek 2.4 m yükseklik gerekir.

---

**Örnek 4: Yatay Virajda Enerji Kaybı**

50 m yarıçaplı yatay bir virajda araba 20 m/s hızla girip 15 m/s hızla çıkıyor. Sürtünme katsayısı μ_k ne kadardır? (Araba 1200 kg)

**Çözüm:**

Enerji kaybı:
ΔKE = ½m(v_i² - v_f²)
ΔKE = ½ × 1200 × (20² - 15²)
ΔKE = 600 × (400 - 225)
ΔKE = 600 × 175
ΔKE = 105,000 J

Viraj mesafesi (çeyrek çember varsayalım):
d = (1/4) × 2πr = (1/4) × 2π × 50 ≈ 78.5 m

Sürtünme işi:
W_f = -μ_k × mg × d
105,000 = μ_k × 1200 × 9.8 × 78.5
105,000 = μ_k × 922,200

μ_k = 105,000 / 922,200
μ_k ≈ **0.114**

Bu düşük bir sürtünme (ıslak yol gibi).

---

**Örnek 5: Lunapark Treni - Farklı Yüksekliklerden Başlama**

12 m yarıçaplı dikey döngüde:
a) 30 m yükseklikten başlarsa en üstte hız kaçtır?
b) 25 m yükseklikten başlarsa güvenli mi?

**Çözüm:**

**a) h = 30 m:**

Enerji korunumu (h=0 referans en altta):
mgh_başlangıç = ½mv_üst² + mg(2r)
g × 30 = ½v_üst² + g × 24
9.8 × 30 = ½v_üst² + 9.8 × 24
294 = ½v_üst² + 235.2
½v_üst² = 58.8
v_üst² = 117.6
v_üst ≈ **10.8 m/s**

Kritik hız: v_kritik = √(9.8 × 12) ≈ 10.8 m/s
**Tam kritik sınırda!** Tehlikeli ama teorik olarak geçer.

**b) h = 25 m (2.5r'den az):**

mgh = ½mv_üst² + mg(2r)
9.8 × 25 = ½v_üst² + 9.8 × 24
245 = ½v_üst² + 235.2
½v_üst² = 9.8
v_üst² = 19.6
v_üst ≈ 4.43 m/s

Bu, kritik hızın (10.8 m/s) çok altında!
**Güvenli değil - raydan düşer!**

---

**Örnek 6: Enerji ve Kuvvet Birleşimi**

6 m yarıçaplı dikey döngüde, cisim en alttan 18 m/s hızla geçiyor.
a) En üstte hızı kaçtır? (Enerji)
b) En üstte ip gerilimi kaçtır? (Kuvvet) [m = 2 kg]

**Çözüm:**

**a) Enerji yaklaşımı:**
½mv_alt² + 0 = ½mv_üst² + mg(2r)
½ × 18² = ½v_üst² + 9.8 × 12
162 = ½v_üst² + 117.6
½v_üst² = 44.4
v_üst² = 88.8
v_üst ≈ **9.42 m/s**

**b) Kuvvet yaklaşımı (en üst noktada):**
T + mg = mv²/r
T = m(v²/r - g)
T = 2 × (88.8/6 - 9.8)
T = 2 × (14.8 - 9.8)
T = 2 × 5
T = **10 N**

Bu problem her iki yaklaşımı da kullanır!

---

**Örnek 7: Karmaşık Yörünge - Çoklu Yükseklik Değişimi**

Bir cisim A noktasından (h=20 m) başlayıp B (h=5 m), C (h=15 m), D (h=0) noktalarından geçiyor. Sürtünmesiz.
a) A'da v=0 ise D'de hız kaçtır?
b) C noktasında hız ne kadardır?

**Çözüm:**

**a) A → D:**
E_A = E_D
0 + mg(20) = ½mv_D² + 0
v_D² = 2g × 20 = 2 × 9.8 × 20 = 392
v_D ≈ **19.8 m/s**

**b) A → C:**
E_A = E_C
mg(20) = ½mv_C² + mg(15)
g(20) = ½v_C² + g(15)
g(5) = ½v_C²
v_C² = 2g × 5 = 98
v_C ≈ **9.9 m/s**

> **[CALLOUT:success|Enerji Yaklaşımının Gücü]**
> Ara noktalar (B) önemsiz! Sadece başlangıç ve bitiş enerji önemlidir. Karmaşık yörüngelerde bile kolayca hız bulunur.

---

**Örnek 8: Durma Mesafesi - Sürtünmeli Yatay Yüzey**

20 m/s hızla giden 1500 kg araba fren yapıyor. Sürtünme katsayısı μ_k = 0.6. Durma mesafesi ne kadardır?

**Çözüm:**

İş-enerji teoremi:
W_sürtünme = ΔKE
-μ_k × mg × d = 0 - ½mv²
μ_k × mg × d = ½mv²
μ_k × g × d = ½v²
d = v² / (2μ_k × g)

d = 20² / (2 × 0.6 × 9.8)
d = 400 / 11.76
d ≈ **34 m**

Araba 34 m sonra durur.

## Problem Çözme Stratejileri: Enerji vs Newton

**[COMPARISONTABLE: Enerji Yaklaşımı vs Newton Yasaları]**

| Kriter | Enerji Yaklaşımı | Newton Yasaları (F=ma) |
|--------|------------------|------------------------|
| **Ne Zaman Kullan** | Yükseklik değişimi var | Belirli noktada kuvvet sorusu |
| **Hesaplama Tipi** | Skaler (yön yok) | Vektörel (yön önemli) |
| **Odak** | Başlangıç-bitiş noktaları | Her noktada ayrı analiz |
| **Sürtünme** | E_kayıp = μNd ekle | f_k = μN kuvvet olarak ekle |
| **Avantaj** | Hızlı, basit, ara noktalar önemsiz | Kuvvetleri bulur (T, N, fs) |
| **Dezavantaj** | Kuvvet bulamaz | Her nokta için ayrı analiz gerekir |
| **Örnek Soru** | "En üstte hız kaçtır?" | "En üstte ip gerilimi kaçtır?" |
| **Formül** | E_i = E_f (veya E_i = E_f + E_kayıp) | ΣF = ma |

**[STEPGUIDE: Hangi Yöntemi Seçmeli?]**

**Adım 1: Soruyu Oku**

**"Hız kaçtır?" → Enerji yaklaşımı**
- Yükseklik verilmişse kesin enerji

**"Kuvvet/Gerilim kaçtır?" → Newton yasaları**
- Merkezcil kuvvet analizi gerekir

**"Minimum yükseklik?" → Enerji + Kritik koşul**
- İkisini birleştir

**Adım 2: Sürtünme Var mı?**
- Yoksa: Basit enerji korunumu
- Varsa: E_kayıp = μNd ekle

**Adım 3: Tek Nokta mı, Çoklu Nokta mu?**
- Tek nokta: Newton (kuvvet analizi)
- Çoklu nokta: Enerji (sadece başlangıç-bitiş)

**Adım 4: Karmaşık Problemlerde İkisini Birleştir**
- Önce enerji ile hızı bul
- Sonra Newton ile kuvveti bul

> **[CALLOUT:tip|Pro İpucu]**
> Sınav problemlerinde genellikle iki adım vardır:
> 1. Enerji ile hızı bul
> 2. O hızı kullanarak Newton ile kuvvet bul
>
> Örnek: "En üstte ip gerilimi kaçtır?" sorusu için önce enerjiden v_üst bul, sonra T = m(v²/r - g) ile T bul.

## Özet ve Formül Kartı

**[KEYCONCEPTS: Öğrendikleriniz]**
- **Enerji korunumu**: E_i = E_f (sürtünmesiz), mekanik enerji sabit
- **Kinetik + Potansiyel**: E = ½mv² + mgh, birbirine dönüşür
- **Dikey döngü**: Minimum h = 2.5r (sürtünmesiz), v_alt = √(5gr)
- **Sürtünme**: E_kayıp = μ_k × N × d, enerjiden düşülür
- **İş-enerji**: W_net = ΔKE, sürtünmeli sistemlerde kullanılır
- **Enerji vs Newton**: Hız için enerji, kuvvet için Newton kullan

**[CODEBLOCK: latex, title: Enerji Yaklaşımı Formülleri - Hızlı Referans]**
```
ENERJİ YAKLAŞIMI:

TEMEL FORMÜLLER:

Kinetik Enerji:
KE = ½mv²

Potansiyel Enerji:
PE = mgh

Toplam Enerji:
E = KE + PE = ½mv² + mgh

ENERJİ KORUNUMU:

Sürtünmesiz:
E_i = E_f
½mv_i² + mgh_i = ½mv_f² + mgh_f

Sürtünmeli:
E_i = E_f + E_kayıp
E_kayıp = μ_k × N × d

Hız İlişkisi:
v_f² = v_i² + 2g(h_i - h_f)

DİKEY DÜZLEM:

En Alt → En Üst:
v_alt² = v_üst² + 4gr

Minimum Başlangıç:
h_min = 2.5r (zemin seviyesinden)
v_alt_min = √(5gr)

SÜRTÜNME:

İş-Enerji Teoremi:
W_net = ΔKE

Sürtünme İşi:
W_f = -μ_k × N × d

Durma Mesafesi:
d = v² / (2μ_k × g)

YÖNTEM SEÇİMİ:

Hız sorusu → Enerji
Kuvvet sorusu → Newton (F=ma)
Her ikisi → İkisini birleştir
```

> **[CALLOUT:success|Tebrikler!]**
> Enerji yaklaşımı ile çembersel hareket problemlerini çözmeyi öğrendiniz! Artık roller coaster tasarımı, sürtünmeli virajlar ve karmaşık yörüngelerdeki enerji dönüşümlerini anlıyorsunuz. Bir sonraki ve son sayfada tüm öğrendiklerinizi birleştirerek karmaşık problemleri çözeceğiz!
