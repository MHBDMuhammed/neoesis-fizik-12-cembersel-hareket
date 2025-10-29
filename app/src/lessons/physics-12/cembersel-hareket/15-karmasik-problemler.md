---
slug: "karmasik-problemler"
title: "Karmaşık Çembersel Hareket Problemleri ve Stratejiler"
order: 15
type: "text"
estimatedMinutes: 16
description: "Çok aşamalı problemler, sınav stratejileri ve çözüm teknikleri"
section: "physics-12"
---

# Karmaşık Çembersel Hareket Problemleri ve Stratejiler

Çembersel hareket konusunda şimdiye kadar temel kavramları, formülleri ve standart problem türlerini öğrendiniz. Peki gerçek hayatta veya sınavlarda karşınıza çıkan karmaşık, çok aşamalı, farklı kavramları birleştiren problemleri nasıl çözeceksiniz? Bu sayfada problem çözme stratejilerini, sık yapılan hataları ve üniversite sınavlarında çıkabilecek zorlu örnekleri çözeceğiz.

Karmaşık problemler genellikle birden fazla fizik kavramını birleştirir: Çembersel hareket + Enerji korunumu + Sürtünme + Elastik çarpışma gibi. Anahtar, problemi adımlara bölmek ve her aşamada doğru yöntemi seçmektir.

> **[CALLOUT:info|Karmaşık Problem Nedir?]**
> Karmaşık problem, birden fazla fizik prensibini, farklı aşamaları ve çoklu bilinmeyenleri içeren problemdir. Örneğin: Bir cisim eğik düzlemden kayıp, sürtünmeli yatay yüzeyde ilerleyip, sonra dikey döngüye giriyor - bu 3 aşamalı, enerji-sürtünme-çembersel hareket birleşimidir. Başarı için sistematik yaklaşım şarttır!

## Problem Tipleri ve Çözüm Stratejileri

**[KEYCONCEPTS: Problem Tipleri ve Yaklaşımlar]**
- **Kuvvet Analizi Problemleri**: Serbest cisim diyagramı, ΣF=ma, her noktada ayrı
- **Enerji Korunumu Problemleri**: E_i = E_f, başlangıç-bitiş, skaler hesap
- **Momentum Problemleri**: Çarpışmalar, p=mv, korunur
- **Çok Aşamalı Problemler**: Aşamaları böl, her aşamada uygun yöntem
- **Hibrit Problemler**: Enerji + Newton, Momentum + Enerji kombinasyonları

### Problem Çözme Master Stratejisi

**[STEPGUIDE: Karmaşık Problem Çözme Adımları]**

**Adım 1: OKU ve ANLA**
- Problemi 2-3 kez dikkatlice oku
- Hangi fiziksel kavramlar var? (Çembersel, enerji, sürtünme...)
- Kaç aşama var? (Eğik düzlem → Yatay → Döngü: 3 aşama)
- Ne soruluyor? (Hız mı, kuvvet mi, açı mı, yükseklik mi?)

**Adım 2: ÇİZ**
- Sistemi görsel olarak çiz (şematik diyagram)
- Her aşamayı ayrı göster
- Kuvvetleri, hızları, yükseklikleri işaretle
- Referans noktası belirle (h=0 nerede?)

**Adım 3: VERİLEN ve İSTENENİ LISTELE**
- Verilen değerleri yaz (m, r, h, v, θ, μ, ...)
- İstenen değeri belirle
- Hangi formüller gerekli? (ön seçim yap)

**Adım 4: AŞAMALARA BÖL**
- Her aşamayı ayrı alt-problem olarak düşün
- Aşama 1 → Sonuç → Aşama 2'ye girdi → Sonuç → ...
- Her aşamada uygun yöntemi seç (Enerji/Newton/Momentum)

**Adım 5: HER AŞAMAYI ÇÖZ**
- Denklemleri yaz
- Birimleri kontrol et
- Ara değerleri sakla (sonraki aşamalarda gerekebilir)

**Adım 6: KONTROL ET**
- Sonuç fiziksel olarak mantıklı mı?
- Birimler doğru mu?
- Sınır durumları test et (θ=0, v=0 gibi)
- Enerji korunuyor mu? (sürtünmesizse E_i = E_f kontrolü)

