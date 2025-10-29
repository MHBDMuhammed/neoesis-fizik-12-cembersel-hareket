import type { LessonMeta } from '@/types/lesson';
import { Callout, CodeBlock, KeyConcepts, KeyConcept, ComparisonTable } from '@/components/lesson/content';

// AI:PROTECTED
export const meta: LessonMeta = {
  slug: 'formul-ozeti',
  title: 'Çembersel Hareket - Master Formül Özeti ve Sınav Rehberi',
  order: 20,
  section: 'physics-12',
  description: 'Tüm formüller, doğrusal-açısal karşılaştırma, problem tipleri ve sınav stratejileri',
  estimatedMinutes: 15,
  objectives: [
    'Tüm çembersel hareket formüllerini tek sayfada görüntüleme',
    'Doğrusal-açısal analojileri pekiştirme',
    'Problem tiplerini ve çözüm yöntemlerini öğrenme',
    'Sınav stratejileri ve sık yapılan hataları anlama'
  ]
};

// AI:SAFE-EDIT START
export default function FormulOzetiLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        21 sayfada çembersel hareketin tüm yönlerini öğrendiniz: Açısal büyüklüklerden uydu mekaniğine, merkezcil kuvvetten dönme dinamiğine, eylemsizlik momentinden yuvarlanma hareketine kadar. Şimdi hepsini bir araya getirme ve sınava hazırlanma zamanı!
      </p>

      <p>
        Bu sayfa, çembersel hareket konusunun <strong>master cheat sheet</strong>&apos;idir. Tüm formüller, doğrusal-açısal analogları, problem çözme stratejileri, sık yapılan hatalar ve sınav ipuçları tek sayfada! Sınavdan önce son kez gözden geçireceğiniz, problem çözerken başvuracağınız, hızlı referans rehberiniz.
      </p>

      <Callout type="info" title="Master Özet - 21 Sayfa Tek Sayfada">
        Bu sayfa 21 sayfanın özüdür. Her formül, her kavram, her ilişki burada! Sınavdan 1 gün önce sadece bu sayfayı okusanız bile hazır olursunuz. Ama gerçek ustalaşma için tüm sayfaları çözmek gerekir - bu sayfa sadece hatırlatıcı ve hızlı referanstır!
      </Callout>

      <h2>Doğrusal vs Açısal - Tam Analoji Tablosu</h2>

      <p>Çembersel hareketin özü: <strong>Her doğrusal kavramın açısal karşılığı vardır.</strong></p>

      <ComparisonTable
        title="Doğrusal ve Açısal Büyüklükler - Eksiksiz"
        rowLabels={['Konum', 'Hız', 'İvme', 'Kütle/İnertia', 'Kuvvet/Tork', 'Momentum', 'Newton II', 'Kinetik Enerji', 'Güç', 'İş']}
        columns={[
          {
            header: 'Doğrusal Hareket',
            rows: ['x (m)', 'v (m/s)', 'a (m/s²)', 'm (kg)', 'F (N)', 'p = mv', 'F = ma', 'KE = ½mv²', 'P = Fv', 'W = Fd']
          },
          {
            header: 'Açısal Hareket',
            rows: ['θ (rad)', 'ω (rad/s)', 'α (rad/s²)', 'I (kg·m²)', 'τ (N·m)', 'L = Iω', 'τ = Iα', 'KE = ½Iω²', 'P = τω', 'W = τθ']
          },
          {
            header: 'İlişki (r = yarıçap)',
            rows: ['s = rθ', 'v = rω', 'a_t = rα', 'I = Σmr²', 'τ = rF', 'L = rmv', '-', '-', '-', '-']
          }
        ]}
      />

      <KeyConcepts title="Temel Dönüşüm Formülleri">
        <KeyConcept term="s = rθ">Yay uzunluğu = yarıçap × açı (θ radyan cinsinden!)</KeyConcept>
        <KeyConcept term="v = rω">Teğetsel hız = yarıçap × açısal hız</KeyConcept>
        <KeyConcept term="a_t = rα">Teğetsel ivme = yarıçap × açısal ivme</KeyConcept>
        <KeyConcept term="L = Iω">Açısal momentum (I = mr² nokta kütle için → L = mr²ω = rmv ✓)</KeyConcept>
        <KeyConcept term="τ = rF">Tork (F dik ise)</KeyConcept>
      </KeyConcepts>

      <h2>Tüm Formüller - Ultimate Cheat Sheet</h2>

      <CodeBlock language="latex" filename="ULTIMATE CHEAT SHEET - Çembersel Hareket">
{`═══════════════════════════════════════════════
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

═══════════════════════════════════════════════`}
      </CodeBlock>

      <h2>Problem Tipleri ve Çözüm Yöntemi</h2>

      <ComparisonTable
        title="Problem Tipi vs Çözüm Yöntemi"
        rowLabels={['Hız', 'Kuvvet (T, N)', 'Açı (θ)', 'Periyot (T)', 'İvme (α)', 'ω değişimi', 'Yuvarlanma hızı']}
        columns={[
          {
            header: 'Sorulan',
            rows: ['Hız', 'Kuvvet (T, N)', 'Açı (θ)', 'Periyot (T)', 'İvme (α)', 'ω değişimi', 'Yuvarlanma hızı']
          },
          {
            header: 'Verilen',
            rows: [
              'Yükseklik değişimi',
              'Hız, yarıçap',
              'Hız, yarıçap',
              'Yarıçap, hız',
              'Tork, I',
              'I değişimi',
              'Cisim türü, yükseklik'
            ]
          },
          {
            header: 'Yöntem',
            rows: [
              'Enerji Korunumu',
              'Newton II',
              'Geometri/Dinamik',
              'Kinematik',
              'Newton II (Dönme)',
              'L Korunumu',
              'Enerji + Yuvarlanma'
            ]
          },
          {
            header: 'Formül',
            rows: [
              'mgh = ½mv² + ½Iω²',
              'F_m = mv²/r, ΣF=ma',
              'tan θ = v²/(rg)',
              'T = 2πr/v',
              'α = τ/I',
              'I₁ω₁ = I₂ω₂',
              'v = √{2gh/(1+β)}'
            ]
          }
        ]}
      />

      <h2>Sık Yapılan Hatalar</h2>

      <ComparisonTable
        title="Hata vs Doğru Yaklaşım"
        rowLabels={['r = L (konik)', 'v²/r yerine v/r', 'Derece/Radyan', 'T = mg (üst)', 'Enerji her zaman korunur', 'm iptal her zaman', 'β hesabı yanlış', 'h referansı değişir', 'ω = v (birim farkı)', 'GEO = 36,000 km']}
        columns={[
          {
            header: 'Hata',
            rows: ['r = L (konik)', 'v²/r yerine v/r', 'Derece/Radyan', 'T = mg (üst)', 'Enerji her zaman korunur', 'm iptal her zaman', 'β hesabı yanlış', 'h referansı değişir', 'ω = v (birim farkı)', 'GEO = 36,000 km']
          },
          {
            header: 'Neden Yanlış',
            rows: [
              'Geometri hatası',
              'Formül karışıklığı',
              'Kalkulatör modu',
              'Yön hatası',
              'Sürtünme ihmal',
              'Formül bağımlı',
              'Kesir karışıklığı',
              'Tutarsızlık',
              'Birim karışıklığı',
              'Yaklaşık sayı'
            ]
          },
          {
            header: 'Doğru',
            rows: [
              'r = L sin θ',
              'a_m = v²/r',
              'DEG veya RAD tutarlı',
              'T = m(v²/r - g)',
              'E_i = E_f + E_kayıp',
              'T=m(v²/r±g) m var',
              'I/(mR²)',
              'Başta belirle, sabit tut',
              'ω = v/r',
              '35,786 km'
            ]
          },
          {
            header: 'Nasıl Önlenir',
            rows: [
              'Çiz! Yatay bileşen',
              'Kare unutma!',
              'Kontrol et başta',
              'Merkezcil yön +',
              'Sürtünme var mı kontrol',
              'Kuvvet sorularında m var',
              'Basitleştir, kontrol',
              'Çiz, işaretle',
              'Birim kontrol',
              'Doğru sayıyı ezberle'
            ]
          }
        ]}
      />

      <Callout type="warning" title="Top 5 Ölümcül Hata">
        <ol>
          <li><strong>Yön Hatası:</strong> Merkezcil yön + almayı unutma (dikey döngü üst)</li>
          <li><strong>Birim Hatası:</strong> km → m, saat → s, derece → radyan</li>
          <li><strong>Geometri Hatası:</strong> Konik sarkaçta r ≠ L, r = L sin θ</li>
          <li><strong>Formül Karışıklığı:</strong> v²/r (kare!), I/(mR²) (kesir!)</li>
          <li><strong>Referans Hatası:</strong> PE için h=0 sabit kalmalı</li>
        </ol>
      </Callout>

      <h2>Sınav Hazırlık - Hızlı Hatırlatmalar</h2>

      <h3>Dikey Döngü (99% çıkar):</h3>
      <CodeBlock language="latex">
{`Kritik değerleri ezberle:
En üst: v_kritik = √(gr), T = m(v²/r - g)
En alt: v_min = √(5gr), T = m(v²/r + g)
Enerji: v_alt² = v_üst² + 4gr
Minimum yükseklik: h = 2.5r`}
      </CodeBlock>

      <h3>Konik Sarkaç (sık çıkar):</h3>
      <CodeBlock language="latex">
{`r = L sin θ  (ilk yaz!)
T_ip = mg/cos θ
T_periyot = 2π√(L cos θ / g)`}
      </CodeBlock>

      <h3>GEO Uydu (direkt yaz):</h3>
      <CodeBlock language="latex">
{`h = 35,786 km
v = 3.07 km/s
T = 24 saat`}
      </CodeBlock>

      <h3>Yuvarlanma (şekil faktörü β):</h3>
      <CodeBlock language="latex">
{`Küre: β = 2/5 = 0.4
Disk: β = 1/2 = 0.5
Halka: β = 1 = 1.0

v = √{2gh/(1+β)}`}
      </CodeBlock>

      <h2>Özet - 21 Sayfa Özü</h2>

      <KeyConcepts title="Çembersel Hareket - Tüm Konseptler">
        <KeyConcept term="Batch 1 (Kinematik)">
          Açısal konum, hız, ivme: θ, ω, α | Doğrusal ilişkiler: v = rω, a_t = rα | Periyot ve frekans: T = 2π/ω, f = 1/T | Düzgün değişen hareket: ω = ω₀ + αt
        </KeyConcept>
        <KeyConcept term="Batch 2 (Merkezcil)">
          Merkezcil ivme: a_m = v²/r | Merkezcil kuvvet: F_m = mv²/r | Yatay viraj: v_max = √(μgr) | Eğimli viraj: tan θ = v²/(rg)
        </KeyConcept>
        <KeyConcept term="Batch 3 (Uygulamalar)">
          Dikey döngü: v_krit = √(gr), h_min = 2.5r | Konik sarkaç: r = L sin θ, T = 2π√(Lcosθ/g) | Uydu: v = √(μ/r), T = 2π√(r³/μ) | Enerji yaklaşımı: mgh = ½mv² + ...
        </KeyConcept>
        <KeyConcept term="Batch 4 (İleri Konular)">
          Açısal momentum: L = Iω, korunum | Tork: τ = Iα (Newton II dönme) | Eylemsizlik momenti: I = Σmr², Steiner | Yuvarlanma: KE = ½mv²(1+β), v=ωR
        </KeyConcept>
      </KeyConcepts>

      <Callout type="success" title="Master Özet Tamamlandı!">
        <p>Çembersel hareketin tüm formüllerini tek sayfada gördünüz! Bu sayfayı yazdırın, çantanızda taşıyın, sınavdan önce son kez gözden geçirin. Artık son adım: <strong>Final Test</strong> ile bilginizi ölçün!</p>
      </Callout>

      <p><strong>Sonraki Sayfa:</strong> Final Test (10 zorlu soru, tüm konuları kapsayan) →</p>

      <hr />

      <p><strong>📌 Son Hatırlatma:</strong></p>
      <ul>
        <li>Doğrusal ↔ Açısal analojisi: Her kavramın karşılığı var</li>
        <li>Problem tipi → Yöntem: Enerji/Newton/Kinematik doğru seç</li>
        <li>Sık hatalar: Yön, birim, geometri, formül karışıklığı</li>
        <li>Ezber değil anlama: Formülleri türetebilmelisin</li>
        <li>Sınav taktiği: Kolay başla, zor atla, son kontrol</li>
        <li>21 sayfa → 1 sayfa → Başarı!</li>
      </ul>
    </article>
  );
}
// AI:SAFE-EDIT END
