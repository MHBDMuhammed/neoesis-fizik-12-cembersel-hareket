---
slug: "formul-ozeti"
title: "Çembersel Hareket - Master Formül Özeti ve Sınav Rehberi"
order: 20
type: "text"
estimatedMinutes: 15
description: "Tüm formüller, doğrusal-açısal karşılaştırma, problem tipleri ve sınav stratejileri"
section: "physics-12"
---

# Çembersel Hareket - Master Formül Özeti ve Sınav Rehberi

21 sayfada çembersel hareketin tüm yönlerini öğrendiniz: Açısal büyüklüklerden uydu mekaniğine, merkezcil kuvvetten dönme dinamiğine, eylemsizlik momentinden yuvarlanma hareketine kadar. Şimdi hepsini bir araya getirme ve sınava hazırlanma zamanı!

Bu sayfa, çembersel hareket konusunun **master cheat sheet**'idir. Tüm formüller, doğrusal-açısal analogları, problem çözme stratejileri, sık yapılan hatalar ve sınav ipuçları tek sayfada! Sınavdan önce son kez gözden geçireceğiniz, problem çözerken başvuracağınız, hızlı referans rehberiniz.

> **[CALLOUT:info|Master Özet - 21 Sayfa Tek Sayfada]**
> Bu sayfa 21 sayfanın özüdür. Her formül, her kavram, her ilişki burada! Sınavdan 1 gün önce sadece bu sayfayı okusanız bile hazır olursunuz. Ama gerçek ustalaşma için tüm sayfaları çözmek gerekir - bu sayfa sadece hatırlatıcı ve hızlı referanstır!

## Doğrusal vs Açısal - Tam Analoji Tablosu

Çembersel hareketin özü: **Her doğrusal kavramın açısal karşılığı vardır.**

**[COMPARISONTABLE: Doğrusal ve Açısal Büyüklükler - Eksiksiz]**

| Kavram | Doğrusal Hareket | Açısal Hareket | İlişki (r = yarıçap) |
|--------|------------------|----------------|---------------------|
| **Konum** | x (m) | θ (rad) | s = rθ |
| **Hız** | v (m/s) | ω (rad/s) | v = rω |
| **İvme** | a (m/s²) | α (rad/s²) | a_t = rα |
| **Kütle/İnertia** | m (kg) | I (kg·m²) | I = Σmr² |
| **Kuvvet/Tork** | F (N) | τ (N·m) | τ = rF |
| **Momentum** | p = mv | L = Iω | L = rmv |
| **Newton II** | F = ma | τ = Iα | - |
| **Kinetik Enerji** | KE = ½mv² | KE = ½Iω² | - |
| **Güç** | P = Fv | P = τω | - |
| **İş** | W = Fd | W = τθ | - |

**[KEYCONCEPTS: Temel Dönüşüm Formülleri]**
- **s = rθ**: Yay uzunluğu = yarıçap × açı (θ radyan cinsinden!)
- **v = rω**: Teğetsel hız = yarıçap × açısal hız
- **a_t = rα**: Teğetsel ivme = yarıçap × açısal ivme
- **L = Iω**: Açısal momentum (I = mr² nokta kütle için → L = mr²ω = rmv ✓)
- **τ = rF**: Tork (F dik ise)

## Tüm Formüller - Kategorize Edilmiş

### 1. Açısal Kinematik (Batch 1: Sayfa 1-5)

**Temel Tanımlar:**
```
θ: Açısal konum (rad)
ω: Açısal hız (rad/s)
α: Açısal ivme (rad/s²)
T: Periyot (s) - Bir tur süresi
f: Frekans (Hz = 1/s) - Birim zamandaki tur sayısı
```

**İlişkiler:**
```
ω = Δθ / Δt                [açısal hız tanımı]
α = Δω / Δt                [açısal ivme tanımı]

v = rω                     [teğetsel hız]
a_t = rα                   [teğetsel ivme]

T = 2π / ω = 1 / f         [periyot]
f = 1 / T = ω / (2π)       [frekans]
ω = 2πf                    [açısal hız-frekans]

rpm → rad/s:  ω = (rpm × 2π) / 60
```

**Düzgün Değişen Açısal Hareket (α = sabit):**
```
ω = ω₀ + αt
θ = θ₀ + ω₀t + ½αt²
ω² = ω₀² + 2αΔθ
```

### 2. Merkezcil Kavramlar (Batch 2: Sayfa 6-10)

