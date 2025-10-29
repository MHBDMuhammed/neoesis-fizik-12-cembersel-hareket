import type { LessonMeta } from '@/types/lesson';
import {
  Callout,
  CodeBlock,
  KeyConcepts,
  KeyConcept,
  StepGuide,
  Step,
  ComparisonTable,
  Figure,
} from '@/components/lesson/content';

// AI:PROTECTED
export const meta: LessonMeta = {
  slug: 'uydu-hareketi',
  title: 'Uydu Hareketi ve Yörünge Mekaniği',
  order: 13,
  section: 'physics-12',
  description: 'Uydu hareketi, yörünge hızı, Kepler yasaları ve uzay mekaniği',
  estimatedMinutes: 15,
  objectives: [
    'Yerçekiminin merkezcil kuvvet olarak rolünü anlamak',
    'Yörünge hızı ve periyot formüllerini türetmek ve uygulamak',
    'LEO, MEO, GEO yörünge tiplerini karşılaştırmak',
    'Kepler yasalarını çembersel harekete uygulamak',
    'Gerçek hayat uydu problemlerini çözebilmek',
  ],
};

// AI:SAFE-EDIT START
export default function UyduHareketiLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Gökyüzünde parlayan ISS&apos;i (Uluslararası Uzay İstasyonu) hiç gördünüz mü? Veya cep
        telefonunuzun GPS sinyalini nereden aldığını merak ettiniz mi? Tüm bu uyduların uzayda nasıl
        durduğunu ve neden düşmediğini hiç düşündünüz mü? Bu sayfada uydu hareketinin fiziğini,
        yörünge mekaniğini ve Kepler yasalarının çembersel harekete uygulanmasını öğreneceksiniz.
      </p>

      <p>
        Uydu hareketi, çembersel hareketin en etkileyici ve pratik uygulamasıdır. Bir uydu,
        yerçekimi kuvvetinin merkezcil kuvvet olarak kullanıldığı devasa bir çembersel harekettir.
        İlginç olan şu: Uydu sürekli düşüyor ama Dünya&apos;nın eğriliği yüzünden asla yere
        çarpmıyor!
      </p>

      <Callout type="info" title="Uydu Neden Düşmüyor?">
        Uydu aslında sürekli düşüyor! Ama yatay hızı o kadar yüksek ki, Dünya&apos;nın yüzeyi
        eğriliği yüzünden &quot;kaçıyor&quot;. Her saniye Dünya&apos;ya 5 metre yaklaşsa da
        Dünya&apos;nın eğriliği de 5 metre uzaklaşıyor - sonuç: Dairesel yörünge! Bu Newton&apos;un
        ünlü &quot;top deneyi&quot;nin gerçek hayat versiyonudur.
      </Callout>

      <h2>Yerçekimi Merkezcil Kuvvet Olarak</h2>

      <p>
        Uydu hareketinde merkezcil kuvveti <strong>yerçekimi</strong> sağlar. İp, normal kuvvet
        veya sürtünme yok - sadece yerçekimi!
      </p>

      <KeyConcepts title="Uydu Hareketi Temel Kavramları">
        <KeyConcept term="Merkezcil Kuvvet">
          Yerçekimi kuvveti (F = GMm/r²)
        </KeyConcept>
        <KeyConcept term="Yörünge Yarıçapı (r)">
          Dünya merkezinden uyduya mesafe
        </KeyConcept>
        <KeyConcept term="Yörünge Yüksekliği (h)">
          Dünya yüzeyinden uyduya mesafe, h = r - R_Dünya
        </KeyConcept>
        <KeyConcept term="Yörünge Hızı">
          v = √(GM/r), yarıçap arttıkça azalır
        </KeyConcept>
        <KeyConcept term="Periyot">
          Bir tam tur süresi, yarıçap arttıkça artar
        </KeyConcept>
      </KeyConcepts>

      <h3>Newton&apos;un Evrensel Çekim Yasası</h3>

      <CodeBlock language="latex" filename="Evrensel Çekim Yasası">
        {`Newton'un Evrensel Çekim Yasası:

Yerçekimi Kuvveti:
F_çekim = G × (M × m) / r²

Burada:
- G: Evrensel çekim sabiti = 6.674 × 10⁻¹¹ N·m²/kg²
- M: Merkezi cismin kütlesi (Dünya: 5.972 × 10²⁴ kg)
- m: Uydu kütlesi (kg)
- r: Merkezler arası mesafe (m)

Dünya için:
M_Dünya = 5.972 × 10²⁴ kg
R_Dünya = 6.371 × 10⁶ m ≈ 6371 km

Yararlı Kombinasyon:
GM_Dünya = μ = 3.986 × 10¹⁴ m³/s²
(Standart yerçekimi parametresi)

Yüzeyde:
g = GM/R² = 9.8 m/s²`}
      </CodeBlock>

      <h3>Yörünge Dengesi</h3>

      <p>
        Uydu yörüngede kalmak için yerçekimi kuvveti ile merkezcil kuvvet eşit olmalıdır.
      </p>

      <StepGuide title="Yörünge Hızı Türetme">
        <Step number={1} title="Merkezcil Kuvvet Denklemi">
          <p>Uydu çembersel hareket yapar:</p>
          <CodeBlock language="latex">
            {`F_merkezcil = mv²/r`}
          </CodeBlock>
        </Step>

        <Step number={2} title="Yerçekimi Kuvvetini Yaz">
          <CodeBlock language="latex">
            {`F_yerçekimi = GMm/r²`}
          </CodeBlock>
        </Step>

        <Step number={3} title="İki Kuvveti Eşitle">
          <p>Yerçekimi = Merkezcil kuvvet</p>
          <CodeBlock language="latex">
            {`GMm/r² = mv²/r`}
          </CodeBlock>
        </Step>

        <Step number={4} title="Sadeleştir">
          <p>m iptal olur:</p>
          <CodeBlock language="latex">
            {`GM/r² = v²/r
GM/r = v²`}
          </CodeBlock>
        </Step>

        <Step number={5} title="Yörünge Hızını Bul">
          <CodeBlock language="latex">
            {`v = √(GM/r)`}
          </CodeBlock>
        </Step>
      </StepGuide>

      <CodeBlock language="latex" filename="Uydu Yörünge Formülleri">
        {`UYDU YÖRÜNGESİ:

Yörünge Hızı:
v = √(GM/r)
v = √(μ/r)  [μ = GM]

Dünya için:
v = √(3.986 × 10¹⁴ / r)  m/s

Periyot (Bir Tam Tur):
T = 2πr / v
T = 2πr / √(GM/r)
T = 2π√(r³/GM)
T = 2π√(r³/μ)

Kepler'in 3. Yasası:
T² ∝ r³
T² = (4π²/GM) × r³

Frekans:
f = 1/T = (1/2π)√(GM/r³)

Açısal Hız:
ω = 2π/T = √(GM/r³)

ÖNEMLİ İLİŞKİLER:
- r artar → v azalır (Yüksekte daha yavaş)
- r artar → T artar (Yüksekte daha uzun periyot)
- Hız ve periyot uydu kütlesinden BAĞIMSIZ!

YÜKSEKLİK İLİŞKİSİ:
r = R_Dünya + h
h: Yüzey üstü yükseklik`}
      </CodeBlock>

      <Callout type="tip" title="Paradoks: Yavaşlamak İçin Hızlan!">
        Uzayda yavaşlamak isterseniz roketleri <strong>ileri</strong> ateşlemelisiniz! Bu sizi
        yavaşlatır ve daha alçak yörüngeye düşersiniz - ama daha alçakta hız artar! Tersine,
        yükselmek için hızlanırsınız ama yükselince yavaşlarsınız. Uzay mekaniği paradoksal görünür!
      </Callout>

      <h2>Yörünge Tipleri</h2>

      <p>
        Uyduların farklı yüksekliklerde farklı özelliklere sahip yörüngeleri vardır.
      </p>

      <ComparisonTable
        title="Yörünge Tipleri - LEO, MEO, GEO"
        rowLabels={[
          'Yükseklik (h)',
          'Yörünge Yarıçapı (r)',
          'Yörünge Hızı',
          'Periyot',
          'Günlük Tur',
          'Latency (gecikme)',
          'Kapsama',
          'Kullanım Alanı',
          'Avantaj',
          'Dezavantaj',
          'Örnekler',
        ]}
        columns={[
          {
            header: 'LEO (Low Earth Orbit)',
            rows: [
              '200-2,000 km',
              '6,571-8,371 km',
              '7.8-6.9 km/s',
              '90-120 dakika',
              '14-16 tur',
              '~20 ms',
              'Dar bölge',
              'ISS, uydu görüntüleme, Starlink',
              'Düşük latency, net görüntü',
              'Kısa kapsama, hızlı hareket',
              'ISS, Hubble, SpaceX Starlink',
            ],
          },
          {
            header: 'MEO (Medium Earth Orbit)',
            rows: [
              '2,000-35,786 km',
              '8,371-42,157 km',
              '6.9-3.9 km/s',
              '2-12 saat',
              '2-12 tur',
              '~100-150 ms',
              'Orta bölge',
              'GPS, GLONASS, Galileo',
              'Global kapsama, GPS için ideal',
              'Orta latency',
              'GPS uydular (20,200 km)',
            ],
          },
          {
            header: 'GEO (Geostationary Orbit)',
            rows: [
              '35,786 km',
              '42,157 km',
              '3.07 km/s',
              '24 saat (1 gün)',
              '1 tur',
              '~600 ms',
              'Geniş bölge (1/3 Dünya)',
              'İletişim, hava durumu, TV',
              'Dünya ile senkron, sabit konum',
              'Yüksek latency, yüksek enerji',
              'Türksat, Intelsat',
            ],
          },
        ]}
      />

      <Figure
        src="/images/physics/uydu-yorunge-leo-meo-geo.png"
        alt="LEO, MEO, GEO yörüngelerinin karşılaştırılması - Dünya merkezi etrafında 3 farklı yükseklikte yörünge diyagramı"
        caption="Şekil: LEO, MEO ve GEO yörüngelerinin göreceli konumları ve özellikleri"
        width={800}
        height={600}
      />

      <h3>Jeosenkron Yörünge (GEO)</h3>

      <p>
        Jeosenkron yörünge, periyodu Dünya&apos;nın dönüş periyoduna (24 saat) eşit olan özel
        yörüngedir.
      </p>

      <CodeBlock language="latex" filename="Jeosenkron Yörünge Hesabı">
        {`Jeosenkron Yörünge (GEO):

Koşul:
T_uydu = T_Dünya = 24 saat = 86,400 s

Periyot formülü:
T = 2π√(r³/GM)

T² = 4π²r³/GM
r³ = GMT²/(4π²)

Dünya için (μ = GM = 3.986 × 10¹⁴ m³/s²):
r³ = (3.986 × 10¹⁴ × 86400²) / (4π²)
r³ = (3.986 × 10¹⁴ × 7.464 × 10⁹) / 39.478
r³ = 7.536 × 10²²
r = ∛(7.536 × 10²²)
r ≈ 4.216 × 10⁷ m
r ≈ **42,160 km**

Yüzey üstü yükseklik:
h = r - R_Dünya
h = 42,160 - 6,371
h ≈ **35,786 km**

Yörünge hızı:
v = √(GM/r)
v = √(3.986 × 10¹⁴ / 4.216 × 10⁷)
v ≈ **3,070 m/s** ≈ **3.07 km/s**

Özellikler:
- Dünya ile senkron döner
- Uydu gökyüzünde sabit nokta gibi görünür
- Ekvator üzerinde olmalı (ideal)
- İletişim uydular için ideal`}
      </CodeBlock>

      <Callout type="success" title="GEO Uydular - Sabit Anten">
        Jeosenkron yörüngedeki uyduları için evinizin çanak anteni sabit kalabilir! Uydu Dünya ile
        birlikte döndüğünden gökyüzünde hep aynı noktada durur. Türksat, DirecTV gibi TV uydular bu
        yörüngededir.
      </Callout>

      <h2>Problem Örnekleri</h2>

      <div className="space-y-6">
        <div>
          <h3>Örnek 1: ISS Yörünge Hızı</h3>
          <p>
            Uluslararası Uzay İstasyonu (ISS) ortalama 420 km yükseklikte yörüngededir. Yörünge hızı
            ne kadardır?
          </p>
          <p>
            <strong>Çözüm:</strong>
            <br />
            Verilen: h = 420 km = 4.2 × 10⁵ m
            <br />
            Dünya: R = 6.371 × 10⁶ m, μ = 3.986 × 10¹⁴ m³/s²
          </p>
          <p>Yörünge yarıçapı:</p>
          <CodeBlock language="latex">
            {`r = R + h = 6.371 × 10⁶ + 4.2 × 10⁵
r = 6.791 × 10⁶ m`}
          </CodeBlock>
          <p>Yörünge hızı:</p>
          <CodeBlock language="latex">
            {`v = √(μ/r)
v = √(3.986 × 10¹⁴ / 6.791 × 10⁶)
v = √(5.869 × 10⁷)
v ≈ **7,662 m/s** ≈ **7.66 km/s** ≈ **27,580 km/h**`}
          </CodeBlock>
          <p>
            <strong>Yorum:</strong> ISS saatte yaklaşık 28,000 km hızla hareket eder - ses hızının
            23 katı!
          </p>
        </div>

        <div>
          <h3>Örnek 2: ISS Periyodu</h3>
          <p>
            Yukarıdaki ISS için bir tam tur süresi (periyot) ne kadardır? Günde kaç tur atar?
          </p>
          <p>
            <strong>Çözüm:</strong>
            <br />r = 6.791 × 10⁶ m (önceki örnekten)
          </p>
          <CodeBlock language="latex">
            {`T = 2π√(r³/μ)
T = 2π√[(6.791 × 10⁶)³ / (3.986 × 10¹⁴)]
T = 2π√(3.133 × 10²⁰ / 3.986 × 10¹⁴)
T = 2π√(7.863 × 10⁵)
T = 2π × 886.9
T ≈ **5,571 s** ≈ **92.8 dakika** ≈ **1.55 saat**`}
          </CodeBlock>
          <p>Günde tur sayısı:</p>
          <CodeBlock language="latex">
            {`n = 24 saat / 1.55 saat
n ≈ **15.5 tur**`}
          </CodeBlock>
          <p>
            <strong>Yorum:</strong> ISS günde yaklaşık 15-16 kez Dünya&apos;nın etrafında döner!
          </p>
        </div>
      </div>

      <Callout type="tip" title="ISS Canlı İzleme">
        ISS&apos;i gökyüzünde çıplak gözle görebilirsiniz! Çok parlak bir yıldız gibi hareket eder.
        NASA&apos;nın &quot;Spot The Station&quot; web sitesinden üstünüzden geçiş zamanlarını
        öğrenebilirsiniz.
      </Callout>

      <h2>Kepler Yasaları ve Çembersel Hareket</h2>

      <p>
        Johannes Kepler&apos;in gezegen hareketi yasaları uydu yörüngeleri için de geçerlidir.
      </p>

      <KeyConcepts title="Kepler Yasaları">
        <KeyConcept term="1. Yasa (Elips Yasası)">
          Gezegenler eliptik yörüngede döner (özel durum: çember)
        </KeyConcept>
        <KeyConcept term="2. Yasa (Eşit Alanlar Yasası)">
          Gezegen eşit zamanda eşit alan tarar (açısal momentum korunumu)
        </KeyConcept>
        <KeyConcept term="3. Yasa (Harmonik Yasa)">
          T² ∝ r³ (periyodun karesi yarıçapın küpüyle orantılı)
        </KeyConcept>
      </KeyConcepts>

      <h3>Çembersel Yörüngede Kepler&apos;in 3. Yasası</h3>

      <CodeBlock language="latex" filename="Kepler'in 3. Yasası - Türetme">
        {`Kepler'in 3. Yasası (Çembersel Yörünge):

Başlangıç: Yörünge dengesi
GMm/r² = mv²/r
v = √(GM/r)

Periyot:
T = 2πr/v = 2πr / √(GM/r)
T = 2π√(r³/GM)

Her iki tarafın karesi:
T² = 4π²r³/GM

Orantı:
T² ∝ r³

Kepler Sabiti (k):
T²/r³ = 4π²/GM = k (her gezegen/uydu için aynı)

Dünya için:
k = 4π² / (3.986 × 10¹⁴)
k ≈ 9.90 × 10⁻¹⁴ s²/m³

Kullanım:
T₁²/r₁³ = T₂²/r₂³

(r₁, T₁) biliniyorsa (r₂, T₂) bulunabilir`}
      </CodeBlock>

      <StepGuide title="Kepler'in 3. Yasasını Kullanma">
        <Step number={1} title="İki Yörünge Belirle">
          <p>Yörünge 1: r₁, T₁ (biliniyor)</p>
          <p>Yörünge 2: r₂, T₂ (bir tanesi bilinmiyor)</p>
        </Step>

        <Step number={2} title="Orantı Yaz">
          <CodeBlock language="latex">
            {`T₁²/r₁³ = T₂²/r₂³`}
          </CodeBlock>
        </Step>

        <Step number={3} title="İsteneni Çöz">
          <p>T₂ isteniyor:</p>
          <CodeBlock language="latex">
            {`T₂ = T₁ × (r₂/r₁)^(3/2)`}
          </CodeBlock>
          <p>r₂ isteniyor:</p>
          <CodeBlock language="latex">
            {`r₂ = r₁ × (T₂/T₁)^(2/3)`}
          </CodeBlock>
        </Step>

        <Step number={4} title="Birimleri Kontrol Et">
          <ul>
            <li>T: saniye veya saat (tutarlı olmalı)</li>
            <li>r: metre veya km (tutarlı olmalı)</li>
          </ul>
        </Step>
      </StepGuide>

      <h2>Gerçek Hayat Uygulamaları</h2>

      <ComparisonTable
        title="Ünlü Uydu ve Uzay Araçları"
        rowLabels={['Yörünge Tipi', 'Yükseklik', 'Hız', 'Periyot', 'Amaç']}
        columns={[
          {
            header: 'ISS',
            rows: ['LEO', '420 km', '7.66 km/s', '93 dk', 'Uzay araştırma, laboratuvar'],
          },
          {
            header: 'Hubble',
            rows: ['LEO', '540 km', '7.59 km/s', '97 dk', 'Uzay teleskopu, gözlem'],
          },
          {
            header: 'Starlink',
            rows: ['LEO', '550 km', '7.57 km/s', '95 dk', 'İnternet bağlantısı'],
          },
          {
            header: 'GPS',
            rows: ['MEO', '20,200 km', '3.87 km/s', '12 saat', 'Konum belirleme'],
          },
          {
            header: 'Türksat',
            rows: ['GEO', '35,786 km', '3.07 km/s', '24 saat', 'TV, iletişim'],
          },
          {
            header: 'Ay',
            rows: ['Doğal uydu', '384,400 km', '1.02 km/s', '27.3 gün', 'Doğal uydu'],
          },
        ]}
      />

      <Callout type="info" title="Günlük Hayat: Uydu Teknolojileri">
        <ul>
          <li>
            <strong>GPS:</strong> En az 4 GPS uydusu (MEO) konumunuzu 3D olarak belirler
          </li>
          <li>
            <strong>İletişim:</strong> GEO uydular TV yayınları ve internet sağlar
          </li>
          <li>
            <strong>Hava Durumu:</strong> LEO/GEO uydular bulut görüntüleri çeker
          </li>
          <li>
            <strong>Görüntüleme:</strong> LEO uydular yüksek çözünürlüklü yer görüntüleri alır
          </li>
          <li>
            <strong>Starlink:</strong> 5000+ LEO uydu ile global internet
          </li>
        </ul>
      </Callout>

      <h2>Problem Çözme Stratejileri</h2>

      <StepGuide title="Uydu Problemleri İçin Yaklaşım">
        <Step number={1} title="Verilen ve İsteneni Belirle">
          <ul>
            <li>h (yükseklik) veya r (yarıçap)? → r = R_Dünya + h</li>
            <li>v, T, veya başka bir değer isteniyor?</li>
          </ul>
        </Step>

        <Step number={2} title="Uygun Formülü Seç">
          <p>
            <strong>Hız sorusu:</strong>
          </p>
          <CodeBlock language="latex">
            {`v = √(GM/r) = √(μ/r)`}
          </CodeBlock>
          <p>
            <strong>Periyot sorusu:</strong>
          </p>
          <CodeBlock language="latex">
            {`T = 2π√(r³/GM) = 2π√(r³/μ)`}
          </CodeBlock>
          <p>
            <strong>Kepler ilişkisi:</strong>
          </p>
          <CodeBlock language="latex">
            {`T₁²/r₁³ = T₂²/r₂³`}
          </CodeBlock>
          <p>
            <strong>Kaçış hızı:</strong>
          </p>
          <CodeBlock language="latex">
            {`v_kaçış = √(2GM/R)`}
          </CodeBlock>
        </Step>

        <Step number={3} title="Birimleri Standartlaştır">
          <ul>
            <li>r, R: metre (10⁶ çarpanına dikkat!)</li>
            <li>v: m/s</li>
            <li>T: saniye (saate dönüştürme: ×3600)</li>
            <li>μ = GM = 3.986 × 10¹⁴ m³/s² (Dünya)</li>
          </ul>
        </Step>

        <Step number={4} title="Hesapla ve Kontrol Et">
          <ul>
            <li>LEO hız: ~7-8 km/s</li>
            <li>GEO hız: ~3 km/s</li>
            <li>LEO periyot: ~90-120 dk</li>
            <li>GEO periyot: 24 saat</li>
          </ul>
        </Step>

        <Step number={5} title="Fiziksel Anlamı Yorumla">
          <ul>
            <li>Yüksek yörünge → düşük hız, uzun periyot</li>
            <li>Alçak yörünge → yüksek hız, kısa periyot</li>
            <li>Kütle formülde iptal olur (hız ve periyot kütleden bağımsız)</li>
          </ul>
        </Step>
      </StepGuide>

      <Callout type="warning" title="Sık Yapılan Hatalar">
        <ol>
          <li>
            <strong>r vs h karışıklığı:</strong> r = R_Dünya + h (merkez mesafesi!)
          </li>
          <li>
            <strong>Birim hatası:</strong> km&apos;yi m&apos;ye çevirmek (×10³), saati saniyeye
            (×3600)
          </li>
          <li>
            <strong>Kütleyi formüle katma:</strong> v ve T kütleden bağımsız!
          </li>
          <li>
            <strong>G vs g karışıklığı:</strong> G = 6.67×10⁻¹¹ (evrensel), g = 9.8 m/s² (yüzeyde)
          </li>
          <li>
            <strong>Kaçış hızı formülü:</strong> √2 faktörünü unutma!
          </li>
        </ol>
      </Callout>

      <h2>Özet ve Formül Kartı</h2>

      <KeyConcepts title="Öğrendikleriniz">
        <KeyConcept term="Yörünge dengesi">
          Yerçekimi = Merkezcil kuvvet → GMm/r² = mv²/r
        </KeyConcept>
        <KeyConcept term="Yörünge hızı">
          v = √(GM/r), yarıçap arttıkça azalır
        </KeyConcept>
        <KeyConcept term="Periyot">T = 2π√(r³/GM), yarıçap arttıkça artar</KeyConcept>
        <KeyConcept term="Kepler'in 3. yasası">T² ∝ r³, her yörünge için geçerli</KeyConcept>
        <KeyConcept term="GEO yörünge">35,786 km yükseklik, 24 saat periyot, 3.07 km/s hız</KeyConcept>
        <KeyConcept term="Kaçış hızı">
          v_kaçış = √(2GM/R) ≈ 11.2 km/s (Dünya yüzeyinden)
        </KeyConcept>
      </KeyConcepts>

      <CodeBlock language="latex" filename="Uydu Hareketi Formülleri - Hızlı Referans">
        {`UYDU HAREKETİ:

TEMEL FORMÜLLER:

Yörünge Hızı:
v = √(GM/r) = √(μ/r)

Periyot:
T = 2πr/v = 2π√(r³/GM)

Kepler'in 3. Yasası:
T² = (4π²/GM) × r³
T₁²/r₁³ = T₂²/r₂³

Kaçış Hızı:
v_kaçış = √(2GM/R)
v_kaçış = √2 × v_yörünge

DÜNYA SABİTLERİ:

M_Dünya = 5.972 × 10²⁴ kg
R_Dünya = 6.371 × 10⁶ m ≈ 6371 km
μ = GM = 3.986 × 10¹⁴ m³/s²
g_yüzey = GM/R² = 9.8 m/s²

ÖZEL YÖRÜNGELER:

LEO (400 km):
v ≈ 7.7 km/s, T ≈ 90 dk

MEO - GPS (20,200 km):
v ≈ 3.9 km/s, T ≈ 12 saat

GEO (35,786 km):
v ≈ 3.07 km/s, T = 24 saat
r_GEO = 42,157 km

İLİŞKİLER:

r = R_Dünya + h
r artar → v azalır, T artar
Hız ve periyot kütle bağımsız`}
      </CodeBlock>

      <Callout type="success" title="Tebrikler!">
        Uydu hareketi ve yörünge mekaniğini tamamladınız! Artık GPS uydularının, ISS&apos;in ve
        iletişim uydularının fiziğini, Kepler yasalarını ve uzay mekaniğinin temellerini
        anlıyorsunuz. Bir sonraki sayfada enerji yaklaşımı ile çembersel hareket problemlerini
        çözeceğiz!
      </Callout>
    </article>
  );
}
// AI:SAFE-EDIT END
