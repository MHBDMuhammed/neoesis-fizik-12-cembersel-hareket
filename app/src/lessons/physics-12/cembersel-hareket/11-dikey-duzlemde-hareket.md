---
slug: "dikey-duzlemde-hareket"
title: "Dikey Düzlemde Çembersel Hareket"
order: 11
type: "text"
estimatedMinutes: 14
description: "Dikey düzlemde çembersel hareket, kritik hız ve enerji analizi"
section: "physics-12"
---

# Dikey Düzlemde Çembersel Hareket

Hiç lunapark treninin döngüde baş aşağı giderken neden düşmediğini merak ettiniz mi? Veya iple bağlı bir topu başınızın üstünde çevirdiğinizde en üst noktada ip neden gevşemiyor? Bu sayfada dikey düzlemde çembersel hareketin fiziğini ve bu olayların arkasındaki matematiksel prensipleri öğreneceksiniz.

Dikey düzlemde çembersel hareket, yatay düzlemden farklıdır çünkü yerçekimi kuvveti her noktada farklı etki eder. En üst noktada yerçekimi merkezcil kuvvete yardımcı olur, en alt noktada ise engeller. Bu durum kritik hız kavramını doğurur.

> **[CALLOUT:info|Dikey Düzlemde Hareket]**
> Dikey düzlemde çembersel hareket yapan bir cisim için merkezcil kuvvet her noktada farklı kaynaklardan gelir. En üst noktada hem ip gerilimi (veya normal kuvvet) hem de yerçekimi merkeze doğru çeker. En alt noktada ise ip gerilimi yerçekimini yenerek merkezcil kuvveti sağlar. Bu fark kritik hız hesaplamalarını gerektirir.

## Dikey Düzlemde Kuvvet Analizi

Dikey düzlemde dönen bir cisim (iple bağlı top veya lunapark treni) için farklı noktalarda kuvvet analizi yapalım.

**[KEYCONCEPTS: Dikey Düzlem Temel Kavramları]**
- **En Üst Nokta**: Hem T hem mg merkeze doğru (aynı yönde)
- **En Alt Nokta**: T yukarı, mg aşağı (zıt yönde)
- **Yan Noktalar**: T merkeze, mg aşağı (dik açı)
- **Kritik Hız**: En üst noktada T=0 olduğunda minimum hız

### En Üst Noktada Kuvvetler

En üst noktada cisim baş aşağıdır. İki kuvvet vardır:

**Kuvvetler:**
- İp gerilimi: T (merkeze doğru, aşağı)
- Yerçekimi: mg (merkeze doğru, aşağı)

**Merkezcil Kuvvet:**
Her iki kuvvet aynı yönde olduğundan toplamları merkezcil kuvveti verir.

**[CODEBLOCK: latex, title: En Üst Nokta Formülleri]**
```
En Üst Noktada:

Merkezcil kuvvet:
Fₘ = T + mg = mv²/r

İp gerilimi:
T = mv²/r - mg
T = m(v²/r - g)

Kritik Hız (T = 0):
0 = m(v²/r - g)
v²/r = g

v_kritik = √(gr)

Birimler:
- v_kritik: m/s (kritik hız)
- g: 9.8 m/s² (yerçekimi)
- r: m (yarıçap)
- T: N (ip gerilimi)
- m: kg (kütle)

ÖNEMLİ:
- v < v_kritik → İp gevşer, hareket devam etmez
- v = v_kritik → T = 0, tehlikeli durum
- v > v_kritik → T > 0, güvenli hareket
```

> **[CALLOUT:warning|Kritik Hız Uyarısı!]**
> En üst noktada hız v_kritik = √(gr) değerinin altına düşerse ip gerilimi sıfır olur ve cisim serbest düşmeye başlar. Lunapark trenlerinde bu hızın üstünde kalınması yaşamsal önem taşır!

### En Alt Noktada Kuvvetler

En alt noktada cisim dik konumdadır. İki kuvvet vardır:

**Kuvvetler:**
- İp gerilimi: T (merkeze doğru, yukarı)
- Yerçekimi: mg (merkezden uzak, aşağı)

**Merkezcil Kuvvet:**
İp gerilimi hem yerçekimini yenmeli hem de merkezcil kuvveti sağlamalıdır.