**Merkezcil İvme:**
```
a_m = v² / r                [teğetsel hızdan]
a_m = ω²r                   [açısal hızdan]
a_m = 4π²r / T²             [periyottan]
a_m = 4π²f²r                [frekanstan]
```

**Merkezcil Kuvvet:**
```
F_m = ma_m = mv² / r
F_m = mω²r
F_m = 4π²mrf²
```

**Virajlar:**
```
Yatay viraj:
v_max = √(μ_s gr)          [maksimum güvenli hız]

Eğimli viraj (sürtünmesiz):
tan(θ) = v² / (rg)         [ideal eğim açısı]
v_ideal = √(rg tan θ)      [ideal hız]
```

### 3. Dikey Düzlem (Batch 3: Sayfa 11)

**En Üst Nokta:**
```
İp gerilimi:
T = m(v²/r - g)            [yukarı dönüyor]

Kritik hız (T=0):
v_kritik = √(gr)           [minimum hız üstte]

Normal kuvvet (içten döngü):
N = m(v²/r - g)
```

**En Alt Nokta:**
```
T = m(v²/r + g)            [ip gerilimi]
N = m(v²/r + g)            [normal kuvvet]
```

**Enerji Korunumu (üst-alt):**
```
v_alt² = v_üst² + 4gr      [yükseklik farkı 2r]

Minimum başlangıç (alttan):
v_alt_min = √(5gr)         [en üste √(gr) ile varmak için]
h_min = 2.5r               [başlangıç yüksekliği]
```

### 4. Konik Sarkaç (Batch 3: Sayfa 12)

**Geometri:**
```
r = L sin(θ)               [yatay yarıçap]
h = L cos(θ)               [düşey yükseklik]
```

**Dinamik:**
```
T_ip = mg / cos(θ)         [ip gerilimi]
v = √(rg tan θ) = √(gL sin θ tan θ)  [teğetsel hız]
```

**Periyot:**
```
T_periyot = 2π√(L cos θ / g)
T_periyot = 2π√(h / g)     [h = L cos θ]
```

### 5. Uydu Hareketi (Batch 3: Sayfa 13)

**Yörünge Hızı:**
```
v = √(GM / r)              [dairesel yörüngede]
v = √(μ / r)               [μ = GM, Dünya için 3.986×10¹⁴ m³/s²]
```

**Periyot:**
```
T = 2π√(r³ / GM)           [Kepler'in 3. yasası]
T² / r³ = 4π² / GM         [sabit]
```

**GEO (Geosenkron Yörünge):**
```
h = 35,786 km              [Dünya yüzeyinden yükseklik]
r = 42,164 km              [Dünya merkezinden uzaklık]
v = 3.07 km/s              [yörünge hızı]
T = 24 saat                [periyot]
```

**Kaçış Hızı:**
```
v_kaçış = √(2GM / R) ≈ 11.2 km/s  [Dünya için]
```

### 6. Tork ve Dönme (Batch 4: Sayfa 16-17)

**Tork:**
```
τ = r × F                  [vektörel]
τ = rF sin(θ)              [büyüklük]
τ = r_⊥ F                  [moment kolu]
τ = rF_⊥                   [dik bileşen]
```

**Newton'un İkinci Yasası (Dönme):**
```
τ = Iα                     [tork = inertia × açısal ivme]
α = τ / I
```

**Denge:**
```
Σ τ = 0                    [net tork sıfır]
m₁r₁ = m₂r₂                [tahtaravalli dengesi]
```

### 7. Açısal Momentum (Batch 4: Sayfa 16)

**Tanım:**
```
L = Iω                     [rijit cisim]
L = mvr                    [nokta kütle, çembersel]
L = r × p                  [vektörel]
```

**Korunum Yasası:**
```
τ_dış = 0  →  L_i = L_f    [açısal momentum korunur]
I₁ω₁ = I₂ω₂                [eylemsizlik değişimi]

Sonuç:
I ↓ → ω ↑                  [buz patencisi etkisi]
```

### 8. Eylemsizlik Momenti (Batch 4: Sayfa 18)

**Tanım:**
```
I = Σ mᵢrᵢ²                [nokta kütleler]
I = ∫ r² dm                [sürekli cisim]
```

**Basit Cisimler:**
```
Nokta kütle: I = mr²
Çubuk (merkez): I = (1/12)ML²
Çubuk (uç): I = (1/3)ML²
Disk/Silindir: I = (1/2)MR²
Halka (ince): I = MR²
Küre (dolu): I = (2/5)MR²
Küre (kabuk): I = (2/3)MR²
```

**Paralel Eksen Teoremi (Steiner):**
```
I = I_cm + Md²             [yeni eksen = merkez eksen + paralel kayma]
```

