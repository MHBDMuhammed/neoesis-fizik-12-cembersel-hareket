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
  slug: 'duzgun-cembersel-hareket',
  title: 'Düzgün Çembersel Hareket',
  order: 8,
  section: 'physics-12',
  description: 'Düzgün çembersel hareketin özellikleri, enerji korunumu ve analiz',
  estimatedMinutes: 11,
  objectives: [
    'Düzgün çembersel hareket kavramını anlamak',
    'Sabit ve değişen büyüklükleri ayırt etmek',
    'Enerji korunumunu kavramak',
    'Problem çözme becerisi kazanmak'
  ]
};

// AI:SAFE-EDIT START - Lesson content
export default function DuzgunCemberselHareketLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Bir saat ibresi, dönen bir CD, yörüngesindeki Ay... Hepsinin ortak özelliği nedir? Hepsi <strong>düzgün çembersel hareket</strong> yapar - yani sabit bir açısal hızla dönerler. Bu hareket türü doğada ve teknolojide çok yaygındır ve anlaşılması önemlidir.
      </p>

      <p>
        Bu derste, çembersel hareketin en basit ve en önemli türünü inceleyeceğiz: Düzgün çembersel hareket. "Düzgün" kelimesi burada ne anlama gelir? Hangi büyüklükler sabittir, hangileri değişir? Bu soruların cevaplarını bulacağız.
      </p>

      <Callout type="info" title="Düzgün Çembersel Hareket">
        <p>
          Düzgün çembersel hareket, açısal hızın (ω) sabit olduğu çembersel harekettir. Bu durumda hızın büyüklüğü (|v|) de sabittir, ancak hız vektörünün yönü sürekli değişir. Açısal ivme sıfır, teğetsel ivme sıfırdır - sadece merkezcil ivme vardır.
        </p>
      </Callout>

      <h2>Düzgün Çembersel Hareketin Tanımı</h2>

      <p><strong>Matematiksel Tanım:</strong></p>
      <ul>
        <li><strong>Açısal hız sabit:</strong> ω = sabit</li>
        <li><strong>Açısal ivme sıfır:</strong> α = 0</li>
        <li><strong>Doğrusal hız büyüklüğü sabit:</strong> |v| = rω = sabit</li>
        <li><strong>Hız yönü değişir:</strong> v vektörü döner</li>
        <li><strong>Teğetsel ivme sıfır:</strong> aₜ = 0</li>
        <li><strong>Merkezcil ivme sabit:</strong> aₘ = v²/r = rω² = sabit</li>
      </ul>

      <KeyConcepts title="Temel Özellikler">
        <KeyConcept term="Sabit Büyüklükler">
          ω (açısal hız), |v| (hız büyüklüğü), aₘ (merkezcil ivme), Fₘ (merkezcil kuvvet), Ek (kinetik enerji)
        </KeyConcept>
        <KeyConcept term="Değişen Büyüklükler">
          Hız vektörü yönü, konum vektörü
        </KeyConcept>
        <KeyConcept term="Sıfır Olan Büyüklükler">
          α (açısal ivme), aₜ (teğetsel ivme)
        </KeyConcept>
        <KeyConcept term="Periyot ve Frekans">
          Sabit - her tur aynı sürede tamamlanır
        </KeyConcept>
      </KeyConcepts>

      <CodeBlock language="latex" filename="Düzgün Çembersel Hareket Formülleri">
{`Düzgün Çembersel Hareket:

ŞARTLAR:
ω = sabit  (açısal hız değişmez)
α = 0      (açısal ivme sıfır)
aₜ = 0     (teğetsel ivme sıfır)

SABİT BÜYÜKLÜKLER:
|v| = rω = sabit           (hız büyüklüğü)
aₘ = v²/r = rω² = sabit    (merkezcil ivme)
Fₘ = mv²/r = sabit         (merkezcil kuvvet)
Ek = ½mv² = sabit          (kinetik enerji)

PERİYOT VE FREKANS:
T = 2π/ω = sabit
f = ω/(2π) = sabit`}
      </CodeBlock>

      <h2>Düzgün vs Değişen Çembersel Hareket</h2>

      <p>Düzgün çembersel hareketi daha iyi anlamak için, değişen çembersel hareketle karşılaştıralım:</p>

      <ComparisonTable
        title="Hareket Türleri Karşılaştırması"
        rowLabels={['Açısal hız (ω)', 'Açısal ivme (α)', 'Hız büyüklüğü', 'Hız yönü', 'Teğetsel ivme (aₜ)', 'Merkezcil ivme (aₘ)', 'Net ivme', 'Kinetik enerji', 'Örnek']}
        columns={[
          {
            header: 'Düzgün Çembersel',
            rows: [
              'Sabit',
              'Sıfır',
              'Sabit',
              'Değişir',
              'Yok (sıfır)',
              'Var (sabit)',
              'aₘ (merkeze doğru)',
              'Sabit',
              'Saat ibresi, CD player'
            ]
          },
          {
            header: 'Düzgün Değişen Çembersel',
            rows: [
              'Değişir (artar veya azalır)',
              'Sabit (sıfırdan farklı)',
              'Değişir',
              'Değişir',
              'Var (aₜ = rα)',
              'Var (değişir)',
              '√(aₜ² + aₘ²)',
              'Değişir',
              'Hızlanan araba motoru'
            ]
          }
        ]}
      />

      <Callout type="tip" title="Hatırlama Kuralı">
        <p><strong>DÜZGÜN = HIZLANMA YOK</strong></p>
        <ul>
          <li>Düzgün çembersel harekette cisim hızlanmaz ve yavaşlamaz</li>
          <li>Sadece yön değişir, büyüklük sabit kalır</li>
          <li>Teğetsel ivme sıfırdır, sadece merkezcil ivme vardır</li>
        </ul>
        <p>Benzetme: Arabada sabit hızla (100 km/h) virajı dönmek → Düzgün çembersel hareket</p>
      </Callout>

      <h2>Hız ve İvme Vektörlerinin Analizi</h2>

      <p>Düzgün çembersel harekette vektörlerin davranışı çok önemlidir. İşte detaylı analiz:</p>

      <StepGuide title="Vektör Analizi Adımları">
        <Step number={1} title="Hız Vektörü (v)">
          <ul>
            <li><strong>Büyüklük:</strong> |v| = rω = sabit (değişmez)</li>
            <li><strong>Yön:</strong> Her an yörüngeye teğet (değişir)</li>
            <li><strong>Rotasyon:</strong> Sürekli döner, büyüklüğü aynı kalır</li>
            <li><strong>Görsel:</strong> Çember üzerinde dönen ok, uzunluğu sabit</li>
          </ul>
        </Step>

        <Step number={2} title="Merkezcil İvme Vektörü (aₘ)">
          <ul>
            <li><strong>Büyüklük:</strong> |aₘ| = v²/r = rω² = sabit (değişmez)</li>
            <li><strong>Yön:</strong> Her an merkeze doğru (hıza dik)</li>
            <li><strong>Özellik:</strong> Hız vektörü ile 90° açı yapar</li>
            <li><strong>Görsel:</strong> Cisimden merkeze işaret eden ok</li>
          </ul>
        </Step>

        <Step number={3} title="Vektörlerin Döngüsü">
          <ul>
            <li>t = 0 anında: v → sağa, aₘ → merkeze</li>
            <li>t = T/4 anında: v → yukarı, aₘ → merkeze</li>
            <li>t = T/2 anında: v → sola, aₘ → merkeze</li>
            <li>t = 3T/4 anında: v → aşağı, aₘ → merkeze</li>
          </ul>
        </Step>

        <Step number={4} title="Teğetsel İvme Yok">
          <ul>
            <li>Teğetsel yönde (hız yönünde) ivme sıfırdır</li>
            <li>Bu yüzden hızın büyüklüğü değişmez</li>
            <li>Eğer aₜ olsaydı, hız artardı veya azalırdı</li>
          </ul>
        </Step>
      </StepGuide>

      <h2>2D Animasyon - Vektör Hareketi</h2>

      <Figure
        src="/images/physics/duzgun-cembersel-hareket-2d.png"
        alt="Düzgün çembersel harekette hız ve ivme vektörleri"
        caption="2D Animasyon: Çember üzerinde dönen cisim (mavi), hız vektörü (yeşil, teğet yönde), merkezcil ivme vektörü (kırmızı, merkeze doğru). Her iki vektör de sürekli döner ama uzunlukları sabit kalır. Yeşil ok sürekli teğet yönde, kırmızı ok her zaman merkeze işaret eder. İki vektör birbirine diktir (90°)."
        width={800}
        height={600}
      />

      <p><strong>Animasyon Gereksinimleri:</strong></p>
      <ul>
        <li>Çember yörüngesi (siyah çizgi, r = 100 px)</li>
        <li>Dönen cisim (mavi daire, 10 px)</li>
        <li>Hız vektörü (yeşil ok, 60 px, teğet yönde)</li>
        <li>Merkezcil ivme (kırmızı kalın ok, 40 px, merkeze doğru)</li>
        <li>İz efekti: Hız vektörünün uç noktasının bıraktığı iz (yeşil kesikli çizgi)</li>
        <li>Kontroller: Hız kaydırıcı, vektör göster/gizle, yavaş çekim</li>
      </ul>

      <p><strong>Pedagojik Notlar:</strong></p>
      <ul>
        <li>"Yeşil ok sürekli döner ama uzunluğu değişmez → Hız büyüklüğü sabit"</li>
        <li>"Kırmızı ok her zaman merkeze işaret eder → Merkezcil ivme"</li>
        <li>"İki vektör birbirine diktir (90°) → v ⊥ aₘ"</li>
      </ul>

      <h2>Enerji Korunumu</h2>

      <p>Düzgün çembersel harekette çok önemli bir özellik: <strong>Kinetik enerji sabittir!</strong></p>

      <p><strong>Neden?</strong></p>
      <p>Kinetik enerji formülü: Ek = ½mv²</p>
      <p>Düzgün çembersel harekette |v| = sabit olduğundan, Ek de sabittir.</p>

      <Callout type="info" title="Enerji ve Kuvvet">
        <p>
          Merkezcil kuvvet hıza dik yönde olduğu için <strong>iş yapmaz</strong> (W = F·d·cosθ, θ = 90° → cos90° = 0).
          İş yapılmadığı için enerji değişmez. Bu yüzden düzgün çembersel hareketi sürdürmek için enerji harcaması gerekmez (sürtünme yoksa).
        </p>
      </Callout>

      <p><strong>Fiziksel Sonuçlar:</strong></p>
      <ul>
        <li>Yörüngedeki uydu sürekli düşer ama hızı değişmez</li>
        <li>Saat ibresi enerji harcamadan döner (mekanik enerji korunur)</li>
        <li>İdeal şartlarda sarkaç sonsuza kadar sallanır</li>
      </ul>

      <CodeBlock language="latex" filename="Enerji Analizi">
{`Düzgün Çembersel Harekette Enerji:

Kinetik Enerji:
Ek = ½mv² = ½m(rω)² = ½mr²ω² = sabit

Merkezcil Kuvvetin İşi:
W = F · d · cosθ
θ = 90° (F ⊥ v)
W = F · d · cos(90°) = 0

İş-Enerji Teoremi:
W_net = ΔEk
0 = ΔEk
ΔEk = 0  →  Ek = sabit`}
      </CodeBlock>

      <h2>Problem Örnekleri</h2>

      <h3>Örnek 1: Temel Düzgün Çembersel Hareket</h3>

      <p>Bir cisim 5 m yarıçaplı çemberde düzgün çembersel hareket yapıyor. Periyodu 4 saniyedir. Hızının büyüklüğü ve merkezcil ivmesi nedir?</p>

      <p><strong>Çözüm:</strong></p>
      <p>
        Verilen: r = 5 m, T = 4 s<br />
        İstenen: v = ?, aₘ = ?
      </p>

      <p>
        v = 2πr/T = (2π × 5) / 4 = 10π/4 = <strong>2.5π ≈ 7.85 m/s</strong>
      </p>

      <p>
        aₘ = v²/r = (2.5π)² / 5 = 6.25π² / 5 ≈ 61.7 / 5 = <strong>12.3 m/s²</strong>
      </p>

      <p>Alternatif: aₘ = 4π²r/T² = 4π² × 5 / 16 = 20π²/16 = <strong>12.3 m/s²</strong></p>

      <hr />

      <h3>Örnek 2: Enerji Hesabı</h3>

      <p>0.8 kg kütleli bir cisim 6 m/s sabit hızla çembersel hareket yapıyor. Kinetik enerjisi ve 5 saniye sonraki kinetik enerjisi nedir?</p>

      <p><strong>Çözüm:</strong></p>
      <p>Ek = ½mv² = ½ × 0.8 × 6² = 0.4 × 36 = <strong>14.4 J</strong></p>

      <p>5 saniye sonra: Düzgün çembersel harekette hız sabittir, dolayısıyla:</p>
      <p>Ek' = <strong>14.4 J</strong> (aynı!)</p>

      <Callout type="tip" title="Önemli Nokta">
        <p>
          Düzgün çembersel harekette kinetik enerji zamana bağlı değildir. İster 5 saniye sonra ister 5 dakika sonra olsun, enerji aynı kalır (sürtünme yoksa).
        </p>
      </Callout>

      <hr />

      <h3>Örnek 3: Açısal Büyüklüklerden Hesaplama</h3>

      <p>Bir disk 120 rpm (devir/dakika) sabit hızla dönüyor. Merkezden 20 cm uzaklıktaki bir noktanın doğrusal hızı ve merkezcil ivmesi nedir?</p>

      <p><strong>Çözüm:</strong></p>
      <p>Önce açısal hızı rad/s'ye çevirelim:</p>
      <p>ω = 120 rpm = 120/60 rev/s = 2 rev/s = 2 × 2π rad/s = <strong>4π rad/s</strong></p>

      <p>v = rω = 0.2 × 4π = <strong>0.8π ≈ 2.51 m/s</strong></p>

      <p>aₘ = rω² = 0.2 × (4π)² = 0.2 × 16π² ≈ 0.2 × 157.9 = <strong>31.6 m/s²</strong></p>

      <hr />

      <h3>Örnek 4: Karşılaştırma</h3>

      <p>Aynı çemberde (r = 10 m) iki cisim düzgün çembersel hareket yapıyor:</p>
      <ul>
        <li>Cisim A: T = 5 s</li>
        <li>Cisim B: T = 10 s</li>
      </ul>

      <p>Hızlarını ve merkezcil ivmelerini karşılaştırın.</p>

      <p><strong>Çözüm:</strong></p>
      <p>
        vₐ = 2πr/Tₐ = 2π×10/5 = 4π m/s<br />
        vᵦ = 2πr/Tᵦ = 2π×10/10 = 2π m/s<br />
        <strong>vₐ = 2vᵦ</strong> (A cismi 2 kat hızlı)
      </p>

      <p>
        aₘₐ = vₐ²/r = (4π)²/10 = 16π²/10 m/s²<br />
        aₘᵦ = vᵦ²/r = (2π)²/10 = 4π²/10 m/s²<br />
        <strong>aₘₐ = 4aₘᵦ</strong> (A cismi 4 kat fazla ivme)
      </p>

      <p><strong>Sonuç:</strong> Periyot yarıya inerse hız 2 kat, ivme 4 kat artar.</p>

      <hr />

      <h3>Örnek 5: Gerçek Hayat - Dünya'nın Dönüşü</h3>

      <p>Dünya ekvatorunda bir nokta (r ≈ 6400 km) yaklaşık 24 saatte bir tur atar (düzgün çembersel hareket). Bu noktanın doğrusal hızı ve merkezcil ivmesi nedir?</p>

      <p><strong>Çözüm:</strong></p>
      <p>
        r = 6400 km = 6.4 × 10⁶ m<br />
        T = 24 saat = 24 × 3600 = 86400 s
      </p>

      <p>
        v = 2πr/T = (2π × 6.4 × 10⁶) / 86400<br />
        v ≈ (40.2 × 10⁶) / 86400 ≈ <strong>465 m/s</strong> (yaklaşık 1674 km/h!)
      </p>

      <p>
        aₘ = v²/r = (465)² / (6.4 × 10⁶) ≈ 216225 / (6.4 × 10⁶) ≈ <strong>0.034 m/s²</strong>
      </p>

      <p>Bu çok küçük bir ivme (yerçekiminin ~1/300'ü) - bu yüzden Dünya'nın dönüşünü hissetmeyiz.</p>

      <h2>Özel Durumlar</h2>

      <StepGuide title="Düzgün Çembersel Hareket Analiz Adımları">
        <Step number={1} title="Hareket düzgün mü kontrol edin">
          <p>"Sabit hız", "düzgün", "α = 0" gibi ifadeler → Düzgün hareket</p>
        </Step>

        <Step number={2} title="Hangi formülleri kullanacağınızı belirleyin">
          <ul>
            <li>Periyot veya frekans verilmişse: v = 2πr/T veya v = 2πrf</li>
            <li>Açısal hız verilmişse: v = rω, aₘ = rω²</li>
            <li>Doğrusal hız verilmişse: aₘ = v²/r</li>
          </ul>
        </Step>

        <Step number={3} title="Düzgün harekette sıfır olanları hatırlayın">
          <ul>
            <li>α = 0 (açısal ivme)</li>
            <li>aₜ = 0 (teğetsel ivme)</li>
            <li>ΔEk = 0 (enerji değişimi)</li>
            <li>W = 0 (merkezcil kuvvetin işi)</li>
          </ul>
        </Step>

        <Step number={4} title="Sabit olanları vurgulayın">
          <p>ω, |v|, aₘ, Fₘ, Ek → Hepsi sabit</p>
        </Step>
      </StepGuide>

      <Callout type="warning" title="Dikkat!">
        <p>
          Düzgün çembersel harekette "ivme yok" demeyin! Merkezcil ivme vardır ve sabittir. "Teğetsel ivme yok" demek doğrudur.
        </p>
      </Callout>

      <h2>Özet</h2>

      <KeyConcepts title="Öğrendikleriniz">
        <KeyConcept term="Düzgün çembersel hareket">
          ω = sabit, α = 0, |v| = sabit
        </KeyConcept>
        <KeyConcept term="Sabit büyüklükler">
          Açısal hız, hız büyüklüğü, merkezcil ivme, kinetik enerji
        </KeyConcept>
        <KeyConcept term="Değişen yön">
          Hız vektörü sürekli döner ama uzunluğu sabit
        </KeyConcept>
        <KeyConcept term="Sadece merkezcil ivme">
          Teğetsel ivme sıfır, açısal ivme sıfır
        </KeyConcept>
        <KeyConcept term="Enerji korunur">
          Merkezcil kuvvet iş yapmaz (v ⊥ Fₘ)
        </KeyConcept>
        <KeyConcept term="Örnekler">
          Saat ibresi, CD, yörüngedeki uydu, Dünya'nın dönüşü
        </KeyConcept>
      </KeyConcepts>

      <Callout type="success" title="Tebrikler!">
        <p>
          Düzgün çembersel hareketi başarıyla tamamladınız! Artık hızlanan ve yavaşlayan çembersel hareketleri incelemeye hazırsınız. Bir sonraki sayfada görüşmek üzere!
        </p>
      </Callout>

      <p><strong>Sonraki Sayfa:</strong> Düzgün Değişen Çembersel Hareket - Açısal ivme nedir?</p>
    </article>
  );
}
// AI:SAFE-EDIT END
