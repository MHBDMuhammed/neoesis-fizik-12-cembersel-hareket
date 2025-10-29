import type { LessonMeta } from '@/types/lesson';
import {
  Callout,
  CodeBlock,
  KeyConcepts,
  KeyConcept,
  StepGuide,
  Step,
  ComparisonTable,
} from '@/components/lesson/content';

// AI:PROTECTED - Do not modify
export const meta: LessonMeta = {
  slug: 'acisal-ivme',
  title: 'Açısal İvme (α - Alpha)',
  order: 4,
  section: 'physics-12',
  description: 'Açısal ivmenin tanımı, teğetsel ivme ile ilişkisi, hızlanan ve yavaşlayan çembersel hareket',
  estimatedMinutes: 10,
  objectives: [
    'Açısal ivme kavramını tanımlamak',
    'Pozitif ve negatif açısal ivme arasındaki farkı anlamak',
    'Teğetsel ivme ile açısal ivme arasındaki ilişkiyi öğrenmek',
    'Merkezcil ivme ile açısal ivme arasındaki farkı kavramak',
    'Sabit açısal ivmeli hareket formüllerini kullanabilmek',
  ],
};

// AI:SAFE-EDIT START - Lesson content
export default function AcisalIvmeLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Doğrusal harekette <strong>ivme</strong>, hızın zamana göre değişim oranıydı. Çembersel harekette ise <strong>açısal ivme</strong>, açısal hızın zamana göre değişim oranıdır. Açısal ivme, bir cismin dönüş hızının ne kadar hızlı değiştiğini gösterir.
      </p>

      <p>
        Bir vantilatör açıldığında yavaştan hızlıya doğru hızlanır. Bir araba virajdan çıkarken lastiklerinin dönüşü yavaşlar. Çamaşır makinesi durmaya başladığında tamburun açısal hızı azalır. Tüm bu durumlarda <strong>açısal ivme</strong> vardır.
      </p>

      <p>
        Bu sayfada, açısal ivmeyi detaylıca inceleyecek, teğetsel ivme ile ilişkisini öğrenecek ve farklı problem türlerini çözeceğiz.
      </p>

      <Callout type="info" title="Bu Sayfada Öğrenecekleriniz">
        <ul>
          <li>Açısal ivme nedir ve nasıl hesaplanır?</li>
          <li>Pozitif ivme (hızlanma) vs negatif ivme (yavaşlama)</li>
          <li>Teğetsel ivme (aₜ) ile açısal ivme (α) arasındaki ilişki: aₜ = rα</li>
          <li>Merkezcil ivme (aₘ) ile açısal ivme (α) farkı</li>
          <li>Hızlanan ve yavaşlayan çembersel hareket problemleri</li>
        </ul>
      </Callout>

      <h2>Açısal İvmenin Tanımı</h2>

      <p>
        <strong>Açısal ivme (α)</strong>, açısal hızın zamana göre değişim oranıdır. Yunanca alpha (α) harfi ile gösterilir.
      </p>

      <CodeBlock language="latex" filename="Açısal İvme Tanımı">
{`α = Δω / Δt

α: Açısal ivme (rad/s²)
Δω: Açısal hız değişimi (rad/s)
Δt: Geçen zaman (s)`}
      </CodeBlock>

      <KeyConcepts title="Açısal İvme Temelleri">
        <KeyConcept term="Sembol">
          α (Yunanca alpha)
        </KeyConcept>
        <KeyConcept term="SI Birimi">
          rad/s² (radyan/saniye kare)
        </KeyConcept>
        <KeyConcept term="Vektörel Büyüklük">
          Yönü vardır (+ veya −)
        </KeyConcept>
        <KeyConcept term="Fiziksel Anlamı">
          Dönüş hızının ne kadar hızlı değiştiği
        </KeyConcept>
        <KeyConcept term="Sabit Açısal Hız">
          Eğer ω sabitse, α = 0
        </KeyConcept>
      </KeyConcepts>

      <h3>Ortalama ve Anlık Açısal İvme</h3>

      <p>Doğrusal ivmeye benzer şekilde:</p>

      <p><strong>1. Ortalama Açısal İvme (αₒᵣₜ):</strong></p>

      <CodeBlock language="latex" filename="Ortalama Açısal İvme">
{`αₒᵣₜ = Δω / Δt = (ω₂ - ω₁) / (t₂ - t₁)`}
      </CodeBlock>

      <p><strong>2. Anlık Açısal İvme (α):</strong></p>

      <CodeBlock language="latex" filename="Anlık Açısal İvme (Calculus)">
{`α = dω / dt = d²θ / dt²`}
      </CodeBlock>

      <p>Bu derste çoğunlukla <strong>sabit açısal ivmeli</strong> hareketler ele alacağız, bu durumda ortalama ve anlık açısal ivme eşittir.</p>

      <h2>Pozitif ve Negatif Açısal İvme</h2>

      <p>Açısal ivmenin işareti, dönüş hızının nasıl değiştiğini gösterir:</p>

      <ComparisonTable
        title="Açısal İvme İşaretleri"
        rowLabels={['Hızlanma (saat yönü tersi)', 'Yavaşlama (saat yönü tersi)', 'Hızlanma (saat yönü)', 'Yavaşlama (saat yönü)', 'Sabit Hız']}
        columns={[
          {
            header: 'ω İşareti',
            rows: ['+', '+', '−', '−', '+/−'],
          },
          {
            header: 'α İşareti',
            rows: ['+', '−', '−', '+', '0'],
          },
          {
            header: 'Açıklama',
            rows: [
              'Pozitif yönde hızlanıyor',
              'Pozitif yönde yavaşlıyor',
              'Negatif yönde hızlanıyor',
              'Negatif yönde yavaşlıyor',
              'Hız değişmiyor',
            ],
          },
        ]}
      />

      <Callout type="tip" title="İşaret Kuralı">
        <ul>
          <li><strong>ω ve α aynı işaretliyse:</strong> Cisim hızlanıyor</li>
          <li><strong>ω ve α zıt işaretliyse:</strong> Cisim yavaşlıyor</li>
          <li><strong>α = 0:</strong> Sabit açısal hızlı hareket (düzgün çembersel hareket)</li>
        </ul>
      </Callout>

      <p><strong>Günlük Örnekler:</strong></p>

      <p><strong>Pozitif Açısal İvme (+α):</strong></p>
      <ul>
        <li>Vantilatör açıldığında başlangıç hızlanması</li>
        <li>Motorlu bir çarkın start alması</li>
        <li>Hız kazanan bir çark</li>
      </ul>

      <p><strong>Negatif Açısal İvme (−α):</strong></p>
      <ul>
        <li>Vantilatör kapatıldığında yavaşlama</li>
        <li>Frenlenen bir tekerlek</li>
        <li>Durmakta olan bir çamaşır makinesi tamburunun yavaşlaması</li>
      </ul>

      <h2>Teğetsel İvme ile Açısal İvme İlişkisi</h2>

      <p>Çembersel hareket yapan bir cismin iki türlü ivmesi olabilir:</p>

      <ol>
        <li><strong>Merkezcil İvme (aₘ):</strong> Her zaman vardır, merkeze doğrudur, yön değişiminden kaynaklanır</li>
        <li><strong>Teğetsel İvme (aₜ):</strong> Sadece hız büyüklüğü değişiyorsa vardır, hareket yönünde/tersindedir</li>
      </ol>

      <p><strong>Teğetsel ivme</strong>, doğrusal hızın zamana göre değişim oranıdır ve açısal ivme ile şu şekilde ilişkilidir:</p>

      <CodeBlock language="latex" filename="Teğetsel İvme - Açısal İvme İlişkisi" highlightLines={[1]}>
{`aₜ = rα

aₜ: Teğetsel ivme (m/s²)
r: Yarıçap (m)
α: Açısal ivme (rad/s²)`}
      </CodeBlock>

      <h3>Formül Türetmesi</h3>

      <StepGuide title="aₜ = rα Formülünün Türetilmesi">
        <Step number={1} title="Doğrusal ve Açısal Hız İlişkisini Hatırlayın">
          <p>v = rω</p>
        </Step>

        <Step number={2} title="Her İki Tarafın Zamana Göre Türevini Alın">
          <p>dv/dt = r × (dω/dt)</p>
        </Step>

        <Step number={3} title="Tanımları Uygulayın">
          <ul>
            <li>Sol taraf: dv/dt = aₜ (teğetsel ivme)</li>
            <li>Sağ taraf: dω/dt = α (açısal ivme)</li>
          </ul>
        </Step>

        <Step number={4} title="Sonuç">
          <p>aₜ = rα ✓</p>
        </Step>
      </StepGuide>

      <Callout type="warning" title="ÖNEMLİ: Teğetsel İvme ≠ Merkezcil İvme">
        <ul>
          <li><strong>Teğetsel İvme (aₜ):</strong> Hız büyüklüğünün değişiminden kaynaklanır, hareket yönündedir</li>
          <li><strong>Merkezcil İvme (aₘ):</strong> Yön değişiminden kaynaklanır, her zaman merkeze doğrudur</li>
          <li><strong>Toplam İvme:</strong> Bu ikisinin vektörel toplamıdır</li>
        </ul>
        <p><strong>Dikkat:</strong> α (alfa) açısal ivme, aₘ merkezcil ivme DEĞİLDİR!</p>
      </Callout>

      <h2>Problem Örnekleri - Açısal İvme</h2>

      <h3>ÖRNEK 1: Basit Açısal İvme Hesabı</h3>

      <p><strong>Soru:</strong> Bir çark 2 saniyede açısal hızını 5 rad/s'den 15 rad/s'ye çıkarıyor. Açısal ivmesi nedir?</p>

      <StepGuide title="Basit Açısal İvme Problemi">
        <Step number={1} title="Verilenleri Yazın">
          <ul>
            <li>ω₁ = 5 rad/s (başlangıç açısal hızı)</li>
            <li>ω₂ = 15 rad/s (son açısal hızı)</li>
            <li>Δt = 2 s</li>
            <li>İstenen: α = ?</li>
          </ul>
        </Step>

        <Step number={2} title="Formülü Yazın">
          <p>α = Δω / Δt = (ω₂ - ω₁) / Δt</p>
        </Step>

        <Step number={3} title="Hesaplayın">
          <p>α = (15 - 5) rad/s / 2 s = 10 rad/s / 2 s = 5 rad/s²</p>
        </Step>

        <Step number={4} title="Yorumlayın">
          <p>Pozitif değer → Cisim hızlanıyor.</p>
        </Step>
      </StepGuide>

      <p><strong>Cevap:</strong> α = 5 rad/s² (pozitif, hızlanma)</p>

      <hr />

      <h3>ÖRNEK 2: Teğetsel İvme Hesabı</h3>

      <p><strong>Soru:</strong> Yarıçapı 0.4 m olan bir disk, 3 rad/s² açısal ivme ile hızlanıyor. Diskin kenarındaki bir noktanın teğetsel ivmesi nedir?</p>

      <p><strong>Çözüm:</strong></p>

      <p>Verilen:</p>
      <ul>
        <li>r = 0.4 m</li>
        <li>α = 3 rad/s²</li>
        <li>İstenen: aₜ = ?</li>
      </ul>

      <p>Formül: aₜ = rα</p>

      <p>aₜ = 0.4 m × 3 rad/s² = 1.2 m/s²</p>

      <p><strong>Cevap:</strong> Teğetsel ivme 1.2 m/s²'dir. Bu ivme, hareket yönünde (teğet doğrultusunda) olup, diskin kenarındaki noktanın doğrusal hızını artırır.</p>

      <hr />

      <h3>ÖRNEK 3: Hızlanan Disk Problemi</h3>

      <p><strong>Soru:</strong></p>
      <p>Durgun haldeki bir disk, 2 rad/s² sabit açısal ivme ile hızlanıyor.</p>
      <p>a) 5 saniye sonra açısal hızı kaç rad/s olur?</p>
      <p>b) Bu sürede kaç radyan döner?</p>

      <p><strong>Çözüm:</strong></p>

      <p>Verilen:</p>
      <ul>
        <li>ω₀ = 0 (durgun halde başlıyor)</li>
        <li>α = 2 rad/s²</li>
        <li>t = 5 s</li>
      </ul>

      <p><strong>a) Son Açısal Hız:</strong></p>

      <p>Doğrusal hareketteki v = v₀ + at formülüne benzer:</p>

      <CodeBlock language="latex" filename="Açısal Hız Formülü (Sabit İvme)">
{`ω = ω₀ + αt`}
      </CodeBlock>

      <p>ω = 0 + 2 rad/s² × 5 s = 10 rad/s</p>

      <p><strong>b) Açısal Yer Değiştirme:</strong></p>

      <p>Doğrusal hareketteki x = x₀ + v₀t + ½at² formülüne benzer:</p>

      <CodeBlock language="latex" filename="Açısal Yer Değiştirme Formülü (Sabit İvme)">
{`θ = θ₀ + ω₀t + ½αt²`}
      </CodeBlock>

      <p>θ = 0 + 0 + ½ × 2 rad/s² × (5 s)² = 1 × 25 = 25 rad</p>

      <p><strong>Cevaplar:</strong></p>
      <p>a) ω = 10 rad/s</p>
      <p>b) θ = 25 rad (yaklaşık 4 tur)</p>

      <Callout type="tip" title="Sabit İvmeli Hareket Formülleri">
        <p>Doğrusal hareketteki kinematik denklemlerin <strong>tam karşılıkları</strong> çembersel harekette de vardır:</p>
        <p><strong>Doğrusal</strong> → <strong>Çembersel</strong></p>
        <ul>
          <li>v = v₀ + at → ω = ω₀ + αt</li>
          <li>x = x₀ + v₀t + ½at² → θ = θ₀ + ω₀t + ½αt²</li>
          <li>v² = v₀² + 2aΔx → ω² = ω₀² + 2αΔθ</li>
        </ul>
      </Callout>

      <hr />

      <h3>ÖRNEK 4: Yavaşlayan Çark Problemi</h3>

      <p><strong>Soru:</strong></p>
      <p>30 rad/s açısal hızla dönen bir çark, fren yaparak 6 saniye içinde duruyor. Açısal ivmesi nedir?</p>

      <p><strong>Çözüm:</strong></p>

      <p>Verilen:</p>
      <ul>
        <li>ω₀ = 30 rad/s (başlangıç)</li>
        <li>ω = 0 (durdu)</li>
        <li>t = 6 s</li>
        <li>İstenen: α = ?</li>
      </ul>

      <p>Formül: ω = ω₀ + αt</p>

      <p>0 = 30 + α × 6</p>
      <p>α × 6 = −30</p>
      <p>α = −30 / 6 = −5 rad/s²</p>

      <p><strong>Yorum:</strong></p>
      <p>Negatif işaret, yavaşlama (frenleme) olduğunu gösterir. Başlangıçta pozitif yönde dönen çark, negatif ivme ile yavaşlayarak durdu.</p>

      <p><strong>Cevap:</strong> α = −5 rad/s² (yavaşlama)</p>

      <hr />

      <h3>ÖRNEK 5: Farklı Yarıçaplarda Teğetsel İvme</h3>

      <p><strong>Soru:</strong></p>
      <p>Yarıçapı 20 cm olan bir disk, 4 rad/s² açısal ivme ile hızlanıyor.</p>
      <p>a) Merkezden 10 cm uzaklıktaki bir noktanın teğetsel ivmesi nedir?</p>
      <p>b) Kenar noktasının (r = 20 cm) teğetsel ivmesi nedir?</p>
      <p>c) Bu iki noktanın açısal ivmeleri farklı mıdır?</p>

      <p><strong>Çözüm:</strong></p>

      <p>Verilen: α = 4 rad/s²</p>

      <p><strong>a) İç nokta (r = 10 cm = 0.1 m):</strong></p>
      <p>aₜ = rα = 0.1 m × 4 rad/s² = 0.4 m/s²</p>

      <p><strong>b) Kenar nokta (r = 20 cm = 0.2 m):</strong></p>
      <p>aₜ = rα = 0.2 m × 4 rad/s² = 0.8 m/s²</p>

      <p><strong>c) Açısal İvme:</strong></p>
      <p>Tüm disk bir bütün olarak döndüğü için, her noktasının açısal ivmesi <strong>aynıdır</strong>: α = 4 rad/s²</p>

      <p><strong>Yorum:</strong></p>
      <p>Aynı cismin farklı noktaları aynı açısal ivmeye sahiptir, ancak farklı teğetsel ivmelere sahiptir! Kenar noktası, iç noktadan 2 kat daha büyük teğetsel ivmeye sahiptir.</p>

      <p><strong>Cevaplar:</strong></p>
      <p>a) 0.4 m/s²</p>
      <p>b) 0.8 m/s²</p>
      <p>c) Hayır, açısal ivme tüm disk için aynıdır (4 rad/s²)</p>

      <h2>Sabit Açısal İvmeli Hareket Formülleri</h2>

      <p>Doğrusal hareketin kinematik denklemlerinin çembersel karşılıkları:</p>

      <KeyConcepts title="Açısal Kinematik Denklemleri (Sabit α)">
        <KeyConcept term="1. Denklem">
          ω = ω₀ + αt
        </KeyConcept>
        <KeyConcept term="2. Denklem">
          θ = θ₀ + ω₀t + ½αt²
        </KeyConcept>
        <KeyConcept term="3. Denklem">
          ω² = ω₀² + 2αΔθ
        </KeyConcept>
        <KeyConcept term="4. Denklem">
          θ = θ₀ + ½(ω₀ + ω)t (ortalama hız)
        </KeyConcept>
      </KeyConcepts>

      <ComparisonTable
        title="Doğrusal vs Açısal Kinematik"
        rowLabels={['Hız değişimi', 'Konum değişimi', 'Zamandan bağımsız', 'Ortalama hız']}
        columns={[
          {
            header: 'Doğrusal Hareket',
            rows: ['v = v₀ + at', 'x = x₀ + v₀t + ½at²', 'v² = v₀² + 2aΔx', 'x = x₀ + ½(v₀+v)t'],
          },
          {
            header: 'Çembersel Hareket',
            rows: ['ω = ω₀ + αt', 'θ = θ₀ + ω₀t + ½αt²', 'ω² = ω₀² + 2αΔθ', 'θ = θ₀ + ½(ω₀+ω)t'],
          },
        ]}
      />

      <Callout type="tip" title="Hangi Formülü Kullanmalı?">
        <p><strong>Eğer zaman (t) bilinmiyorsa veya sorulmuyorsa:</strong> 3. denklemi kullanın (ω² = ω₀² + 2αΔθ)</p>
        <p><strong>Eğer son hız (ω) bilinmiyorsa:</strong> 2. denklemi kullanın (θ = θ₀ + ω₀t + ½αt²)</p>
        <p><strong>Eğer ivme (α) bilinmiyorsa:</strong> 4. denklemi kullanın (ortalama hız)</p>
      </Callout>

      <h3>ÖRNEK 6: Karmaşık Problem - Kinematik Denklemler</h3>

      <p><strong>Soru:</strong></p>
      <p>Durgun haldeki bir çark, sabit açısal ivme ile hızlanarak 50 rad döndüğünde 20 rad/s hızına ulaşıyor.</p>
      <p>a) Açısal ivmesi nedir?</p>
      <p>b) Bu süre ne kadar sürmüştür?</p>
      <p>c) Yarıçapı 30 cm ise, kenar noktasının teğetsel ivmesi nedir?</p>

      <p><strong>Çözüm:</strong></p>

      <p><strong>a) Açısal İvme:</strong></p>

      <p>Verilen:</p>
      <ul>
        <li>ω₀ = 0 (durgun)</li>
        <li>ω = 20 rad/s</li>
        <li>Δθ = 50 rad</li>
      </ul>

      <p>Zaman bilinmediği için 3. denklemi kullanırız:</p>
      <p>ω² = ω₀² + 2αΔθ</p>

      <p>(20)² = 0² + 2α(50)</p>
      <p>400 = 100α</p>
      <p>α = 4 rad/s²</p>

      <p><strong>b) Geçen Süre:</strong></p>

      <p>Şimdi 1. denklemi kullanabiliriz:</p>
      <p>ω = ω₀ + αt</p>
      <p>20 = 0 + 4t</p>
      <p>t = 5 s</p>

      <p>Kontrol (2. denklem ile):</p>
      <p>θ = ω₀t + ½αt² = 0 + ½(4)(5)² = 50 rad ✓</p>

      <p><strong>c) Teğetsel İvme:</strong></p>

      <p>aₜ = rα = 0.3 m × 4 rad/s² = 1.2 m/s²</p>

      <p><strong>Cevaplar:</strong></p>
      <p>a) α = 4 rad/s²</p>
      <p>b) t = 5 s</p>
      <p>c) aₜ = 1.2 m/s²</p>

      <h2>Açısal İvme vs Merkezcil İvme</h2>

      <p>Bu iki kavram sıkça karıştırılır, ancak tamamen farklıdırlar:</p>

      <ComparisonTable
        title="Açısal İvme vs Merkezcil İvme"
        rowLabels={['Tanım', 'Birim', 'Yön', 'Ne zaman var?', 'İlişkisi', 'Fiziksel Anlamı']}
        columns={[
          {
            header: 'Açısal İvme (α)',
            rows: [
              'Açısal hızın değişim oranı',
              'rad/s²',
              'Dönüş eksenine paralel',
              'Sadece ω değişiyorsa',
              'aₜ = rα (teğetsel)',
              'Hız büyüklüğü değişimi',
            ],
          },
          {
            header: 'Merkezcil İvme (aₘ)',
            rows: [
              'Yön değişiminden kaynaklanan ivme',
              'm/s²',
              'Merkeze doğru (radyal)',
              'Her zaman (sabit hızda bile)',
              'aₘ = v²/r = rω²',
              'Yön değişimi',
            ],
          },
        ]}
      />

      <Callout type="warning" title="ÇOK ÖNEMLİ">
        <ul>
          <li><strong>α (alfa):</strong> Açısal ivme (rad/s²)</li>
          <li><strong>aₘ:</strong> Merkezcil ivme (m/s²)</li>
        </ul>
        <p>Bunlar farklı büyüklüklerdir! α olduğunda aₘ'den bahsetmiyoruz.</p>
        <p><strong>Sabit hızlı çembersel hareket:</strong></p>
        <ul>
          <li>α = 0 (hız değişmiyor)</li>
          <li>aₘ ≠ 0 (yön değişiyor, merkeze doğru ivme var)</li>
        </ul>
      </Callout>

      <h2>Formül Özeti</h2>

      <KeyConcepts title="Açısal İvme - Formül Özeti">
        <KeyConcept term="Açısal İvme Tanımı">
          α = Δω / Δt
        </KeyConcept>
        <KeyConcept term="Teğetsel-Açısal İlişki">
          aₜ = rα
        </KeyConcept>
        <KeyConcept term="Kinematik 1">
          ω = ω₀ + αt
        </KeyConcept>
        <KeyConcept term="Kinematik 2">
          θ = θ₀ + ω₀t + ½αt²
        </KeyConcept>
        <KeyConcept term="Kinematik 3">
          ω² = ω₀² + 2αΔθ
        </KeyConcept>
        <KeyConcept term="Ters İlişki">
          α = aₜ / r
        </KeyConcept>
      </KeyConcepts>

      <h2>Sık Yapılan Hatalar</h2>

      <Callout type="warning" title="Sık Yapılan Hatalar">
        <ol>
          <li><strong>α ile aₘ karıştırılması:</strong> Açısal ivme (α) ile merkezcil ivme (aₘ) farklıdır!</li>
          <li><strong>Teğetsel ivme yönü:</strong> aₜ, hızlanıyorsa hareket yönünde, yavaşlıyorsa tersindedir</li>
          <li><strong>İşaret unutulması:</strong> Yavaşlamada α negatiftir</li>
          <li><strong>Birim hatası:</strong> α'nın birimi rad/s², aₜ'nin birimi m/s²</li>
          <li><strong>Sabit hız yanılgısı:</strong> Sabit açısal hızda α = 0'dır, ama aₘ ≠ 0'dır</li>
        </ol>
      </Callout>

      <hr />

      <p><strong>📌 Sayfa Özeti:</strong></p>
      <ul>
        <li>Açısal ivme (α), açısal hızın zamana göre değişim oranıdır: α = Δω / Δt</li>
        <li>Teğetsel ivme ile açısal ivme ilişkisi: aₜ = rα</li>
        <li>Pozitif α hızlanma, negatif α yavaşlamadır</li>
        <li>Açısal ivme (α) ile merkezcil ivme (aₘ) farklı kavramlardır</li>
        <li>Sabit açısal ivmeli harekette kinematik denklemler kullanılır</li>
      </ul>

      <p><strong>Sıradaki Sayfa:</strong> Periyot (T) ve Frekans (f) - Tam tur süresi ve dönüş sıklığı</p>
    </article>
  );
}
// AI:SAFE-EDIT END
