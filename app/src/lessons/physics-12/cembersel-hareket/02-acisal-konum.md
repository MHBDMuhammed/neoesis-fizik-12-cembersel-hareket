---
slug: "acisal-konum"
title: "Açısal Konum ve Açısal Yer Değiştirme"
order: 2
type: "text"
estimatedMinutes: 10
description: "Açısal konum, radyan birimi, açısal yer değiştirme ve yay uzunluğu ilişkileri"
section: "physics-12"
---

# Açısal Konum ve Açısal Yer Değiştirme

Doğrusal harekette bir cismin konumunu **x** koordinatı ile belirtirdik. Çembersel harekette ise konumu belirtmek için **açı** kullanırız. Peki bir açıyı nasıl ölçeriz ve bu ölçümde hangi birimi kullanırız? Bu sorulara cevap bulmak için açısal konum kavramını öğrenmeliyiz.

Açısal konum, çembersel hareketteki en temel kavramdır. Bir cismin çember üzerinde nerede olduğunu bilmek, hareketini anlamak için ilk adımdır. Bu sayfada, açısal konumu, radyan birimini ve açısal yer değiştirmeyi detaylıca öğreneceğiz.

> **[CALLOUT:info|Bu Sayfada Öğrenecekleriniz]**
> - Açısal konum nedir ve nasıl ölçülür?
> - Radyan ve derece birimleri arasındaki ilişki
> - Açısal yer değiştirme nasıl hesaplanır?
> - Yay uzunluğu ile açı arasındaki bağlantı
> - Pozitif ve negatif açısal yer değiştirme

## Açısal Konum (θ - Teta)

**Açısal konum**, bir cismin çember üzerindeki konumunu belirten açıdır. Bu açıyı ölçmek için bir referans noktasına ihtiyacımız var. Genellikle, yatay ekseni (pozitif x-ekseni) referans alırız.

**[FIGURE: /images/angular-position-diagram.png]**
Alt: Çember üzerinde açısal konum gösterimi
Caption: Şekil 1: Referans noktasından (pozitif x-ekseni) itibaren açısal konum θ

**Açısal Konumun Özellikleri:**
- Sembol: **θ** (Yunanca teta harfi)
- SI Birimi: **radyan (rad)**
- Referans: Genellikle pozitif x-ekseni (saat 3 yönü)
- Yön: Saat yönünün tersi pozitif (+), saat yönü negatif (−)

**[KEYCONCEPTS: Açısal Konum Temelleri]**
- **θ (Teta):** Açısal konum sembolü
- **Radyan:** Açının SI birimi, boyutsuz bir büyüklüktür
- **Referans Çizgisi:** Açının ölçüldüğü başlangıç noktası (genellikle +x ekseni)
- **Yön Kuralı:** Saat yönünün tersi (+), saat yönü (−)

## Radyan Birimi

Fizikte açıları ölçmek için genellikle **radyan** birimini kullanırız. Radyan, derece biriminden çok daha doğal ve matematiksel işlemlerde kullanışlıdır.

**Radyan Tanımı:**
> Bir radyan, çemberin merkezinden bakıldığında, çemberin yarıçapına eşit yay uzunluğunu gören merkez açısıdır.

Matematiksel olarak:

**[CODEBLOCK: latex, title: Radyan Tanımı]**
```
θ (radyan) = s / r

θ: Merkez açısı (rad)
s: Yay uzunluğu (m)
r: Yarıçap (m)
```

Burada dikkat edilmesi gereken nokta: Radyan boyutsuz bir birimdir! Çünkü uzunluk/uzunluk oranıdır.

### Radyan ve Derece Dönüşümü

Bir tam çemberin çevresi **2πr**'dir. Bu çevre, **360°**'ye karşılık gelir. O halde:

**[CODEBLOCK: latex, title: Tam Çember İlişkisi]**
```
2πr yay uzunluğu → 360° → 2π rad

2π rad = 360°
π rad = 180°
1 rad = 180°/π ≈ 57.3°
1° = π/180 rad ≈ 0.01745 rad
```

**[COMPARISONTABLE: Radyan vs Derece Karşılaştırması]**

| Derece (°) | Radyan (rad) | Açıklama |
|-----------|--------------|----------|
| 0° | 0 rad | Başlangıç noktası |
| 30° | π/6 ≈ 0.524 rad | 1/12 tur |
| 45° | π/4 ≈ 0.785 rad | 1/8 tur |
| 60° | π/3 ≈ 1.047 rad | 1/6 tur |
| 90° | π/2 ≈ 1.571 rad | Çeyrek tur |
| 180° | π ≈ 3.142 rad | Yarım tur |
| 270° | 3π/2 ≈ 4.712 rad | 3/4 tur |
| 360° | 2π ≈ 6.283 rad | Tam tur |

