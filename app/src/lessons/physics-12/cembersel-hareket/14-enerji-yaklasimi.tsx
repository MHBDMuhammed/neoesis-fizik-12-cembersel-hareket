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

// AI:PROTECTED
export const meta: LessonMeta = {
  slug: 'enerji-yaklasimi',
  title: 'Enerji Yaklaşımı ile Çembersel Hareket Problemleri',
  order: 14,
  section: 'physics-12',
  description: 'Mekanik enerji korunumu, iş-enerji teoremi ve çembersel hareket problemleri',
  estimatedMinutes: 13,
  objectives: [
    'Mekanik enerji korunumu ilkesini çembersel harekete uygulamak',
    'Dikey düzlemde enerji yaklaşımını kullanmak',
    'Sürtünmeli sistemlerde enerji kaybını hesaplamak',
    'Enerji ve Newton yaklaşımlarını karşılaştırıp doğru zamanda seçmek',
    'Karmaşık yörüngelerdeki enerji dönüşümlerini analiz etmek',
  ],
};

// AI:SAFE-EDIT START
export default function EnerjiYaklasimiLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Roller coaster&apos;lar nasıl tasarlanır? Lunapark treninin döngüyü tamamlaması için minimum
        hangi yükseklikten başlatılmalıdır? Sürtünmeli bir virajda ne kadar enerji kaybedilir? Bu
        tür soruları cevaplamak için Newton&apos;un yasalarının yanı sıra bir başka güçlü araç daha
        var: <strong>Enerji korunumu</strong>. Bu sayfada mekanik enerji yaklaşımıyla çembersel
        hareket problemlerini çözmeyi öğreneceksiniz.
      </p>

      <p>
        Enerji yaklaşımı, özellikle yükseklik değişimi olan problemlerde Newton&apos;un
        yasalarından çok daha kolay ve hızlı sonuç verir. Bazen her iki yaklaşımı birlikte kullanmak
        gerekir.
      </p>

      <Callout type="info" title="Enerji Yaklaşımı Neden Kullanılır?">
        Newton yasaları (F = ma) her noktada kuvvet analizi gerektirir ve vektörel hesaplamalar
        içerir. Enerji yaklaşımı ise skaler büyüklüklerle çalışır ve sadece başlangıç-bitiş
        noktalarına bakar. Özellikle yükseklik değişimli, karmaşık yörüngelerde ve sürtünmeli
        sistemlerde enerji korunumu çok daha pratiktir!
      </Callout>

      <h2>Mekanik Enerji Korunumu</h2>

      <p>Sürtünme ve hava direnci olmadığında toplam mekanik enerji korunur.</p>

      <KeyConcepts title="Enerji Korunumu Temel Kavramları">
        <KeyConcept term="Kinetik Enerji (KE)">KE = ½mv², hareket enerjisi</KeyConcept>
        <KeyConcept term="Potansiyel Enerji (PE)">
          PE = mgh, konum enerjisi (yerçekimi)
        </KeyConcept>
        <KeyConcept term="Mekanik Enerji (E)">
          E = KE + PE = ½mv² + mgh
        </KeyConcept>
        <KeyConcept term="Enerji Korunumu">
          E_başlangıç = E_bitiş (sürtünme yoksa)
        </KeyConcept>
        <KeyConcept term="İş-Enerji Teoremi">W_net = ΔKE (sürtünme varsa)</KeyConcept>
      </KeyConcepts>

      <h3>Temel Enerji Formülleri</h3>

      <CodeBlock language="latex" filename="Mekanik Enerji Formülleri">
        {`Mekanik Enerji:

Kinetik Enerji:
KE = ½mv²

Potansiyel Enerji (Yerçekimi):
PE = mgh
(h: referans noktasından yükseklik)

Toplam Mekanik Enerji:
E = KE + PE = ½mv² + mgh

Enerji Korunumu (Sürtünmesiz):
E_i = E_f
½mv_i² + mgh_i = ½mv_f² + mgh_f

Sadeleştirilmiş (m iptal):
½v_i² + gh_i = ½v_f² + gh_f

Hız İlişkisi:
v_f² = v_i² + 2g(h_i - h_f)

Özel Durum (h_i > h_f, iniş):
v_f² = v_i² + 2gΔh
(ΔH = h_i - h_f, pozitif)

Özel Durum (h_i < h_f, çıkış):
v_f² = v_i² - 2gΔh
(ΔH = h_f - h_i, pozitif)

Birimler:
- E, KE, PE: Joule (J) = kg·m²/s²
- m: kg
- v: m/s
- h: m
- g: 9.8 m/s²`}
      </CodeBlock>

      <Callout type="tip" title="Referans Noktası Seçimi">
        Potansiyel enerji hesabında referans noktası seçimi önemlidir. Genellikle:
        <ul>
          <li>En alt nokta h=0 (uygun çoğu problemde)</li>
          <li>Zemin seviyesi h=0 (yapısal problemlerde)</li>
          <li>Başlangıç noktası h=0 (göreceli problemlerde)</li>
        </ul>
        Sonuç hangi referans seçilirse seçilsin aynı çıkar, farklar iptal olur!
      </Callout>

      <h2>Dikey Düzlemde Enerji Yaklaşımı</h2>

      <p>
        Dikey düzlemde çembersel hareket için enerji korunumu kullanarak hızları ve minimum
        yükseklikleri bulabiliriz.
      </p>

      <StepGuide title="Dikey Düzlem - Enerji Yöntemi">
        <Step number={1} title="Referans Noktası Belirle">
          <p>En alt noktayı h=0 referansı yap.</p>
          <ul>
            <li>En alt nokta: h = 0</li>
            <li>Yan nokta: h = r</li>
            <li>En üst nokta: h = 2r</li>
          </ul>
        </Step>

        <Step number={2} title="Başlangıç Enerjisini Yaz">
          <CodeBlock language="latex">
            {`E_i = ½mv_i² + mgh_i`}
          </CodeBlock>
        </Step>

        <Step number={3} title="Bitiş Enerjisini Yaz">
          <CodeBlock language="latex">
            {`E_f = ½mv_f² + mgh_f`}
          </CodeBlock>
        </Step>

        <Step number={4} title="Eşitle ve Sadeleştir">
          <CodeBlock language="latex">
            {`½mv_i² + mgh_i = ½mv_f² + mgh_f
½v_i² + gh_i = ½v_f² + gh_f (m iptal)`}
          </CodeBlock>
        </Step>

        <Step number={5} title="İsteneni Çöz">
          <p>v_f veya h bulunur.</p>
        </Step>
      </StepGuide>

      <CodeBlock language="latex" filename="Dikey Düzlem Enerji Formülleri">
        {`Dikey Düzlemde Enerji:

Referans: En alt nokta (h=0)

En Alt → En Üst:
½mv_alt² + 0 = ½mv_üst² + mg(2r)
v_alt² = v_üst² + 4gr

En Üst Kritik Hız (v_üst = √(gr)):
v_alt² = gr + 4gr = 5gr
v_alt = √(5gr)

Genel İlişki:
v² = v_0² + 2g(h_0 - h)

Minimum Başlangıç Yüksekliği:
Döngüyü tamamlamak için en üstte v_üst = √(gr)

Eğik düzlemden bırakılan cisim:
mgh_başlangıç = ½m(gr) + mg(2r)
gh_başlangıç = ½gr + 2gr
h_başlangıç = 2.5r

Sonuç:
Topu en az 2.5r yüksekliğinden bırakmalısınız!

Lunapark Treni:
Rayın üst noktasından minimum bırakma yüksekliği:
h_min = 0.5r (üst noktadan)
veya
h_min_zemin = 2.5r (zemin seviyesinden)`}
      </CodeBlock>

      <Callout type="success" title="Enerji vs Kuvvet Yaklaşımı">
        <strong>Enerji yaklaşımı:</strong>
        <ul>
          <li>Sadece başlangıç ve bitiş noktalarına bakar</li>
          <li>Ara noktalar önemli değil</li>
          <li>Skaler hesaplama (vektör yok)</li>
          <li>Yükseklik değişimi varsa idealdir</li>
        </ul>
        <strong>Kuvvet yaklaşımı (Newton):</strong>
        <ul>
          <li>Her noktada kuvvet analizi gerekir</li>
          <li>İp gerilimi, normal kuvvet bulunur</li>
          <li>Vektörel hesaplama</li>
          <li>Belirli bir noktadaki kuvvet sorusu varsa gereklidir</li>
        </ul>
      </Callout>

      <h2>Sürtünmeli Yüzeylerde Enerji Kaybı</h2>

      <p>Sürtünme varsa mekanik enerji korunmaz - bir kısmı ısıya dönüşür.</p>

      <StepGuide title="Sürtünmeli Sistemlerde Enerji Analizi">
        <Step number={1} title="İş-Enerji Teoremini Uygula">
          <CodeBlock language="latex">
            {`W_net = ΔKE
W_diğer + W_sürtünme = KE_f - KE_i`}
          </CodeBlock>
        </Step>

        <Step number={2} title="Sürtünme İşini Yaz">
          <CodeBlock language="latex">
            {`W_sürtünme = -f_k × d = -μ_k × N × d
(Negatif, çünkü harekete ters yönde)`}
          </CodeBlock>
        </Step>

        <Step number={3} title="Enerji Denklemini Kur">
          <CodeBlock language="latex">
            {`E_i = E_f + E_kayıp
½mv_i² + mgh_i = ½mv_f² + mgh_f + μ_k × N × d`}
          </CodeBlock>
        </Step>

        <Step number={4} title="N'yi Belirle">
          <ul>
            <li>Yatay yüzeyde: N = mg</li>
            <li>Eğik yüzeyde: N = mg cos(θ)</li>
          </ul>
        </Step>

        <Step number={5} title="Çöz">
          <p>v_f veya d bulunur.</p>
        </Step>
      </StepGuide>

      <CodeBlock language="latex" filename="Sürtünmeli Sistem Formülleri">
        {`Sürtünmeli Sistemler:

İş-Enerji Teoremi:
W_net = ΔKE

Sürtünme İşi:
W_f = -f_k × d = -μ_k × N × d
(Negatif: Enerjiden kaybedilir)

Enerji Korunumu (Modifiye):
E_i = E_f + E_kayıp
½mv_i² + mgh_i = ½mv_f² + mgh_f + μ_k × N × d

Yatay Yüzey (N = mg):
½mv_i² + mgh_i = ½mv_f² + mgh_f + μ_k × mg × d

Eğik Yüzey (N = mg cos(θ)):
E_kayıp = μ_k × mg cos(θ) × d

Sürtünmeli Viraj:
Yatay virajda enerji kaybı:
E_kayıp = μ_k × mg × (2πr) × n
(n: tur sayısı, 2πr: bir tur mesafesi)

Hız Azalması:
½m(v_i² - v_f²) = μ_k × mg × d
v_f² = v_i² - 2μ_k × g × d

Durma Mesafesi:
v_f = 0 → d_durma = v_i² / (2μ_k × g)`}
      </CodeBlock>

      <Callout type="warning" title="Sürtünme Katsayısı">
        Sürtünme katsayısı yüzey tipine göre değişir:
        <ul>
          <li>μ_k ≈ 0.02-0.05: Çok düzgün yüzey (buz, teflonlu yüzey)</li>
          <li>μ_k ≈ 0.1-0.3: Yağlı, ıslak yüzey</li>
          <li>μ_k ≈ 0.4-0.7: Kuru, pürüzlü yüzey</li>
          <li>μ_k ≈ 0.8-1.5: Lastik-asfalt (yarış lastikleri)</li>
        </ul>
      </Callout>

      <h2>Problem Örnekleri</h2>

      <div className="space-y-6">
        <div>
          <h3>Örnek 1: Roller Coaster - Minimum Yükseklik</h3>
          <p>
            Bir roller coaster 10 m yarıçaplı dikey bir döngüye sahiptir. Vagon döngüyü tamamlamak
            için döngü başlangıcından (en alt nokta) minimum kaç m/s hızla geçmelidir?
          </p>
          <p>
            <strong>Çözüm:</strong>
          </p>
          <p>Verilen: r = 10 m, g = 9.8 m/s²</p>
          <p>En üst noktada kritik hız:</p>
          <CodeBlock language="latex">
            {`v_üst = √(gr) = √(9.8 × 10) = √98 ≈ 9.90 m/s`}
          </CodeBlock>
          <p>En alt noktada minimum hız (enerji korunumu):</p>
          <CodeBlock language="latex">
            {`v_alt = √(5gr) = √(5 × 9.8 × 10) = √490 ≈ **22.1 m/s** (≈ 80 km/h)`}
          </CodeBlock>
          <p>Bu hızın altında başlarsa en üste kritik hızın altında ulaşır ve raydan düşer!</p>
        </div>

        <div>
          <h3>Örnek 2: Eğik Düzlemden Başlama</h3>
          <p>
            Yukarıdaki roller coaster için vagon, döngüden önce h yüksekliğinden durgun olarak
            bırakılıyor. Döngüyü tamamlamak için minimum h kaçtır?
          </p>
          <p>
            <strong>Çözüm:</strong>
          </p>
          <p>Referans: Döngünün en alt noktası (h=0)</p>
          <p>Başlangıç (h yüksekliğinde, v=0):</p>
          <CodeBlock language="latex">
            {`E_i = 0 + mgh = mgh`}
          </CodeBlock>
          <p>En üst nokta (2r yüksekliğinde, v_üst = √(gr)):</p>
          <CodeBlock language="latex">
            {`E_f = ½m(gr) + mg(2r) = ½mgr + 2mgr = 2.5mgr`}
          </CodeBlock>
          <p>Enerji korunumu:</p>
          <CodeBlock language="latex">
            {`mgh = 2.5mgr
h = **2.5r = 2.5 × 10 = 25 m**`}
          </CodeBlock>
          <p>Vagonun en az 25 m yükseklikten bırakılması gerekir!</p>
        </div>
      </div>

      <Callout type="tip" title="2.5r Kuralı">
        Dikey döngü problemlerinde sık kullanılan bir kural: Döngüyü tamamlamak için başlangıç
        yüksekliği en az 2.5r olmalıdır (sürtünmesiz durumda).
      </Callout>

      <h2>Problem Çözme Stratejileri: Enerji vs Newton</h2>

      <ComparisonTable
        title="Enerji Yaklaşımı vs Newton Yasaları"
        rowLabels={[
          'Ne Zaman Kullan',
          'Hesaplama Tipi',
          'Odak',
          'Sürtünme',
          'Avantaj',
          'Dezavantaj',
          'Örnek Soru',
          'Formül',
        ]}
        columns={[
          {
            header: 'Enerji Yaklaşımı',
            rows: [
              'Yükseklik değişimi var',
              'Skaler (yön yok)',
              'Başlangıç-bitiş noktaları',
              'E_kayıp = μNd ekle',
              'Hızlı, basit, ara noktalar önemsiz',
              'Kuvvet bulamaz',
              '"En üstte hız kaçtır?"',
              'E_i = E_f (veya E_i = E_f + E_kayıp)',
            ],
          },
          {
            header: 'Newton Yasaları (F=ma)',
            rows: [
              'Belirli noktada kuvvet sorusu',
              'Vektörel (yön önemli)',
              'Her noktada ayrı analiz',
              'f_k = μN kuvvet olarak ekle',
              'Kuvvetleri bulur (T, N, fs)',
              'Her nokta için ayrı analiz gerekir',
              '"En üstte ip gerilimi kaçtır?"',
              'ΣF = ma',
            ],
          },
        ]}
      />

      <StepGuide title="Hangi Yöntemi Seçmeli?">
        <Step number={1} title="Soruyu Oku">
          <p>
            <strong>&quot;Hız kaçtır?&quot; → Enerji yaklaşımı</strong>
          </p>
          <ul>
            <li>Yükseklik verilmişse kesin enerji</li>
          </ul>
          <p>
            <strong>&quot;Kuvvet/Gerilim kaçtır?&quot; → Newton yasaları</strong>
          </p>
          <ul>
            <li>Merkezcil kuvvet analizi gerekir</li>
          </ul>
          <p>
            <strong>&quot;Minimum yükseklik?&quot; → Enerji + Kritik koşul</strong>
          </p>
          <ul>
            <li>İkisini birleştir</li>
          </ul>
        </Step>

        <Step number={2} title="Sürtünme Var mı?">
          <ul>
            <li>Yoksa: Basit enerji korunumu</li>
            <li>Varsa: E_kayıp = μNd ekle</li>
          </ul>
        </Step>

        <Step number={3} title="Tek Nokta mı, Çoklu Nokta mu?">
          <ul>
            <li>Tek nokta: Newton (kuvvet analizi)</li>
            <li>Çoklu nokta: Enerji (sadece başlangıç-bitiş)</li>
          </ul>
        </Step>

        <Step number={4} title="Karmaşık Problemlerde İkisini Birleştir">
          <ul>
            <li>Önce enerji ile hızı bul</li>
            <li>Sonra Newton ile kuvveti bul</li>
          </ul>
        </Step>
      </StepGuide>

      <Callout type="tip" title="Pro İpucu">
        Sınav problemlerinde genellikle iki adım vardır:
        <ol>
          <li>Enerji ile hızı bul</li>
          <li>O hızı kullanarak Newton ile kuvvet bul</li>
        </ol>
        Örnek: &quot;En üstte ip gerilimi kaçtır?&quot; sorusu için önce enerjiden v_üst bul, sonra
        T = m(v²/r - g) ile T bul.
      </Callout>

      <h2>Özet ve Formül Kartı</h2>

      <KeyConcepts title="Öğrendikleriniz">
        <KeyConcept term="Enerji korunumu">
          E_i = E_f (sürtünmesiz), mekanik enerji sabit
        </KeyConcept>
        <KeyConcept term="Kinetik + Potansiyel">
          E = ½mv² + mgh, birbirine dönüşür
        </KeyConcept>
        <KeyConcept term="Dikey döngü">
          Minimum h = 2.5r (sürtünmesiz), v_alt = √(5gr)
        </KeyConcept>
        <KeyConcept term="Sürtünme">
          E_kayıp = μ_k × N × d, enerjiden düşülür
        </KeyConcept>
        <KeyConcept term="İş-enerji">W_net = ΔKE, sürtünmeli sistemlerde kullanılır</KeyConcept>
        <KeyConcept term="Enerji vs Newton">
          Hız için enerji, kuvvet için Newton kullan
        </KeyConcept>
      </KeyConcepts>

      <CodeBlock language="latex" filename="Enerji Yaklaşımı Formülleri - Hızlı Referans">
        {`ENERJİ YAKLAŞIMI:

TEMEL FORMÜLLER:

Kinetik Enerji:
KE = ½mv²

Potansiyel Enerji:
PE = mgh

Toplam Enerji:
E = KE + PE = ½mv² + mgh

ENERJİ KORUNUMU:

Sürtünmesiz:
E_i = E_f
½mv_i² + mgh_i = ½mv_f² + mgh_f

Sürtünmeli:
E_i = E_f + E_kayıp
E_kayıp = μ_k × N × d

Hız İlişkisi:
v_f² = v_i² + 2g(h_i - h_f)

DİKEY DÜZLEM:

En Alt → En Üst:
v_alt² = v_üst² + 4gr

Minimum Başlangıç:
h_min = 2.5r (zemin seviyesinden)
v_alt_min = √(5gr)

SÜRTÜNME:

İş-Enerji Teoremi:
W_net = ΔKE

Sürtünme İşi:
W_f = -μ_k × N × d

Durma Mesafesi:
d = v² / (2μ_k × g)

YÖNTEM SEÇİMİ:

Hız sorusu → Enerji
Kuvvet sorusu → Newton (F=ma)
Her ikisi → İkisini birleştir`}
      </CodeBlock>

      <Callout type="success" title="Tebrikler!">
        Enerji yaklaşımı ile çembersel hareket problemlerini çözmeyi öğrendiniz! Artık roller
        coaster tasarımı, sürtünmeli virajlar ve karmaşık yörüngelerdeki enerji dönüşümlerini
        anlıyorsunuz. Bir sonraki ve son sayfada tüm öğrendiklerinizi birleştirerek karmaşık
        problemleri çözeceğiz!
      </Callout>
    </article>
  );
}
// AI:SAFE-EDIT END