> **[CALLOUT:tip|Sınav İpucu - Zaman Yönetimi]**
> Karmaşık problemlerde zaman kısıtı varsa:
> 1. **İlk 2 dakika:** Problemi anla, çiz, planla
> 2. **Sonraki 5-8 dakika:** Adım adım çöz
> 3. **Son 1 dakika:** Kontrol et, birim yaz
>
> Takıldığınız problemi atlayıp kolay olanları çözün, sonra geri dönün!

## Sık Yapılan Hatalar ve Nasıl Önlenir

**[COMPARISONTABLE: Sık Hatalar vs Doğru Yaklaşım]**

| Hata | Neden Yanlış | Doğru Yaklaşım |
|------|--------------|----------------|
| **r = L (konik sarkaç)** | r ≠ L, r = L sin(θ) | Geometrik ilişkileri kontrol et |
| **Yatay virajda T = mg** | T ≠ mg, N = mg (dikey), T yatay | Koordinat sistemi seç, kuvvet yönleri |
| **Enerji her zaman korunur** | Sürtünme varsa korunmaz | E_kayıp = μNd ekle |
| **Kritik hız her noktada aynı** | En üst noktada v=√(gr), altta farklı | Her nokta için ayrı hesapla |
| **Derece/radyan karışıklığı** | sin(30) ≠ sin(30°) kalkulatörde | Mod kontrolü: DEG/RAD |
| **m iptal olur sanılır** | Kuvvet sorularında m iptal olmaz | T = m(v²/r ± g) formülünde m var |
| **Yön hatası (dikey düzlem)** | En üstte T ve mg aynı yönde | Merkezcil yön pozitif, her şeyi ona göre yaz |
| **Referans noktası değişir** | h referansı sabit olmalı | Başta belirle, tüm problemde aynı kullan |
| **v² / r yerine v/r** | Merkezcil ivme v²/r'dir | Formülü kontrol et, kare unutma |
| **g = 10 yerine 9.8** | Hassas hesaplarda fark önemli | Soru belirtmiyorsa 9.8 kullan |

> **[CALLOUT:warning|En Kritik 3 Hata]**
> 1. **Yön hatası**: Merkezcil yönü belirle, tüm kuvvetleri ona göre işaretle
> 2. **Birim hatası**: km → m (×10³), saat → saniye (×3600), derece → radyan
> 3. **Referans hatası**: Potansiyel enerji için h=0 noktasını başta belirle, değiştirme

## Zorlu Problem Örnekleri

**Örnek 1: Çok Aşamalı - Eğik Düzlem + Döngü + Sürtünme**

Bir cisim h = 30 m yükseklikten eğik düzlemden (μ = 0.1, uzunluk d = 40 m) kayıyor. Sonra 8 m sürtünmeli yatay yüzeyde (μ = 0.2) ilerliyor. Ardından r = 5 m yarıçaplı dikey döngüye giriyor (sürtünmesiz). Cisim döngüyü tamamlar mı? [m = 2 kg]

**Çözüm:**

**Aşama 1: Eğik Düzlemde Enerji Kaybı**

Eğik düzlem açısı: sin(θ) = 30/40 = 0.75 → θ ≈ 48.6°
N = mg cos(θ) = 2 × 9.8 × cos(48.6°) ≈ 13.0 N

E_kayıp_1 = μ × N × d = 0.1 × 13.0 × 40 = 52 J

Eğik düzlem sonunda kinetik enerji:
E_i = mgh = 2 × 9.8 × 30 = 588 J
E_f = E_i - E_kayıp_1 = 588 - 52 = 536 J
½mv₁² = 536
v₁² = 536 J / 1 kg = 536
v₁ ≈ 23.2 m/s

**Aşama 2: Yatay Yüzeyde Enerji Kaybı**

N = mg = 2 × 9.8 = 19.6 N
E_kayıp_2 = μ × N × d = 0.2 × 19.6 × 8 = 31.4 J

Yatay yüzey sonunda:
E = 536 - 31.4 = 504.6 J
½mv₂² = 504.6
v₂ ≈ 22.5 m/s

**Aşama 3: Döngüye Giriş - Kontrol**

En alt noktada v₂ = 22.5 m/s
Döngüyü tamamlamak için minimum: v_min = √(5gr) = √(5 × 9.8 × 5) = √245 ≈ 15.7 m/s

22.5 > 15.7 → **Evet, döngüyü tamamlar!**

