import type { LessonMeta } from '@/types/lesson';
import {
  Callout,
  CodeBlock,
  KeyConcepts,
  KeyConcept,
  StepGuide,
  Step,
  ComparisonTable,
  Figure
} from '@/components/lesson/content';

// AI:PROTECTED - Do not modify
export const meta: LessonMeta = {
  slug: 'virajlarda-hareket',
  title: 'Virajlarda Hareket - Eğimli Yollar',
  order: 10,
  section: 'physics-12',
  description: 'Yatay ve eğimli virajlarda hareket, maksimum hız hesaplamaları ve gerçek hayat uygulamaları',
  estimatedMinutes: 15,
  objectives: [
    'Yatay virajlarda merkezcil kuvvet kaynağını anlamak',
    'Eğimli viraj tasarımının avantajlarını kavramak',
    'Maksimum güvenli hız hesaplamalarını öğrenmek',
    'Gerçek hayat uygulamalarını görmek'
  ]
};

// AI:SAFE-EDIT START - Lesson content
export default function VirajlardaHareketLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Hiç merak ettiniz mi, Formula 1 pistlerindeki virajlar neden eğimlidir? Veya otobanlarda hızlı virajların nasıl tasarlandığını? Ya da kaygan bir yolda virajı dönerken neden daha dikkatli olmanız gerektiğini? Bu sayfada tüm bu soruların cevaplarını fizik prensipleriyle bulacağız.
      </p>

      <p>
        Virajlarda hareket, çembersel hareketin en yaygın ve pratik uygulamasıdır. Günlük hayatta her araç sürücüsünün deneyimlediği bir durumdur. Fizik yasaları, virajları güvenli bir şekilde dönmemizi sağlayan kuvvetleri belirler.
      </p>

      <Callout type="info" title="Virajlarda Hareket">
        <p>
          Bir araç virajı dönerken çembersel hareket yapar ve merkezcil kuvvete ihtiyaç duyar. Bu kuvvet iki şekilde sağlanabilir: 1) Yatay virajda sadece sürtünme kuvveti, 2) Eğimli (banked) virajda normal kuvvetin bileşeni ve sürtünme kuvveti birlikte. Eğimli virajlar daha yüksek hızlara izin verir ve daha güvenlidir.
        </p>
      </Callout>

      <h2>Yatay Düzlemde Viraj</h2>

      <p>En basit durumla başlayalım: Düz, yatay bir yolda viraj. Burada merkezcil kuvveti sadece <strong>sürtünme kuvveti</strong> sağlar.</p>

      <KeyConcepts title="Yatay Viraj Temel Kavramlar">
        <KeyConcept term="Merkezcil Kuvvet Kaynağı">
          Lastik-yol arası sürtünme kuvveti (fs)
        </KeyConcept>
        <KeyConcept term="Yön">
          Yatay, merkeze doğru
        </KeyConcept>
        <KeyConcept term="Maksimum Hız">
          Sürtünme katsayısına bağlı
        </KeyConcept>
        <KeyConcept term="Risk">
          Sürtünme yetersiz kalırsa araç kayar (yağmur, kar, buz)
        </KeyConcept>
      </KeyConcepts>

      <h3>Kuvvet Analizi (Yatay Viraj)</h3>

      <p>Bir araba yatay yolda virajı dönerken üzerine etki eden kuvvetler:</p>

      <p><strong>Dikey Yönde:</strong></p>
      <ul>
        <li>Yerçekimi kuvveti: W = mg (aşağı)</li>
        <li>Normal kuvvet: N (yukarı)</li>
        <li>Denge: N = mg (dikey ivme yok)</li>
      </ul>

      <p><strong>Yatay Yönde:</strong></p>
      <ul>
        <li>Sürtünme kuvveti: fs (merkeze doğru)</li>
        <li>Bu kuvvet merkezcil kuvveti sağlar: fs = Fₘ</li>
      </ul>

      <CodeBlock language="latex" filename="Yatay Viraj Formülleri">
{`Yatay Virajda:

Dikey Denge:
N = mg

Yatay (Merkezcil) Kuvvet:
fs = Fₘ = mv²/r

Maksimum Sürtünme:
fs_max = μs × N = μs × mg

Maksimum Hız (kaymama şartı):
fs_max ≥ Fₘ
μs × mg ≥ mv²/r
μs × g ≥ v²/r

v_max = √(μs × g × r)

Birimler:
- μs: sürtünme katsayısı (birimsiz)
- g: 9.8 m/s² (yerçekimi ivmesi)
- r: m (viraj yarıçapı)
- v_max: m/s (maksimum güvenli hız)`}
      </CodeBlock>

      <Callout type="warning" title="Önemli Güvenlik Uyarısı!">
        <p>
          Yatay virajda <strong>v_max = √(μsgr)</strong> formülü kritiktir. Bu hızı aşarsanız:
        </p>
        <ul>
          <li>Sürtünme kuvveti yetersiz kalır (fs &lt; Fₘ)</li>
          <li>Araç merkezkaç kuvvet etkisiyle dışarıya kayar</li>
          <li>Kontrol kaybı yaşanır</li>
        </ul>
        <p>Yağmurlu havada μs azalır → v_max azalır → Daha yavaş gitmelisiniz!</p>
      </Callout>

      <h2>Eğimli (Banked) Virajlar</h2>

      <p>Eğimli virajlar, normal kuvvetin yatay bir bileşeni olacak şekilde tasarlanmış yollardır. Bu tasarım, sürtünmeye daha az bağımlı ve daha güvenli viraj dönüşü sağlar.</p>

      <p><strong>Neden Eğimli Viraj?</strong></p>
      <ol>
        <li>Normal kuvvet merkezcil kuvvete katkı sağlar</li>
        <li>Daha yüksek hızlarda güvenli viraj mümkün olur</li>
        <li>Sürtünmeye daha az bağımlıdır (yağmurda bile güvenli)</li>
        <li>Lastiklerin aşınması azalır</li>
        <li>Sürücü konforu artar</li>
      </ol>

      <StepGuide title="Eğimli Viraj Analizi Adımları">
        <Step number={1} title="Koordinat Sistemi Seçin">
          <ul>
            <li>Yatay (merkezcil) yön: Merkeze doğru</li>
            <li>Dikey yön: Yukarı-aşağı</li>
            <li>Eğim açısı: θ</li>
          </ul>
        </Step>

        <Step number={2} title="Kuvvetleri Belirleyin">
          <ul>
            <li>Yerçekimi: W = mg (dikey aşağı)</li>
            <li>Normal kuvvet: N (yüzeye dik, θ açısıyla)</li>
            <li>Sürtünme: fs (varsa, eğime paralel)</li>
          </ul>
        </Step>

        <Step number={3} title="Kuvvetleri Bileşenlerine Ayırın">
          <p>Normal kuvvet bileşenleri:</p>
          <ul>
            <li>Yatay (merkezcil): Nₓ = N sin(θ)</li>
            <li>Dikey: Nᵧ = N cos(θ)</li>
          </ul>
        </Step>

        <Step number={4} title="Denklemleri Yazın">
          <ul>
            <li>Dikey denge: N cos(θ) = mg</li>
            <li>Yatay (merkezcil): N sin(θ) = mv²/r</li>
          </ul>
        </Step>

        <Step number={5} title="İdeal Eğim Açısını Bulun">
          <p>İki denklemi bölün: tan(θ) = v²/(rg)</p>
        </Step>
      </StepGuide>

      <h3>Sürtünmesiz Eğimli Viraj (İdeal Durum)</h3>

      <p>Sürtünme olmadığında veya ihmal edildiğinde, sadece normal kuvvet merkezcil kuvveti sağlar.</p>

      <CodeBlock language="latex" filename="İdeal Eğimli Viraj (Sürtünmesiz)">
{`Sürtünmesiz Eğimli Viraj:

Dikey Denge:
N cos(θ) = mg
N = mg / cos(θ)

Yatay (Merkezcil):
N sin(θ) = mv²/r

İki Denklemi Bölelim:
[N sin(θ)] / [N cos(θ)] = [mv²/r] / [mg]
tan(θ) = v² / (rg)

İdeal Eğim Açısı:
θ = arctan(v² / rg)

Belirli Hız İçin İdeal Açı:
tan(θ) = v² / (rg)

Belirli Açı İçin İdeal Hız:
v = √(rg tan(θ))

ÖNEMLİ:
- Bu hızda araç sürtünme olmadan güvenle döner
- Daha yavaş veya hızlı gidilirse sürtünme gerekir
- Yağmurda bile güvenli (sürtünmeye bağlı değil)`}
      </CodeBlock>

      <h2>Eğimli Viraj Diyagramı</h2>

      <Figure
        src="/images/physics/viraj-diagram.png"
        alt="Eğimli virajda kuvvet analizi diyagramı"
        caption="Diyagram: Eğimli yol kesiti gösterimi. Normal kuvvet (N, yeşil) yüzeye dik, ağırlık (W, kırmızı) dikey aşağı. Normal kuvvetin yatay bileşeni (Nₓ = N sin(θ), turuncu kesikli) merkezcil kuvveti sağlar. Eğim açısı θ yatay ile gösterilmiştir."
        width={800}
        height={600}
      />

      <p><strong>Diyagram Açıklaması:</strong></p>

      <p><strong>Görünüm 1: Ön Görünüm (Cross-Section)</strong></p>
      <pre><code>{`         Araç
          □
         /|\\
        / | \\
       /  |  \\
      /   |N   \\
     /    |     \\
    /  θ  |      \\
   /------|-------\\
      Eğimli Yol

Vektörler:
- N: Normal kuvvet (yüzeye dik, yukarı-sağa)
- W = mg: Ağırlık (dikey aşağı)
- Nₓ = N sin(θ): Yatay bileşen (merkeze, sağa)
- Nᵧ = N cos(θ): Dikey bileşen (yukarı)
- θ: Eğim açısı (yatay ile)`}</code></pre>

      <p><strong>Görünüm 2: Üstten Görünüm</strong></p>
      <pre><code>{`        Merkez
           ⊙
           |
           |r (yarıçap)
           |
         Araç →v
         (eğimli yol üzerinde)

Çembersel yörünge gösterilir`}</code></pre>

      <h2>Sürtünmeli Eğimli Viraj (Gerçekçi Durum)</h2>

      <p>Gerçek hayatta her zaman sürtünme vardır. Sürtünme, hem avantaj (yüksek hızlarda yardımcı) hem de dezavantaj (düşük hızlarda kayma riski) sağlar.</p>

      <p><strong>İki Durum:</strong></p>
      <ol>
        <li><strong>v &gt; v_ideal:</strong> Araç çok hızlı → Sürtünme yukarı doğru (aşağı kaymayı engeller)</li>
        <li><strong>v &lt; v_ideal:</strong> Araç çok yavaş → Sürtünme aşağı doğru (aşağı kaymayı engeller)</li>
      </ol>

      <ComparisonTable
        title="Yatay vs Eğimli Viraj"
        rowLabels={['Merkezcil kuvvet', 'Maksimum hız', 'Sürtünmeye bağlılık', 'Yağmurda güvenlik', 'Tasarım karmaşıklığı', 'Maliyet', 'Örnek']}
        columns={[
          {
            header: 'Yatay Viraj',
            rows: [
              'Sadece sürtünme',
              '√(μsgr)',
              '%100',
              'Düşük',
              'Basit',
              'Düşük',
              'Şehir içi yollar'
            ]
          },
          {
            header: 'Eğimli Viraj (İdeal)',
            rows: [
              'Sadece N sin(θ)',
              '√(rg tan(θ))',
              '%0 (ideal hızda)',
              'Yüksek (ideal hızda)',
              'Orta',
              'Orta',
              'Otoyol virajları'
            ]
          },
          {
            header: 'Eğimli Viraj (Sürtünmeli)',
            rows: [
              'N sin(θ) ± fs',
              'Daha yüksek',
              'Kısmi',
              'Orta-Yüksek',
              'Karmaşık',
              'Yüksek',
              'Yarış pistleri'
            ]
          }
        ]}
      />

      <Callout type="tip" title="Gerçek Hayat Bağlantısı">
        <p><strong>Otoyollarda Virajlar:</strong></p>
        <ul>
          <li>Otoyol virajları genellikle 3-7° eğimlidir</li>
          <li>100-120 km/h için optimize edilmiştir</li>
          <li>Yağışlı havada bile güvenli</li>
        </ul>
        <p><strong>Formula 1 Pistleri:</strong></p>
        <ul>
          <li>Virajlar 18-30° kadar eğimli olabilir</li>
          <li>200+ km/h hızlara izin verir</li>
          <li>Indianapolis Motor Speedway: 9° eğim, 360+ km/h!</li>
        </ul>
      </Callout>

      <h2>Problem Örnekleri</h2>

      <h3>Örnek 1: Yatay Virajda Maksimum Hız</h3>

      <p>Sürtünme katsayısı μs = 0.6 olan kuru bir yolda 80 m yarıçaplı yatay bir viraj var. Bir araç kaymasını önlemek için maksimum kaç m/s hızla virajı dönebilir?</p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Verilen: μs = 0.6, r = 80 m, g = 9.8 m/s²<br />
        İstenen: v_max = ?
      </p>

      <p>Yatay virajda:</p>
      <p>
        v_max = √(μs × g × r)<br />
        v_max = √(0.6 × 9.8 × 80)<br />
        v_max = √(470.4)<br />
        v_max = <strong>21.7 m/s</strong> (yaklaşık 78 km/h)
      </p>

      <p><strong>Yorum:</strong> Bu hızı aşarsa araç dışarıya kayar.</p>

      <hr />

      <h3>Örnek 2: Yağmurlu Havada Hız Azalması</h3>

      <p>Yukarıdaki virajda yağmur yağınca sürtünme katsayısı μs = 0.3'e düşüyor. Maksimum güvenli hız ne olur? Yüzde kaç azalır?</p>

      <p><strong>Çözüm:</strong></p>
      <p>Yeni μs = 0.3</p>

      <p>v_max_yağmur = √(0.3 × 9.8 × 80) = √(235.2) = <strong>15.3 m/s</strong> (55 km/h)</p>

      <p>Azalma yüzdesi:</p>
      <p>(21.7 - 15.3) / 21.7 × 100% = 6.4 / 21.7 × 100% ≈ <strong>29.5% azalma</strong></p>

      <p><strong>Sonuç:</strong> Yağmurda güvenli hız %30 civarında azalır!</p>

      <Callout type="warning" title="Sürücüler İçin">
        <p>
          Yağmurlu havada sürtünme yarıya düşerse, güvenli hız %30 azalır. Bu yüzden "yağışta yavaşla" uyarısı fiziksel bir zorunluluktur!
        </p>
      </Callout>

      <hr />

      <h3>Örnek 3: İdeal Eğim Açısı Hesabı</h3>

      <p>100 m yarıçaplı bir virajı 72 km/h (20 m/s) hızla sürtünme kullanmadan güvenle dönmek için yol kaç derece eğimli olmalıdır?</p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Verilen: r = 100 m, v = 20 m/s, g = 9.8 m/s²<br />
        İstenen: θ = ?
      </p>

      <p>İdeal eğim açısı:</p>
      <p>
        tan(θ) = v² / (rg)<br />
        tan(θ) = (20)² / (100 × 9.8)<br />
        tan(θ) = 400 / 980<br />
        tan(θ) = 0.408
      </p>

      <p>
        θ = arctan(0.408)<br />
        θ ≈ <strong>22.2°</strong>
      </p>

      <p><strong>Yorum:</strong> Bu oldukça dik bir eğimdir - Formula 1 pistlerinde görülebilir.</p>

      <hr />

      <h3>Örnek 4: Sürtünmesiz Eğimli Virajda Hız</h3>

      <p>15° eğimli bir virajın yarıçapı 60 m'dir. Bir araç sürtünmeye ihtiyaç duymadan kaç m/s hızla virajı dönebilir?</p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Verilen: θ = 15°, r = 60 m, g = 9.8 m/s²<br />
        İstenen: v = ?
      </p>

      <p>
        v = √(rg tan(θ))<br />
        v = √(60 × 9.8 × tan(15°))<br />
        v = √(60 × 9.8 × 0.268)<br />
        v = √(157.5)<br />
        v ≈ <strong>12.5 m/s</strong> (45 km/h)
      </p>

      <p>Bu hızda sürtünme gerekmez, ideal dengedir.</p>

      <hr />

      <h3>Örnek 5: Otoyol Viraj Tasarımı</h3>

      <p>Otoyolda 120 km/h (33.3 m/s) tasarım hızı için 200 m yarıçaplı bir viraj yapılacak. İdeal eğim açısı ne olmalıdır?</p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Verilen: v = 33.3 m/s, r = 200 m, g = 9.8 m/s²<br />
        İstenen: θ = ?
      </p>

      <p>
        tan(θ) = v² / (rg)<br />
        tan(θ) = (33.3)² / (200 × 9.8)<br />
        tan(θ) = 1108.9 / 1960<br />
        tan(θ) = 0.566
      </p>

      <p>
        θ = arctan(0.566)<br />
        θ ≈ <strong>29.5°</strong>
      </p>

      <p><strong>Gerçek Uygulamada:</strong> Bu açı çok diktir, otoyollarda pratik değildir. Gerçekte 5-7° kullanılır ve kalan merkezcil kuvvet sürtünme ile sağlanır.</p>

      <hr />

      <h3>Örnek 6: Yarış Pisti - Indianapolis</h3>

      <p>Indianapolis Motor Speedway'in virajları 9° eğimli ve 402 m (1/4 mil) yarıçaplıdır. Sürtünme kullanmadan maksimum hız nedir? (Gerçekte araçlar 380+ km/h gider, sürtünme yardımıyla)</p>

      <p><strong>Çözüm:</strong></p>
      <p>Verilen: θ = 9°, r = 402 m, g = 9.8 m/s²</p>

      <p>
        v = √(rg tan(θ))<br />
        v = √(402 × 9.8 × tan(9°))<br />
        v = √(402 × 9.8 × 0.158)<br />
        v = √(622.3)<br />
        v ≈ <strong>25 m/s</strong> (90 km/h)
      </p>

      <p><strong>Yorum:</strong> Gerçekte yarış araçları 380 km/h hıza ulaşır - bu, çok yüksek sürtünme katsayısına sahip yarış lastikleri sayesindedir (μs &gt; 1).</p>

      <hr />

      <h3>Örnek 7: Karşılaştırmalı Problem</h3>

      <p>50 m yarıçaplı bir viraj için:</p>
      <ol type="a">
        <li>Yatay tasarımda (μs = 0.7) maksimum hız</li>
        <li>20° eğimli tasarımda (sürtünmesiz) ideal hız</li>
      </ol>
      <p>Hangisi daha güvenli ve neden?</p>

      <p><strong>Çözüm:</strong></p>

      <p><strong>a) Yatay:</strong></p>
      <p>v_max = √(μs × g × r) = √(0.7 × 9.8 × 50) = √(343) ≈ <strong>18.5 m/s</strong> (67 km/h)</p>

      <p><strong>b) Eğimli:</strong></p>
      <p>v_ideal = √(rg tan(θ)) = √(50 × 9.8 × tan(20°)) = √(50 × 9.8 × 0.364) = √(178.4) ≈ <strong>13.4 m/s</strong> (48 km/h)</p>

      <p><strong>Karşılaştırma:</strong></p>
      <ul>
        <li>Yatay viraj daha yüksek hıza izin veriyor gibi görünüyor</li>
        <li>ANCAK yatay viraj %100 sürtünmeye bağlı (yağmurda tehlikeli)</li>
        <li>Eğimli viraj sürtünmeye bağlı değil (yağmurda güvenli)</li>
        <li>Eğimli virajda sürtünme eklenirse hız 18.5 m/s'yi geçebilir</li>
        <li><strong>Sonuç:</strong> Eğimli viraj daha güvenlidir</li>
      </ul>

      <hr />

      <h3>Örnek 8: Gerçek Hayat - Buz Pistinde Maksimum Hız</h3>

      <p>Buz pistinde sürtünme katsayısı μs = 0.1'dir. 30 m yarıçaplı bir virajı maksimum kaç km/h hızla dönebilirsiniz?</p>

      <p><strong>Çözüm:</strong></p>
      <p>v_max = √(μs × g × r) = √(0.1 × 9.8 × 30) = √(29.4) ≈ <strong>5.4 m/s</strong> ≈ <strong>19.4 km/h</strong></p>

      <p>Çok yavaş! Bu yüzden buzlu yollarda viraj dönmek çok tehlikelidir.</p>

      <h2>Problem Çözme Stratejileri</h2>

      <StepGuide title="Viraj Problemleri İçin Adımlar">
        <Step number={1} title="Viraj Türünü Belirleyin">
          <ul>
            <li>Yatay mı, eğimli mi?</li>
            <li>Sürtünme var mı, yok mu?</li>
            <li>İdeal hız mı, maksimum hız mı sorulmuş?</li>
          </ul>
        </Step>

        <Step number={2} title="Serbest Cisim Diyagramı Çizin">
          <ul>
            <li>Tüm kuvvetleri gösterin (W, N, fs)</li>
            <li>Bileşenlere ayırın (gerekirse)</li>
            <li>Yönleri belirleyin</li>
          </ul>
        </Step>

        <Step number={3} title="Uygun Formülü Seçin">
          <p><strong>Yatay viraj:</strong></p>
          <ul>
            <li>v_max = √(μsgr)</li>
          </ul>
          <p><strong>Eğimli viraj (sürtünmesiz):</strong></p>
          <ul>
            <li>tan(θ) = v²/(rg)</li>
            <li>v = √(rg tan(θ))</li>
          </ul>
          <p><strong>Eğimli viraj (sürtünmeli):</strong></p>
          <ul>
            <li>Daha karmaşık, bileşenleri ayrı ayrı analiz edin</li>
          </ul>
        </Step>

        <Step number={4} title="Birimleri Kontrol Edin">
          <ul>
            <li>Hız: m/s veya km/h? (3.6 ile çevirin)</li>
            <li>Açı: Derece veya radyan? (Calculator modunu kontrol edin)</li>
            <li>g = 9.8 m/s² (veya 10 m/s² yaklaşımı)</li>
          </ul>
        </Step>

        <Step number={5} title="Fiziksel Anlamı Yorumlayın">
          <ul>
            <li>Sonuç mantıklı mı?</li>
            <li>Gerçek hayatla uyuşuyor mu?</li>
            <li>Sınır durumları kontrol edin</li>
          </ul>
        </Step>
      </StepGuide>

      <Callout type="tip" title="Hızlı Kontrol">
        <p><strong>Yatay virajda tipik hızlar:</strong></p>
        <ul>
          <li>μs = 0.3 (buzlu): ~10-20 km/h</li>
          <li>μs = 0.6 (ıslak): ~50-80 km/h</li>
          <li>μs = 0.8 (kuru): ~80-120 km/h</li>
          <li>μs &gt; 1.0 (yarış lastiği): 150+ km/h</li>
        </ul>
        <p>Sonucunuz bu aralıklarda değilse hesabı kontrol edin!</p>
      </Callout>

      <h2>Gerçek Hayat Uygulamaları</h2>

      <ComparisonTable
        title="Farklı Yol Tiplerinde Viraj Tasarımı"
        rowLabels={['Şehir içi', 'Otoyol', 'Dağ yolu', 'Yarış pisti', 'Velodrom']}
        columns={[
          {
            header: 'Eğim Açısı',
            rows: ['0-2°', '3-7°', '5-10°', '10-30°', '42-45°']
          },
          {
            header: 'Tasarım Hızı',
            rows: ['40-60 km/h', '100-120 km/h', '60-80 km/h', '200-350 km/h', '60-80 km/h']
          },
          {
            header: 'Özellik',
            rows: [
              'Düşük hız, sürtünme yeterli',
              'Orta eğim, güvenli',
              'Dar virajlar, yüksek eğim',
              'Çok yüksek eğim ve hız',
              'Bisiklet için optimal'
            ]
          }
        ]}
      />

      <p><strong>İlginç Örnekler:</strong></p>
      <ol>
        <li><strong>Daytona International Speedway:</strong> 31° eğim, 370+ km/h</li>
        <li><strong>Nürburgring (Almanya):</strong> Karışık eğimler, en zorlu pist</li>
        <li><strong>Talladega Superspeedway:</strong> 33° eğim, en hızlı oval pist</li>
        <li><strong>Velodrom (Olimpiyat):</strong> 42° eğim, bisiklet için ideal</li>
      </ol>

      <Callout type="success" title="Gerçek Dünya Bağlantısı">
        <p>
          Bir dahaki sefere otoyolda viraj dönerken, yolun hafifçe eğimli olduğunu fark edin. Bu tasarım tesadüf değil - mühendislerin v² = rg tan(θ) formülünü kullanarak yaptığı hassas hesaplamalardır. Sizi güvenle evinize ulaştıran fizik yasalarıdır!
        </p>
      </Callout>

      <h2>Özet ve Formül Kartı</h2>

      <KeyConcepts title="Öğrendikleriniz">
        <KeyConcept term="Yatay viraj">
          Merkezcil kuvveti sadece sürtünme sağlar, v_max = √(μsgr)
        </KeyConcept>
        <KeyConcept term="Eğimli viraj">
          Normal kuvvet bileşeni katkı sağlar, daha güvenli
        </KeyConcept>
        <KeyConcept term="İdeal eğim açısı">
          tan(θ) = v²/(rg), sürtünme gerektirmez
        </KeyConcept>
        <KeyConcept term="Sürtünme etkisi">
          Yağmurda azalır, güvenli hız düşer
        </KeyConcept>
        <KeyConcept term="Tasarım prensibi">
          Yüksek hızlar için eğimli viraj gereklidir
        </KeyConcept>
        <KeyConcept term="Güvenlik">
          Eğimli virajlar daha az sürtünmeye bağlıdır
        </KeyConcept>
      </KeyConcepts>

      <CodeBlock language="latex" filename="Viraj Formülleri - Hızlı Referans">
{`YATAY VİRAJ:
Merkezcil kuvvet: fs = mv²/r
Maksimum hız: v_max = √(μs × g × r)

EĞİMLİ VİRAJ (Sürtünmesiz):
İdeal açı: tan(θ) = v² / (rg)
İdeal hız: v = √(rg tan(θ))

Normal kuvvet: N = mg / cos(θ)

Bileşenler:
- Yatay: N sin(θ) = mv²/r
- Dikey: N cos(θ) = mg

SINIRLAMA ŞARTLARI:
Kaymama: fs ≤ μs × N
Güvenli hız: v ≤ √(μs × g × r)  [yatay]
           v ≤ √(rg tan(θ))   [eğimli-ideal]

SABİTLER:
g = 9.8 m/s² (≈ 10 m/s²)
1 m/s = 3.6 km/h`}
      </CodeBlock>

      <Callout type="success" title="Tebrikler - Batch 2 Tamamlandı!">
        <p>
          Çembersel hareketin en uygulamalı konusu olan virajları başarıyla tamamladınız! Merkezcil ivme, merkezcil kuvvet, düzgün ve düzgün değişen çembersel hareket, ve virajlarda hareketi öğrendiniz. Artık fizik yasalarının günlük hayattaki en pratik uygulamalarından birini anlıyorsunuz!
        </p>
        <p><strong>Şimdiye kadar öğrendikleriniz:</strong></p>
        <ul>
          <li>Batch 1: Açısal büyüklükler, kinematik, periyot/frekans</li>
          <li>Batch 2: Merkezcil kavramlar, düzgün/değişen hareket, virajlar</li>
        </ul>
        <p><strong>Bir sonraki batchlerde:</strong> Dikey düzlemde çembersel hareket, konik sarkaç, uydu hareketi ve daha fazlası!</p>
      </Callout>

      <p><strong>Bu sayfa ile Batch 2 tamamlanmıştır. İyi çalışmalar!</strong> 🎓</p>
    </article>
  );
}
// AI:SAFE-EDIT END
