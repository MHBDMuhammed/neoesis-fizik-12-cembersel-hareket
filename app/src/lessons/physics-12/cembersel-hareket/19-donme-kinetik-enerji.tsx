import type { LessonMeta } from '@/types/lesson';
import { Callout, CodeBlock, KeyConcepts, KeyConcept, StepGuide, Step, ComparisonTable } from '@/components/lesson/content';

// AI:PROTECTED
export const meta: LessonMeta = {
  slug: 'donme-kinetik-enerji',
  title: 'Dönme Kinetik Enerjisi ve Yuvarlanma',
  order: 19,
  section: 'physics-12',
  description: 'Dönme kinetik enerjisi, yuvarlanma hareketi ve enerji korunumu problemleri',
  estimatedMinutes: 12,
  objectives: [
    'Dönme kinetik enerjisi KE_rot = ½Iω² formülünü kullanma',
    'Yuvarlanma şartını (v = ωR) anlama ve uygulama',
    'Toplam kinetik enerjiyi (öteleme + dönme) hesaplama',
    'Eğik düzlemde yuvarlanma problemlerini enerji yaklaşımıyla çözme'
  ]
};

// AI:SAFE-EDIT START
export default function DonmeKinetikEnerjiLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Bir tekerlek eğik düzlemden aşağı yuvarlanırken hızlanır. Ama sadece öteleme hareketi yapmaz - hem ilerler hem döner. Enerjisi nereye gidiyor? Hem <strong>öteleme kinetik enerjisine</strong> hem <strong>dönme kinetik enerjisine</strong> dönüşüyor!
      </p>

      <p>
        Dönme kinetik enerjisi, dönen bir cismin taşıdığı enerjidir. Tıpkı hareket eden bir cismin kinetik enerjisi (KE = ½mv²) olduğu gibi, dönen bir cismin de kinetik enerjisi vardır: KE_rot = ½Iω². Yuvarlanma hareketi ise her iki enerjinin birleşimidir - bir tekerlek hem ilerler (öteleme) hem döner (dönme).
      </p>

      <Callout type="info" title="Dönme Kinetik Enerjisi Nedir?">
        Dönme kinetik enerjisi (KE_rot), dönen bir cismin hareket enerjisidir. KE_rot = ½Iω² formülüyle hesaplanır. Yuvarlanma hareketi hem öteleme hem dönme içerir: KE_total = ½mv² + ½Iω². Eğik düzlemde potansiyel enerji bu iki enerjiye dönüşür. İçi dolu küre halka&apos;dan daha hızlı yuvarlanır çünkü dönme enerjisi daha azdır (I küçük)!
      </Callout>

      <h2>Dönme Kinetik Enerjisi Formülü</h2>

      <KeyConcepts title="Dönme Kinetik Enerjisi">
        <KeyConcept term="Formül">KE_rot = ½Iω²</KeyConcept>
        <KeyConcept term="I">Eylemsizlik momenti (kg·m²)</KeyConcept>
        <KeyConcept term="ω">Açısal hız (rad/s)</KeyConcept>
        <KeyConcept term="Birim">Joule (J)</KeyConcept>
        <KeyConcept term="Analoji">KE_trans = ½mv² (I ↔ m, ω ↔ v)</KeyConcept>
        <KeyConcept term="Toplam enerji">Yuvarlanmada KE_total = ½mv² + ½Iω²</KeyConcept>
      </KeyConcepts>

      <ComparisonTable
        title="Öteleme vs Dönme Kinetik Enerjisi"
        rowLabels={['Formül', 'Kütle/İnertia', 'Hız', 'Birim', 'Artış şartı', 'Örnek']}
        columns={[
          {
            header: 'Öteleme (Translation)',
            rows: [
              'KE = ½mv²',
              'm (kütle)',
              'v (doğrusal)',
              'Joule (J)',
              'v artar veya m artar',
              'Hareket eden araba'
            ]
          },
          {
            header: 'Dönme (Rotation)',
            rows: [
              'KE = ½Iω²',
              'I (eylemsizlik momenti)',
              'ω (açısal)',
              'Joule (J)',
              'ω artar veya I artar',
              'Dönen tekerlek'
            ]
          }
        ]}
      />

      <h2>Yuvarlanma Hareketi</h2>

      <p>Yuvarlanma, bir cismin kayma olmadan hem ilerlemesi hem dönmesidir. Tekerlek, top, silindir gibi cisimler yuvarlanabilir.</p>

      <KeyConcepts title="Yuvarlanma Şartları">
        <KeyConcept term="Tanım">Öteleme + Dönme (kayma yok)</KeyConcept>
        <KeyConcept term="Şart">v_cm = ωR (kütle merkezi hızı = çevresel hız)</KeyConcept>
        <KeyConcept term="Toplam KE">KE_total = ½mv² + ½Iω²</KeyConcept>
        <KeyConcept term="Enerji">Potansiyel enerji her iki enerjiye dönüşür</KeyConcept>
        <KeyConcept term="Sürtünme">Statik sürtünme kayma engeller (ama enerji kaybettirmez!)</KeyConcept>
        <KeyConcept term="Örnek">Tekerlek, top, silindir eğik düzlemde</KeyConcept>
      </KeyConcepts>

      <h3>Yuvarlanma Şartı: v = ωR</h3>

      <p>Bir tekerlek kayma olmadan yuvarlanıyorsa, kütle merkezi hızı (v) ile açısal hız (ω) arasında sabit ilişki vardır:</p>

      <p><strong>v = ωR</strong></p>

      <ul>
        <li>v: Kütle merkezi hızı (m/s)</li>
        <li>ω: Açısal hız (rad/s)</li>
        <li>R: Yarıçap (m)</li>
      </ul>

      <Callout type="warning" title="Sürtünme Enerji Kaybettirmiyor!">
        <p><strong>Garip ama doğru:</strong></p>
        <ul>
          <li>Statik sürtünme yuvarlanmayı sağlar</li>
          <li>Ama iş yapmaz! (Temas noktası hareket etmiyor)</li>
          <li>Dolayısıyla enerji korunur: mgh = KE_total</li>
        </ul>
        <p><strong>Kinetik sürtünme olsaydı:</strong></p>
        <ul>
          <li>Kayma olurdu</li>
          <li>Enerji ısıya dönüşürdü</li>
          <li>mgh &gt; KE_total (kayıp var)</li>
        </ul>
      </Callout>

      <h3>Yuvarlanma Toplam Kinetik Enerjisi</h3>

      <p>Yuvarlanma hareketi hem öteleme hem dönme içerir:</p>

      <CodeBlock language="latex">
{`KE_total = KE_trans + KE_rot
KE_total = (1/2)mv² + (1/2)Iω²

v = ωR kullanarak:
KE_total = (1/2)mv² + (1/2)I(v/R)²
KE_total = (1/2)mv²[1 + I/(mR²)]

Basitleştirme:
KE_total = (1/2)mv²[1 + β]

β = I/(mR²) (şekil faktörü)

Farklı cisimler için β:

Halka (İnce): I = mR² → β = 1 → KE = mv²
Disk: I = (1/2)mR² → β = 1/2 → KE = (3/4)mv²
Küre (Dolu): I = (2/5)mR² → β = 2/5 → KE = (7/10)mv²`}
      </CodeBlock>

      <h2>Eğik Düzlemde Yuvarlanma</h2>

      <p>En klasik uygulama: Cisim eğik düzlemden yuvarlanarak iniyor (sürtünme var, kayma yok).</p>

      <StepGuide title="Eğik Düzlem Yuvarlanma Problemi">
        <Step number={1} title="Başlangıç Enerjisi">
          <p>Potansiyel enerji: PE = mgh (h: yükseklik)</p>
        </Step>
        <Step number={2} title="Bitiş Enerjisi">
          <p>Kinetik enerji (yuvarlanma): KE = ½mv² + ½Iω²</p>
        </Step>
        <Step number={3} title="Enerji Korunumu">
          <p>PE_i = KE_f (sürtünme enerji kaybettirmiyor, sadece yuvarlanma sağlıyor)</p>
          <p>mgh = ½mv² + ½Iω²</p>
        </Step>
        <Step number={4} title="v = ωR Kullan">
          <p>mgh = ½mv² + ½I(v/R)²</p>
        </Step>
        <Step number={5} title="Hızı Çöz">
          <p>gh = ½v²[1 + I/(mR²)]</p>
          <p>v² = 2gh / [1 + I/(mR²)]</p>
          <p><strong>v = √{'{2gh / [1 + β]}'}</strong></p>
        </Step>
        <Step number={6} title="Cisim Türüne Göre Hesapla">
          <ul>
            <li>Küre: β = 2/5 → v = √(10gh/7)</li>
            <li>Disk: β = 1/2 → v = √(4gh/3)</li>
            <li>Halka: β = 1 → v = √(gh)</li>
          </ul>
        </Step>
      </StepGuide>

      <ComparisonTable
        title="Farklı Cisimlerin Yuvarlanma Hızları"
        rowLabels={['Küre (dolu)', 'Silindir (dolu)', 'Küre (kabuk)', 'Halka (ince)', 'Kayarak inen']}
        columns={[
          {
            header: 'I/(mR²)',
            rows: ['2/5', '1/2', '2/3', '1', '0']
          },
          {
            header: 'β',
            rows: ['0.40', '0.50', '0.67', '1.00', '0']
          },
          {
            header: 'v (aynı h için)',
            rows: [
              '√(10gh/7) ≈ 1.20√(gh)',
              '√(4gh/3) ≈ 1.15√(gh)',
              '√(10gh/8) ≈ 1.12√(gh)',
              '√(gh)',
              '√(2gh) ≈ 1.41√(gh)'
            ]
          },
          {
            header: 'Göreceli Hız',
            rows: ['En hızlı', 'Orta', 'Yavaş', 'En yavaş', 'Referans (sürtünmesiz)']
          }
        ]}
      />

      <p><strong>Gözlem:</strong> β ne kadar küçükse (I küçük), hız o kadar büyük!</p>

      <p><strong>Neden?</strong> Potansiyel enerji dönme enerjisine daha az gidiyor → Öteleme enerjisi daha fazla → Daha hızlı iniyor!</p>

      <h2>Problem Örnekleri</h2>

      <h3>Örnek 1: Disk - Dönme Kinetik Enerjisi</h3>

      <p>m = 5 kg, R = 0.4 m yarıçaplı disk ω = 20 rad/s açısal hızla dönüyor. Dönme kinetik enerjisi kaçtır?</p>

      <CodeBlock language="latex">
{`Eylemsizlik momenti:
I = ½mR² = ½ × 5 × 0.4² = 0.4 kg·m²

Kinetik enerji:
KE_rot = ½Iω² = ½ × 0.4 × 20²
KE_rot = 0.2 × 400 = 80 J`}
      </CodeBlock>

      <h3>Örnek 2: Eğik Düzlem - Küre</h3>

      <p>m = 2 kg, R = 0.1 m yarıçaplı dolu küre h = 5 m yükseklikten yuvarlanarak iniyor. En alttaki hızı kaçtır?</p>

      <CodeBlock language="latex">
{`Enerji korunumu:
mgh = ½mv² + ½Iω²

Küre: I = (2/5)mR², ω = v/R

mgh = ½mv² + ½((2/5)mR²)(v/R)²
mgh = ½mv² + (1/5)mv²
mgh = (7/10)mv²

Hız:
gh = (7/10)v²
v² = 10gh/7 = 10 × 9.8 × 5 / 7 = 490/7 = 70
v = √70 ≈ 8.37 m/s

Kontrol: Sürtünmesiz kayma olsaydı v = √(2gh) = √(98) ≈ 9.9 m/s (daha hızlı)`}
      </CodeBlock>

      <h2>Problem Çözme Stratejileri</h2>

      <StepGuide title="Yuvarlanma Problemleri İçin Rehber">
        <Step number={1} title="Yuvarlanma mı, Sadece Dönme mi?">
          <ul>
            <li>Yuvarlanma: v = ωR şartı var</li>
            <li>Sadece dönme: Eksende sabit, ω var ama v=0</li>
          </ul>
        </Step>
        <Step number={2} title="Enerji Türlerini Belirle">
          <ul>
            <li>Potansiyel: mgh</li>
            <li>Öteleme kinetik: ½mv²</li>
            <li>Dönme kinetik: ½Iω²</li>
          </ul>
        </Step>
        <Step number={3} title="Enerji Korunumunu Yaz">
          <p>E_i = E_f (sürtünme yoksa veya statik sürtünme)</p>
          <p>veya E_i = E_f + E_kayıp (kinetik sürtünme)</p>
        </Step>
        <Step number={4} title="v = ωR Kullan">
          <p>½Iω² = ½I(v/R)² formuna dönüştür</p>
        </Step>
        <Step number={5} title="Cisim Türüne Göre I Yaz">
          <p>Disk, küre, halka - tablodan seç</p>
        </Step>
        <Step number={6} title="Çöz">
          <p>v veya h&apos;yi bul</p>
        </Step>
        <Step number={7} title="Kontrol Et">
          <ul>
            <li>Birim m/s veya J mi?</li>
            <li>Mantıklı mı? (kayma &gt; yuvarlanma hızı)</li>
          </ul>
        </Step>
      </StepGuide>

      <h2>Özet ve Formül Kartı</h2>

      <KeyConcepts title="Öğrendikleriniz">
        <KeyConcept term="Dönme KE">KE_rot = ½Iω²</KeyConcept>
        <KeyConcept term="Yuvarlanma">KE_total = ½mv² + ½Iω²</KeyConcept>
        <KeyConcept term="Şart">v = ωR (kayma yok)</KeyConcept>
        <KeyConcept term="Eğik düzlem">v = √{'{2gh/(1+β)}'}, β = I/(mR²)</KeyConcept>
        <KeyConcept term="Sıralama">Küre &gt; Silindir &gt; Halka (yuvarlanma hızı)</KeyConcept>
        <KeyConcept term="Enerji">Statik sürtünme enerji kaybettirmez!</KeyConcept>
      </KeyConcepts>

      <CodeBlock language="latex" filename="Dönme Kinetik Enerjisi - Hızlı Referans">
{`DÖNME KİNETİK ENERJİSİ:
KE_rot = (1/2)Iω²

YUVARLANMA:
Toplam: KE_total = (1/2)mv² + (1/2)Iω²
Şart: v = ωR
Basitleştirme: KE = (1/2)mv²(1 + β)
β = I/(mR²)

EĞİK DÜZLEM (h yükseklikten):
mgh = (1/2)mv² + (1/2)Iω²

Hız çözümü:
v = √[2gh / (1 + β)]

CİSİM TÜRÜ - β - HIZ:
Küre (dolu): β=2/5, v=√(10gh/7) ≈1.20√(gh)
Silindir: β=1/2, v=√(4gh/3) ≈1.15√(gh)
Halka: β=1, v=√(gh) =1.00√(gh)
Kayma (ref): β=0, v=√(2gh) ≈1.41√(gh)

ENERJİ DAĞILIMI:
Öteleme%: 100%/(1+β)
Dönme%: β/(1+β)

Disk (β=1/2): 66.7% öteleme, 33.3% dönme
Halka (β=1): 50% öteleme, 50% dönme
Küre (β=2/5): 71.4% öteleme, 28.6% dönme

İŞ-ENERJİ:
W_net = ΔKE_total
W = ΔKE_trans + ΔKE_rot

KUVVET-TORK İLİŞKİSİ:
F = ma (öteleme)
τ = Iα (dönme)

Yuvarlanma için:
a = αR (ivmeler bağlı)
f_s ≤ μ_s N (statik sürtünme)`}
      </CodeBlock>

      <Callout type="success" title="Dönme Kinetik Enerjisi Tamamlandı!">
        <p>Yuvarlanma hareketini başarıyla öğrendiniz! Artık eğik düzlemde hangi cismin daha hızlı ineceğini, enerjinin nasıl dağıldığını ve yuvarlanma şartını biliyorsunuz. Bir sonraki sayfada <strong>Formül Özeti</strong> ile tüm çembersel hareket konusunu tek sayfada toparlayacağız - master cheat sheet!</p>
      </Callout>

      <p><strong>Sonraki Sayfa:</strong> Formül Özeti (TÜM formüller, stratejiler, cheat sheet) →</p>
    </article>
  );
}
// AI:SAFE-EDIT END