**En üstte hız:**
v_alt² = v_üst² + 4gr
v_üst² = v_alt² - 4gr = 22.5² - 4(9.8)(5) = 506.25 - 196 = 310.25
v_üst ≈ 17.6 m/s

> **[CALLOUT:success|Çok Aşamalı Problem Çözüldü!]**
> Toplam 3 aşama, 2 enerji kaybı, 1 döngü kontrolü. Her aşamayı sırayla çözerek hedefe ulaştık!

---

**Örnek 2: Değişken Yarıçaplı Yol**

Bir cisim yarıçapı r₁ = 10 m olan yatay virajdan r₂ = 5 m olan yatay viraja geçiyor. İlk virajda v₁ = 15 m/s. İkinci virajda maksimum güvenli hızı aşmamak için ne yapmalı? [μ = 0.6]

**Çözüm:**

**Viraj 1 (r₁ = 10 m):**
v_max_1 = √(μgr₁) = √(0.6 × 9.8 × 10) = √58.8 ≈ 7.67 m/s
Ama v₁ = 15 m/s → Hızlı gidiyor! Kayması gerekirdi (problem varsayımı: özel lastik veya eğimli viraj)

**Viraj 2 (r₂ = 5 m):**
v_max_2 = √(μgr₂) = √(0.6 × 9.8 × 5) = √29.4 ≈ 5.42 m/s

Araç 15 m/s ile r₂'ye girerse kesinlikle kayar!

**Cevap:** Viraj 1 ve 2 arasında fren yapıp en az 15 - 5.42 = 9.58 m/s yavaşlamalı.

Gereken fren mesafesi (μ_fren = 0.8 diyelim):
d = (v₁² - v₂²) / (2μg)
d = (15² - 5.42²) / (2 × 0.8 × 9.8)
d = (225 - 29.4) / 15.68
d ≈ 12.5 m

En az 12.5 m önceden fren yapmalı!

---

**Örnek 3: İki Cisim Etkileşimi - Dönen Platform**

Yarıçapı r = 2 m olan döner platform ω = 3 rad/s açısal hızla dönüyor. Platform üzerinde m = 1 kg cisim merkeze d = 1.5 m mesafede duruyor. Cisim ile platform arası sürtünme μ = 0.4. Cisim kayar mı?

**Çözüm:**

**Cismin merkezcil ivme ihtiyacı:**
a_m = ω²r = ω²d = 3² × 1.5 = 9 × 1.5 = 13.5 m/s²

**Gerekli merkezcil kuvvet:**
F_m = ma_m = 1 × 13.5 = 13.5 N

**Maksimum sürtünme kuvveti:**
f_max = μN = μmg = 0.4 × 1 × 9.8 = 3.92 N

**Karşılaştırma:**
F_m (13.5 N) > f_max (3.92 N)

**Cevap:** Evet, cisim kayar! Sürtünme merkezcil kuvveti sağlayamaz.

**Kaymamak için maksimum açısal hız:**
f_max = mω²d
ω_max = √(f_max / (md))
ω_max = √(3.92 / (1 × 1.5))
ω_max = √(2.61)
ω_max ≈ 1.62 rad/s

Platform 1.62 rad/s altında dönerse cisim kaymaz.

---

**Örnek 4: Sürtünmeli ve Sürtünmesiz Yüzey Birlikte**

Yatay yüzeyin ilk 10 m'si sürtünmesiz, sonraki 5 m'si μ = 0.3 sürtünmeli. Cisim v₀ = 12 m/s ile başlıyor. Ardından r = 3 m yarıçaplı dikey döngüye giriyor. En üstte ip gerilimi kaçtır? [m = 2 kg]

**Çözüm:**

**Aşama 1: Sürtünmesiz bölge (10 m)**
Enerji korunur, hız sabit: v₁ = 12 m/s

**Aşama 2: Sürtünmeli bölge (5 m)**
E_kayıp = μmgd = 0.3 × 2 × 9.8 × 5 = 29.4 J

E_giriş = ½mv₁² = ½ × 2 × 12² = 144 J
E_çıkış = 144 - 29.4 = 114.6 J
½mv₂² = 114.6
v₂² = 114.6 (v = 10.7 m/s)

**Aşama 3: Döngü - En Üste Kadar Enerji**
v₂² = v_üst² + 4gr
114.6 = v_üst² + 4(9.8)(3)
114.6 = v_üst² + 117.6