### 9. Dönme Kinetik Enerjisi (Batch 4: Sayfa 19)

**Dönme:**
```
KE_rot = (1/2)Iω²          [sadece dönme]
```

**Yuvarlanma:**
```
KE_total = (1/2)mv² + (1/2)Iω²   [öteleme + dönme]
KE_total = (1/2)mv²(1 + β)       [β = I/(mR²)]

Yuvarlanma şartı:
v = ωR                     [kayma yok]
```

**Eğik Düzlem Yuvarlanma:**
```
mgh = (1/2)mv² + (1/2)Iω²  [enerji korunumu]

Hız çözümü:
v = √[2gh / (1 + β)]

Cisim türüne göre:
Küre (β=2/5): v = √(10gh/7) ≈ 1.20√(gh)  [en hızlı]
Silindir (β=1/2): v = √(4gh/3) ≈ 1.15√(gh)
Halka (β=1): v = √(gh) = 1.00√(gh)       [en yavaş]
```

## Problem Tipleri ve Hangi Yöntemi Kullanmalı?

**[COMPARISONTABLE: Problem Tipi vs Çözüm Yöntemi]**

| Sorulan | Verilen | Yöntem | Formül |
|---------|---------|--------|--------|
| **Hız** | Yükseklik değişimi | Enerji Korunumu | mgh = ½mv² + ½Iω² |
| **Kuvvet (T, N)** | Hız, yarıçap | Newton II | F_m = mv²/r, ΣF=ma |
| **Açı (θ)** | Hız, yarıçap | Geometri/Dinamik | tan θ = v²/(rg) |
| **Periyot (T)** | Yarıçap, hız | Kinematik | T = 2πr/v |
| **İvme (α)** | Tork, I | Newton II (Dönme) | α = τ/I |
| **ω değişimi** | I değişimi | L Korunumu | I₁ω₁ = I₂ω₂ |
| **Yuvarlanma hızı** | Cisim türü, yükseklik | Enerji + Yuvarlanma | v = √{2gh/(1+β)} |

**[STEPGUIDE: Hangi Yöntemi Seçeyim? - Karar Ağacı]**

**Adım 1: Sorulan Ne?**
- Hız/Enerji → Enerji yaklaşımı
- Kuvvet/İvme → Newton yasaları
- Periyot/Frekans → Kinematik formüller
- Açı → Geometri + Dinamik

**Adım 2: Hangi Büyüklükler Verili?**
- Yükseklik değişimi var → Enerji kesin kullan
- Kuvvetler verili → Newton
- I ve ω değişimi → Açısal momentum korunumu

**Adım 3: Hareket Türü?**
- Düzgün çembersel (ω=sabit) → v=rω, a_m=v²/r
- Düzgün değişen (α=sabit) → ω=ω₀+αt formülleri
- Yuvarlanma → v=ωR şartı + Enerji

**Adım 4: Özel Durumlar?**
- Dikey döngü → En üst/alt ayrı analiz
- Konik sarkaç → Geometri önemli (r=L sin θ)
- Uydu → GM kullan, m iptal olur
- Eğik düzlem yuvarlanma → β faktörü

**Adım 5: Birden Fazla Yöntem Gerekli mi?**
- Önce Enerji ile v bul → Sonra Newton ile T bul (sık)
- Önce Kinematik ile ω bul → Sonra L hesapla

## Sık Yapılan Hatalar ve Nasıl Önlenir

**[COMPARISONTABLE: Hata vs Doğru Yaklaşım vs Önlem]**

| Hata | Neden Yanlış | Doğru | Nasıl Önlenir |
|------|--------------|-------|---------------|
| **r = L (konik)** | Geometri hatası | r = L sin θ | Çiz! Yatay bileşen |
| **v²/r yerine v/r** | Formül karışıklığı | a_m = v²/r | Kare unutma! |
| **Derece/Radyan** | Kalkulatör modu | DEG veya RAD tutarlı | Kontrol et başta |
| **T = mg (üst)** | Yön hatası | T = m(v²/r - g) | Merkezcil yön + |
| **Enerji her zaman korunur** | Sürtünme ihmal | E_i = E_f + E_kayıp | Sürtünme var mı kontrol |
| **m iptal her zaman** | Formül bağımlı | Kuvvet sorularında m var | T=m(v²/r±g) |
| **β hesabı yanlış** | Kesir karışıklığı | I/(mR²) | Basitleştir, kontrol |
| **h referansı değişir** | Tutarsızlık | Başta belirle, sabit tut | Çiz, işaretle |
| **ω = v (birim farkı)** | Birim karışıklığı | ω = v/r | Birim kontrol |
| **GEO = 36,000 km** | Yaklaşık sayı | 35,786 km | Doğru sayıyı ezberle |