**[CODEBLOCK: latex, title: En Alt Nokta Formülleri]**
```
En Alt Noktada:

Merkezcil kuvvet:
Fₘ = T - mg = mv²/r

İp gerilimi:
T = mv²/r + mg
T = m(v²/r + g)

Özel Durum (v = v_kritik = √(gr) üstte):
T_alt = m(v²/r + g)

Üst ve alt arasında fark:
ΔT = T_alt - T_üst
ΔT = [m(v²/r + g)] - [m(v²/r - g)]
ΔT = 2mg

Sonuç:
En alt noktada ip gerilimi en az 2mg kadar daha fazladır!
```

> **[CALLOUT:tip|Gerçek Hayat Bağlantısı]**
> **Lunapark Döngüsü:**
> - En üst noktada: Vücudunuz hafif hisseder (T azalır)
> - En alt noktada: Koltuk sizi bastırır (T artar)
> - Bu fark minimum 2mg kadardır!
>
> **İple Top Çevirmek:**
> - En üstte ip gerginliği azalır
> - En altta ip gerginliği maksimum olur
> - Yeterince hızlı çevirmezseniz en üstte ip gevşer

### Yan Noktalarda Kuvvetler

Yan noktalarda (yatay eksen üzerinde) cisim yanlarda durur. İp gerilimi merkeze doğru, yerçekimi aşağıdır - dik açı yaparlar.

**[CODEBLOCK: latex, title: Yan Nokta Formülleri]**
```
Yan Noktalarda:

Merkezcil kuvvet (yatay):
Fₘ = T = mv²/r
T = mv²/r

Yerçekimi (dikey):
W = mg (aşağı)

Not:
- T ve mg dik açı yapar
- T sadece merkezcil kuvveti sağlar
- mg teğetsel ivmeye neden olur
- Bu noktada hız değişir (düzgün değildir)

Toplam kuvvet:
F_toplam = √(T² + (mg)²)
```

**[FIGURE: dikey-duzlem-kuvvetler.png, alt: Dikey düzlemde farklı noktalarda kuvvet analizi]**

**Diyagram Gereksinimleri:**

**Görünüm: Dikey Düzlem (Ön Görünüm)**
```
        En Üst
          ●
         /|\
        T mg (ikisi de aşağı)
         |
    ●----+----●  Yan noktalar
    |         |
    T→      ←T
    ↓mg    mg↓
         |
         ●
        /|\
       T  mg (T yukarı, mg aşağı)
      En Alt

Vektör Renkleri:
- T (ip gerilimi): Yeşil
- mg (yerçekimi): Kırmızı
- Fₘ (merkezcil): Mavi kesikli

Notlar:
- Vektör uzunlukları T_alt > T_yan > T_üst
- Yarıçap r gösterilir (merkez-cisim)
- Hız vektörü v (turuncu, teğet)
```

**Pedagojik Amaç:**
- Öğrenci kuvvetlerin yönünü net görecek
- T'nin farklı noktalarda değiştiğini anlayacak
- Yerçekiminin her noktada aynı olduğunu kavrayacak

## Enerji Korunumu Yaklaşımı

Dikey düzlemde hareket eden bir cisim için enerji korunumu kullanarak hız-yükseklik ilişkisini bulabiliriz.

**[STEPGUIDE: Enerji Yaklaşımı ile Problem Çözme]**

**Adım 1: Referans Noktası Belirle**
En alt noktayı h=0 referansı olarak al. En üst nokta h=2r olur.

**Adım 2: Enerji Denklemini Yaz**
Mekanik enerji korunur (sürtünme yok):
E_alt = E_üst

**Adım 3: Kinetik ve Potansiyel Enerjileri Yaz**
En alt: KE_alt + PE_alt = ½mv_alt² + 0
En üst: KE_üst + PE_üst = ½mv_üst² + mg(2r)

**Adım 4: Eşitle ve Sadeleştir**
½mv_alt² = ½mv_üst² + 2mgr
v_alt² = v_üst² + 4gr

**Adım 5: Kritik Hız Koşulunu Uygula**
En üstte minimum hız: v_üst = √(gr)
v_alt² = gr + 4gr = 5gr
v_alt = √(5gr)