**Problem:** v_üst² = -3 (negatif - imkansız!)

**Cevap:** Cisim en üste ulaşamaz! Döngüyü tamamlayamaz, daha önce raydan düşer.

**Minimum başlangıç hızı:**
En üstte v_kritik = √(gr) = √(9.8 × 3) ≈ 5.42 m/s olmalı
v₀² = v_üst² + 4gr + 2μgd
v₀² = 5.42² + 4(9.8)(3) + 2(0.3)(9.8)(5)
v₀² = 29.4 + 117.6 + 29.4 = 176.4
v₀ ≈ 13.3 m/s gerekir

12 m/s yetmez!

---

**Örnek 5: Elastik Çarpışma + Çembersel Hareket**

m₁ = 2 kg cisim v₁ = 10 m/s hızla durgun m₂ = 3 kg cisme elastik çarpıyor. Çarpışma sonrası m₂, r = 4 m yarıçaplı yatay virajdan geçiyor. Virajda minimum sürtünme katsayısı ne olmalı?

**Çözüm:**

**Aşama 1: Elastik Çarpışma (Momentum + Enerji Korunumu)**

Momentum korunumu:
m₁v₁ + 0 = m₁v₁' + m₂v₂'
2(10) = 2v₁' + 3v₂'
20 = 2v₁' + 3v₂' ... (1)

Enerji korunumu (elastik):
½m₁v₁² = ½m₁v₁'² + ½m₂v₂'²
m₁v₁² = m₁v₁'² + m₂v₂'²
2(100) = 2v₁'² + 3v₂'²
200 = 2v₁'² + 3v₂'² ... (2)

Elastik çarpışma formülü (daha hızlı):
v₁' = [(m₁ - m₂)/(m₁ + m₂)] × v₁ = [(2-3)/(2+3)] × 10 = (-1/5) × 10 = -2 m/s
v₂' = [2m₁/(m₁ + m₂)] × v₁ = [2(2)/(2+3)] × 10 = (4/5) × 10 = 8 m/s

m₂ cismi 8 m/s hızla viraja giriyor.

**Aşama 2: Yatay Virajda Sürtünme**

Kaymamak için:
v_max = √(μgr)
μ ≥ v²/(gr)
μ ≥ 8² / (9.8 × 4)
μ ≥ 64 / 39.2
μ ≥ 1.63

**Cevap:** μ_min ≈ 1.63 (çok yüksek - özel yarış lastiği gerekir!)

---

**Örnek 6: Yaylı Sistem + Çembersel Hareket**

Yay sabiti k = 500 N/m olan yay x = 0.4 m sıkıştırılmış. Bırakılınca m = 1 kg cismi itiyor. Cisim sürtünmesiz yüzeyde ilerleyip r = 2 m yarıçaplı dikey döngüye giriyor. En üstte ip gerilimi kaçtır?

**Çözüm:**

**Aşama 1: Yay Enerjisi → Kinetik Enerji**
PE_yay = ½kx² = ½ × 500 × 0.4² = ½ × 500 × 0.16 = 40 J

Cisim yaydan ayrıldığında:
½mv₀² = 40
v₀² = 80
v₀ ≈ 8.94 m/s

**Aşama 2: En Alt Nokta (Döngü Girişi)**
v_alt = v₀ = 8.94 m/s (sürtünmesiz)

**Aşama 3: En Üst Noktada Hız**
v_alt² = v_üst² + 4gr
80 = v_üst² + 4(9.8)(2)
80 = v_üst² + 78.4
v_üst² = 1.6
v_üst ≈ 1.26 m/s

**Kritik hız:** v_kritik = √(9.8 × 2) ≈ 4.43 m/s
1.26 < 4.43 → **Cisim en üste ulaşamaz!**

**Gerekli yay sıkışması:**
En üstte v_kritik = √(gr) için:
½kx² = ½m(v_kritik)² + mg(2r)
½(500)x² = ½(1)(9.8 × 2) + 1(9.8)(4)
250x² = 9.8 + 39.2 = 49
x² = 0.196
x ≈ 0.44 m

En az 0.44 m sıkıştırmalı!

---

**Örnek 7: Dönme + Öteleme Hareketi (İleri Seviye)**