> **[CALLOUT:warning|Top 5 Ölümcül Hata]**
> 1. **Yön Hatası**: Merkezcil yön + almayı unutma (dikey döngü üst)
> 2. **Birim Hatası**: km → m, saat → s, derece → radyan
> 3. **Geometri Hatası**: Konik sarkaçta r ≠ L, r = L sin θ
> 4. **Formül Karışıklığı**: v²/r (kare!), I/(mR²) (kesir!)
> 5. **Referans Hatası**: PE için h=0 sabit kalmalı

## Sınav Hazırlık Stratejileri

**[STEPGUIDE: Sınavdan 1 Hafta Önce - 7 Gün Planı]**

**Gün 1-2: Temel Formüller**
- Bu sayfayı 2 kez oku
- Doğrusal-Açısal analoji tablosunu ezberle
- Her kategoriden 3 kolay problem çöz

**Gün 3-4: Problem Çeşitleri**
- Her tipten 5 problem: Viraj, dikey döngü, konik, uydu, yuvarlanma
- Hataları analiz et, nedenini anla
- Formül kartı oluştur (cep boy)

**Gün 5: Zorlu Problemler**
- Sayfa 15 karmaşık problemleri çöz
- Çok aşamalı problemler
- Zamanlı çöz (10 dk/soru)

**Gün 6: Zayıf Noktalar**
- Hangi konuda zorlanıyorsun? (Dikey döngü? Uydu? Yuvarlanma?)
- O konunun sayfasını tekrar oku
- 10 problem daha çöz

**Gün 7 (Sınav Günü -1): Final Gözden Geçirme**
- Bu sayfayı 1 kez oku (15 dk)
- Formül kartını gözden geçir (10 dk)
- 3 orta zorlukta problem çöz (özgüven için)
- Erken yat!

**[CALLOUT:tip|Sınav Anında Taktikler]**
> **İlk 5 dakika:**
> - Tüm soruları gözden geçir
> - Kolay-orta-zor olarak işaretle
> - Kolay olandan başla!
>
> **Her soru için:**
> - Max 8-10 dakika ayır
> - Takıldıysan işaretle, geç
> - Son 10 dakika: Dönüp işaretlilere bak
>
> **Son 5 dakika:**
> - Birim yazdın mı? (m/s, N, J, rad/s...)
> - İşaretler doğru mu? (+/- kontrol)
> - Mantık kontrolü (v > 100 m/s olmamalı genelde)

## Hızlı Problem Çözüm İpuçları

**Dikey Döngü (99% çıkar):**
```
Kritik değerleri ezberle:
En üst: v_kritik = √(gr), T = m(v²/r - g)
En alt: v_min = √(5gr), T = m(v²/r + g)
Enerji: v_alt² = v_üst² + 4gr
Minimum yükseklik: h = 2.5r
```

**Konik Sarkaç (sık çıkar):**
```
r = L sin θ  (ilk yaz!)
T_ip = mg/cos θ
T_periyot = 2π√(L cos θ / g)
```

**GEO Uydu (direkt yaz):**
```
h = 35,786 km
v = 3.07 km/s
T = 24 saat
```

**Yuvarlanma (şekil faktörü β):**
```
Küre: β = 2/5 = 0.4
Disk: β = 1/2 = 0.5
Halka: β = 1 = 1.0

v = √{2gh/(1+β)}
```

**Steiner Hızlı:**
```
Çubuk uçtan: I = (1/3)ML²  (ezberle)
Disk kenardan: I = (3/2)MR²  (ezberle)
```

## Master Cheat Sheet - Tüm Formüller Tek Sayfa