**[CODEBLOCK: latex, title: Enerji Korunumu Formülleri]**
```
Enerji Korunumu (Dikey Düzlem):

Mekanik enerji korunur:
E_i = E_f
KE_i + PE_i = KE_f + PE_f

Referans: En alt nokta (h=0)
- En alt nokta: h = 0
- Yan nokta: h = r
- En üst nokta: h = 2r

En Alt → En Üst:
½mv_alt² + 0 = ½mv_üst² + mg(2r)
v_alt² = v_üst² + 4gr

Kritik Durum (v_üst = √(gr)):
v_alt = √(5gr)

Genel İlişki:
v² = v_0² - 2g(h - h_0)
(h arttıkça v azalır)

Minimum Başlangıç Hızı:
En alttan başlatırsak, en üste kritik hızla ulaşmak için:
v_başlangıç = √(5gr)
```

> **[CALLOUT:success|Enerji Yaklaşımının Avantajı]**
> Enerji korunumu ile kuvvet analizi yapmadan hızları bulabilirsiniz! En alttan ne hızla başlatılırsa en üste güvenle ulaşılır sorusuna cevap: v_min = √(5gr)

## Problem Örnekleri

**Örnek 1: Kritik Hız Hesabı**

2 m yarıçaplı dikey bir çemberde dönen 0.5 kg kütleli bir top, en üst noktada güvenle dönebilmek için minimum kaç m/s hıza sahip olmalıdır?

**Çözüm:**
Verilen: r = 2 m, m = 0.5 kg, g = 9.8 m/s²
İstenen: v_kritik = ?

En üst noktada kritik hız:
v_kritik = √(gr)
v_kritik = √(9.8 × 2)
v_kritik = √(19.6)
v_kritik ≈ **4.43 m/s**

Bu hızın altında ip gevşer ve top düşer.

---

**Örnek 2: En Alt Noktada İp Gerilimi**

Yukarıdaki top en üst noktada kritik hızla (4.43 m/s) dönüyorsa, en alt noktada ip gerilimi ne kadardır?

**Çözüm:**
Önce en alt noktada hızı bulalım (enerji korunumu):
v_alt = √(5gr) = √(5 × 9.8 × 2) = √(98) ≈ 9.90 m/s

En alt noktada ip gerilimi:
T_alt = m(v²/r + g)
T_alt = 0.5 × (9.90²/2 + 9.8)
T_alt = 0.5 × (98/2 + 9.8)
T_alt = 0.5 × (49 + 9.8)
T_alt = 0.5 × 58.8
T_alt ≈ **29.4 N**

---

**Örnek 3: Farklı Noktalarda İp Gerilimi Karşılaştırması**

1.5 m yarıçaplı dikey çemberde dönen 0.8 kg top için:
a) En üst noktada v = 5 m/s ise T_üst = ?
b) En alt noktada v = ? ve T_alt = ?

**Çözüm:**

**a) En üst noktada:**
T_üst = m(v²/r - g)
T_üst = 0.8 × (5²/1.5 - 9.8)
T_üst = 0.8 × (25/1.5 - 9.8)
T_üst = 0.8 × (16.67 - 9.8)
T_üst = 0.8 × 6.87
T_üst ≈ **5.5 N**

**b) En alt noktada:**
Önce hızı bul (enerji):
v_alt² = v_üst² + 4gr
v_alt² = 25 + 4(9.8)(1.5) = 25 + 58.8 = 83.8
v_alt ≈ 9.15 m/s

T_alt = m(v²/r + g)
T_alt = 0.8 × (83.8/1.5 + 9.8)
T_alt = 0.8 × (55.87 + 9.8)
T_alt = 0.8 × 65.67
T_alt ≈ **52.5 N**

**Fark:** T_alt - T_üst = 52.5 - 5.5 = 47 N (çok büyük fark!)

---

**Örnek 4: İpin Kopma Analizi**

3 m yarıçaplı dikey çemberde dönen 1.2 kg top için ip maksimum 100 N gerilime dayanıyor. En üst noktada kritik hızla başlatılırsa ip kopar mı?

**Çözüm:**

**Adım 1:** En üst noktada kritik hız:
v_üst = √(gr) = √(9.8 × 3) ≈ 5.42 m/s
(Bu noktada T_üst = 0)

**Adım 2:** En alt noktada hız:
v_alt = √(5gr) = √(5 × 9.8 × 3) ≈ 12.1 m/s

**Adım 3:** En alt noktada ip gerilimi:
T_alt = m(v²/r + g)
T_alt = 1.2 × (12.1²/3 + 9.8)
T_alt = 1.2 × (146.4/3 + 9.8)
T_alt = 1.2 × (48.8 + 9.8)
T_alt = 1.2 × 58.6
T_alt ≈ **70.3 N**