Yarıçapı R = 0.5 m, kütlesi M = 5 kg olan silindir eğik düzlemden (h = 3 m) yuvarlanarak iniyor (kayma yok). Sonra r = 2 m yarıçaplı döngüye giriyor. Döngüyü tamamlar mı?

**Not:** Yuvarlanma durumunda hem öteleme hem dönme kinetik enerjisi vardır.

**Çözüm:**

**Yuvarlanma Enerjisi:**
E_toplam = ½Mv² + ½Iω²

Silindir için: I = ½MR², ω = v/R

E_toplam = ½Mv² + ½(½MR²)(v/R)²
E_toplam = ½Mv² + ¼Mv²
E_toplam = ¾Mv²

**Eğik Düzlemde:**
Mgh = ¾Mv²
gh = ¾v²
v² = (4/3)gh = (4/3) × 9.8 × 3 = 39.2
v ≈ 6.26 m/s (alt noktada)

**Döngü İçin Minimum (Sadece öteleme için):**
v_min = √(5gr) = √(5 × 9.8 × 2) = √98 ≈ 9.90 m/s

**Karşılaştırma:**
6.26 < 9.90 → **Hayır, tamamlayamaz!**

Yuvarlanma nedeniyle enerjinin bir kısmı dönmeye harcanır, döngü için yeterli değildir.

---

**Örnek 8: GPS Uydusu - Yörünge Değişimi (Uzay Mekaniği)**

Bir GPS uydu LEO yörüngesinden (h₁ = 400 km) MEO yörüngesine (h₂ = 20,200 km) transfer ediliyor. Hohmann transfer yörüngesi kullanılıyor. Transfer için gereken toplam hız değişimi (Δv) nedir?

**Çözüm:**

**LEO Yörünge Hızı:**
r₁ = R_Dünya + h₁ = 6,371 + 400 = 6,771 km = 6.771 × 10⁶ m
v₁ = √(μ/r₁) = √(3.986 × 10¹⁴ / 6.771 × 10⁶) ≈ 7,669 m/s

**MEO Yörünge Hızı:**
r₂ = 6,371 + 20,200 = 26,571 km = 2.6571 × 10⁷ m
v₂ = √(μ/r₂) = √(3.986 × 10¹⁴ / 2.6571 × 10⁷) ≈ 3,874 m/s

**Hohmann Transfer:**
Transfer yörüngesi periapsis (r₁) ve apoapsis (r₂) noktalarına sahip eliptir.

Δv₁ (LEO'dan transfer yörüngesine):
v_transfer_perigee = √[μ(2/r₁ - 2/(r₁+r₂))]
v_tp ≈ √[3.986×10¹⁴(2/6.771×10⁶ - 2/3.3281×10⁷)]
v_tp ≈ 10,152 m/s

Δv₁ = 10,152 - 7,669 = 2,483 m/s

Δv₂ (Transfer yörüngesinden MEO'ya):
v_transfer_apogee = √[μ(2/r₂ - 2/(r₁+r₂))]
v_ta ≈ 1,605 m/s

Δv₂ = 3,874 - 1,605 = 2,269 m/s

**Toplam:**
Δv_total = Δv₁ + Δv₂ ≈ 2,483 + 2,269 ≈ **4,752 m/s**

Bu yaklaşık 4.75 km/s hız değişimi gerekir - devasa enerji!

---

**Örnek 9: Çoklu Yörünge - Karmaşık Geometri**

Bir cisim A noktasından (h_A = 20 m) başlayıp, B (h_B = 5 m, yatay 15 m uzakta), C (h_C = 12 m, B'den 8 m uzakta), D (h_D = 0, C'den 10 m uzakta) noktalarından geçiyor. Sürtünme sadece B-C arasında var (μ = 0.2). A'da v=0 ise D'de hız kaçtır? [m = 3 kg]

**Çözüm:**

**A → B (Sürtünmesiz):**
E_A = E_B
mgh_A = ½mv_B² + mgh_B
g(20) = ½v_B² + g(5)
v_B² = 2g(15) = 2(9.8)(15) = 294
v_B ≈ 17.1 m/s

**B → C (Sürtünmeli, yatay değil - eğimli):**
h değişimi: Δh = h_C - h_B = 12 - 5 = 7 m (yukarı)
Mesafe: d = 8 m

Sürtünme kaybı (yatay bileşen üzerinde):
Ortalama N ≈ mg cos(θ), θ ≈ arctan(7/8) ≈ 41°
N ≈ 3 × 9.8 × cos(41°) ≈ 22.2 N
E_kayıp = 0.2 × 22.2 × 8 ≈ 35.5 J

Enerji:
E_B = ½(3)(17.1²) + 3(9.8)(5) = 438.9 + 147 = 585.9 J
E_C = E_B + mgh_C - mgh_B - E_kayıp
E_C = 585.9 + 3(9.8)(12-5) - 35.5
E_C = 585.9 + 205.8 - 35.5 = 756.2 J

½(3)v_C² + 3(9.8)(12) = 756.2
1.5v_C² + 352.8 = 756.2
v_C² = 268.9
v_C ≈ 16.4 m/s

**C → D (Sürtünmesiz):**
E_C = E_D
½(3)(16.4²) + 3(9.8)(12) = ½(3)v_D² + 0
403.2 + 352.8 = 1.5v_D²
756 = 1.5v_D²
v_D² = 504
v_D ≈ **22.4 m/s**

---

**Örnek 10: Üniversite Sınavı Seviyesi - Tümü Bir Arada**

Bir cisim h = 25 m yükseklikten durgun bırakılıyor. 20 m sürtünmesiz eğik düzlemden kayıp, 10 m sürtünmeli yatay yüzeyde (μ = 0.15) ilerliyor. Sonra r₁ = 3 m yarıçaplı yatay virajdan (μ = 0.5) geçip, r₂ = 4 m yarıçaplı dikey döngüye giriyor.

a) Yatay viraja giriş hızı kaçtır?
b) Yatay virajda kayma olur mu?
c) Dikey döngünün en üstünde ip gerilimi kaçtır? [m = 2 kg]

