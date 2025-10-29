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
  slug: 'merkezcil-ivme',
  title: 'Merkezcil İvme (aₘ)',
  order: 6,
  section: 'physics-12',
  description: 'Merkezcil ivme kavramı, formül türetmesi ve problem çözme',
  estimatedMinutes: 12,
  objectives: [
    'Merkezcil ivme kavramını anlamak',
    'Formül türetmelerini öğrenmek',
    'Teğetsel ve merkezcil ivme arasındaki farkı kavramak',
    'Problem çözme becerisi kazanmak'
  ]
};

// AI:SAFE-EDIT START - Lesson content
export default function MerkezciIvmeLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Bir arabanın virajı dönerken hissettiğiniz o "dışarıya itilme" hissi nereden gelir? Ya da lunaparkta dönme dolaba bindiğinizde kenara yapışıyor gibi olmanız? Aslında bu durumların arkasında <strong>merkezcil ivme</strong> vardır. Çembersel harekette hız her ne kadar büyüklük olarak sabit kalsa bile, yönü sürekli değişir - ve bu değişim bir ivme gerektirir.
      </p>

      <p>
        Bu derste, çembersel hareketin en kritik kavramlarından biri olan merkezcil ivmeyi derinlemesine inceleyeceğiz. İvmenin yalnızca hız değişimi değil, yön değişimi de yarattığını göreceğiz.
      </p>

      <Callout type="info" title="Merkezcil İvme Nedir?">
        <p>
          Merkezcil ivme, çembersel hareket yapan bir cismin hız vektörünün yönündeki değişimden kaynaklanan ivmedir. Her zaman çemberin merkezine doğru yönelir ve büyüklüğü cismin hızı ve çemberin yarıçapı ile belirlenir.
        </p>
      </Callout>

      <h2>Merkezcil İvmenin Temel Özellikleri</h2>

      <p>
        Merkezcil ivme, çembersel hareketin vazgeçilmez bir parçasıdır. <strong>Düzgün çembersel harekette</strong> (yani hızın büyüklüğü sabit olduğunda bile) cisim sürekli ivmelenir - çünkü hızın yönü değişir. İşte merkezcil ivmenin temel özellikleri:
      </p>

      <ol>
        <li><strong>Yön</strong>: Her zaman çemberin merkezine doğrudur</li>
        <li><strong>Büyüklük</strong>: Hızın karesi ile doğru, yarıçap ile ters orantılıdır</li>
        <li><strong>Varlık nedeni</strong>: Hız vektörünün yön değişimi</li>
        <li><strong>Süreklilik</strong>: Çembersel hareket devam ettiği sürece vardır</li>
      </ol>

      <p>
        Önemli bir nokta: Merkezcil ivme, cismin hızını artırmaz veya azaltmaz. Sadece yönünü değiştirir. Hızın büyüklüğünü değiştiren ivmeye ise <strong>teğetsel ivme</strong> denir (bunu ilerideki sayfalarda göreceğiz).
      </p>

      <KeyConcepts title="Temel Kavramlar">
        <KeyConcept term="Merkezcil İvme (aₘ)">
          Çembersel harekette hız vektörünün yönündeki değişimden kaynaklanan, merkeze yönelik ivme
        </KeyConcept>
        <KeyConcept term="İvme Yönü">
          Her zaman çemberin merkezine doğru
        </KeyConcept>
        <KeyConcept term="Hız ve İvme İlişkisi">
          Merkezcil ivme hıza dik yöndedir (teğete dik)
        </KeyConcept>
        <KeyConcept term="Teğetsel İvme (aₜ)">
          Hızın büyüklüğünü değiştiren, yörüngeye teğet ivme (merkezcil ivmeden farklı)
        </KeyConcept>
      </KeyConcepts>

      <h2>Merkezcil İvme Formüllerinin Türetilmesi</h2>

      <p>
        Merkezcil ivmenin matematiksel ifadesini iki farklı yoldan elde edebiliriz. Her iki formül de aynı fiziksel olayı farklı değişkenlerle ifade eder.
      </p>

      <StepGuide title="Formül Türetme Adımları">
        <Step number={1} title="Doğrusal Hız Cinsinden Formül">
          <p>
            Çembersel harekette bir Δt süresinde cisim küçük bir yay uzunluğu kadar yol alır. Bu sürede hız vektörü Δθ kadar döner. Hızın büyüklüğü v sabit kaldığı için, hız değişimi sadece yön değişiminden kaynaklanır.
          </p>
          <p>
            Vektör geometrisi ve limit işlemleriyle:
          </p>
          <ul>
            <li>İvme = Hız değişimi / Zaman</li>
            <li>Merkezcil ivme: <strong>aₘ = v² / r</strong></li>
          </ul>
        </Step>

        <Step number={2} title="Açısal Hız Cinsinden Formül">
          <p>
            Doğrusal hız ile açısal hız arasında v = rω ilişkisi vardır. Bunu birinci formülde yerine koyarsak:
          </p>
          <p>
            aₘ = v² / r = (rω)² / r = r²ω² / r = <strong>rω²</strong>
          </p>
        </Step>

        <Step number={3} title="İki Formül Arasındaki Bağlantı">
          <p>
            v = rω bağıntısı her zaman geçerlidir. Bu nedenle:
          </p>
          <ul>
            <li>Eğer doğrusal hız (v) ve yarıçap (r) veriliyse → aₘ = v²/r kullanın</li>
            <li>Eğer açısal hız (ω) ve yarıçap (r) veriliyse → aₘ = rω² kullanın</li>
          </ul>
        </Step>
      </StepGuide>

      <CodeBlock language="latex" filename="Merkezcil İvme Formülleri">
{`Merkezcil İvme Formülleri:

1) aₘ = v² / r        (doğrusal hız cinsinden)

2) aₘ = r ω²          (açısal hız cinsinden)

3) v = r ω            (bağlantı formülü)

Birimler:
- aₘ: m/s² (metre/saniyekare)
- v: m/s (metre/saniye)
- r: m (metre)
- ω: rad/s (radyan/saniye)`}
      </CodeBlock>

      <Callout type="warning" title="Yaygın Hata!">
        <p>
          Merkezcil ivme formülünde v²/r ifadesinde v²'nin paydada değil, payda olduğuna dikkat edin! Hız arttıkça merkezcil ivme de artar. Ayrıca yarıçap büyüdükçe (r arttıkça) merkezcil ivme azalır - büyük çemberler daha az ivme gerektirir.
        </p>
      </Callout>

      <h2>Teğetsel İvme vs Merkezcil İvme</h2>

      <p>
        Çembersel harekette iki tür ivme olabilir ve bunları karıştırmamak çok önemlidir:
      </p>

      <ComparisonTable
        title="İvme Türleri Karşılaştırması"
        rowLabels={['Yön', 'Etkisi', 'Formül', 'Varlığı', 'Düzgün çembersel harekette', 'Hız vektörüne göre']}
        columns={[
          {
            header: 'Merkezcil İvme (aₘ)',
            rows: [
              'Merkeze doğru',
              'Hızın yönünü değiştirir',
              'aₘ = v²/r = rω²',
              'Her çembersel harekette vardır',
              'Var (sabit)',
              'Dik'
            ]
          },
          {
            header: 'Teğetsel İvme (aₜ)',
            rows: [
              'Yörüngeye teğet',
              'Hızın büyüklüğünü değiştirir',
              'aₜ = r·α',
              'Sadece hızlanma/yavaşlama varsa',
              'Yok (sıfır)',
              'Paralel'
            ]
          }
        ]}
      />

      <Callout type="tip" title="Hatırlama İpucu">
        <p>
          Merkezcil = "Merkeze yönelen" → Yön değiştirir<br />
          Teğetsel = "Teğete paralel" → Büyüklük değiştirir
        </p>
        <p>
          Arabada gaza basınca: Teğetsel ivme (hızlanırsınız)<br />
          Arabada direksiyonu çevirince: Merkezcil ivme (yön değiştirirsiniz)
        </p>
      </Callout>

      <h2>Problem Örnekleri</h2>

      <h3>Örnek 1: Temel Hesaplama</h3>

      <p>
        Bir araç 20 m/s hızla 50 m yarıçaplı dairesel bir yolu dönüyor. Merkezcil ivmesi kaç m/s²'dir?
      </p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Verilen: v = 20 m/s, r = 50 m<br />
        İstenen: aₘ = ?
      </p>
      <p>
        aₘ = v²/r = (20)² / 50 = 400 / 50 = <strong>8 m/s²</strong>
      </p>
      <p>
        Cevap: Aracın merkezcil ivmesi 8 m/s²'dir (merkeze doğru).
      </p>

      <hr />

      <h3>Örnek 2: Açısal Hızdan Hesaplama</h3>

      <p>
        Bir CD 5 rad/s açısal hızla dönüyor. CD'nin merkezden 6 cm uzaklıktaki bir noktanın merkezcil ivmesi nedir?
      </p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Verilen: ω = 5 rad/s, r = 6 cm = 0.06 m<br />
        İstenen: aₘ = ?
      </p>
      <p>
        Açısal hız verildiğinde: aₘ = rω²<br />
        aₘ = 0.06 × (5)² = 0.06 × 25 = <strong>1.5 m/s²</strong>
      </p>

      <hr />

      <h3>Örnek 3: Hız ve Yarıçap Değişimi</h3>

      <p>
        Bir cisim 10 m yarıçaplı yörüngede 5 m/s hızla dönüyor. Eğer hız 2 katına çıkarılırsa merkezcil ivme kaç kat olur?
      </p>

      <p><strong>Çözüm:</strong></p>
      <p>
        İlk durum: aₘ₁ = v²/r<br />
        Son durum: aₘ₂ = (2v)²/r = 4v²/r
      </p>
      <p>
        aₘ₂/aₘ₁ = (4v²/r) / (v²/r) = <strong>4 kat</strong>
      </p>

      <Callout type="info" title="Kare İlişkisi">
        <p>
          Merkezcil ivme hızın karesi ile orantılıdır. Hız 2 katına çıkarsa ivme 4 kat, hız 3 katına çıkarsa ivme 9 kat artar!
        </p>
      </Callout>

      <hr />

      <h3>Örnek 4: Yarıçap Etkisi</h3>

      <p>
        Aynı hızla giden iki araç farklı yarıçaplı virajları dönüyor. Birinci aracın yolu r, ikincisinin yolu 2r yarıçaplı. Merkezcil ivmeleri nasıl karşılaştırılır?
      </p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Birinci araç: aₘ₁ = v²/r<br />
        İkinci araç: aₘ₂ = v²/(2r) = (1/2) × v²/r
      </p>
      <p>
        aₘ₁/aₘ₂ = 2 → Birinci aracın merkezcil ivmesi 2 kat daha büyüktür.
      </p>
      <p>
        <strong>Yorum:</strong> Büyük yarıçaplı virajlar daha konforludur çünkü daha az ivme gerektirir.
      </p>

      <hr />

      <h3>Örnek 5: Gerçek Hayat - Lunapark</h3>

      <p>
        Bir lunapark dönme dolabı 12 m yarıçaplı olup dakikada 3 tur atıyor. En dış noktada bulunan bir kişinin merkezcil ivmesi kaç m/s²'dir?
      </p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Verilen: r = 12 m, f = 3 tur/dk = 3/60 tur/s = 0.05 Hz<br />
        İstenen: aₘ = ?
      </p>
      <p>
        Önce açısal hızı bulalım:<br />
        ω = 2πf = 2π × 0.05 = 0.314 rad/s
      </p>
      <p>
        aₘ = rω² = 12 × (0.314)² = 12 × 0.0986 = <strong>1.18 m/s²</strong>
      </p>
      <p>
        Bu değer yerçekimi ivmesinin (g = 9.8 m/s²) yaklaşık 1/8'i kadardır - oldukça yumuşak bir ivme.
      </p>

      <hr />

      <h3>Örnek 6: Birim Dönüşümü</h3>

      <p>
        Bir yarış arabası 180 km/h hızla 200 m yarıçaplı bir virajı dönüyor. Merkezcil ivmesi nedir?
      </p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Önce hızı m/s'ye çevirelim:<br />
        v = 180 km/h = 180/3.6 = 50 m/s
      </p>
      <p>
        aₘ = v²/r = (50)²/200 = 2500/200 = <strong>12.5 m/s²</strong>
      </p>
      <p>
        Bu, yerçekimi ivmesinden (9.8 m/s²) bile büyük! Formula 1 araçlarında bu değer 5g'ye kadar çıkabilir.
      </p>

      <h2>Özet ve Önemli Noktalar</h2>

      <KeyConcepts title="Öğrendikleriniz">
        <KeyConcept term="Merkezcil ivme her zaman merkeze yönelir">
          ve hızın yönünü değiştirir
        </KeyConcept>
        <KeyConcept term="İki formül">
          aₘ = v²/r (doğrusal hız) ve aₘ = rω² (açısal hız)
        </KeyConcept>
        <KeyConcept term="Hız ile kare orantılı">
          Hız 2 katına çıkarsa ivme 4 kat artar
        </KeyConcept>
        <KeyConcept term="Yarıçap ile ters orantılı">
          Büyük çemberler daha az ivme gerektirir
        </KeyConcept>
        <KeyConcept term="Teğetsel ivmeden farkı">
          Merkezcil yönü, teğetsel büyüklüğü değiştirir
        </KeyConcept>
        <KeyConcept term="Düzgün çembersel harekette">
          Merkezcil ivme var, teğetsel ivme yok
        </KeyConcept>
      </KeyConcepts>

      <Callout type="success" title="Tebrikler!">
        <p>
          Merkezcil ivme kavramını başarıyla tamamladınız! Şimdi bu ivmeyi oluşturan kuvveti öğrenmeye hazırsınız: Merkezcil Kuvvet. Bir sonraki sayfada görüşmek üzere!
        </p>
      </Callout>

      <p>
        <strong>Sonraki Sayfa:</strong> Merkezcil Kuvvet (Fₘ) - Bu ivmeyi yaratan kuvvet nedir?
      </p>
    </article>
  );
}
// AI:SAFE-EDIT END