**Sonuç:** 70.3 N < 100 N → İp kopmaz, güvenlidir!

> **[CALLOUT:tip|İp Kopma Kontrolü]**
> İpin kopup kopmayacağını kontrol etmek için her zaman **en alt noktadaki gerilimi** hesaplayın - maksimum gerilim orada olur!

---

**Örnek 5: Lunapark Döngüsü**

Lunapark treninin döngüsü 8 m yarıçaplıdır. 60 kg ağırlığında bir yolcu en üst noktada 12 m/s hızla geçiyor.
a) En üst noktada koltuk yolcuya kaç N kuvvet uygular?
b) En alt noktada koltuk kuvveti ne olur?

**Çözüm:**

**a) En üst noktada:**
N_üst = m(v²/r - g)
N_üst = 60 × (12²/8 - 9.8)
N_üst = 60 × (144/8 - 9.8)
N_üst = 60 × (18 - 9.8)
N_üst = 60 × 8.2
N_üst = **492 N** (yukarı doğru)

**Not:** Yolcu 60 kg × 9.8 = 588 N ağırlığında. Ama koltuk sadece 492 N itiyorsa, kalan 96 N yerçekimi tarafından sağlanıyor. Yolcu hafiflik hisseder!

**b) En alt noktada:**
Önce hızı bul:
v_alt² = v_üst² + 4gr = 144 + 4(9.8)(8) = 144 + 313.6 = 457.6
v_alt ≈ 21.4 m/s

N_alt = m(v²/r + g)
N_alt = 60 × (457.6/8 + 9.8)
N_alt = 60 × (57.2 + 9.8)
N_alt = 60 × 67
N_alt = **4020 N** (yukarı doğru)

**Yorum:** Yolcu en alt noktada kendi ağırlığının yaklaşık 6.8 katı kuvvet hisseder! (4020/588 ≈ 6.8G)

---

**Örnek 6: Minimum Başlangıç Yüksekliği**

Sürtünmesiz bir eğik düzlemden bırakılan bir top, ardından r yarıçaplı dikey bir döngüye giriyor. Döngüyü tamamlayabilmesi için minimum h yüksekliğinden bırakılmalıdır. h=? (r cinsinden)

**Çözüm:**

**Adım 1:** En üst noktada kritik hız:
v_üst = √(gr)

**Adım 2:** Enerji korunumu (başlangıç → en üst nokta):
- Başlangıç: h yükseklikte, v=0
- En üst nokta döngüde: 2r yükseklikte, v=√(gr)

E_başlangıç = E_üst
mgh + 0 = ½m(gr) + mg(2r)
gh = ½gr + 2gr
gh = 2.5gr
h = **2.5r**

**Sonuç:** Topu en az 2.5r yüksekliğinden bırakmalısınız!

---

**Örnek 7: Bucket Swing (Kova Sallanması)**

1 m uzunluğunda bir iple bağlı kovayı baş üstünde çeviriyorsunuz. Kova suyun dökülmemesi için en üst noktada minimum kaç m/s hıza sahip olmalıdır?

**Çözüm:**
Verilen: r = 1 m, g = 9.8 m/s²

Kritik hız:
v_kritik = √(gr)
v_kritik = √(9.8 × 1)
v_kritik = √(9.8)
v_kritik ≈ **3.13 m/s** (≈ 11.3 km/h)

Bu hızın altında su merkezkaç kuvvet yetersiz kalır ve dökülür!

> **[CALLOUT:success|Günlük Hayat: Bucket Challenge]**
> Daha önce kova ile su taşımayı denediniz mi? Yeterince hızlı döndürürseniz su dökülmez çünkü merkezcil kuvvet suyu kovada tutar. En üst noktada minimum v = √(gr) gerekir!

## Karşılaştırma: Yatay vs Dikey Düzlem

**[COMPARISONTABLE: Yatay vs Dikey Düzlem Çembersel Hareket]**

| Özellik | Yatay Düzlem | Dikey Düzlem |
|---------|--------------|--------------|
| **Yerçekimi Etkisi** | Dikey yönde (denge) | Merkezcil/teğetsel değişken |
| **Merkezcil Kuvvet** | Sadece sürtünme veya N sin(θ) | T ve mg bileşenleri |
| **Hız** | Sabit (düzgün çembersel) | Değişken (düzgün değil) |
| **Kritik Hız** | Kaymama koşulu | En üst nokta için v=√(gr) |
| **İp/N Kuvveti** | Sabit | Her noktada farklı |
| **Enerji Analizi** | Kinetik sabit | Kinetik + Potansiyel değişir |
| **Örnek** | Virajlar, konik sarkaç | Lunapark döngüsü, ip ile top |