**Çözüm:**

**a) Yatay Viraja Giriş Hızı:**

Eğik düzlem (sürtünmesiz):
E = mgh = 2 × 9.8 × 25 = 490 J
v₁ = √(2gh) = √(2 × 9.8 × 25) = √490 ≈ 22.1 m/s

Sürtünmeli yatay yüzey:
E_kayıp = μmgd = 0.15 × 2 × 9.8 × 10 = 29.4 J
E_viraj_giriş = 490 - 29.4 = 460.6 J
½(2)v_viraj² = 460.6
v_viraj = √460.6 ≈ **21.5 m/s**

**b) Yatay Virajda Kayma Kontrolü:**

v_max = √(μgr₁) = √(0.5 × 9.8 × 3) = √14.7 ≈ 3.83 m/s

v_viraj (21.5 m/s) >> v_max (3.83 m/s)

**Evet, kayma olur!** (Gerçekte bu virajı dönemez, problem varsayımı: özel tasarım)

**c) Dikey Döngüde İp Gerilimi:**

Viraj sürtünmesiz varsayarak (veya özel durum) döngüye 21.5 m/s ile giriyor.

En üstte hız:
v_alt² = v_üst² + 4gr₂
21.5² = v_üst² + 4(9.8)(4)
462.25 = v_üst² + 156.8
v_üst² = 305.45
v_üst ≈ 17.5 m/s

İp gerilimi (en üst):
T + mg = mv²/r
T = m(v²/r - g)
T = 2 × (305.45/4 - 9.8)
T = 2 × (76.4 - 9.8)
T = 2 × 66.6
T ≈ **133.2 N**

## Sınav Hazırlık İpuçları

**[STEPGUIDE: Sınav Öncesi Hazırlık]**

**2 Hafta Önce:**
- Tüm formülleri bir kağıda topla (formül kartı)
- Her problem türünden 5-10 örnek çöz
- Zayıf olduğun konuları belirle, tekrar et

**1 Hafta Önce:**
- Zamanlı deneme sınavları yap (50 dakika, 10 soru)
- Hataları analiz et: Kavramsal mı, hesap mı?
- Hızlı çözüm teknikleri geliştir

**1 Gün Önce:**
- Formül kartını gözden geçir
- 2-3 orta zorlukta problem çöz (özgüven)
- Erken uyu, kafan dinlensin!

**Sınav Günü:**
- İlk 5 dakika: Tüm soruları gözden geçir, kolaydan başla
- Her soru için max 8-10 dakika ayır
- Takıldığın soruyu atla, sonra dön
- Son 10 dakika: Kontrol, birim yazma