> **[CALLOUT:tip|Hızlı Dönüşüm İpucu]**
> Radyandan dereceye: **θ(°) = θ(rad) × (180°/π)**
>
> Dereceden radyana: **θ(rad) = θ(°) × (π/180°)**
>
> Pratik: 1 rad ≈ 57.3° olarak ezberleyebilirsiniz!

## Yay Uzunluğu ve Açı İlişkisi

Açısal konum ile yay uzunluğu arasındaki ilişki, çembersel harekette çok önemlidir. Bu ilişki bize, bir cisim belirli bir açı kadar döndüğünde ne kadar yol aldığını söyler.

**[CODEBLOCK: latex, title: Yay Uzunluğu Formülü]**
```
s = rθ

s: Yay uzunluğu (m)
r: Yarıçap (m)
θ: Açısal konum (rad) — DİKKAT: Radyan cinsinden!
```

> **[CALLOUT:warning|ÖNEMLİ: Birim Uyarısı]**
> Bu formülde **θ mutlaka radyan cinsinden** olmalıdır! Eğer açınız derece cinsindeyse, önce radyana çevirin. Aksi takdirde yanlış sonuç alırsınız.

### Problem Örnekleri - Yay Uzunluğu

**ÖRNEK 1: Basit Yay Uzunluğu Hesabı**

**[STEPGUIDE: Yay Uzunluğu Problemi Çözümü]**

**Adım 1: Verilenleri Yazın**
- Yarıçap: r = 5 m
- Açısal konum: θ = 2 rad
- İstenen: Yay uzunluğu (s)

**Adım 2: Formülü Yazın**
s = rθ

**Adım 3: Değerleri Yerleştirin**
s = 5 m × 2 rad = 10 m

**Adım 4: Birimi Kontrol Edin**
s = 10 m ✓ (Uzunluk birimi, doğru!)

**Cevap:** Cisim 2 radyan döndüğünde 10 metre yol alır.

---

**ÖRNEK 2: Derece ile Verilen Problem**

Soru: Yarıçapı 8 m olan bir çemberde, merkez açısı 60° olan yayın uzunluğu nedir?

**[STEPGUIDE: Derece-Radyan Dönüşümlü Problem]**

**Adım 1: Verilenleri Yazın**
- r = 8 m
- θ = 60° (DİKKAT: Derece cinsinden!)
- İstenen: s = ?

**Adım 2: Dereceyi Radyana Çevirin**
θ(rad) = 60° × (π/180°) = 60π/180 = π/3 rad ≈ 1.047 rad

**Adım 3: Yay Uzunluğu Formülünü Uygulayın**
s = rθ = 8 m × (π/3) rad = 8π/3 m ≈ 8.38 m

**Cevap:** Yay uzunluğu yaklaşık 8.38 metredir.

> **[CALLOUT:tip|Problem Çözme Stratejisi]**
> 1. Açının birimini kontrol edin (derece mi, radyan mı?)
> 2. Gerekirse radyana çevirin
> 3. Formüle uygun şekilde yerleştirin
> 4. Sonucu doğru birimle yazın

---

**ÖRNEK 3: Ters Problem (Yarıçap Bulma)**

Soru: 3π metre yay uzunluğunda hareket eden bir cisim 45° açı yapmıştır. Çemberin yarıçapı nedir?

**Çözüm:**

Önce 45°'yi radyana çevirelim:
θ = 45° × (π/180°) = π/4 rad

Yay uzunluğu formülünden:
s = rθ  →  r = s/θ

r = (3π m) / (π/4 rad) = (3π m) × (4/π) = 12 m

**Cevap:** Çemberin yarıçapı 12 metredir.

## Açısal Yer Değiştirme (Δθ)

Doğrusal harekette **yer değiştirme (Δx)**, cismin konumundaki değişimdi. Çembersel harekette ise **açısal yer değiştirme (Δθ)**, açısal konumdaki değişimdir.

**[CODEBLOCK: latex, title: Açısal Yer Değiştirme Formülü]**
```
Δθ = θ₂ - θ₁

Δθ: Açısal yer değiştirme (rad)
θ₂: Son açısal konum (rad)
θ₁: İlk açısal konum (rad)
```

**[KEYCONCEPTS: Açısal Yer Değiştirme Özellikleri]**
- **Vektörel Büyüklük:** Yönü vardır (+ veya −)
- **Pozitif (+):** Saat yönünün tersi hareket
- **Negatif (−):** Saat yönü hareket
- **Birim:** Radyan (rad)
- **Bağımlı:** Sadece başlangıç ve bitiş konumuna bağlıdır, izlenen yola değil

### Pozitif ve Negatif Açısal Yer Değiştirme

Çembersel harekette hareket yönü önemlidir:

