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
  slug: 'merkezcil-kuvvet',
  title: 'Merkezcil Kuvvet (Fₘ)',
  order: 7,
  section: 'physics-12',
  description: 'Merkezcil kuvvet kavramı, fiziksel kaynaklar ve problem çözme',
  estimatedMinutes: 14,
  objectives: [
    'Merkezcil kuvvet kavramını anlamak',
    'Fiziksel kaynaklarını öğrenmek',
    'Farklı durumlarda merkezcil kuvveti tanımak',
    'Problem çözme becerisi kazanmak'
  ]
};

// AI:SAFE-EDIT START - Lesson content
export default function MerkezciKuvvetLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Bir taşı ipe bağlayıp başınızın üzerinde döndürdüğünüzde, ipin size doğru çektiğini hissedersiniz. Peki ya taş? Taş da sizden uzaklaşmak mı ister? Aslında hayır! Taş düz bir yolda ilerlemeye çalışır ama ip onu merkeze doğru çeker. İşte bu çekme kuvveti <strong>merkezcil kuvvet</strong>tir.
      </p>

      <p>
        Merkezcil kuvvet, çembersel hareketi mümkün kılan kuvvettir. Önceki sayfada öğrendiğimiz merkezcil ivmeyi yaratan şey budur. Bu derste, merkezcil kuvvetin fiziksel kaynaklarını, hesaplama yöntemlerini ve gerçek hayattaki örneklerini göreceğiz.
      </p>

      <Callout type="warning" title="ÇOK ÖNEMLİ - Sık Yapılan Hata!">
        <p>
          Merkezcil kuvvet, ayrı bir "kuvvet tipi" değildir! Sürtünme kuvveti, yerçekimi kuvveti, gerilme kuvveti gibi temel kuvvetlerin yanında duran beşinci bir kuvvet türü yoktur. Merkezcil kuvvet, bir cismi çembersel yörüngede tutan NET kuvvetin merkezsel bileşenine verilen isimdir. Kaynağı her durumda farklı olabilir: ip gerilimi, sürtünme, yerçekimi, manyetik kuvvet vb.
        </p>
      </Callout>

      <h2>Merkezcil Kuvvet Nedir?</h2>

      <p>
        Merkezcil kuvvet, Newton'un 2. yasasının çembersel harekete uygulanmasıdır. Her ivme bir kuvvet gerektirir ve merkezcil ivme de merkezcil kuvvet gerektirir:
      </p>

      <p><strong>F = ma</strong> (Newton'un 2. Yasası)</p>

      <p>Çembersel harekette: <strong>Fₘ = maₘ</strong></p>

      <p>Önceki sayfada öğrendiğimiz merkezcil ivme formüllerini kullanarak:</p>

      <CodeBlock language="latex" filename="Merkezcil Kuvvet Formülleri">
{`Merkezcil Kuvvet:

1) Fₘ = m × aₘ          (temel formül)

2) Fₘ = m × v² / r      (doğrusal hız cinsinden)

3) Fₘ = m × r × ω²      (açısal hız cinsinden)

Bağlantılar:
- F = ma (Newton 2)
- aₘ = v²/r = rω²
- v = rω

Birimler:
- Fₘ: N (Newton)
- m: kg (kilogram)
- v: m/s
- r: m
- ω: rad/s`}
      </CodeBlock>

      <KeyConcepts title="Temel Kavramlar">
        <KeyConcept term="Merkezcil Kuvvet (Fₘ)">
          Çembersel hareketi sağlayan, merkeze yönelik NET kuvvet
        </KeyConcept>
        <KeyConcept term="Fiziksel Kaynak">
          İp gerilimi, sürtünme, yerçekimi, elektrik kuvveti vb. olabilir
        </KeyConcept>
        <KeyConcept term="Yön">
          Her zaman çemberin merkezine doğru
        </KeyConcept>
        <KeyConcept term="Büyüklük">
          Kütle, hız ve yarıçapa bağlı (Fₘ = mv²/r)
        </KeyConcept>
      </KeyConcepts>

      <h2>Merkezcil Kuvvetin Fiziksel Kaynakları</h2>

      <p>Merkezcil kuvvet farklı durumlarda farklı fiziksel kuvvetlerden kaynaklanır. İşte bazı örnekler:</p>

      <ComparisonTable
        title="Merkezcil Kuvvet Kaynakları"
        rowLabels={['İple bağlı cisim', 'Yatay viraj', 'Eğimli viraj', 'Yörüngede uydu', 'Elektronun hareketi', 'Dikey düzlemde dönen cisim']}
        columns={[
          {
            header: 'Merkezcil Kuvveti Sağlayan',
            rows: [
              'İp gerilme kuvveti (T)',
              'Sürtünme kuvveti (fs)',
              'Normal kuvvet bileşeni + sürtünme',
              'Yerçekimi kuvveti (Fg)',
              'Manyetik kuvvet (Fm)',
              'Gerilme + Yerçekimi bileşeni'
            ]
          },
          {
            header: 'Örnek',
            rows: [
              'Taşlı sapan, çekiç atışı',
              'Arabanın virajı dönmesi',
              'Banked virajlar, velodrom',
              'Ay\'ın Dünya etrafında dönmesi',
              'Siklotron, parçacık hızlandırıcı',
              'Lunapark dönme dolap'
            ]
          }
        ]}
      />

      <Callout type="tip" title="Gerçek Hayat Bağlantısı">
        <p>
          Araba virajı dönerken, lastikler ile yol arasındaki sürtünme kuvveti merkezcil kuvveti sağlar. Yağışlı havada sürtünme azalır, bu yüzden aynı hızda virajı dönerken araba kayabilir - merkezcil kuvvet yetersiz kalır!
        </p>
      </Callout>

      <h2>3D Görselleştirme</h2>

      <Figure
        src="/images/physics/merkezcil-kuvvet-3d.png"
        alt="Merkezcil kuvvet 3D gösterimi - cismin çembersel hareketi ve kuvvet vektörleri"
        caption="3D Animasyon: Çembersel hareket yapan cisimde hız vektörü (yeşil, teğet yönde), merkezcil kuvvet (kırmızı, merkeze doğru) ve merkezcil ivme (turuncu) gösterilmektedir. Hız vektörü sürekli yönünü değiştirir, merkezcil kuvvet her zaman merkeze işaret eder."
        width={800}
        height={600}
      />

      <p><strong>3D Animasyon Gereksinimleri:</strong></p>
      <ul>
        <li>Yatay düzlemde çembersel hareket yapan mavi küre</li>
        <li>Çember merkezi (kırmızı nokta) ve yörünge (gri çizgi)</li>
        <li>Hız vektörü (yeşil ok, teğet yönde)</li>
        <li>Merkezcil kuvvet (kırmızı kalın ok, merkeze doğru)</li>
        <li>Merkezcil ivme (turuncu ok, Fₘ ile aynı yönde)</li>
        <li>İnteraktif kontroller: Hız, kütle, yarıçap kaydırıcıları</li>
      </ul>

      <h2>Problem Örnekleri</h2>

      <h3>Örnek 1: Yatay Düzlemde İple Bağlı Cisim</h3>

      <p>0.5 kg kütleli bir cisim 2 m uzunluğundaki bir ipe bağlı olarak yatay düzlemde 4 m/s sabit hızla dönüyor. İpteki gerilme kuvveti kaç Newton'dur?</p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Verilen: m = 0.5 kg, r = 2 m, v = 4 m/s<br />
        İstenen: T = Fₘ = ?
      </p>

      <p>İpteki gerilme kuvveti merkezcil kuvveti sağlar:</p>
      <p>
        Fₘ = mv²/r = (0.5 × 4²) / 2 = (0.5 × 16) / 2 = 8 / 2 = <strong>4 N</strong>
      </p>

      <p>Cevap: İpteki gerilme kuvveti 4 Newton'dur.</p>

      <hr />

      <h3>Örnek 2: Kütle Değişiminin Etkisi</h3>

      <p>Yukarıdaki örnekte, cismin kütlesi 2 katına çıkarılırsa ipteki gerilme kuvveti kaç olur?</p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Yeni kütle: m' = 2 × 0.5 = 1 kg<br />
        Fₘ' = m'v²/r = (1 × 4²) / 2 = 16 / 2 = <strong>8 N</strong>
      </p>

      <p>Kuvvet 2 katına çıktı. Merkezcil kuvvet kütle ile doğru orantılıdır.</p>

      <Callout type="info" title="Orantılar">
        <p>Merkezcil Kuvvet:</p>
        <ul>
          <li>Kütle ile DOĞRU orantılı (m → 2m ise Fₘ → 2Fₘ)</li>
          <li>Hızın karesi ile DOĞRU orantılı (v → 2v ise Fₘ → 4Fₘ)</li>
          <li>Yarıçap ile TERS orantılı (r → 2r ise Fₘ → Fₘ/2)</li>
        </ul>
      </Callout>

      <hr />

      <h3>Örnek 3: Hız Değişiminin Etkisi</h3>

      <p>Örnek 1'deki cismin hızı 4 m/s'den 6 m/s'ye çıkarılırsa ipteki gerilme ne olur?</p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Fₘ₁ = mv₁²/r = (0.5 × 4²) / 2 = 4 N (biliyoruz)<br />
        Fₘ₂ = mv₂²/r = (0.5 × 6²) / 2 = (0.5 × 36) / 2 = 18 / 2 = <strong>9 N</strong>
      </p>

      <p>Hız 1.5 katına çıktı ama kuvvet (1.5)² = 2.25 kat arttı.</p>

      <p><strong>Oran Yöntemi:</strong></p>
      <p>
        Fₘ₂/Fₘ₁ = v₂²/v₁² = (6/4)² = (1.5)² = 2.25<br />
        Fₘ₂ = 2.25 × 4 = <strong>9 N</strong>
      </p>

      <hr />

      <h3>Örnek 4: Yarıçap Değişiminin Etkisi</h3>

      <p>2 kg kütleli bir cisim 10 m/s hızla farklı yarıçaplı iki çemberde dönüyor. İlk çemberin yarıçapı 5 m, ikincisinin 10 m. Merkezcil kuvvetleri karşılaştırın.</p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Fₘ₁ = mv²/r₁ = (2 × 10²) / 5 = 200 / 5 = <strong>40 N</strong><br />
        Fₘ₂ = mv²/r₂ = (2 × 10²) / 10 = 200 / 10 = <strong>20 N</strong>
      </p>

      <p>Yarıçap 2 katına çıkınca merkezcil kuvvet yarıya düştü.</p>

      <p><strong>Yorum:</strong> Büyük çemberlerde aynı hızı korumak için daha az kuvvet gerekir. Bu yüzden otoyollarda virajlar büyük yarıçaplı yapılır.</p>

      <hr />

      <h3>Örnek 5: Açısal Hızdan Hesaplama</h3>

      <p>200 g kütleli bir cisim 50 cm yarıçaplı yörüngede 10 rad/s açısal hızla dönüyor. Merkezcil kuvvet nedir?</p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Verilen: m = 200 g = 0.2 kg, r = 50 cm = 0.5 m, ω = 10 rad/s<br />
        İstenen: Fₘ = ?
      </p>

      <p>Açısal hız verildiğinde:</p>
      <p>Fₘ = mrω² = 0.2 × 0.5 × (10)² = 0.2 × 0.5 × 100 = <strong>10 N</strong></p>

      <hr />

      <h3>Örnek 6: Gerçek Hayat - Araba Virajı</h3>

      <p>1500 kg kütleli bir araba 72 km/h hızla 80 m yarıçaplı yatay bir virajı dönüyor. Lastiğin yola uygulaması gereken sürtünme kuvveti kaç Newton'dur?</p>

      <p><strong>Çözüm:</strong></p>
      <p>Önce birimleri düzenleyelim:</p>
      <ul>
        <li>m = 1500 kg</li>
        <li>v = 72 km/h = 72/3.6 = 20 m/s</li>
        <li>r = 80 m</li>
      </ul>

      <p>Sürtünme kuvveti merkezcil kuvveti sağlamalıdır:</p>
      <p>
        fs = Fₘ = mv²/r = (1500 × 20²) / 80 = (1500 × 400) / 80 = 600,000 / 80 = <strong>7500 N</strong>
      </p>

      <p>Bu çok büyük bir kuvvet! (Yaklaşık 750 kg'lık bir ağırlığın kuvveti kadar)</p>

      <Callout type="warning" title="Güvenlik Uyarısı">
        <p>
          Yağmurlu havada sürtünme katsayısı azalır. Eğer lastik-yol sürtünmesi bu kadar büyük bir kuvvet sağlayamazsa, araba kaymaya başlar ve virajdan çıkabilir. Bu yüzden yağışlı havada yavaş sürülmelidir!
        </p>
      </Callout>

      <hr />

      <h3>Örnek 7: Karşılaştırma Problemi</h3>

      <p>İki özdeş cisim farklı koşullarda çembersel hareket yapıyor:</p>
      <ul>
        <li>Cisim A: 5 m/s hızla 2 m yarıçaplı çemberde</li>
        <li>Cisim B: 10 m/s hızla 8 m yarıçaplı çemberde</li>
      </ul>

      <p>Merkezcil kuvvetleri karşılaştırın (kütleleri m olsun).</p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Fₘᴬ = mv²/r = m × 5² / 2 = m × 25/2 = 12.5m<br />
        Fₘᴮ = mv²/r = m × 10² / 8 = m × 100/8 = 12.5m
      </p>

      <p><strong>Fₘᴬ = Fₘᴮ</strong> → İki durumda da merkezcil kuvvet eşittir!</p>

      <p><strong>Sonuç:</strong> Hız 2 katına çıkarken yarıçap da 4 katına çıkarsa (çünkü v² etkisi), merkezcil kuvvet aynı kalır.</p>

      <h2>İp Koparsa Ne Olur? (Fikir Deneyi)</h2>

      <StepGuide title="İp Kopma Deneyi Analizi">
        <Step number={1} title="Başlangıç Durumu">
          <p>Bir taşı ipe bağlayıp başınızın üzerinde yatay düzlemde döndürüyorsunuz. İp merkeze doğru çekerek merkezcil kuvveti sağlıyor.</p>
        </Step>

        <Step number={2} title="İp Koptuğunda">
          <ul>
            <li>Merkezcil kuvvet aniden sıfır olur</li>
            <li>Taş artık çembersel yörüngede kalamaz</li>
            <li>Newton'un 1. Yasası devreye girer: Cisim sabit hızla düz yolda hareket eder</li>
            <li>Taş kopma anındaki hız yönünde (yörüngeye teğet) doğrusal hareket yapar</li>
          </ul>
        </Step>

        <Step number={3} title="Sonuç">
          <p><strong>Önemli:</strong> Taş dışarı "fırlamaz" - sadece çemberi terk edip teğet yönde gider!</p>
        </Step>
      </StepGuide>

      <Callout type="tip" title="Yaygın Yanılgı">
        <p>
          Çoğu insan taşın "dışarıya fırladığını" düşünür. Aslında dışarı doğru bir kuvvet yoktur. Taş sadece doğal eğilimini izler: Düz yolda hareket etmek. İp varken merkeze çekiliyordu, ip kopunca çemberde tutacak kuvvet kalmadı, düz yola geçti.
        </p>
      </Callout>

      <h2>Özet ve Formül Tablosu</h2>

      <KeyConcepts title="Öğrendikleriniz">
        <KeyConcept term="Merkezcil kuvvet ayrı bir kuvvet türü DEĞİL">
          Net kuvvetin merkezsel bileşenidir
        </KeyConcept>
        <KeyConcept term="Kaynağı duruma göre değişir">
          İp gerilimi, sürtünme, yerçekimi vb.
        </KeyConcept>
        <KeyConcept term="Formüller">
          Fₘ = mv²/r = mrω²
        </KeyConcept>
        <KeyConcept term="Hız ile kare ilişkisi">
          v → 2v ise Fₘ → 4Fₘ
        </KeyConcept>
        <KeyConcept term="Kütle ile doğru orantılı">
          m → 2m ise Fₘ → 2Fₘ
        </KeyConcept>
        <KeyConcept term="Yarıçap ile ters orantılı">
          r → 2r ise Fₘ → Fₘ/2
        </KeyConcept>
      </KeyConcepts>

      <CodeBlock language="latex" filename="Hızlı Formül Referansı">
{`Merkezcil Kuvvet (Fₘ):

Temel Formül:     Fₘ = m × aₘ

Doğrusal Hız:     Fₘ = m × v² / r

Açısal Hız:       Fₘ = m × r × ω²

Periyot:          Fₘ = m × 4π² × r / T²

Frekans:          Fₘ = m × 4π² × r × f²

Bağlantılar:
- v = rω
- ω = 2π/T = 2πf
- T = 1/f`}
      </CodeBlock>

      <Callout type="success" title="Tebrikler!">
        <p>
          Merkezcil kuvvet kavramını ve uygulamalarını başarıyla öğrendiniz! Artık düzgün çembersel hareketin tüm detaylarını incelemeye hazırsınız. Bir sonraki sayfada görüşürüz!
        </p>
      </Callout>

      <p><strong>Sonraki Sayfa:</strong> Düzgün Çembersel Hareket - Sabit hızla dönme</p>
    </article>
  );
}
// AI:SAFE-EDIT END