**[CODEBLOCK: latex, title: ULTIMATE CHEAT SHEET - Çembersel Hareket]**
```
═══════════════════════════════════════════════
ÇEMBERSEL HAREKET - MASTER FORMULA SHEET
═══════════════════════════════════════════════

TEMEL İLİŞKİLER:
s = rθ,  v = rω,  a_t = rα
T = 2π/ω = 1/f,  ω = 2πf

KİNEMATİK (α=sabit):
ω = ω₀ + αt
θ = θ₀ + ω₀t + ½αt²
ω² = ω₀² + 2αΔθ

MERKEZCİL:
a_m = v²/r = ω²r
F_m = mv²/r = mω²r

VİRAJLAR:
Yatay: v_max = √(μ_s gr)
Eğimli: tan θ = v²/(rg)

DİKEY DÜZLEM:
Üst: T = m(v²/r - g),  v_krit = √(gr)
Alt: T = m(v²/r + g),  v_min = √(5gr)
Enerji: v_alt² = v_üst² + 4gr,  h_min = 2.5r

KONİK SARKAÇ:
r = L sin θ,  h = L cos θ
T_ip = mg/cos θ
v = √(rg tan θ)
T = 2π√(L cos θ / g)

UYDU:
v = √(GM/r) = √(μ/r)
T = 2π√(r³/GM)
GEO: h=35,786 km, v=3.07 km/s, T=24h
Kaçış: v = √(2GM/R) ≈ 11.2 km/s

TORK & DÖNME:
τ = rF sin θ = r_⊥ F
τ = Iα  (Newton II)
Σ τ = 0  (denge)

AÇISAL MOMENTUM:
L = Iω = mvr
τ_dış = 0 → L_i = L_f
I₁ω₁ = I₂ω₂

EYLEMSİZLİK MOMENTİ:
I = Σ mr²
Steiner: I = I_cm + Md²

Nokta: mr²
Çubuk(merkez): (1/12)ML²,  (uç): (1/3)ML²
Disk: (1/2)MR²
Halka: MR²
Küre: (2/5)MR²

DÖNME ENERJİSİ:
KE_rot = (1/2)Iω²
KE_yuvarlanma = (1/2)mv² + (1/2)Iω²

Yuvarlanma şartı: v = ωR
β = I/(mR²)
KE = (1/2)mv²(1+β)

Eğik düzlem:
v = √{2gh/(1+β)}

Küre: β=2/5, v=1.20√(gh)
Disk: β=1/2, v=1.15√(gh)
Halka: β=1, v=1.00√(gh)

SABİTLER:
g = 9.8 m/s² (≈10)
G = 6.674×10⁻¹¹ N·m²/kg²
μ_Dünya = GM = 3.986×10¹⁴ m³/s²
R_Dünya = 6.371×10⁶ m

BİRİM DÖNÜŞÜMLERİ:
1 m/s = 3.6 km/h
1 tur = 2π rad = 360°
1 rpm = 2π/60 rad/s ≈ 0.105 rad/s

═══════════════════════════════════════════════
```

## Özet - 21 Sayfa Özü

**[KEYCONCEPTS: Çembersel Hareket - Tüm Konseptler]**

**Batch 1 (Kinematik):**
- Açısal konum, hız, ivme: θ, ω, α
- Doğrusal ilişkiler: v = rω, a_t = rα
- Periyot ve frekans: T = 2π/ω, f = 1/T
- Düzgün değişen hareket: ω = ω₀ + αt

**Batch 2 (Merkezcil):**
- Merkezcil ivme: a_m = v²/r
- Merkezcil kuvvet: F_m = mv²/r
- Yatay viraj: v_max = √(μgr)
- Eğimli viraj: tan θ = v²/(rg)

**Batch 3 (Uygulamalar):**
- Dikey döngü: v_krit = √(gr), h_min = 2.5r
- Konik sarkaç: r = L sin θ, T = 2π√(Lcosθ/g)
- Uydu: v = √(μ/r), T = 2π√(r³/μ)
- Enerji yaklaşımı: mgh = ½mv² + ...

**Batch 4 (İleri Konular):**
- Açısal momentum: L = Iω, korunum
- Tork: τ = Iα (Newton II dönme)
- Eylemsizlik momenti: I = Σmr², Steiner
- Yuvarlanma: KE = ½mv²(1+β), v=ωR

> **[CALLOUT:success|Master Özet Tamamlandı!]**
> Çembersel hareketin tüm formüllerini tek sayfada gördünüz! Bu sayfayı yazdırın, çantanızda taşıyın, sınavdan önce son kez gözden geçirin. Artık son adım: **Final Test** ile bilginizi ölçün!

**Sonraki Sayfa:** Final Test (10 zorlu soru, tüm konuları kapsayan) →

---

**📌 Son Hatırlatma:**
- Doğrusal ↔ Açısal analojisi: Her kavramın karşılığı var
- Problem tipi → Yöntem: Enerji/Newton/Kinematik doğru seç
- Sık hatalar: Yön, birim, geometri, formül karışıklığı
- Ezber değil anlama: Formülleri türetebilmelisin
- Sınav taktiği: Kolay başla, zor atla, son kontrol
- 21 sayfa → 1 sayfa → Başarı! 🎓