- **Pozitif (+) Açısal Yer Değiştirme:** Saat yönünün tersi (counter-clockwise)
- **Negatif (−) Açısal Yer Değiştirme:** Saat yönü (clockwise)

**[FIGURE: /images/angular-displacement-positive-negative.png]**
Alt: Pozitif ve negatif açısal yer değiştirme yönleri
Caption: Şekil 2: Pozitif (+) yön saat yönünün tersi, negatif (−) yön saat yönüdür

### Problem Örnekleri - Açısal Yer Değiştirme

**ÖRNEK 4: Açısal Yer Değiştirme Hesabı**

Soru: Bir cisim θ₁ = π/6 rad konumundan θ₂ = 5π/6 rad konumuna hareket ediyor. Açısal yer değiştirme nedir?

**Çözüm:**

Δθ = θ₂ - θ₁ = (5π/6) - (π/6) = 4π/6 = 2π/3 rad ≈ 2.094 rad

Derece olarak kontrol:
2π/3 rad = 2π/3 × (180°/π) = 120°

**Cevap:** Açısal yer değiştirme 2π/3 rad (veya 120°) olup, pozitif değer olduğu için saat yönünün tersi hareket edilmiştir.

---

**ÖRNEK 5: Tam Tur İçeren Problem**

Soru: Bir bisiklet tekerleği 3.5 tam tur dönüyor. Açısal yer değiştirme radyan cinsinden nedir?

**Çözüm:**

1 tam tur = 360° = 2π rad

3.5 tur = 3.5 × 2π rad = 7π rad ≈ 21.99 rad

**Cevap:** Açısal yer değiştirme 7π rad (yaklaşık 21.99 rad) veya 1260°'dir.

---

**ÖRNEK 6: Günlük Hayat - Saat Akrebi**

Soru: Bir saat akrebi saat 12:00'den 03:00'e kadar ne kadar açısal yer değiştirme yapar? (Radyan cinsinden)

**Çözüm:**

Saat akrebi 12 saatte 1 tam tur (360°) döner.
3 saat = 3/12 = 1/4 tam tur

Δθ = (1/4) × 2π rad = π/2 rad ≈ 1.571 rad

Yön: Saat yönü olduğu için teknik olarak −π/2 rad (negatif).

**Cevap:** Açısal yer değiştirme büyüklük olarak π/2 rad, yön olarak saat yönüdür (−).

> **[CALLOUT:warning|Dikkat: Yol vs Yer Değiştirme]**
> Doğrusal harekette olduğu gibi, çembersel harekette de **alınan yol** ile **yer değiştirme** farklıdır!
>
> - **Yer değiştirme:** Sadece başlangıç ve bitiş konumuna bağlı
> - **Yol:** İzlenen tüm rotanın toplamı
>
> Örnek: 1.5 tam tur dönen bir cismin yer değiştirmesi 3π rad iken, aldığı yol 3πr metredir.

## Formül Özeti

**[KEYCONCEPTS: Açısal Konum - Formül Özeti]**
- **Radyan Tanımı:** θ = s/r
- **Yay Uzunluğu:** s = rθ (θ radyan cinsinden!)
- **Açısal Yer Değiştirme:** Δθ = θ₂ - θ₁
- **Derece → Radyan:** θ(rad) = θ(°) × (π/180°)
- **Radyan → Derece:** θ(°) = θ(rad) × (180°/π)
- **Tam Tur:** 2π rad = 360°

## Sık Yapılan Hatalar

> **[CALLOUT:warning|Sık Yapılan Hatalar]**
> 1. **Birim Karışıklığı:** s = rθ formülünde θ derece cinsindeyse radyana çevirmeyi unutmak
> 2. **Yön İşareti:** Açısal yer değiştirmenin yönünü (+ veya −) belirtmemek
> 3. **Radyan Tanımı:** θ = s/r formülünde s'nin yay uzunluğu olduğunu, çap veya başka bir uzunluk olmadığını unutmak
> 4. **Hesap Makinesi Modu:** Hesap makinesinin derece (DEG) modunda olduğunu fark etmeden radyan hesabı yapmak

---

**📌 Sayfa Özeti:**
- Açısal konum (θ), cismin çember üzerindeki konumunu belirten açıdır
- Radyan, açının SI birimidir ve θ = s/r ile tanımlanır
- 1 tam tur = 2π rad = 360°
- Yay uzunluğu s = rθ formülü ile hesaplanır (θ radyan cinsinden!)
- Açısal yer değiştirme Δθ = θ₂ - θ₁ şeklinde bulunur
- Pozitif (+) yön saat yönünün tersi, negatif (−) yön saat yönüdür

**Sıradaki Sayfa:** Açısal Hız (ω) - Açısal konumun zamana göre değişimi