> **[CALLOUT:tip|Sınav Taktikleri]**
> **Hızlı çözüm için:**
> - Dikey döngü: 2.5r ve √(5gr) formüllerini ezberle
> - GEO: 35,786 km ve 3.07 km/s direkt yaz
> - Konik sarkaç: r = L sin(θ) hemen kullan
> - Enerji mi Newton mu? Hız → Enerji, Kuvvet → Newton

## Sık Sorulan Sorular (FAQ)

**[ACCORDION: Çembersel Hareket FAQ]**

**Q1: Hangi formülü ne zaman kullanmalıyım?**

**Hız sorusu + Yükseklik değişimi:**
→ Enerji korunumu (E_i = E_f)

**Kuvvet sorusu (T, N, fs):**
→ Newton yasaları (ΣF = ma_m)

**Periyot sorusu:**
→ T = 2πr/v veya özel formüller (konik sarkaç, uydu)

**Açı sorusu (viraj, konik sarkaç):**
→ tan(θ) = v²/(gr) veya geometrik ilişkiler

**Q2: Enerji mi, kuvvet mi yaklaşımı seçeyim?**

**Sadece başlangıç-bitiş önemli:** Enerji
**Ara noktalarda kuvvet gerekli:** Newton
**İkisine de ihtiyaç var:** Önce enerji (hız bul), sonra Newton (kuvvet bul)

**Örnek:** "En üstte ip gerilimi kaçtır?" → Önce enerji ile v_üst bul, sonra T = m(v²/r - g)

**Q3: Kritik hız nedir, nasıl bulunur?**

**Dikey düzlem en üst noktada:**
v_kritik = √(gr) (ip gerilimi sıfır olduğunda)

**En alttan başlarken:**
v_alt_kritik = √(5gr) (en üste √(gr) ile ulaşmak için)

**Yatay virajda:**
v_kritik = √(μsgr) (kayma sınırı)

**Q4: İp gerilimi nasıl hesaplanır?**

**Dikey düzlem:**
- **En üst:** T = m(v²/r - g)
- **En alt:** T = m(v²/r + g)
- **Yan:** T = mv²/r (mg dik)

**Konik sarkaç:**
T = mg/cos(θ)

**Yatay düzlem:**
İp yok, normal kuvvet N kullanılır

**Q5: Merkezcil kuvvet nereden gelir?**

Duruma bağlı:
- **Dikey döngü:** İp gerilimi ± Yerçekimi bileşeni
- **Yatay viraj:** Sürtünme (fs) veya Normal kuvvet bileşeni (N sin θ)
- **Konik sarkaç:** İp gerilimi bileşeni (T sin θ)
- **Uydu:** Yerçekimi (GMm/r²)
- **Gezegen:** Güneşin yerçekimi

**Q6: Sürtünme varsa enerji korunur mu?**

**Hayır!** Enerji korunumunu modifiye et:
E_i = E_f + E_kayıp
E_kayıp = μ_k × N × d

**Q7: r ve h karışıklığı nasıl önlenir?**

**r:** Çember yarıçapı, yörünge yarıçapı, merkeze mesafe
**h:** Potansiyel enerji için yükseklik, referansa göre

**Uydu problemlerinde:**
r = R_Dünya + h (toplam yarıçap)

**Konik sarkaçta:**
r = L sin(θ) (yatay yarıçap)
h = L cos(θ) (dikey yükseklik)

**Q8: Kütle formülde iptal olur mu?**

**İptal olur:**
- Yörünge hızı: v = √(GM/r) (m yok)
- Periyot: T = 2π√(r³/GM) (m yok)
- Enerji korunumu: E_i/m = E_f/m (m sadeleşir)

**İptal olmaz:**
- Kuvvet: T = m(v²/r ± g) (m var)
- Enerji değeri: E = ½mv² + mgh (m var)

**Q9: Derece mi radyan mı kullanmalıyım?**

**Açısal hız (ω), açısal ivme (α):** Radyan/s
**Açı (θ) hesaplamalarında:** Kalkulatörü kontrol et!
- sin(30°) ≠ sin(30 rad)
- DEG modunda derece, RAD modunda radyan

**Formüllerde:**
- tan(θ) = v²/(gr) → θ derece veya radyan (tutarlı ol)
- ω = 2π/T → Sonuç radyan/s

**Q10: Birim dönüşümlerinde dikkat edilecekler?**