## Problem Çözme Stratejileri

**[STEPGUIDE: Dikey Düzlem Problemleri İçin Yaklaşım]**

**Adım 1: Hangi Yöntem?**
- **Kuvvet analizi**: Belirli bir noktada T veya N sorusu varsa
- **Enerji korunumu**: Farklı noktalarda hız ilişkisi sorusu varsa
- **İkisi birden**: Karmaşık problemlerde

**Adım 2: Kuvvet Analizi İçin**
1. Serbest cisim diyagramı çiz
2. Hangi noktada olduğunu belirle (üst/alt/yan)
3. Merkezcil yönü belirle (merkeze doğru pozitif)
4. ΣF = ma_m = mv²/r yaz
5. T veya N çöz

**Adım 3: Enerji Analizi İçin**
1. Referans noktası seç (en alt h=0 uygun)
2. Başlangıç ve bitiş enerji yaz: E_i = E_f
3. ½mv² + mgh = ½mv'² + mgh'
4. v veya h çöz

**Adım 4: Kritik Hız Kontrolü**
- En üst noktada: v_min = √(gr)
- En alttan başlangıç: v_min = √(5gr)
- v < v_min → Hareket devam etmez

**Adım 5: Fiziksel Anlam Kontrolü**
- T veya N negatif mi? → Hata var!
- v çok büyük mü? → Hesabı kontrol et
- Enerji korunuyor mu? → Birimler doğru mu?

> **[CALLOUT:warning|Sık Yapılan Hatalar]**
> 1. **Yön hatası**: En üst noktada T ve mg aynı yönde, ikiside eklenir!
> 2. **Enerji hatası**: h farkını unutmak (Δh = 2r üst-alt arasında)
> 3. **Kritik hız karışıklığı**: v_üst_kritik = √(gr), v_alt_başlangıç = √(5gr)
> 4. **Birim hatası**: g = 9.8 m/s², hız m/s, kuvvet N

## Özet ve Formül Kartı

**[KEYCONCEPTS: Öğrendikleriniz]**
- **En üst nokta**: T + mg = mv²/r → T = m(v²/r - g), kritik hız v=√(gr)
- **En alt nokta**: T - mg = mv²/r → T = m(v²/r + g)
- **Yan nokta**: T = mv²/r (mg diktir, teğetsel)
- **Enerji korunumu**: v_alt² = v_üst² + 4gr
- **Minimum başlangıç**: v_alt = √(5gr) (üstte kritik hızla ulaşmak için)
- **İp gerilimi farkı**: T_alt - T_üst ≥ 2mg (en az)

**[CODEBLOCK: latex, title: Dikey Düzlem Formülleri - Hızlı Referans]**
```
DİKEY DÜZLEM ÇEMBERSELHareKET:

KRİTİK HIZ:
En üst noktada minimum: v_kritik = √(gr)
En alttan başlangıç: v_başlangıç = √(5gr)

KUVVET ANALİZİ:

En Üst Nokta:
T + mg = mv²/r
T = m(v²/r - g)
T_min = 0 (kritik)

En Alt Nokta:
T - mg = mv²/r
T = m(v²/r + g)

Yan Nokta:
T = mv²/r (yatay)
mg = teğetsel (dikey)

ENERJİ KORUNUMU:

E_alt = E_üst
½mv_alt² + 0 = ½mv_üst² + mg(2r)
v_alt² = v_üst² + 4gr

Genel:
v² = v_0² - 2g(h - h_0)

GERİLİM FARKI:
ΔT = T_alt - T_üst = 2mg (minimum)

SABİTLER:
g = 9.8 m/s² (≈ 10 m/s²)
h_üst - h_alt = 2r
```

> **[CALLOUT:success|Tebrikler!]**
> Dikey düzlemde çembersel hareketi tamamladınız! Artık lunapark döngülerinin fiziğini, kritik hız kavramını ve enerji-kuvvet ilişkisini anlıyorsunuz. Bir sonraki sayfada konik sarkaç konusuna geçeceğiz!
