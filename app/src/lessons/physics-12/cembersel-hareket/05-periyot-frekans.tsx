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

// AI:PROTECTED - Do not modify
export const meta: LessonMeta = {
  slug: 'periyot-frekans',
  title: 'Periyot (T) ve Frekans (f)',
  order: 5,
  section: 'physics-12',
  description: 'Periyot ve frekans kavramları, birbirleriyle ve açısal hız ile ilişkileri, kapsamlı problem örnekleri',
  estimatedMinutes: 12,
  objectives: [
    'Periyot ve frekans kavramlarını tanımlamak',
    'Periyot ile frekans arasındaki ilişkiyi öğrenmek',
    'Açısal hız ile periyot ve frekans arasındaki bağlantıyı kurmak',
    'Doğrusal hız ile periyot ve frekans ilişkilerini anlamak',
    'RPM ve diğer birimler arası dönüşüm yapabilmek',
  ],
};

// AI:SAFE-EDIT START - Lesson content
export default function PeriyotFrekansLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Bir Dünya'nın Güneş etrafında tam bir tur atması 1 yıl sürer. Bir saat akrebi 12 saatte bir tam tur atar. Bir vantilatör saniyede 10 tur yapabilir. Tüm bu ifadelerde ortak olan kavram <strong>periyot</strong> ve <strong>frekans</strong>tır.
      </p>

      <p>
        Çembersel harekette periyot ve frekans, hareketin ne kadar hızlı tekrarlandığını söyleyen temel kavramlardır. Bu sayfada, bu iki önemli büyüklüğü, birbirleriyle ve daha önce öğrendiğimiz açısal hız kavramıyla ilişkilerini detaylıca öğreneceğiz.
      </p>

      <Callout type="info" title="Bu Sayfada Öğrenecekleriniz">
        <ul>
          <li>Periyot (T) nedir ve nasıl ölçülür?</li>
          <li>Frekans (f) nedir ve birim nedir?</li>
          <li>Periyot ile frekans arasındaki ilişki: f = 1/T</li>
          <li>Açısal hız ile periyot ve frekans ilişkileri: ω = 2π/T = 2πf</li>
          <li>Doğrusal hız ile periyot ve frekans ilişkileri: v = 2πr/T = 2πrf</li>
          <li>RPM (devir/dakika) ve diğer birimler arası dönüşümler</li>
        </ul>
      </Callout>

      <h2>Periyot (T)</h2>

      <p>
        <strong>Periyot</strong>, çembersel hareket yapan bir cismin <strong>bir tam turunu tamamlaması için geçen süredir</strong>.
      </p>

      <CodeBlock language="latex" filename="Periyot Tanımı">
{`T = Toplam Zaman / Tur Sayısı

T: Periyot (saniye, s)`}
      </CodeBlock>

      <KeyConcepts title="Periyot Temelleri">
        <KeyConcept term="Sembol">
          T (Period)
        </KeyConcept>
        <KeyConcept term="SI Birimi">
          saniye (s)
        </KeyConcept>
        <KeyConcept term="Diğer Birimler">
          dakika (dk), saat (h), gün, yıl
        </KeyConcept>
        <KeyConcept term="Fiziksel Anlamı">
          Bir tam dönüş süresi
        </KeyConcept>
        <KeyConcept term="Özellikleri">
          Her zaman pozitiftir, sıfır olamaz
        </KeyConcept>
      </KeyConcepts>

      <p><strong>Günlük Hayat Örnekleri:</strong></p>

      <ComparisonTable
        title="Farklı Nesnelerin Periyotları"
        rowLabels={['Dünya (Güneş etrafında)', 'Ay (Dünya etrafında)', 'Dünya (kendi ekseni)', 'Saat Akrebi', 'Saat Yelkovanı', 'Saat Saniyesi', 'Vantilatör (yavaş)', 'CD (200 rpm)']}
        columns={[
          {
            header: 'Periyot (T)',
            rows: [
              '365.25 gün ≈ 3.16×10⁷ s',
              '27.3 gün ≈ 2.36×10⁶ s',
              '24 saat = 86400 s',
              '12 saat = 43200 s',
              '60 dakika = 3600 s',
              '60 saniye',
              '0.1 s',
              '0.3 s',
            ],
          },
          {
            header: 'Açıklama',
            rows: [
              '1 yıl',
              '1 ay',
              '1 gün',
              'Yarım gün',
              '1 saat',
              '1 dakika',
              '10 tur/s',
              'Dakikada 200 tur',
            ],
          },
        ]}
      />

      <Callout type="tip" title="Periyot Nasıl Ölçülür?">
        <p><strong>Pratik Yöntem:</strong></p>
        <ol>
          <li>Kronometre başlatın</li>
          <li>Birden fazla tam tur sayın (örn: 10 tur)</li>
          <li>Toplam süreyi tur sayısına bölün</li>
        </ol>
        <p><strong>Örnek:</strong> 10 tur için 5 saniye geçtiyse → T = 5 s / 10 tur = 0.5 s/tur</p>
      </Callout>

      <h2>Frekans (f)</h2>

      <p>
        <strong>Frekans</strong>, birim zamanda (genellikle 1 saniyede) yapılan <strong>tur sayısıdır</strong>.
      </p>

      <CodeBlock language="latex" filename="Frekans Tanımı">
{`f = Tur Sayısı / Toplam Zaman

f: Frekans (Hz veya 1/s)`}
      </CodeBlock>

      <KeyConcepts title="Frekans Temelleri">
        <KeyConcept term="Sembol">
          f (frequency)
        </KeyConcept>
        <KeyConcept term="SI Birimi">
          Hz (Hertz) = 1/s = s⁻¹
        </KeyConcept>
        <KeyConcept term="Diğer Birimler">
          rpm (devir/dakika), tur/s
        </KeyConcept>
        <KeyConcept term="Fiziksel Anlamı">
          Birim zamandaki dönüş sayısı
        </KeyConcept>
        <KeyConcept term="Özellikleri">
          Her zaman pozitiftir, büyük f = hızlı dönüş
        </KeyConcept>
      </KeyConcepts>

      <p><strong>Birim Notu:</strong></p>
      <ul>
        <li><strong>1 Hz = 1 tur/saniye = 1 devir/s</strong></li>
        <li><strong>60 Hz = 60 tur/s = 3600 tur/dk = 3600 rpm</strong></li>
      </ul>

      <h2>Periyot ve Frekans Arasındaki İlişki</h2>

      <p>
        Periyot ve frekans <strong>birbirinin tersidir</strong>. Bu mantıklıdır:
      </p>
      <ul>
        <li>Periyot büyükse (bir tur uzun sürüyorsa) → frekans küçüktür (az sayıda tur)</li>
        <li>Periyot küçükse (bir tur hızlıca bitiyor) → frekans büyüktür (çok sayıda tur)</li>
      </ul>

      <CodeBlock language="latex" filename="Periyot-Frekans İlişkisi" highlightLines={[1, 2]}>
{`f = 1 / T
T = 1 / f

f: Frekans (Hz)
T: Periyot (s)`}
      </CodeBlock>

      <p><strong>Matematiksel Kanıt:</strong></p>

      <p>Eğer T saniyede 1 tur atılıyorsa, 1 saniyede kaç tur atılır?</p>
      <p>→ 1/T tur atılır → Bu da frekansın tanımıdır!</p>

      <p><strong>Örnek:</strong></p>
      <ul>
        <li>T = 2 s ise → f = 1/2 = 0.5 Hz (yarım tur/saniye)</li>
        <li>T = 0.1 s ise → f = 1/0.1 = 10 Hz (10 tur/saniye)</li>
      </ul>

      <Callout type="tip" title="Hızlı Çözüm İpucu">
        <p>Periyot ve frekans problemlerinde:</p>
        <ul>
          <li><strong>T verilmişse, f = 1/T</strong> yapın</li>
          <li><strong>f verilmişse, T = 1/f</strong> yapın</li>
          <li>Her zaman birim kontrolü yapın!</li>
        </ul>
      </Callout>

      <h2>Açısal Hız ile Periyot ve Frekans İlişkisi</h2>

      <p>Bir tam tur için:</p>
      <ul>
        <li><strong>Açısal yer değiştirme:</strong> Δθ = 2π rad</li>
        <li><strong>Geçen süre:</strong> Δt = T (periyot)</li>
      </ul>

      <p>Açısal hız tanımından:</p>

      <CodeBlock language="latex" filename="Açısal Hız - Periyot İlişkisi">
{`ω = Δθ / Δt = 2π / T

ω: Açısal hız (rad/s)
T: Periyot (s)`}
      </CodeBlock>

      <p>Frekans cinsinden ise (T = 1/f kullanarak):</p>

      <CodeBlock language="latex" filename="Açısal Hız - Frekans İlişkisi">
{`ω = 2πf

ω: Açısal hız (rad/s)
f: Frekans (Hz)`}
      </CodeBlock>

      <KeyConcepts title="Açısal Hız İlişkileri">
        <KeyConcept term="Periyot ile">
          ω = 2π/T
        </KeyConcept>
        <KeyConcept term="Frekans ile">
          ω = 2πf
        </KeyConcept>
        <KeyConcept term="T bulma">
          T = 2π/ω
        </KeyConcept>
        <KeyConcept term="f bulma">
          f = ω/(2π)
        </KeyConcept>
      </KeyConcepts>

      <h2>Doğrusal Hız ile Periyot ve Frekans İlişkisi</h2>

      <p>Bir tam turda alınan yol = Çevre = 2πr</p>
      <p>Bu yol, T sürede alındığına göre:</p>

      <CodeBlock language="latex" filename="Doğrusal Hız - Periyot İlişkisi">
{`v = Çevre / T = 2πr / T

v: Doğrusal hız (m/s)
r: Yarıçap (m)
T: Periyot (s)`}
      </CodeBlock>

      <p>Frekans cinsinden:</p>

      <CodeBlock language="latex" filename="Doğrusal Hız - Frekans İlişkisi">
{`v = 2πrf

v: Doğrusal hız (m/s)
r: Yarıçap (m)
f: Frekans (Hz)`}
      </CodeBlock>

      <p><strong>Alternatif türetme:</strong> v = rω ve ω = 2πf kullanarak:</p>
      <p>v = r(2πf) = 2πrf ✓</p>

      <h2>Tüm Formüllerin Özet Tablosu</h2>

      <KeyConcepts title="Periyot-Frekans-Hız İlişkileri - Tam Liste">
        <KeyConcept term="Temel İlişki">
          f = 1/T, T = 1/f
        </KeyConcept>
        <KeyConcept term="Açısal Hız">
          ω = 2π/T = 2πf
        </KeyConcept>
        <KeyConcept term="Ters İlişkiler">
          T = 2π/ω, f = ω/(2π)
        </KeyConcept>
        <KeyConcept term="Doğrusal Hız (periyot)">
          v = 2πr/T
        </KeyConcept>
        <KeyConcept term="Doğrusal Hız (frekans)">
          v = 2πrf
        </KeyConcept>
        <KeyConcept term="Doğrusal Hız (açısal)">
          v = rω
        </KeyConcept>
        <KeyConcept term="Çoklu Formül">
          v = rω = r(2πf) = 2πr/T
        </KeyConcept>
      </KeyConcepts>

      <Figure
        src="/images/physics/period-frequency-relationships.png"
        alt="Periyot, frekans, açısal hız ve doğrusal hız arasındaki tüm ilişkiler"
        caption="Şekil 4: Çembersel hareketteki tüm büyüklükler arasındaki ilişkiler"
        width={800}
        height={600}
      />

      <h2>Problem Örnekleri - Periyot ve Frekans</h2>

      <h3>ÖRNEK 1: Periyot ↔ Frekans Dönüşümü</h3>

      <p><strong>Soru:</strong></p>
      <p>a) Bir çarkın periyodu 0.4 saniyedir. Frekansı kaç Hz'dir?</p>
      <p>b) Bir motorun frekansı 50 Hz'dir. Periyodu kaç saniyedir?</p>

      <p><strong>Çözüm:</strong></p>

      <p><strong>a) T → f dönüşümü:</strong></p>
      <p>T = 0.4 s</p>
      <p>f = 1/T = 1/0.4 = 2.5 Hz</p>

      <p><strong>b) f → T dönüşümü:</strong></p>
      <p>f = 50 Hz</p>
      <p>T = 1/f = 1/50 = 0.02 s = 20 ms (milisaniye)</p>

      <p><strong>Cevaplar:</strong></p>
      <p>a) 2.5 Hz</p>
      <p>b) 0.02 s = 20 ms</p>

      <hr />

      <h3>ÖRNEK 2: Periyottan Açısal Hız Hesabı</h3>

      <p><strong>Soru:</strong></p>
      <p>Bir dönen diskın periyodu 0.5 saniyedir. Açısal hızı kaç rad/s'dir?</p>

      <StepGuide title="Periyot → Açısal Hız">
        <Step number={1} title="Verilenleri Yazın">
          <ul>
            <li>T = 0.5 s</li>
            <li>İstenen: ω = ?</li>
          </ul>
        </Step>

        <Step number={2} title="Formülü Seçin">
          <p>ω = 2π/T</p>
        </Step>

        <Step number={3} title="Hesaplayın">
          <p>ω = 2π / 0.5 = 4π rad/s ≈ 12.57 rad/s</p>
        </Step>

        <Step number={4} title="Kontrol (Frekans Yoluyla)">
          <p>f = 1/T = 1/0.5 = 2 Hz</p>
          <p>ω = 2πf = 2π × 2 = 4π rad/s ✓</p>
        </Step>
      </StepGuide>

      <p><strong>Cevap:</strong> ω = 4π rad/s ≈ 12.57 rad/s</p>

      <hr />

      <h3>ÖRNEK 3: Frekansdan Doğrusal Hız Hesabı</h3>

      <p><strong>Soru:</strong></p>
      <p>Yarıçapı 30 cm olan bir disk, 5 Hz frekansla dönüyor. Diskin kenarındaki bir noktanın doğrusal hızı nedir?</p>

      <p><strong>Çözüm:</strong></p>

      <p>Verilen:</p>
      <ul>
        <li>r = 30 cm = 0.3 m</li>
        <li>f = 5 Hz</li>
        <li>İstenen: v = ?</li>
      </ul>

      <p>Formül: v = 2πrf</p>

      <p>v = 2π × 0.3 m × 5 Hz = 3π m/s ≈ 9.42 m/s</p>

      <p><strong>Alternatif çözüm (ω üzerinden):</strong></p>
      <p>ω = 2πf = 2π × 5 = 10π rad/s</p>
      <p>v = rω = 0.3 × 10π = 3π m/s ✓</p>

      <p><strong>Cevap:</strong> v = 3π m/s ≈ 9.42 m/s</p>

      <hr />

      <h3>ÖRNEK 4: Günlük Hayat - Dünya'nın Dönüşü</h3>

      <p><strong>Soru:</strong></p>
      <p>Dünya kendi ekseni etrafında 24 saatte bir tam tur atar.</p>
      <p>a) Dünya'nın dönüş frekansı kaç Hz'dir?</p>
      <p>b) Açısal hızı kaç rad/s'dir?</p>
      <p>c) Ekvatorda (yarıçap ≈ 6400 km) bir noktanın doğrusal hızı nedir?</p>

      <StepGuide title="Dünya Dönüşü Problemi">
        <Step number={1} title="Periyodu SI Birimine Çevirin">
          <p>T = 24 saat = 24 × 3600 s = 86400 s</p>
        </Step>

        <Step number={2} title="Frekansı Hesaplayın">
          <p>f = 1/T = 1/86400 ≈ 1.157 × 10⁻⁵ Hz</p>
        </Step>

        <Step number={3} title="Açısal Hızı Hesaplayın">
          <p>ω = 2π/T = 2π/86400 ≈ 7.27 × 10⁻⁵ rad/s</p>
        </Step>

        <Step number={4} title="Doğrusal Hızı Hesaplayın">
          <p>r = 6400 km = 6.4 × 10⁶ m</p>
          <p>v = rω = 6.4 × 10⁶ m × 7.27 × 10⁻⁵ rad/s ≈ 465 m/s</p>
          <p>Veya: v = 2πr/T = (2π × 6.4 × 10⁶) / 86400 ≈ 465 m/s</p>
        </Step>
      </StepGuide>

      <p><strong>Cevaplar:</strong></p>
      <p>a) f ≈ 1.157 × 10⁻⁵ Hz (yaklaşık 1 dönüş/gün)</p>
      <p>b) ω ≈ 7.27 × 10⁻⁵ rad/s</p>
      <p>c) v ≈ 465 m/s ≈ 1674 km/h (Ekvatorda bir nokta bu hızla hareket ediyor!)</p>

      <Callout type="tip" title="İlginç Gerçek">
        Ekvator'da duran bir insan, Dünya'nın dönüşü nedeniyle saniyede yaklaşık 465 metre hızla hareket ediyor! Bu, ses hızının yaklaşık %38'idir. Ancak biz bunu hissetmeyiz çünkü atmosfer de bizimle birlikte dönüyor.
      </Callout>

      <hr />

      <h3>ÖRNEK 5: Çamaşır Makinesi (RPM Dönüşümü)</h3>

      <p><strong>Soru:</strong></p>
      <p>Bir çamaşır makinesinin tamburunun sıkma devrinde 1200 rpm (devir/dakika) hızla döndüğü yazıyor.</p>
      <p>a) Frekansı kaç Hz'dir?</p>
      <p>b) Periyodu kaç saniyedir?</p>
      <p>c) Açısal hızı kaç rad/s'dir?</p>
      <p>d) Tambur çapı 50 cm ise, kenar noktasının doğrusal hızı nedir?</p>

      <p><strong>Çözüm:</strong></p>

      <p><strong>a) RPM → Hz:</strong></p>
      <p>1200 devir/dakika = 1200 devir / 60 saniye = 20 devir/saniye = 20 Hz</p>

      <p><strong>b) Periyot:</strong></p>
      <p>T = 1/f = 1/20 = 0.05 s = 50 ms</p>
      <p>(Bir tam tur sadece 0.05 saniye sürüyor!)</p>

      <p><strong>c) Açısal Hız:</strong></p>
      <p>ω = 2πf = 2π × 20 = 40π rad/s ≈ 125.66 rad/s</p>

      <p>Veya direkt RPM'den:</p>
      <p>ω = 1200 × (2π/60) = 1200 × (π/30) = 40π rad/s ✓</p>

      <p><strong>d) Doğrusal Hız:</strong></p>
      <p>r = 50 cm / 2 = 25 cm = 0.25 m (yarıçap!)</p>
      <p>v = rω = 0.25 m × 40π rad/s = 10π m/s ≈ 31.42 m/s</p>

      <p>Veya:</p>
      <p>v = 2πrf = 2π × 0.25 × 20 = 10π m/s ✓</p>

      <p><strong>Cevaplar:</strong></p>
      <p>a) 20 Hz</p>
      <p>b) 0.05 s = 50 ms</p>
      <p>c) 40π rad/s ≈ 125.66 rad/s</p>
      <p>d) 10π m/s ≈ 31.42 m/s (≈ 113 km/h, çok hızlı!)</p>

      <Callout type="warning" title="RPM Dönüşümü">
        <p><strong>RPM → Hz:</strong> Divide by 60</p>
        <p>f(Hz) = RPM / 60</p>
        <p><strong>RPM → rad/s:</strong> Çarp (π/30)</p>
        <p>ω(rad/s) = RPM × (π/30)</p>
        <p><strong>Ezber:</strong> 1 rpm = π/30 rad/s ≈ 0.1047 rad/s</p>
      </Callout>

      <hr />

      <h3>ÖRNEK 6: Karmaşık Çoklu Adımlı Problem</h3>

      <p><strong>Soru:</strong></p>
      <p>Bir bisikletin arka tekerleği, bisiklet 5 m/s hızla giderken 600 devir/dakika (rpm) hızla dönüyor.</p>
      <p>a) Tekerleğin frekansı kaç Hz'dir?</p>
      <p>b) Periyodu kaç saniyedir?</p>
      <p>c) Açısal hızı kaç rad/s'dir?</p>
      <p>d) Tekerleğin yarıçapı kaç metredir?</p>
      <p>e) Bisiklet 10 saniye bu hızla giderse, tekerlek kaç tam tur atar?</p>
      <p>f) Bu sürede bisikletin aldığı yol kaç metredir?</p>

      <p><strong>Çözüm:</strong></p>

      <p><strong>a) RPM → Hz:</strong></p>
      <p>f = 600 rpm / 60 = 10 Hz</p>

      <p><strong>b) Periyot:</strong></p>
      <p>T = 1/f = 1/10 = 0.1 s</p>

      <p><strong>c) Açısal Hız:</strong></p>
      <p>ω = 2πf = 2π × 10 = 20π rad/s ≈ 62.83 rad/s</p>

      <p><strong>d) Yarıçap (v = rω'den):</strong></p>
      <p>v = rω → r = v/ω = 5 m/s / (20π rad/s) = 5/(20π) = 1/(4π) m ≈ 0.0796 m ≈ 8 cm</p>

      <p><strong>e) 10 Saniyede Tur Sayısı:</strong></p>
      <p>Tur sayısı = f × t = 10 Hz × 10 s = 100 tur</p>

      <p>Veya: Açısal yer değiştirme = ωt = 20π × 10 = 200π rad</p>
      <p>Tur sayısı = 200π / (2π) = 100 tur ✓</p>

      <p><strong>f) Alınan Yol:</strong></p>
      <p>s = v × t = 5 m/s × 10 s = 50 m</p>

      <p>Veya: Tur sayısı × Çevre = 100 × (2πr) = 100 × (2π × 1/(4π)) = 100 × 0.5 = 50 m ✓</p>

      <p><strong>Cevaplar:</strong></p>
      <p>a) 10 Hz</p>
      <p>b) 0.1 s</p>
      <p>c) 20π rad/s ≈ 62.83 rad/s</p>
      <p>d) ≈ 0.08 m = 8 cm</p>
      <p>e) 100 tur</p>
      <p>f) 50 m</p>

      <p><strong>Yorum:</strong> Bu problem, tüm formüllerin birbirine nasıl bağlı olduğunu gösteriyor. Aynı sonuca farklı yollardan ulaşabiliriz!</p>

      <h2>Birim Dönüşüm Tablosu</h2>

      <ComparisonTable
        title="Frekans ve Açısal Hız Birimleri"
        rowLabels={['Hertz', 'rpm', 'rad/s', 'derece/s']}
        columns={[
          {
            header: 'Semboli',
            rows: ['Hz', 'devir/dk', 'rad/s', '°/s'],
          },
          {
            header: 'SI Karşılığı',
            rows: ['1/s', '1/60 Hz', '-', '(π/180) rad/s'],
          },
          {
            header: 'Açıklama',
            rows: [
              'Saniyedeki tur sayısı',
              'Dakikadaki tur sayısı',
              'Açısal hız SI birimi',
              'Açısal hız (derece)',
            ],
          },
        ]}
      />

      <p><strong>Hızlı Dönüşüm Formülleri:</strong></p>

      <KeyConcepts title="Birim Dönüşümleri">
        <KeyConcept term="rpm → Hz">
          f(Hz) = rpm / 60
        </KeyConcept>
        <KeyConcept term="Hz → rpm">
          rpm = f(Hz) × 60
        </KeyConcept>
        <KeyConcept term="rpm → rad/s">
          ω(rad/s) = rpm × (π/30) ≈ rpm × 0.1047
        </KeyConcept>
        <KeyConcept term="rad/s → rpm">
          rpm = ω(rad/s) × (30/π) ≈ ω × 9.549
        </KeyConcept>
        <KeyConcept term="Hz → rad/s">
          ω(rad/s) = 2πf
        </KeyConcept>
        <KeyConcept term="rad/s → Hz">
          f(Hz) = ω / (2π)
        </KeyConcept>
      </KeyConcepts>

      <h2>Problem Çözme Stratejisi</h2>

      <StepGuide title="Periyot-Frekans Problemlerinde Genel Yaklaşım">
        <Step number={1} title="Verilenleri Tanımlayın">
          <p>Hangi büyüklükler verilmiş? (T, f, ω, v, r, rpm?)</p>
        </Step>

        <Step number={2} title="Birimleri Standartlaştırın">
          <ul>
            <li>T → saniye (s)</li>
            <li>f → Hz</li>
            <li>ω → rad/s</li>
            <li>v → m/s</li>
            <li>r → metre (m)</li>
          </ul>
        </Step>

        <Step number={3} title="İlişkileri Kullanın">
          <p>Verilen ve istenen arasındaki bağlantıyı bulun:</p>
          <ul>
            <li>f ↔ T: f = 1/T</li>
            <li>ω ↔ T: ω = 2π/T</li>
            <li>ω ↔ f: ω = 2πf</li>
            <li>v ↔ r,ω: v = rω</li>
            <li>v ↔ r,f: v = 2πrf</li>
          </ul>
        </Step>

        <Step number={4} title="Hesaplayın">
          <p>Formülü uygulayın, birim kontrolü yapın.</p>
        </Step>

        <Step number={5} title="Sonucu Yorumlayın">
          <p>Mantık kontrolü: Sonuç gerçekçi mi?</p>
        </Step>
      </StepGuide>

      <Callout type="tip" title="Hangi Formülü Kullanmalı?">
        <p><strong>Durum 1:</strong> T verilmiş, f isteniyor → f = 1/T</p>
        <p><strong>Durum 2:</strong> f verilmiş, ω isteniyor → ω = 2πf</p>
        <p><strong>Durum 3:</strong> T verilmiş, ω isteniyor → ω = 2π/T</p>
        <p><strong>Durum 4:</strong> ω verilmiş, v isteniyor → v = rω (r gerekli!)</p>
        <p><strong>Durum 5:</strong> f ve r verilmiş, v isteniyor → v = 2πrf</p>
      </Callout>

      <h2>Formül Özet Şeması</h2>

      <KeyConcepts title="Tüm İlişkiler - Tek Bakışta">
        <KeyConcept term="Merkezi Formüller">
          <pre>
{`Periyot (T) ←→ Frekans (f)
    ↓ 2π/T         ↓ 2πf
Açısal Hız (ω) ←→ (rω) → Doğrusal Hız (v)
    ↓ ×r                      ↑ 2πr/T veya 2πrf
Teğetsel Hız`}
          </pre>
        </KeyConcept>
      </KeyConcepts>

      <p><strong>Merkezi Formüller:</strong></p>
      <ol>
        <li>f = 1/T</li>
        <li>ω = 2πf = 2π/T</li>
        <li>v = rω = 2πrf = 2πr/T</li>
      </ol>

      <h2>Sık Yapılan Hatalar</h2>

      <Callout type="warning" title="Sık Yapılan Hatalar">
        <ol>
          <li><strong>Çap-Yarıçap Karışıklığı:</strong> Çap verildiğinde yarıçapa (r = d/2) çevirmeyi unutmak</li>
          <li><strong>Birim Dönüşümü:</strong> RPM'i direkt Hz gibi kullanmak (60'a bölmeyi unutmak)</li>
          <li><strong>Zaman Birimi:</strong> Periyot dakika veya saat cinsindeyse saniyeye çevirmeden kullanmak</li>
          <li><strong>Formül Seçimi:</strong> v = 2πrf formülünde r'yi unutmak</li>
          <li><strong>ω Birimi:</strong> Açısal hız derece/s cinsindeyse rad/s'ye çevirmeden kullanmak</li>
        </ol>
      </Callout>

      <hr />

      <p><strong>📌 Sayfa Özeti:</strong></p>
      <ul>
        <li>Periyot (T), bir tam turunu tamamlama süresidir (s)</li>
        <li>Frekans (f), birim zamandaki tur sayısıdır (Hz)</li>
        <li>Temel ilişki: f = 1/T</li>
        <li>Açısal hız ile: ω = 2π/T = 2πf</li>
        <li>Doğrusal hız ile: v = 2πr/T = 2πrf = rω</li>
        <li>RPM dönüşümü: f(Hz) = rpm/60, ω(rad/s) = rpm × (π/30)</li>
        <li>Tüm formüller birbiriyle tutarlıdır, farklı yollardan aynı sonuca ulaşılabilir</li>
      </ul>

      <p><strong>Batch 1 Tamamlandı!</strong> 🎉</p>

      <p>Sonraki batch'lerde merkezcil ivme, merkezcil kuvvet, düzgün ve düzgün değişen çembersel hareket konularını işleyeceğiz.</p>

      <hr />

      <p><strong>Sıradaki Sayfa (Batch 2):</strong> Merkezcil İvme (aₘ) ve Merkezcil Kuvvet (Fₘ)</p>
    </article>
  );
}
// AI:SAFE-EDIT END
