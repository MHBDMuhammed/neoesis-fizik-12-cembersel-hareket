import type { LessonMeta } from '@/types/lesson';
import { Callout, CodeBlock, KeyConcepts, KeyConcept, StepGuide, Step, ComparisonTable } from '@/components/lesson/content';

// AI:PROTECTED
export const meta: LessonMeta = {
  slug: 'acisal-momentum',
  title: 'Açısal Momentum - Dönme Hareketi Korunumu',
  order: 16,
  section: 'physics-12',
  description: 'Açısal momentum tanımı, korunum yasası ve gerçek hayat uygulamaları',
  estimatedMinutes: 12,
  objectives: [
    'Açısal momentum kavramını anlama ve L = Iω formülünü kullanma',
    'Açısal momentum korunumu yasasını uygulama',
    'Eylemsizlik momenti değişiminin açısal hız üzerindeki etkisini analiz etme',
    'Gerçek hayat örneklerini (buz pateni, jimnastik) açıklama'
  ]
};

// AI:SAFE-EDIT START
export default function AcisalMomentumLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Buz pateni yapan bir sporcu kollarını açtığında yavaş dönmeye başlar, kollarını kapatınca hızı artar. Bir jimnastikçi havada dönerken vücudunu topladıkça hızlanır. Dönen bir sandalyede otururken bacaklarınızı içeri çekince sandalye daha hızlı dönmeye başlar. Tüm bu olaylarda gözlemlediğiniz şey <strong>açısal momentumun korunumu</strong> yasasıdır.
      </p>

      <p>
        Açısal momentum, dönme hareketinin &quot;momentumu&quot;dur - tıpkı doğrusal momentumun (p = mv) öteleme hareketi için olduğu gibi. Açısal momentum korunumu, Newton&apos;un üçüncü yasasının dönen sistemler için karşılığıdır ve evrendeki en önemli korunum yasalarından biridir.
      </p>

      <p>
        Bu sayfada, açısal momentumun ne olduğunu, nasıl hesaplandığını, ne zaman korunduğunu ve günlük hayatta nasıl karşımıza çıktığını öğreneceğiz. Formül türetmeleri yapacak ve çeşitli problem türlerini çözeceğiz.
      </p>

      <Callout type="info" title="Açısal Momentum Nedir?">
        Açısal momentum (L), bir cismin dönme ekseni etrafındaki &quot;dönme miktarı&quot;dır. Hem cismin eylemsizlik momentine (I) hem de açısal hızına (ω) bağlıdır: L = Iω. Dış tork sıfırsa açısal momentum korunur. Bu yasa, atom fiziğinden galaksi dinamiğine kadar her ölçekte geçerlidir!
      </Callout>

      <h2>Açısal Momentum Tanımı</h2>

      <p>Açısal momentum, iki farklı şekilde tanımlanabilir:</p>

      <h3>1. Nokta Kütle İçin (Tek Parçacık):</h3>
      <p>Bir nokta kütlenin (m) belirli bir eksen etrafında dönerken taşıdığı açısal momentum:</p>

      <KeyConcepts title="Nokta Kütle Açısal Momentum">
        <KeyConcept term="Tanım">
          L = r × p = r × mv (vektörel çarpım)
        </KeyConcept>
        <KeyConcept term="Büyüklük">
          L = mvr sin(θ) (θ: r ile v arasındaki açı)
        </KeyConcept>
        <KeyConcept term="Dik durumda">
          L = mvr (çembersel harekette θ = 90°)
        </KeyConcept>
        <KeyConcept term="Birim">
          kg·m²/s veya J·s
        </KeyConcept>
        <KeyConcept term="Yön">
          Sağ el kuralı (parmaklar v yönünde, başparmak L yönünde)
        </KeyConcept>
      </KeyConcepts>

      <h3>2. Dönen Cisim İçin (Rijit Cisim):</h3>
      <p>Eylemsizlik momenti I olan bir cismin açısal hızı ω ise:</p>

      <KeyConcepts title="Rijit Cisim Açısal Momentum">
        <KeyConcept term="Tanım">
          L = Iω
        </KeyConcept>
        <KeyConcept term="I">
          Eylemsizlik momenti (kg·m²)
        </KeyConcept>
        <KeyConcept term="ω">
          Açısal hız (rad/s)
        </KeyConcept>
        <KeyConcept term="Analoji">
          p = mv gibi (momentum = kütle × hız)
        </KeyConcept>
        <KeyConcept term="Birim">
          kg·m²/s
        </KeyConcept>
      </KeyConcepts>

      <Callout type="tip" title="Doğrusal vs Açısal Analoji">
        <p><strong>Doğrusal Hareket:</strong></p>
        <ul>
          <li>Momentum: p = mv</li>
          <li>Kütle: m (eylemsizlik ölçüsü)</li>
          <li>Hız: v</li>
        </ul>
        <p><strong>Açısal Hareket:</strong></p>
        <ul>
          <li>Açısal Momentum: L = Iω</li>
          <li>Eylemsizlik momenti: I (dönme eylemsizliği)</li>
          <li>Açısal hız: ω</li>
        </ul>
        <p>Her doğrusal kavramın açısal karşılığı var!</p>
      </Callout>

      <h2>Açısal Momentum Formülü Türetmesi</h2>

      <h3>Nokta Kütle İçin:</h3>
      <p>Çember üzerinde dönen bir nokta kütle (m) düşünelim. Yarıçap r, teğetsel hız v.</p>

      <StepGuide title="L = mvr Türetmesi">
        <Step number={1} title="Doğrusal Momentum">
          <p>p = mv (teğetsel yönde)</p>
        </Step>

        <Step number={2} title="Vektörel Çarpım">
          <p>L = r × p (konum vektörü × momentum vektörü)</p>
        </Step>

        <Step number={3} title="Büyüklük Hesabı">
          <p>|L| = r × p × sin(θ)</p>
          <p>Çembersel harekette r ⊥ v (dik) → θ = 90° → sin(90°) = 1</p>
        </Step>

        <Step number={4} title="Final Formül">
          <p>L = mvr</p>
        </Step>
      </StepGuide>

      <h3>Rijit Cisim İçin:</h3>
      <p>Eylemsizlik momenti I = Σmᵢrᵢ² olan bir cisim ω açısal hızıyla dönüyor.</p>

      <StepGuide title="L = Iω Türetmesi">
        <Step number={1} title="Her Parçacık İçin">
          <p>Cismi küçük parçacıklara bölelim. Her biri mᵢ kütleli, rᵢ mesafede.</p>
        </Step>

        <Step number={2} title="Bir Parçacığın Açısal Momentumu">
          <p>Lᵢ = mᵢvᵢrᵢ</p>
        </Step>

        <Step number={3} title="v = ωr İlişkisi">
          <p>vᵢ = ωrᵢ → Lᵢ = mᵢ(ωrᵢ)rᵢ = mᵢrᵢ²ω</p>
        </Step>

        <Step number={4} title="Toplam Açısal Momentum">
          <p>L = ΣLᵢ = Σ(mᵢrᵢ²ω) = ω × Σ(mᵢrᵢ²)</p>
        </Step>

        <Step number={5} title="Eylemsizlik Momenti Tanımı">
          <p>I = Σ(mᵢrᵢ²) → <strong>L = Iω</strong></p>
        </Step>
      </StepGuide>

      <CodeBlock language="latex" filename="Açısal Momentum Formülleri">
{`AÇISAL MOMENTUM TANIMI:

Nokta Kütle:
L = mvr = r × p
L = mvr sin(θ)   [genel]
L = mvr          [çembersel, θ=90°]

Rijit Cisim:
L = Iω

İlişkiler:
I = Σmr²         [eylemsizlik momenti]
v = ωr           [teğetsel hız]
L = mvr = m(ωr)r = mr²ω = Iω  [nokta kütle özel durum]

Birim:
[L] = kg·m²/s = J·s (joule-saniye)

Yön:
Sağ el kuralı: Parmaklar dönüş yönünde, başparmak L yönünde`}
      </CodeBlock>

      <h2>Açısal Momentum Korunum Yasası</h2>

      <p>Açısal momentum korunumu, fiziğin en güçlü ve evrensel yasalarından biridir.</p>

      <KeyConcepts title="Açısal Momentum Korunumu">
        <KeyConcept term="Yasa">
          Dış tork (τ_dış) sıfırsa, sistemin toplam açısal momentumu sabittir
        </KeyConcept>
        <KeyConcept term="Matematiksel">
          τ_dış = 0 ⟹ L_i = L_f (korunur)
        </KeyConcept>
        <KeyConcept term="Formül">
          I₁ω₁ = I₂ω₂ (eylemsizlik momenti değişirse açısal hız değişir)
        </KeyConcept>
        <KeyConcept term="Koşul">
          İzole sistem (dış tork yok)
        </KeyConcept>
        <KeyConcept term="Analoji">
          Momentum korunumu (F_dış = 0 ⟹ p_i = p_f)
        </KeyConcept>
      </KeyConcepts>

      <Callout type="warning" title="Önemli Fark: Momentum vs Açısal Momentum">
        <p><strong>Doğrusal Momentum Korunumu:</strong></p>
        <p>Dış kuvvet sıfırsa: F_dış = 0 → p = sabit</p>

        <p><strong>Açısal Momentum Korunumu:</strong></p>
        <p>Dış tork sıfırsa: τ_dış = 0 → L = sabit</p>

        <p><strong>Kritik:</strong> Kuvvet olsa bile tork sıfır olabilir! (Kuvvet merkeze doğruysa τ = r×F = 0)</p>
      </Callout>

      <h3>Açısal Momentum Korunumunun Sonuçları</h3>

      <p><strong>I azalırsa → ω artar</strong> (hız artar)</p>
      <p><strong>I artarsa → ω azalır</strong> (hız azalır)</p>

      <p><strong>Örnek Durumlar:</strong></p>
      <ol>
        <li><strong>Buz Patencisi:</strong> Kollar kapalı → I küçük → ω büyük (hızlı dönüş)</li>
        <li><strong>Dalışçı:</strong> Vücut toplu → I küçük → ω büyük (hızlı takla)</li>
        <li><strong>Gezegen:</strong> Güneşe yakın → r küçük → I küçük → ω büyük (hızlı hareket)</li>
      </ol>

      <ComparisonTable
        title="Eylemsizlik Momenti vs Açısal Hız"
        rowLabels={['Kollar açık', 'Kollar kapalı', 'Vücut açık', 'Vücut toplu', 'Gezegen (uzak)', 'Gezegen (yakın)']}
        columns={[
          {
            header: 'Eylemsizlik Momenti (I)',
            rows: ['Büyük', 'Küçük', 'Büyük', 'Küçük', 'Büyük', 'Küçük']
          },
          {
            header: 'Açısal Hız (ω)',
            rows: ['Küçük', 'Büyük', 'Küçük', 'Büyük', 'Küçük', 'Büyük']
          },
          {
            header: 'Açıklama',
            rows: [
              'Kütle uzakta, yavaş dönüş',
              'Kütle yakında, hızlı dönüş',
              'Yavaş takla',
              'Hızlı takla',
              'Yavaş yörünge hareketi',
              'Hızlı yörünge hareketi'
            ]
          }
        ]}
      />

      <h2>Gerçek Hayattan Örnekler</h2>

      <h3>1. Buz Pateni - Döngü (Spin)</h3>

      <p>Bir buz patencisi dönerken kollarını açıp kapatarak hızını kontrol eder.</p>

      <p><strong>Fiziksel Analiz:</strong></p>

      <p>Başlangıç (kollar açık):</p>
      <ul>
        <li>I₁ = büyük (kütlenin büyük kısmı uzakta)</li>
        <li>ω₁ = küçük (yavaş dönüş)</li>
        <li>L₁ = I₁ω₁</li>
      </ul>

      <p>Bitiş (kollar kapalı):</p>
      <ul>
        <li>I₂ = küçük (kütlenin tamamı merkeze yakın)</li>
        <li>ω₂ = büyük (hızlı dönüş)</li>
        <li>L₂ = I₂ω₂</li>
      </ul>

      <p><strong>Korunum:</strong> L₁ = L₂ → I₁ω₁ = I₂ω₂</p>

      <p><strong>Sonuç:</strong> I₂ &lt; I₁ ise ω₂ &gt; ω₁ (hız artar)</p>

      <p><strong>Tipik Değerler:</strong></p>
      <ul>
        <li>Kollar açık: I₁ ≈ 5 kg·m², ω₁ = 2 rad/s → L = 10 kg·m²/s</li>
        <li>Kollar kapalı: I₂ ≈ 1 kg·m², ω₂ = ? → 1 × ω₂ = 10 → ω₂ = 10 rad/s (5 kat hızlandı!)</li>
      </ul>

      <h3>2. Dönen Sandalye Deneyi</h3>

      <p>Döner sandalyede otururken bir ağırlık tutup kollarınızı açıp kapatın.</p>

      <p><strong>Deney:</strong></p>
      <ol>
        <li>Sandalyeye oturun, her iki elde 2 kg ağırlık tutun</li>
        <li>Kollarınızı uzatın (r ≈ 0.7 m)</li>
        <li>Birisi sizi döndürsün (ω₁ ≈ 1 rad/s)</li>
        <li>Kollarınızı içeri çekin (r ≈ 0.2 m)</li>
        <li>Hızınız artar! (ω₂ ≈ 3-5 rad/s)</li>
      </ol>

      <p><strong>Neden?</strong> I₁ω₁ = I₂ω₂, I azaldı → ω arttı</p>

      <Callout type="success" title="Kendiniz Deneyin!">
        <p>Döner sandalye bulamazsanız:</p>
        <ul>
          <li>Yerde oturup ayaklarınızı kaldırın</li>
          <li>Kollarınızı açın, birisi sizi döndürsün</li>
          <li>Kollarınızı kapatın → Hızlanırsınız!</li>
          <li>Fizik kanunlarını kendi vücudunuzla hissedin!</li>
        </ul>
      </Callout>

      <h3>3. Gezegen Hareketi - Kepler&apos;in İkinci Yasası</h3>

      <p>Gezegenler Güneş etrafında eliptik yörüngede döner. Güneşe yakınken hızlanır, uzakken yavaşlar.</p>

      <p><strong>Fiziksel Açıklama:</strong></p>

      <p><strong>Güneşe yakın (perihelion):</strong></p>
      <p>r küçük → I = mr² küçük → ω büyük → v = ωr büyük</p>

      <p><strong>Güneşten uzak (aphelion):</strong></p>
      <p>r büyük → I = mr² büyük → ω küçük → v = ωr küçük</p>

      <p><strong>Kepler&apos;in 2. Yasası:</strong> Gezegen Güneş&apos;e bakan açısal momentum korunur → Alan hızı sabittir (eşit sürelerde eşit alan tarar).</p>

      <h2>Problem Örnekleri</h2>

      <h3>Örnek 1: Buz Patencisi - Temel Hesaplama</h3>

      <p>Bir buz patencisi kolları açıkken I₁ = 4.5 kg·m², ω₁ = 3 rad/s hızla dönüyor. Kollarını kapatınca I₂ = 1.2 kg·m² oluyor. Yeni açısal hızı kaçtır?</p>

      <p><strong>Çözüm:</strong></p>
      <p>Dış tork yok (buz sürtünmesiz) → Açısal momentum korunur</p>

      <CodeBlock language="latex">
{`L₁ = L₂
I₁ω₁ = I₂ω₂

ω₂ = (I₁/I₂) × ω₁
ω₂ = (4.5/1.2) × 3
ω₂ = 3.75 × 3
ω₂ = 11.25 rad/s`}
      </CodeBlock>

      <p><strong>Yorum:</strong> Eylemsizlik momenti 3.75 kat azaldı, açısal hız 3.75 kat arttı!</p>

      <Callout type="warning" title="Kritik Nokta: L Korunur, E Korunmaz!">
        <p>Açısal momentum korunduğunda (τ_dış = 0) enerji korunmak zorunda değildir!</p>
        <ul>
          <li>İç kuvvetler iş yapabilir (kas kuvveti, ip çekme, vb.)</li>
          <li>Bu iş kinetik enerjiyi değiştirir</li>
          <li>Ama açısal momentum korunur (tork sıfır ise)</li>
        </ul>
        <p><strong>Analoji:</strong> Döner sandalyede kollarınızı çekerken kas iş yapar, enerji artar, ama L korunur!</p>
      </Callout>

      <h2>Problem Çözme Stratejileri</h2>

      <StepGuide title="Açısal Momentum Problemleri İçin Adımlar">
        <Step number={1} title="Sistem Tanımlama">
          <ul>
            <li>Hangi objeler dönüyor?</li>
            <li>Hangi eksen etrafında dönme var?</li>
            <li>İzole sistem mi? (Dış tork var mı?)</li>
          </ul>
        </Step>

        <Step number={2} title="Dış Tork Kontrolü">
          <ul>
            <li>Dış tork sıfır mı? → τ_dış = ΣrF sin(θ)</li>
            <li>Kuvvetler merkeze doğru mu? → τ = 0</li>
            <li>Sürtünme var mı? (Varsa τ ≠ 0, L korunmaz)</li>
          </ul>
        </Step>

        <Step number={3} title="Eylemsizlik Momentleri Hesapla">
          <ul>
            <li>Başlangıç: I₁ = ?</li>
            <li>Bitiş: I₂ = ?</li>
            <li>Formüller: I = mr² (nokta), I = Σmr² (sistem)</li>
          </ul>
        </Step>

        <Step number={4} title="Açısal Momentum Korunumu Uygula">
          <ul>
            <li>L₁ = L₂</li>
            <li>I₁ω₁ = I₂ω₂</li>
            <li>veya m₁v₁r₁ = m₂v₂r₂</li>
          </ul>
        </Step>

        <Step number={5} title="İstenen Değeri Bul">
          <ul>
            <li>ω₂ = (I₁/I₂)ω₁</li>
            <li>v₂ = v₁(r₁/r₂)</li>
            <li>T₂ = T₁(I₂/I₁)</li>
          </ul>
        </Step>

        <Step number={6} title="Enerji Kontrolü (Gerekirse)">
          <ul>
            <li>KE = ½Iω² (dönme)</li>
            <li>ΔKE = KE₂ - KE₁</li>
            <li>İş yapıldı mı? W = ΔKE</li>
          </ul>
        </Step>
      </StepGuide>

      <h2>Özet ve Formül Kartı</h2>

      <KeyConcepts title="Öğrendikleriniz">
        <KeyConcept term="Açısal momentum">
          L = Iω (rijit cisim), L = mvr (nokta kütle)
        </KeyConcept>
        <KeyConcept term="Korunum yasası">
          τ_dış = 0 → L_i = L_f
        </KeyConcept>
        <KeyConcept term="Sonuç">
          I azalırsa ω artar, I artarsa ω azalır
        </KeyConcept>
        <KeyConcept term="Gerçek hayat">
          Buz pateni, jimnastik, gezegen hareketi
        </KeyConcept>
        <KeyConcept term="Önemli">
          L korunur, ama E korunmayabilir (iş yapılırsa)
        </KeyConcept>
        <KeyConcept term="Uygulama">
          Dönen sistemlerde hız kontrolü
        </KeyConcept>
      </KeyConcepts>

      <CodeBlock language="latex" filename="Açısal Momentum Formülleri - Hızlı Referans">
{`AÇISAL MOMENTUM:

Tanım:
L = Iω              [rijit cisim]
L = mvr             [nokta kütle, çembersel]
L = r × p           [vektörel form]

Korunum Yasası:
τ_dış = 0  →  L_i = L_f

I₁ω₁ = I₂ω₂         [eylemsizlik değişimi]
m₁v₁r₁ = m₂v₂r₂     [nokta kütle]

Eylemsizlik Momenti:
I = mr²             [nokta kütle]
I = Σmᵢrᵢ²          [sistem]

İlişkiler:
v = ωr              [teğetsel hız]
T = 2π/ω            [periyot]
KE_rot = ½Iω²       [dönme kinetik enerjisi]

Sonuç:
I ↓ → ω ↑           [eylemsizlik azalırsa hız artar]
I ↑ → ω ↓           [eylemsizlik artarsa hız azalır]

Enerji Değişimi:
ΔKE = ½I₂ω₂² - ½I₁ω₁²
W = ΔKE             [iş-enerji teoremi]

Birim:
[L] = kg·m²/s = J·s
[I] = kg·m²
[ω] = rad/s`}
      </CodeBlock>

      <Callout type="success" title="Açısal Momentum Tamamlandı!">
        <p>Dönme hareketinin momentumunu öğrendiniz! Artık buz patencilerin neden hızlandığını, jimnastikçilerin havada nasıl takla attığını ve gezegenlerin neden Güneşe yakınken hızlandığını biliyorsunuz. Bir sonraki sayfada <strong>Tork ve Dönme</strong> ilişkisini inceleyeceğiz - açısal momentumun nasıl değiştiğini öğreneceğiz!</p>
      </Callout>

      <p><strong>Sonraki Sayfa:</strong> Tork ve Dönme (τ = Iα) →</p>

      <hr />

      <p><strong>📌 Özet:</strong></p>
      <ul>
        <li>Açısal momentum: L = Iω (dönme &quot;momentumu&quot;)</li>
        <li>Korunum yasası: Dış tork sıfırsa L sabittir</li>
        <li>Sonuç: I azalırsa ω artar (buz pateni etkisi)</li>
        <li>Enerji korunmayabilir, ama L korunur (tork sıfırsa)</li>
        <li>Gerçek hayat: Buz pateni, jimnastik, gezegen, kedi düşüşü</li>
      </ul>
    </article>
  );
}
// AI:SAFE-EDIT END
