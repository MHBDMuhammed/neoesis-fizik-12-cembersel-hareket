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
  slug: 'acisal-konum',
  title: 'Açısal Konum ve Açısal Yer Değiştirme',
  order: 2,
  section: 'physics-12',
  description: 'Açısal konum, radyan birimi, açısal yer değiştirme ve yay uzunluğu ilişkileri',
  estimatedMinutes: 10,
  objectives: [
    'Açısal konum kavramını anlamak',
    'Radyan ve derece birimleri arasındaki ilişkiyi öğrenmek',
    'Açısal yer değiştirme hesaplamalarını yapabilmek',
    'Yay uzunluğu ile açı arasındaki bağlantıyı kurmak',
    'Pozitif ve negatif açısal yer değiştirmeyi ayırt etmek',
  ],
};

// AI:SAFE-EDIT START - Lesson content
export default function AcisalKonumLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Doğrusal harekette bir cismin konumunu <strong>x</strong> koordinatı ile belirtirdik. Çembersel harekette ise konumu belirtmek için <strong>açı</strong> kullanırız. Peki bir açıyı nasıl ölçeriz ve bu ölçümde hangi birimi kullanırız? Bu sorulara cevap bulmak için açısal konum kavramını öğrenmeliyiz.
      </p>

      <p>
        Açısal konum, çembersel hareketteki en temel kavramdır. Bir cismin çember üzerinde nerede olduğunu bilmek, hareketini anlamak için ilk adımdır. Bu sayfada, açısal konumu, radyan birimini ve açısal yer değiştirmeyi detaylıca öğreneceğiz.
      </p>

      <Callout type="info" title="Bu Sayfada Öğrenecekleriniz">
        <ul>
          <li>Açısal konum nedir ve nasıl ölçülür?</li>
          <li>Radyan ve derece birimleri arasındaki ilişki</li>
          <li>Açısal yer değiştirme nasıl hesaplanır?</li>
          <li>Yay uzunluğu ile açı arasındaki bağlantı</li>
          <li>Pozitif ve negatif açısal yer değiştirme</li>
        </ul>
      </Callout>

      <h2>Açısal Konum (θ - Teta)</h2>

      <p>
        <strong>Açısal konum</strong>, bir cismin çember üzerindeki konumunu belirten açıdır. Bu açıyı ölçmek için bir referans noktasına ihtiyacımız var. Genellikle, yatay ekseni (pozitif x-ekseni) referans alırız.
      </p>

      <Figure
        src="/images/physics/angular-position-diagram.png"
        alt="Çember üzerinde açısal konum gösterimi"
        caption="Şekil 1: Referans noktasından (pozitif x-ekseni) itibaren açısal konum θ"
        width={800}
        height={600}
      />

      <p><strong>Açısal Konumun Özellikleri:</strong></p>
      <ul>
        <li>Sembol: <strong>θ</strong> (Yunanca teta harfi)</li>
        <li>SI Birimi: <strong>radyan (rad)</strong></li>
        <li>Referans: Genellikle pozitif x-ekseni (saat 3 yönü)</li>
        <li>Yön: Saat yönünün tersi pozitif (+), saat yönü negatif (−)</li>
      </ul>

      <KeyConcepts title="Açısal Konum Temelleri">
        <KeyConcept term="θ (Teta)">
          Açısal konum sembolü
        </KeyConcept>
        <KeyConcept term="Radyan">
          Açının SI birimi, boyutsuz bir büyüklüktür
        </KeyConcept>
        <KeyConcept term="Referans Çizgisi">
          Açının ölçüldüğü başlangıç noktası (genellikle +x ekseni)
        </KeyConcept>
        <KeyConcept term="Yön Kuralı">
          Saat yönünün tersi (+), saat yönü (−)
        </KeyConcept>
      </KeyConcepts>

      <h2>Radyan Birimi</h2>

      <p>
        Fizikte açıları ölçmek için genellikle <strong>radyan</strong> birimini kullanırız. Radyan, derece biriminden çok daha doğal ve matematiksel işlemlerde kullanışlıdır.
      </p>

      <p><strong>Radyan Tanımı:</strong></p>
      <blockquote>
        Bir radyan, çemberin merkezinden bakıldığında, çemberin yarıçapına eşit yay uzunluğunu gören merkez açısıdır.
      </blockquote>

      <p>Matematiksel olarak:</p>

      <CodeBlock language="latex" filename="Radyan Tanımı">
{`θ (radyan) = s / r

θ: Merkez açısı (rad)
s: Yay uzunluğu (m)
r: Yarıçap (m)`}
      </CodeBlock>

      <p>Burada dikkat edilmesi gereken nokta: Radyan boyutsuz bir birimdir! Çünkü uzunluk/uzunluk oranıdır.</p>

      <h3>Radyan ve Derece Dönüşümü</h3>

      <p>
        Bir tam çemberin çevresi <strong>2πr</strong>'dir. Bu çevre, <strong>360°</strong>'ye karşılık gelir. O halde:
      </p>

      <CodeBlock language="latex" filename="Tam Çember İlişkisi">
{`2πr yay uzunluğu → 360° → 2π rad

2π rad = 360°
π rad = 180°
1 rad = 180°/π ≈ 57.3°
1° = π/180 rad ≈ 0.01745 rad`}
      </CodeBlock>

      <ComparisonTable
        title="Radyan vs Derece Karşılaştırması"
        rowLabels={['0°', '30°', '45°', '60°', '90°', '180°', '270°', '360°']}
        columns={[
          {
            header: 'Derece (°)',
            rows: ['0°', '30°', '45°', '60°', '90°', '180°', '270°', '360°'],
          },
          {
            header: 'Radyan (rad)',
            rows: ['0 rad', 'π/6 ≈ 0.524 rad', 'π/4 ≈ 0.785 rad', 'π/3 ≈ 1.047 rad', 'π/2 ≈ 1.571 rad', 'π ≈ 3.142 rad', '3π/2 ≈ 4.712 rad', '2π ≈ 6.283 rad'],
          },
          {
            header: 'Açıklama',
            rows: ['Başlangıç noktası', '1/12 tur', '1/8 tur', '1/6 tur', 'Çeyrek tur', 'Yarım tur', '3/4 tur', 'Tam tur'],
          },
        ]}
      />

      <Callout type="tip" title="Hızlı Dönüşüm İpucu">
        <p>Radyandan dereceye: <strong>θ(°) = θ(rad) × (180°/π)</strong></p>
        <p>Dereceden radyana: <strong>θ(rad) = θ(°) × (π/180°)</strong></p>
        <p>Pratik: 1 rad ≈ 57.3° olarak ezberleyebilirsiniz!</p>
      </Callout>

      <h2>Yay Uzunluğu ve Açı İlişkisi</h2>

      <p>
        Açısal konum ile yay uzunluğu arasındaki ilişki, çembersel harekette çok önemlidir. Bu ilişki bize, bir cisim belirli bir açı kadar döndüğünde ne kadar yol aldığını söyler.
      </p>

      <CodeBlock language="latex" filename="Yay Uzunluğu Formülü">
{`s = rθ

s: Yay uzunluğu (m)
r: Yarıçap (m)
θ: Açısal konum (rad) — DİKKAT: Radyan cinsinden!`}
      </CodeBlock>

      <Callout type="warning" title="ÖNEMLİ: Birim Uyarısı">
        Bu formülde <strong>θ mutlaka radyan cinsinden</strong> olmalıdır! Eğer açınız derece cinsindeyse, önce radyana çevirin. Aksi takdirde yanlış sonuç alırsınız.
      </Callout>

      <h3>Problem Örnekleri - Yay Uzunluğu</h3>

      <p><strong>ÖRNEK 1: Basit Yay Uzunluğu Hesabı</strong></p>

      <StepGuide title="Yay Uzunluğu Problemi Çözümü">
        <Step number={1} title="Verilenleri Yazın">
          <ul>
            <li>Yarıçap: r = 5 m</li>
            <li>Açısal konum: θ = 2 rad</li>
            <li>İstenen: Yay uzunluğu (s)</li>
          </ul>
        </Step>

        <Step number={2} title="Formülü Yazın">
          <p>s = rθ</p>
        </Step>

        <Step number={3} title="Değerleri Yerleştirin">
          <p>s = 5 m × 2 rad = 10 m</p>
        </Step>

        <Step number={4} title="Birimi Kontrol Edin">
          <p>s = 10 m ✓ (Uzunluk birimi, doğru!)</p>
        </Step>
      </StepGuide>

      <p><strong>Cevap:</strong> Cisim 2 radyan döndüğünde 10 metre yol alır.</p>

      <hr />

      <p><strong>ÖRNEK 2: Derece ile Verilen Problem</strong></p>

      <p>Soru: Yarıçapı 8 m olan bir çemberde, merkez açısı 60° olan yayın uzunluğu nedir?</p>

      <StepGuide title="Derece-Radyan Dönüşümlü Problem">
        <Step number={1} title="Verilenleri Yazın">
          <ul>
            <li>r = 8 m</li>
            <li>θ = 60° (DİKKAT: Derece cinsinden!)</li>
            <li>İstenen: s = ?</li>
          </ul>
        </Step>

        <Step number={2} title="Dereceyi Radyana Çevirin">
          <p>θ(rad) = 60° × (π/180°) = 60π/180 = π/3 rad ≈ 1.047 rad</p>
        </Step>

        <Step number={3} title="Yay Uzunluğu Formülünü Uygulayın">
          <p>s = rθ = 8 m × (π/3) rad = 8π/3 m ≈ 8.38 m</p>
        </Step>
      </StepGuide>

      <p><strong>Cevap:</strong> Yay uzunluğu yaklaşık 8.38 metredir.</p>

      <Callout type="tip" title="Problem Çözme Stratejisi">
        <ol>
          <li>Açının birimini kontrol edin (derece mi, radyan mı?)</li>
          <li>Gerekirse radyana çevirin</li>
          <li>Formüle uygun şekilde yerleştirin</li>
          <li>Sonucu doğru birimle yazın</li>
        </ol>
      </Callout>

      <hr />

      <p><strong>ÖRNEK 3: Ters Problem (Yarıçap Bulma)</strong></p>

      <p>Soru: 3π metre yay uzunluğunda hareket eden bir cisim 45° açı yapmıştır. Çemberin yarıçapı nedir?</p>

      <p><strong>Çözüm:</strong></p>

      <p>Önce 45°'yi radyana çevirelim:</p>
      <p>θ = 45° × (π/180°) = π/4 rad</p>

      <p>Yay uzunluğu formülünden:</p>
      <p>s = rθ  →  r = s/θ</p>

      <p>r = (3π m) / (π/4 rad) = (3π m) × (4/π) = 12 m</p>

      <p><strong>Cevap:</strong> Çemberin yarıçapı 12 metredir.</p>

      <h2>Açısal Yer Değiştirme (Δθ)</h2>

      <p>
        Doğrusal harekette <strong>yer değiştirme (Δx)</strong>, cismin konumundaki değişimdi. Çembersel harekette ise <strong>açısal yer değiştirme (Δθ)</strong>, açısal konumdaki değişimdir.
      </p>

      <CodeBlock language="latex" filename="Açısal Yer Değiştirme Formülü">
{`Δθ = θ₂ - θ₁

Δθ: Açısal yer değiştirme (rad)
θ₂: Son açısal konum (rad)
θ₁: İlk açısal konum (rad)`}
      </CodeBlock>

      <KeyConcepts title="Açısal Yer Değiştirme Özellikleri">
        <KeyConcept term="Vektörel Büyüklük">
          Yönü vardır (+ veya −)
        </KeyConcept>
        <KeyConcept term="Pozitif (+)">
          Saat yönünün tersi hareket
        </KeyConcept>
        <KeyConcept term="Negatif (−)">
          Saat yönü hareket
        </KeyConcept>
        <KeyConcept term="Birim">
          Radyan (rad)
        </KeyConcept>
        <KeyConcept term="Bağımlı">
          Sadece başlangıç ve bitiş konumuna bağlıdır, izlenen yola değil
        </KeyConcept>
      </KeyConcepts>

      <h3>Pozitif ve Negatif Açısal Yer Değiştirme</h3>

      <p>Çembersel harekette hareket yönü önemlidir:</p>

      <ul>
        <li><strong>Pozitif (+) Açısal Yer Değiştirme:</strong> Saat yönünün tersi (counter-clockwise)</li>
        <li><strong>Negatif (−) Açısal Yer Değiştirme:</strong> Saat yönü (clockwise)</li>
      </ul>

      <Figure
        src="/images/physics/angular-displacement-positive-negative.png"
        alt="Pozitif ve negatif açısal yer değiştirme yönleri"
        caption="Şekil 2: Pozitif (+) yön saat yönünün tersi, negatif (−) yön saat yönüdür"
        width={800}
        height={600}
      />

      <h3>Problem Örnekleri - Açısal Yer Değiştirme</h3>

      <p><strong>ÖRNEK 4: Açısal Yer Değiştirme Hesabı</strong></p>

      <p>Soru: Bir cisim θ₁ = π/6 rad konumundan θ₂ = 5π/6 rad konumuna hareket ediyor. Açısal yer değiştirme nedir?</p>

      <p><strong>Çözüm:</strong></p>

      <p>Δθ = θ₂ - θ₁ = (5π/6) - (π/6) = 4π/6 = 2π/3 rad ≈ 2.094 rad</p>

      <p>Derece olarak kontrol:</p>
      <p>2π/3 rad = 2π/3 × (180°/π) = 120°</p>

      <p><strong>Cevap:</strong> Açısal yer değiştirme 2π/3 rad (veya 120°) olup, pozitif değer olduğu için saat yönünün tersi hareket edilmiştir.</p>

      <hr />

      <p><strong>ÖRNEK 5: Tam Tur İçeren Problem</strong></p>

      <p>Soru: Bir bisiklet tekerleği 3.5 tam tur dönüyor. Açısal yer değiştirme radyan cinsinden nedir?</p>

      <p><strong>Çözüm:</strong></p>

      <p>1 tam tur = 360° = 2π rad</p>

      <p>3.5 tur = 3.5 × 2π rad = 7π rad ≈ 21.99 rad</p>

      <p><strong>Cevap:</strong> Açısal yer değiştirme 7π rad (yaklaşık 21.99 rad) veya 1260°'dir.</p>

      <hr />

      <p><strong>ÖRNEK 6: Günlük Hayat - Saat Akrebi</strong></p>

      <p>Soru: Bir saat akrebi saat 12:00'den 03:00'e kadar ne kadar açısal yer değiştirme yapar? (Radyan cinsinden)</p>

      <p><strong>Çözüm:</strong></p>

      <p>Saat akrebi 12 saatte 1 tam tur (360°) döner.</p>
      <p>3 saat = 3/12 = 1/4 tam tur</p>

      <p>Δθ = (1/4) × 2π rad = π/2 rad ≈ 1.571 rad</p>

      <p>Yön: Saat yönü olduğu için teknik olarak −π/2 rad (negatif).</p>

      <p><strong>Cevap:</strong> Açısal yer değiştirme büyüklük olarak π/2 rad, yön olarak saat yönüdür (−).</p>

      <Callout type="warning" title="Dikkat: Yol vs Yer Değiştirme">
        <p>Doğrusal harekette olduğu gibi, çembersel harekette de <strong>alınan yol</strong> ile <strong>yer değiştirme</strong> farklıdır!</p>
        <ul>
          <li><strong>Yer değiştirme:</strong> Sadece başlangıç ve bitiş konumuna bağlı</li>
          <li><strong>Yol:</strong> İzlenen tüm rotanın toplamı</li>
        </ul>
        <p>Örnek: 1.5 tam tur dönen bir cismin yer değiştirmesi 3π rad iken, aldığı yol 3πr metredir.</p>
      </Callout>

      <h2>Formül Özeti</h2>

      <KeyConcepts title="Açısal Konum - Formül Özeti">
        <KeyConcept term="Radyan Tanımı">
          θ = s/r
        </KeyConcept>
        <KeyConcept term="Yay Uzunluğu">
          s = rθ (θ radyan cinsinden!)
        </KeyConcept>
        <KeyConcept term="Açısal Yer Değiştirme">
          Δθ = θ₂ - θ₁
        </KeyConcept>
        <KeyConcept term="Derece → Radyan">
          θ(rad) = θ(°) × (π/180°)
        </KeyConcept>
        <KeyConcept term="Radyan → Derece">
          θ(°) = θ(rad) × (180°/π)
        </KeyConcept>
        <KeyConcept term="Tam Tur">
          2π rad = 360°
        </KeyConcept>
      </KeyConcepts>

      <h2>Sık Yapılan Hatalar</h2>

      <Callout type="warning" title="Sık Yapılan Hatalar">
        <ol>
          <li><strong>Birim Karışıklığı:</strong> s = rθ formülünde θ derece cinsindeyse radyana çevirmeyi unutmak</li>
          <li><strong>Yön İşareti:</strong> Açısal yer değiştirmenin yönünü (+ veya −) belirtmemek</li>
          <li><strong>Radyan Tanımı:</strong> θ = s/r formülünde s'nin yay uzunluğu olduğunu, çap veya başka bir uzunluk olmadığını unutmak</li>
          <li><strong>Hesap Makinesi Modu:</strong> Hesap makinesinin derece (DEG) modunda olduğunu fark etmeden radyan hesabı yapmak</li>
        </ol>
      </Callout>

      <hr />

      <p><strong>📌 Sayfa Özeti:</strong></p>
      <ul>
        <li>Açısal konum (θ), cismin çember üzerindeki konumunu belirten açıdır</li>
        <li>Radyan, açının SI birimidir ve θ = s/r ile tanımlanır</li>
        <li>1 tam tur = 2π rad = 360°</li>
        <li>Yay uzunluğu s = rθ formülü ile hesaplanır (θ radyan cinsinden!)</li>
        <li>Açısal yer değiştirme Δθ = θ₂ - θ₁ şeklinde bulunur</li>
        <li>Pozitif (+) yön saat yönünün tersi, negatif (−) yön saat yönüdür</li>
      </ul>

      <p><strong>Sıradaki Sayfa:</strong> Açısal Hız (ω) - Açısal konumun zamana göre değişimi</p>
    </article>
  );
}
// AI:SAFE-EDIT END