**Uzunluk:**
- 1 km = 1000 m = 10³ m
- Uydu problemlerinde çok kullanılır!

**Hız:**
- 1 m/s = 3.6 km/h
- 100 km/h = 100/3.6 ≈ 27.8 m/s

**Zaman:**
- 1 saat = 3600 saniye
- 1 dakika = 60 saniye

**Açı:**
- 1 tam tur = 2π radyan = 360°
- 1 radyan ≈ 57.3°

**Kütle:**
- Genellikle kg (SI birimi)
- 1 ton = 1000 kg

## Hızlı Formül Referansı (Tüm Batchler)

**[KEYCONCEPTS: Master Formül Listesi]**

**Batch 1 - Açısal Büyüklükler:**
- θ = s/r, ω = Δθ/Δt, α = Δω/Δt
- v = ωr, a_t = αr
- T = 2π/ω, f = 1/T = ω/(2π)

**Batch 2 - Merkezcil Kavramlar:**
- a_m = v²/r = ω²r
- F_m = ma_m = mv²/r
- Yatay viraj: v_max = √(μsgr)
- Eğimli viraj: tan(θ) = v²/(gr)

**Batch 3 - Uygulamalar:**
- Dikey düzlem: v_kritik_üst = √(gr), v_alt_min = √(5gr)
- Konik sarkaç: T = 2π√(L cos θ / g), v = √(gr tan θ)
- Uydu: v = √(GM/r), T = 2π√(r³/GM)
- GEO: h = 35,786 km, v = 3.07 km/s
- Enerji: E_i = E_f (sürtünmesiz), E_kayıp = μNd

**Sabitler:**
- g = 9.8 m/s² (≈ 10 m/s²)
- G = 6.674 × 10⁻¹¹ N·m²/kg²
- μ_Dünya = GM = 3.986 × 10¹⁴ m³/s²
- R_Dünya = 6.371 × 10⁶ m ≈ 6371 km

**[CODEBLOCK: latex, title: Ultimate Cheat Sheet - Çembersel Hareket]**
```
ÇEMBERSELHareKET - ULTIMATE CHEAT SHEET

TEMEL:
v = ωr
a_m = v²/r = ω²r
F_m = mv²/r

PERIYOT & FREKANS:
T = 2πr/v = 2π/ω
f = 1/T
ω = 2πf

YATAY VİRAJ:
Yatay: v_max = √(μsgr)
Eğimli: tan(θ) = v²/(rg)

DİKEY DÜZLEM:
Üst: T = m(v²/r - g), v_kritik = √(gr)
Alt: T = m(v²/r + g)
Enerji: v_alt² = v_üst² + 4gr
Min başlangıç: h = 2.5r, v = √(5gr)

KONİK SARKAÇ:
r = L sin(θ), h = L cos(θ)
T_ip = mg/cos(θ)
v = √(gr tan(θ))
T_periyot = 2π√(L cos(θ)/g)

UYDU:
v = √(GM/r) = √(μ/r)
T = 2π√(r³/GM)
T²/r³ = 4π²/GM (Kepler)
GEO: h=35,786 km, v=3.07 km/s, T=24h
Kaçış: v = √(2GM/R) ≈ 11.2 km/s

ENERJİ:
E = ½mv² + mgh
E_i = E_f (sürtünmesiz)
E_i = E_f + μNd (sürtünmeli)
W = ΔKE (iş-enerji)

PROBLEM ÇÖZME:
Hız → Enerji
Kuvvet → Newton
İkisi → Enerji sonra Newton
Sürtünme → E_kayıp ekle
```

> **[CALLOUT:success|Çembersel Hareket Master Seviyesi Tamamlandı!]**
> Tebrikler! 15 sayfalık çembersel hareket yolculuğunu tamamladınız. Artık:
> - Temel açısal büyüklüklerden uydu mekaniğine
> - Basit virajlardan karmaşık çok aşamalı problemlere
> - Kuvvet analizinden enerji yaklaşımına
> - Gerçek hayat uygulamalarından üniversite sınav sorularına
>
> Hepsine hakimsiniz! Fizik yasaları artık bir arkadaşınız. Sınavlarda ve gerçek hayatta başarılar! 🎓🚀

**Bu sayfa ile Batch 3 ve Çembersel Hareket konusu tamamlanmıştır. Mükemmel çalışmalar!** 🌟
