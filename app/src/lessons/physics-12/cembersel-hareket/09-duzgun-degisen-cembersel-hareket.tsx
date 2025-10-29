import type { LessonMeta } from '@/types/lesson';
import {
  Callout,
  CodeBlock,
  KeyConcepts,
  KeyConcept,
  StepGuide,
  Step,
  ComparisonTable
} from '@/components/lesson/content';

// AI:PROTECTED - Do not modify
export const meta: LessonMeta = {
  slug: 'duzgun-degisen-cembersel-hareket',
  title: 'Düzgün Değişen Çembersel Hareket',
  order: 9,
  section: 'physics-12',
  description: 'Düzgün değişen çembersel hareket, açısal ivme, teğetsel ve merkezcil ivme bileşenleri',
  estimatedMinutes: 13,
  objectives: [
    'Düzgün değişen çembersel hareket kavramını anlamak',
    'Teğetsel ve merkezcil ivmeyi ayırt etmek',
    'Net ivme hesaplamasını öğrenmek',
    'Problem çözme becerisi kazanmak'
  ]
};

// AI:SAFE-EDIT START - Lesson content
export default function DuzgunDegisenCemberselHareketLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Bir araba motorunun devri yavaş yavaş artar, bir bisiklet tekerleği yavaşlar ve durur, bir CD player başlangıçta hızlanır... Bunların hepsi <strong>düzgün değişen çembersel hareket</strong> örnekleridir. Gerçek hayatta çoğu dönme hareketi sabit hızla değil, değişen hızla olur.
      </p>

      <p>
        Önceki sayfada düzgün çembersel hareketi gördük - orada sadece merkezcil ivme vardı. Şimdi ise hem merkezcil hem de teğetsel ivmenin birlikte bulunduğu, daha karmaşık ama daha gerçekçi durumu inceleyeceğiz.
      </p>

      <Callout type="info" title="Düzgün Değişen Çembersel Hareket">
        <p>
          Düzgün değişen çembersel hareket, açısal ivmenin (α) sabit olduğu çembersel harekettir. Bu durumda açısal hız (ω) ve doğrusal hız (v) zamanla değişir. Cisimde hem teğetsel ivme (hız büyüklüğünü değiştiren) hem de merkezcil ivme (hız yönünü değiştiren) vardır.
        </p>
      </Callout>

      <h2>Tanım ve Temel Özellikler</h2>

      <p><strong>Matematiksel Tanım:</strong></p>
      <ul>
        <li><strong>Açısal ivme sabit:</strong> α = sabit (≠ 0)</li>
        <li><strong>Açısal hız değişir:</strong> ω = ω₀ + αt</li>
        <li><strong>Doğrusal hız büyüklüğü değişir:</strong> |v| = rω (değişir)</li>
        <li><strong>Teğetsel ivme var:</strong> aₜ = rα ≠ 0</li>
        <li><strong>Merkezcil ivme var ve değişir:</strong> aₘ = v²/r = rω² (değişir)</li>
        <li><strong>Net ivme:</strong> a_net = √(aₜ² + aₘ²)</li>
      </ul>

      <KeyConcepts title="Temel Kavramlar">
        <KeyConcept term="Düzgün Değişen Hareket">
          Açısal ivme (α) sabittir
        </KeyConcept>
        <KeyConcept term="İki İvme Bileşeni">
          Teğetsel (aₜ) + Merkezcil (aₘ)
        </KeyConcept>
        <KeyConcept term="Teğetsel İvme (aₜ)">
          Hızın büyüklüğünü değiştirir, yörüngeye teğet
        </KeyConcept>
        <KeyConcept term="Net İvme">
          İki ivme bileşeninin vektörel toplamı
        </KeyConcept>
        <KeyConcept term="Kinetik Enerji Değişir">
          Hız değiştiği için enerji de değişir
        </KeyConcept>
      </KeyConcepts>

      <CodeBlock language="latex" filename="Düzgün Değişen Çembersel Hareket Formülleri">
{`TEMEL ŞART:
α = sabit (açısal ivme sabit, sıfır değil)

AÇISAL KİNEMATİK (Batch 1'den hatırlayın):
ω = ω₀ + αt
θ = θ₀ + ω₀t + ½αt²
ω² = ω₀² + 2αθ

TEĞETSEL İVME:
aₜ = r × α        (yörüngeye teğet, hız yönünde)

MERKEZCİL İVME:
aₘ = v²/r = rω²   (merkeze doğru, değişir!)

NET İVME:
a_net = √(aₜ² + aₘ²)
tan(θ) = aₜ / aₘ  (ivme açısı)

TEĞETSEL KUVVET:
Fₜ = m × aₜ = m × r × α

MERKEZCİL KUVVET:
Fₘ = m × aₘ = m × v²/r

NET KUVVET:
F_net = √(Fₜ² + Fₘ²)`}
      </CodeBlock>

      <h2>Düzgün vs Düzgün Değişen: Detaylı Karşılaştırma</h2>

      <ComparisonTable
        title="Hareket Türleri Detaylı Karşılaştırma"
        rowLabels={['Açısal hız (ω)', 'Açısal ivme (α)', 'Doğrusal hız büyüklüğü', 'Teğetsel ivme (aₜ)', 'Merkezcil ivme (aₘ)', 'Net ivme yönü', 'Kinetik enerji', 'İş yapılır mı?', 'Hareket denklemi', 'Örnek']}
        columns={[
          {
            header: 'Düzgün Çembersel',
            rows: [
              'Sabit',
              'Sıfır',
              'Sabit (v = rω)',
              'Yok (0)',
              'Var, sabit',
              'Merkeze doğru',
              'Sabit',
              'Hayır (W = 0)',
              'Basit (trigonometri)',
              'Saat ibresi, CD (sabit hız)'
            ]
          },
          {
            header: 'Düzgün Değişen Çembersel',
            rows: [
              'Düzgün değişir (ω = ω₀ + αt)',
              'Sabit (≠ 0)',
              'Değişir (artar/azalır)',
              'Var (aₜ = rα)',
              'Var, değişir (ω değiştiği için)',
              'Merkez ile teğet arasında',
              'Değişir (artar/azalır)',
              'Evet (W ≠ 0)',
              'Kinematik denklemler gerekli',
              'Hızlanan araba, fren yapan tekerlek'
            ]
          }
        ]}
      />

      <Callout type="tip" title="Hızlı Tanıma">
        <p><strong>"Düzgün değişen" = "Hızlanan veya yavaşlayan"</strong></p>
        <ul>
          <li>Eğer problemde "hızlanıyor", "yavaşlıyor", "durdu", "başladı" gibi kelimeler varsa → Düzgün değişen hareket</li>
          <li>Eğer "sabit hız", "düzgün", "aynı hızda" varsa → Düzgün hareket</li>
        </ul>
      </Callout>

      <h2>Teğetsel ve Merkezcil İvmenin Birlikte Analizi</h2>

      <p>Düzgün değişen çembersel harekette cisim üzerinde iki farklı yönde ivme vardır. Bunları ayrı ayrı ve birlikte anlamak çok önemlidir.</p>

      <StepGuide title="İvme Bileşenlerini Bulma Adımları">
        <Step number={1} title="Teğetsel İvmeyi Bulun (aₜ)">
          <p>Teğetsel ivme açısal ivmeye bağlıdır: <strong>aₜ = rα</strong></p>
          <ul>
            <li><strong>Yön:</strong> Yörüngeye teğet (hız yönünde veya ters yönde)</li>
            <li>Hızlanıyorsa: aₜ hız yönünde (→)</li>
            <li>Yavaşlıyorsa: aₜ hızın ters yönünde (←)</li>
            <li><strong>Büyüklük:</strong> Yarıçap arttıkça artar</li>
          </ul>
        </Step>

        <Step number={2} title="Merkezcil İvmeyi Bulun (aₘ)">
          <p>Merkezcil ivme anlık hıza bağlıdır: <strong>aₘ = v²/r = rω²</strong></p>
          <ul>
            <li><strong>Yön:</strong> Her zaman merkeze doğru (⊙)</li>
            <li>Düzgün değişen harekette ω değiştiği için aₘ de değişir</li>
            <li>Zaman içinde artabilir veya azalabilir</li>
          </ul>
        </Step>

        <Step number={3} title="Net İvmeyi Hesaplayın">
          <ul>
            <li>İki ivme birbirine diktir (90° açı)</li>
            <li>Pisagor teoremi: <strong>a_net = √(aₜ² + aₘ²)</strong></li>
            <li>Açı: <strong>tan(φ) = aₜ/aₘ</strong> (teğet yönle yapılan açı)</li>
          </ul>
        </Step>

        <Step number={4} title="Net Kuvveti Bulun">
          <ul>
            <li>F_net = m × a_net</li>
            <li>Veya: F_net = √(Fₜ² + Fₘ²)</li>
          </ul>
        </Step>
      </StepGuide>

      <p><strong>Görsel Analiz:</strong></p>
      <pre><code>{`        aₜ (teğetsel)
         ↑
         |
         |
    -----o-----→ aₘ (merkezcil)

    a_net = √(aₜ² + aₘ²)

    Hızlanıyorsa: aₜ ve v aynı yönde
    Yavaşlıyorsa: aₜ ve v zıt yönde`}</code></pre>

      <Callout type="warning" title="Dikkat - Vektörel İşlem!">
        <p>
          aₜ ve aₘ'yi toplarken <strong>skaler toplama yapmayın!</strong> Yani a_net ≠ aₜ + aₘ
        </p>
        <p>
          İki ivme birbirine dik olduğu için <strong>vektörel toplama</strong> yapılır: a_net = √(aₜ² + aₘ²)
        </p>
        <p>Bu çok sık yapılan bir hatadır!</p>
      </Callout>

      <h2>Problem Örnekleri</h2>

      <h3>Örnek 1: Hızlanan Disk</h3>

      <p>Başlangıçta duran bir disk 2 rad/s² sabit açısal ivme ile hızlanıyor. Disk yarıçapı 0.5 m'dir. t = 3 s anında merkezden 0.4 m uzaklıktaki bir noktanın teğetsel ivmesi, merkezcil ivmesi ve net ivmesi nedir?</p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Verilen: ω₀ = 0, α = 2 rad/s², r = 0.4 m, t = 3 s<br />
        İstenen: aₜ = ?, aₘ = ?, a_net = ?
      </p>

      <p><strong>Teğetsel ivme:</strong></p>
      <p>aₜ = rα = 0.4 × 2 = <strong>0.8 m/s²</strong> (sabit, zamana bağlı değil!)</p>

      <p><strong>Açısal hız t = 3 s'de:</strong></p>
      <p>ω = ω₀ + αt = 0 + 2×3 = 6 rad/s</p>

      <p><strong>Merkezcil ivme t = 3 s'de:</strong></p>
      <p>aₘ = rω² = 0.4 × (6)² = 0.4 × 36 = <strong>14.4 m/s²</strong></p>

      <p><strong>Net ivme:</strong></p>
      <p>a_net = √(aₜ² + aₘ²) = √(0.8² + 14.4²) = √(0.64 + 207.36) = √208 = <strong>14.42 m/s²</strong></p>

      <p><strong>İvme açısı:</strong></p>
      <p>
        tan(φ) = aₜ/aₘ = 0.8/14.4 = 0.0556<br />
        φ = arctan(0.0556) ≈ <strong>3.2°</strong> (merkez yönüne göre)
      </p>

      <hr />

      <h3>Örnek 2: Yavaşlayan Çark</h3>

      <p>20 rad/s açısal hızla dönen bir çark -4 rad/s² açısal ivme ile yavaşlıyor (fren yapıyor). Yarıçapı 0.6 m olan çarkın kenarındaki bir noktanın t = 2 s anındaki ivmelerini bulun.</p>

      <p><strong>Çözüm:</strong></p>
      <p>Verilen: ω₀ = 20 rad/s, α = -4 rad/s² (eksi işareti yavaşlama), r = 0.6 m, t = 2 s</p>

      <p><strong>Teğetsel ivme:</strong></p>
      <p>
        aₜ = rα = 0.6 × (-4) = <strong>-2.4 m/s²</strong><br />
        (Eksi işareti: hızın ters yönünde, yavaşlatıyor)<br />
        Büyüklük: |aₜ| = 2.4 m/s²
      </p>

      <p><strong>t = 2 s'de açısal hız:</strong></p>
      <p>ω = ω₀ + αt = 20 + (-4)×2 = 20 - 8 = 12 rad/s</p>

      <p><strong>Merkezcil ivme:</strong></p>
      <p>aₘ = rω² = 0.6 × (12)² = 0.6 × 144 = <strong>86.4 m/s²</strong></p>

      <p><strong>Net ivme:</strong></p>
      <p>a_net = √(aₜ² + aₘ²) = √(2.4² + 86.4²) = √(5.76 + 7464.96) = √7470.72 = <strong>86.43 m/s²</strong></p>

      <p><strong>Yorum:</strong> Merkezcil ivme çok daha büyük (86.4 &gt;&gt; 2.4), bu yüzden net ivme neredeyse merkeze doğrudur.</p>

      <hr />

      <h3>Örnek 3: İvme Bileşenlerinin Karşılaştırması</h3>

      <p>Bir tekerlek 5 rad/s² açısal ivme ile hızlanıyor. Hangi yarıçapta teğetsel ivme ile merkezcil ivme eşit olur? (ω = 10 rad/s anında)</p>

      <p><strong>Çözüm:</strong></p>
      <p>İstenen: aₜ = aₘ olacak yarıçap</p>

      <p>
        aₜ = rα = r × 5<br />
        aₘ = rω² = r × (10)² = r × 100
      </p>

      <p>Eşitlik: aₜ = aₘ<br />
        rα = rω²<br />
        5 = 100 (Bu mümkün değil!)
      </p>

      <p><strong>Yeniden düşünelim:</strong></p>
      <p>
        aₜ = rα (r'ye bağlı, ω'ya bağlı değil)<br />
        aₘ = rω² (r ve ω'ya bağlı)
      </p>

      <p>Belirli bir ω için (10 rad/s):<br />
        rα = rω²<br />
        α = ω²<br />
        5 = 100 (Yine mümkün değil!)
      </p>

      <p><strong>Sonuç:</strong> Bu örnekte aₜ ve aₘ hiçbir zaman eşit olamaz çünkü α &lt; ω².</p>

      <p>Eşitlik için gerekli şart: α = ω² → 5 = ω² → ω = √5 ≈ 2.24 rad/s</p>

      <p><strong>Cevap:</strong> ω = 2.24 rad/s anında her yarıçapta aₜ = aₘ olur.</p>

      <Callout type="info" title="Genel Kural">
        <p>Teğetsel ve merkezcil ivmelerin eşit olması için: <strong>α = ω²</strong></p>
        <ul>
          <li>Düşük hızlarda (küçük ω): aₜ &gt; aₘ (teğetsel baskın)</li>
          <li>Yüksek hızlarda (büyük ω): aₘ &gt; aₜ (merkezcil baskın)</li>
        </ul>
      </Callout>

      <hr />

      <h3>Örnek 4: Kuvvet Bileşenleri</h3>

      <p>2 kg kütleli bir cisim 0.8 m yarıçaplı çemberde 3 rad/s² açısal ivme ile hızlanıyor. ω = 5 rad/s anında teğetsel kuvvet, merkezcil kuvvet ve net kuvveti hesaplayın.</p>

      <p><strong>Çözüm:</strong></p>
      <p>Verilen: m = 2 kg, r = 0.8 m, α = 3 rad/s², ω = 5 rad/s</p>

      <p><strong>Teğetsel ivme:</strong></p>
      <p>aₜ = rα = 0.8 × 3 = 2.4 m/s²</p>

      <p><strong>Teğetsel kuvvet:</strong></p>
      <p>Fₜ = maₜ = 2 × 2.4 = <strong>4.8 N</strong></p>

      <p><strong>Merkezcil ivme:</strong></p>
      <p>aₘ = rω² = 0.8 × (5)² = 0.8 × 25 = 20 m/s²</p>

      <p><strong>Merkezcil kuvvet:</strong></p>
      <p>Fₘ = maₘ = 2 × 20 = <strong>40 N</strong></p>

      <p><strong>Net kuvvet:</strong></p>
      <p>F_net = √(Fₜ² + Fₘ²) = √(4.8² + 40²) = √(23.04 + 1600) = √1623.04 = <strong>40.29 N</strong></p>

      <p><strong>Kuvvet açısı:</strong></p>
      <p>
        tan(θ) = Fₜ/Fₘ = 4.8/40 = 0.12<br />
        θ ≈ <strong>6.8°</strong> (merkez yönüne göre)
      </p>

      <hr />

      <h3>Örnek 5: Gerçek Hayat - Araba Hızlanması</h3>

      <p>Bir araba 50 m yarıçaplı dairesel bir yolda 20 m/s hızla gidiyor. Araba 2 m/s² teğetsel ivme ile hızlanıyor. Bu andaki merkezcil ivmesi ve net ivmesi nedir?</p>

      <p><strong>Çözüm:</strong></p>
      <p>Verilen: r = 50 m, v = 20 m/s, aₜ = 2 m/s²</p>

      <p><strong>Merkezcil ivme:</strong></p>
      <p>aₘ = v²/r = (20)²/50 = 400/50 = <strong>8 m/s²</strong></p>

      <p><strong>Net ivme:</strong></p>
      <p>a_net = √(aₜ² + aₘ²) = √(2² + 8²) = √(4 + 64) = √68 = <strong>8.25 m/s²</strong></p>

      <p><strong>Yorum:</strong> Araba hem hızlanıyor (teğetsel) hem de virajı dönüyor (merkezcil). Sürücü her iki ivmeyi de hisseder.</p>

      <hr />

      <h3>Örnek 6: Durma Problemi</h3>

      <p>15 rad/s açısal hızla dönen 0.4 m yarıçaplı bir tekerlek sabit açısal ivme ile yavaşlıyor ve 5 saniyede duruyor. Durma anındaki teğetsel ivmesi ve başlangıçtaki merkezcil ivmesi nedir?</p>

      <p><strong>Çözüm:</strong></p>
      <p>Verilen: ω₀ = 15 rad/s, ω = 0 (durdu), t = 5 s, r = 0.4 m</p>

      <p><strong>Açısal ivme:</strong></p>
      <p>
        ω = ω₀ + αt<br />
        0 = 15 + α×5<br />
        α = -15/5 = <strong>-3 rad/s²</strong> (yavaşlama)
      </p>

      <p><strong>Teğetsel ivme:</strong></p>
      <p>
        aₜ = rα = 0.4 × (-3) = <strong>-1.2 m/s²</strong><br />
        (Her anda aynı, durma anında da -1.2 m/s²)
      </p>

      <p><strong>Başlangıçtaki merkezcil ivme:</strong></p>
      <p>aₘ₀ = rω₀² = 0.4 × (15)² = 0.4 × 225 = <strong>90 m/s²</strong></p>

      <p><strong>Durma anındaki merkezcil ivme:</strong></p>
      <p>aₘ = rω² = 0.4 × 0² = <strong>0 m/s²</strong> (durduğu için sıfır!)</p>

      <p><strong>Önemli:</strong> Cisim durduktan sonra çembersel hareket biter, dolayısıyla merkezcil ivme de sıfır olur.</p>

      <hr />

      <h3>Örnek 7: Enerji Değişimi</h3>

      <p>1.5 kg kütleli bir cisim 0.6 m yarıçaplı çemberde 4 rad/s² açısal ivme ile 10 rad/s'den 16 rad/s'ye çıkıyor. Kinetik enerji değişimi nedir?</p>

      <p><strong>Çözüm:</strong></p>
      <p>Verilen: m = 1.5 kg, r = 0.6 m, ω₁ = 10 rad/s, ω₂ = 16 rad/s</p>

      <p><strong>Başlangıç hızı:</strong></p>
      <p>v₁ = rω₁ = 0.6 × 10 = 6 m/s</p>

      <p><strong>Son hız:</strong></p>
      <p>v₂ = rω₂ = 0.6 × 16 = 9.6 m/s</p>

      <p><strong>Başlangıç kinetik enerjisi:</strong></p>
      <p>Ek₁ = ½mv₁² = ½ × 1.5 × 6² = 0.75 × 36 = 27 J</p>

      <p><strong>Son kinetik enerji:</strong></p>
      <p>Ek₂ = ½mv₂² = ½ × 1.5 × (9.6)² = 0.75 × 92.16 = 69.12 J</p>

      <p><strong>Enerji değişimi:</strong></p>
      <p>ΔEk = Ek₂ - Ek₁ = 69.12 - 27 = <strong>42.12 J</strong></p>

      <p><strong>Yorum:</strong> Düzgün değişen çembersel harekette kinetik enerji değişir. Teğetsel kuvvet iş yapar ve enerji kazandırır veya kaybettirir.</p>

      <h2>Açısal Kinematik Denklemlerinin Kullanımı</h2>

      <p>Düzgün değişen çembersel harekette Batch 1'de öğrendiğiniz açısal kinematik denklemler çok kullanışlıdır:</p>

      <CodeBlock language="latex" filename="Kinematik Denklemler ve Uygulamalar">
{`Düzgün Değişen Harekette (α = sabit):

1) ω = ω₀ + αt
   → Belirli zamandaki açısal hızı bulmak için

2) θ = θ₀ + ω₀t + ½αt²
   → Belirli zamandaki açısal konumu bulmak için

3) ω² = ω₀² + 2αθ
   → Zaman bilinmediğinde hız bulmak için

Doğrusal karşılıkları:
v = v₀ + at       →  v = rω = r(ω₀ + αt)
s = v₀t + ½at²    →  s = rθ
v² = v₀² + 2as    →  v² = r²ω² = r²(ω₀² + 2αθ)

Teğetsel ivme:
aₜ = rα = sabit   (düzgün değişen harekette)`}
      </CodeBlock>

      <Callout type="tip" title="Problem Çözme Stratejisi">
        <ol>
          <li>Önce α'yı (açısal ivme) bulun veya verilenlerden hesaplayın</li>
          <li>Uygun kinematik denklemi seçin (3 denklemden biri)</li>
          <li>Açısal büyüklükleri bulun (ω, θ)</li>
          <li>Doğrusal büyüklüklere dönüştürün (v = rω, aₜ = rα)</li>
          <li>Merkezcil büyüklükleri hesaplayın (aₘ = rω²)</li>
          <li>Gerekirse net büyüklükleri bulun (a_net = √(aₜ² + aₘ²))</li>
        </ol>
      </Callout>

      <h2>Özet ve Karşılaştırma</h2>

      <KeyConcepts title="Öğrendikleriniz">
        <KeyConcept term="Düzgün değişen çembersel hareket">
          α = sabit ≠ 0, ω değişir
        </KeyConcept>
        <KeyConcept term="İki ivme">
          Teğetsel (aₜ = rα) + Merkezcil (aₘ = rω²)
        </KeyConcept>
        <KeyConcept term="Net ivme">
          a_net = √(aₜ² + aₘ²) (vektörel toplam)
        </KeyConcept>
        <KeyConcept term="Teğetsel ivme sabit">
          α sabit olduğu için aₜ de sabit
        </KeyConcept>
        <KeyConcept term="Merkezcil ivme değişir">
          ω değiştiği için aₘ de değişir
        </KeyConcept>
        <KeyConcept term="Enerji değişir">
          Kinetik enerji artar veya azalır
        </KeyConcept>
        <KeyConcept term="Kinematik denklemler">
          Doğrusal hareketteki gibi kullanılır
        </KeyConcept>
      </KeyConcepts>

      <Callout type="success" title="Tebrikler!">
        <p>
          Düzgün değişen çembersel hareketi başarıyla tamamladınız! Artık virajlardaki arabaların hareketini incelemeye hazırsınız - gerçek hayattan heyecan verici uygulamalar sizi bekliyor!
        </p>
      </Callout>

      <p><strong>Sonraki Sayfa:</strong> Virajlarda Hareket ve Eğim Açısı - Arabalar nasıl virajı döner?</p>
    </article>
  );
}
// AI:SAFE-EDIT END
