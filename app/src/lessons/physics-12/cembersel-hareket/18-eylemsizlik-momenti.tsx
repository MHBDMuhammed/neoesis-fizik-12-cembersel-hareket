import type { LessonMeta } from '@/types/lesson';
import { Callout, CodeBlock, KeyConcepts, KeyConcept, StepGuide, Step, ComparisonTable } from '@/components/lesson/content';

// AI:PROTECTED
export const meta: LessonMeta = {
  slug: 'eylemsizlik-momenti',
  title: 'Eylemsizlik Momenti - Dönme Direnci',
  order: 18,
  section: 'physics-12',
  description: 'Eylemsizlik momenti hesaplamaları, basit cisimler ve Steiner (paralel eksen) teoremi',
  estimatedMinutes: 13,
  objectives: [
    'Eylemsizlik momenti I = Σmr² kavramını anlama',
    'Farklı cisim türleri için I formüllerini kullanma',
    'Paralel eksen teoremini (Steiner) uygulama',
    'Kompozit cisimlerin eylemsizlik momentini hesaplama'
  ]
};

// AI:SAFE-EDIT START
export default function EylemsizlikMomentiLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        İki tekerlek aynı kütlede ama biri içi dolu disk, diğeri halka. İkisini de aynı kuvvetle iterseniz, disk daha hızlı hızlanır. Neden? Çünkü halkanın <strong>eylemsizlik momenti</strong> daha büyüktür - kütlesi merkezden daha uzaktadır.
      </p>

      <p>
        Eylemsizlik momenti (I), bir cismin dönme hareketindeki &quot;direncini&quot; ölçer. Doğrusal hareketteki kütle (m) ne ise, dönme hareketi için eylemsizlik momenti (I) odur. Ama I sadece kütle değil, aynı zamanda kütlenin dönme eksenine göre <strong>dağılımına</strong> da bağlıdır. Aynı kütleli iki cisim bile farklı I&apos;ye sahip olabilir!
      </p>

      <Callout type="info" title="Eylemsizlik Momenti Nedir?">
        Eylemsizlik momenti (I), bir cismin dönme ekseni etrafında dönmeye karşı gösterdiği dirençtir. I = Σmr² formülüyle hesaplanır (kütle × mesafe²&apos;nin toplamı). Birim: kg·m². I ne kadar büyükse, cisim o kadar zor döner (daha büyük tork gerekir). Kütle eksenin uzağındaysa I büyük, yakınsa I küçük!
      </Callout>

      <h2>Eylemsizlik Momenti Tanımı</h2>

      <KeyConcepts title="Eylemsizlik Momenti Temel Kavramlar">
        <KeyConcept term="Tanım">I = Σmᵢrᵢ² (her kütle parçacığının m × r² toplamı)</KeyConcept>
        <KeyConcept term="Birim">kg·m²</KeyConcept>
        <KeyConcept term="Sürekli cisim">I = ∫ r² dm (integral formu)</KeyConcept>
        <KeyConcept term="Bağımlılık">Hem kütleye hem dönme eksenine bağlı</KeyConcept>
        <KeyConcept term="Analoji">Kütle (m) gibi - ama dönme için</KeyConcept>
        <KeyConcept term="Özellik">Eksen değişince I değişir (paralel eksen teoremi)</KeyConcept>
      </KeyConcepts>

      <Callout type="warning" title="r² Bağımlılığı - Kritik!">
        <p>Eylemsizlik momenti mesafenin <strong>karesine</strong> bağlıdır!</p>
        <p><strong>Sonuçlar:</strong></p>
        <ul>
          <li>Kütle 2 kat uzaklaşırsa I <strong>4 kat</strong> artar</li>
          <li>Kütle 3 kat uzaklaşırsa I <strong>9 kat</strong> artar</li>
          <li>Uzak kütlelerin katkısı çok büyüktür!</li>
        </ul>
        <p><strong>Örnek:</strong> Buz patencisi kollarını açınca I çok artar çünkü r² büyür!</p>
      </Callout>

      <h2>Basit Cisimler için Eylemsizlik Momenti Formülleri</h2>

      <ComparisonTable
        title="Cisim Türleri ve Eylemsizlik Momentleri"
        rowLabels={[
          'Nokta kütle',
          'İnce çubuk (merkez, dikine)',
          'İnce çubuk (uç, dikine)',
          'Disk (İnce silindir)',
          'Halka (İnce)',
          'Küre (Dolu)',
          'Küre (İçi boş kabuk)',
          'Silindir (Dolu)',
          'Silindir (İçi boş, kalın)'
        ]}
        columns={[
          {
            header: 'Eksen',
            rows: [
              'Eksenden r uzaklık',
              'Merkez, dikine',
              'Uç, dikine',
              'Merkez, dik',
              'Merkez, dik',
              'Merkez',
              'Merkez',
              'Merkez, eksen boyunca',
              'Merkez, eksen boyunca'
            ]
          },
          {
            header: 'Eylemsizlik Momenti (I)',
            rows: [
              'I = mr²',
              'I = (1/12)ML²',
              'I = (1/3)ML²',
              'I = (1/2)MR²',
              'I = MR²',
              'I = (2/5)MR²',
              'I = (2/3)MR²',
              'I = (1/2)MR²',
              'I = (1/2)M(R₁² + R₂²)'
            ]
          },
          {
            header: 'Not',
            rows: [
              'Temel tanım',
              'L: uzunluk',
              'Uçtan 3 kat büyük',
              'R: yarıçap',
              'Tüm kütle R\'de',
              'En küçük I',
              'Dolu küreden büyük',
              'Disk gibi',
              'R₁: iç, R₂: dış'
            ]
          }
        ]}
      />

      <h3>Önemli Gözlemler</h3>

      <ul>
        <li><strong>Halka &gt; Disk</strong> (aynı M, R için): Halka: I = MR², Disk: I = (1/2)MR² → Halka 2 kat daha büyük I&apos;ye sahip</li>
        <li><strong>Uçtan çubuk &gt; Merkezden çubuk</strong>: Uçtan: I = (1/3)ML², Merkezden: I = (1/12)ML² → Uçtan 4 kat daha büyük</li>
        <li><strong>Küre &lt; Disk &lt; Halka</strong> (aynı M, R): Küre: I = (2/5)MR² = 0.4MR², Disk: I = (1/2)MR² = 0.5MR², Halka: I = MR² = 1.0MR²</li>
      </ul>

      <p><strong>Neden?</strong> Kütle dağılımı! Halka&apos;da tüm kütle uzakta (R&apos;de), disk&apos;te ortalama r, küre&apos;de çoğu içeride.</p>

      <h2>Paralel Eksen Teoremi (Steiner Teoremi)</h2>

      <p>Bir cismin merkez kütlesinden geçen eksene göre eylemsizlik momenti I_cm biliniyorsa, buna <strong>paralel</strong> başka bir eksene göre eylemsizlik momentini hesaplamak kolaydır.</p>

      <KeyConcepts title="Paralel Eksen Teoremi (Steiner)">
        <KeyConcept term="Formül">I = I_cm + Md²</KeyConcept>
        <KeyConcept term="I_cm">Kütle merkezinden geçen eksene göre eylemsizlik momenti</KeyConcept>
        <KeyConcept term="M">Cismin toplam kütlesi</KeyConcept>
        <KeyConcept term="d">İki paralel eksen arası uzaklık</KeyConcept>
        <KeyConcept term="Sonuç">Eksen kütle merkezinden uzaklaştıkça I artar</KeyConcept>
        <KeyConcept term="Özel durum">d=0 → I = I_cm (merkez eksen)</KeyConcept>
      </KeyConcepts>

      <CodeBlock language="latex" filename="Paralel Eksen Teoremi (Steiner)">
{`PARALEL EKSEN TEOREMİ (STEINER):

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
- Eksen merkezden uzaklaştıkça I artar`}
      </CodeBlock>

      <Callout type="tip" title="Steiner Teoremi - Pratik İpuçları">
        <p><strong>Ne zaman kullan?</strong></p>
        <ul>
          <li>Eksen kütle merkezinden geçmiyorsa</li>
          <li>Merkez I&apos;si biliniyorsa (tabloda var)</li>
          <li>Paralel eksen için I gerekiyorsa</li>
        </ul>
        <p><strong>Nasıl kullan?</strong></p>
        <ol>
          <li>Tabloda I_cm&apos;i bul</li>
          <li>d mesafesini hesapla (merkez → yeni eksen)</li>
          <li>I = I_cm + Md² uygula</li>
        </ol>
        <p><strong>Örnek:</strong> Çubuk uçtan döndürülüyor → I_cm = (1/12)ML², d = L/2 → I = (1/12)ML² + M(L/2)² = (1/3)ML²</p>
      </Callout>

      <h2>Problem Örnekleri</h2>

      <h3>Örnek 1: Disk - Merkez vs Kenar</h3>
      <p>M = 10 kg, R = 0.5 m yarıçaplı disk şeklinde tekerlek var.</p>
      <p>a) Merkezden geçen eksene göre I kaçtır?</p>
      <p>b) Kenardaki bir noktadan geçen eksene göre I kaçtır? (Steiner)</p>

      <p><strong>Çözüm:</strong></p>
      <CodeBlock language="latex">
{`a) Merkez:
I_merkez = (1/2)MR² = (1/2) × 10 × 0.5²
I_merkez = 5 × 0.25 = 1.25 kg·m²

b) Kenar (Steiner):
d = R = 0.5 m (merkez → kenar)
I_kenar = I_merkez + Md²
I_kenar = 1.25 + 10 × 0.5²
I_kenar = 1.25 + 2.5 = 3.75 kg·m²

Yorum: Kenardan döndürmek 3 kat daha zor (3.75 / 1.25 = 3)!`}
      </CodeBlock>

      <h3>Örnek 2: Halka vs Disk - Karşılaştırma</h3>
      <p>Aynı kütleli (M = 5 kg) ve yarıçaplı (R = 0.4 m) halka ve disk yan yana yuvarlanıyor. Her ikisine de kenarından F = 15 N kuvvet uygulanıyor. Hangisi daha hızlı açısal ivme kazanır?</p>

      <CodeBlock language="latex">
{`Disk:
I_disk = (1/2)MR² = (1/2) × 5 × 0.4² = 0.4 kg·m²
τ = RF = 0.4 × 15 = 6 N·m
α_disk = τ/I = 6/0.4 = 15 rad/s²

Halka:
I_halka = MR² = 5 × 0.4² = 0.8 kg·m²
τ = 6 N·m (aynı)
α_halka = 6/0.8 = 7.5 rad/s²

Sonuç: Disk 2 kat daha hızlı ivme kazanır (I_disk < I_halka)!`}
      </CodeBlock>

      <h2>Problem Çözme Stratejileri</h2>

      <StepGuide title="Eylemsizlik Momenti Problemleri">
        <Step number={1} title="Cisim Türünü Belirle">
          <p>Basit mi (çubuk, disk, küre) yoksa kompozit mi?</p>
        </Step>
        <Step number={2} title="Dönme Eksenini Belirle">
          <p>Kütle merkezinden mi, başka bir noktadan mı?</p>
        </Step>
        <Step number={3} title="Basit Cisimler İçin">
          <ul>
            <li>Tablodan formül seç</li>
            <li>Değerleri yerine koy</li>
            <li>Steiner gerekiyorsa uygula</li>
          </ul>
        </Step>
        <Step number={4} title="Kompozit Cisimler İçin">
          <ul>
            <li>Her parçayı ayrı hesapla</li>
            <li>Her parça için I_parça bul</li>
            <li>Steiner uygula (gerekirse)</li>
            <li>Topla: I_total = ΣI_parça</li>
          </ul>
        </Step>
        <Step number={5} title="Nokta Kütleler İçin">
          <ul>
            <li>Her kütle için mᵢrᵢ²</li>
            <li>Topla: I = Σmᵢrᵢ²</li>
          </ul>
        </Step>
        <Step number={6} title="Kontrol Et">
          <ul>
            <li>Birim kg·m² mi?</li>
            <li>Mantıklı mı? (uzak kütle → büyük I)</li>
          </ul>
        </Step>
      </StepGuide>

      <h2>Özet ve Formül Kartı</h2>

      <KeyConcepts title="Öğrendikleriniz">
        <KeyConcept term="Eylemsizlik momenti">I = Σmr² (dönme direnci)</KeyConcept>
        <KeyConcept term="r² bağımlılığı">Uzak kütlelerin etkisi çok büyük</KeyConcept>
        <KeyConcept term="Basit cisimler">Çubuk, disk, küre, halka (formüller tabloda)</KeyConcept>
        <KeyConcept term="Steiner teoremi">I = I_cm + Md² (paralel eksen)</KeyConcept>
        <KeyConcept term="Uygulama">Halka &gt; Disk &gt; Küre (yuvarlanma)</KeyConcept>
        <KeyConcept term="Kompozit">Parçaları topla (Steiner ile)</KeyConcept>
      </KeyConcepts>

      <CodeBlock language="latex" filename="Eylemsizlik Momenti - Hızlı Referans">
{`EYLEMSİZLİK MOMENTİ:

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
v_küre > v_silindir > v_halka`}
      </CodeBlock>

      <Callout type="success" title="Eylemsizlik Momenti Tamamlandı!">
        <p>Dönme direncini hesaplamayı öğrendiniz! Artık hangi cisimlerin daha kolay döndüğünü, Steiner teoremini nasıl uygulayacağınızı ve kompozit cisimleri nasıl analiz edeceğinizi biliyorsunuz. Bir sonraki sayfada <strong>Dönme Kinetik Enerjisi</strong> konusuna geçeceğiz - dönen cisimlerin enerjisini ve yuvarlanma hareketini inceleyeceğiz!</p>
      </Callout>

      <p><strong>Sonraki Sayfa:</strong> Dönme Kinetik Enerjisi (KE = ½Iω², yuvarlanma) →</p>
    </article>
  );
}
// AI:SAFE-EDIT END
