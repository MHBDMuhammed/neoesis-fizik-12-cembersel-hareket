import type { LessonMeta } from '@/types/lesson';
import {
  Callout,
  CodeBlock,
  KeyConcepts,
  KeyConcept,
  StepGuide,
  Step,
  Figure,
  ComparisonTable,
} from '@/components/lesson/content';

// AI:PROTECTED - Do not modify
export const meta: LessonMeta = {
  slug: 'konik-sarkac',
  title: 'Konik Sarkaç',
  order: 12,
  section: 'physics-12',
  description: 'Konik sarkaç hareketi, kuvvet analizi ve periyot hesaplamaları',
  estimatedMinutes: 13,
  objectives: [
    'Konik sarkaç geometrisini anlamak',
    'Kuvvet analizi yapabilmek',
    'Periyot-açı ilişkisini kavramak'
  ]
};

// AI:SAFE-EDIT START - Lesson content
export default function KonikSarkacLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Hiç lunaparkta zincirle asılı salıncakların dönüşünü izlediniz mi? Salıncaklar dönüşte dışarı doğru açılır ve yatay düzlemde çembersel hareket yapar. İşte bu hareket konik sarkaç hareketidir! Veya helikopter rotorlarının dönerken eğik durmasını görmüşsünüzdür. Bu sayfada konik sarkaç fiziğini, kuvvet analizini ve periyot-açı ilişkisini öğreneceksiniz.
      </p>

      <p>
        Konik sarkaç, bir cismin ipe bağlı olarak yatay düzlemde çembersel hareket yapması ve ipin sabit bir açı (θ) yapmasıdır. Dikey sarkacın aksine cisim yatay düzlemde döner ve sabit açıda kalır.
      </p>

      <Callout type="info" title="Konik Sarkaç Nedir?">
        Konik sarkaç, bir ucundan sabit noktaya bağlanan ipin diğer ucundaki cismin yatay düzlemde düzgün çembersel hareket yapmasıdır. İp, dikey eksenle sabit bir θ açısı yapar ve cismin hareketi bir koni yüzeyi çizer - bu yüzden "konik" adını alır. İp gerilimi hem yerçekimini dengeler (dikey bileşen) hem de merkezcil kuvveti sağlar (yatay bileşen).
      </Callout>

      <h2>Konik Sarkaç Geometrisi</h2>

      <p>
        Konik sarkacın temel geometrik özelliklerini anlamak kritiktir.
      </p>

      <KeyConcepts title="Konik Sarkaç Temel Kavramları">
        <KeyConcept term="İp Uzunluğu (L)">
          İpin toplam uzunluğu, sabit
        </KeyConcept>
        <KeyConcept term="Açı (θ)">
          İpin dikey eksenle yaptığı açı
        </KeyConcept>
        <KeyConcept term="Yarıçap (r)">
          Yatay çembersel hareketin yarıçapı, r = L sin(θ)
        </KeyConcept>
        <KeyConcept term="Yükseklik (h)">
          Cismin sabit noktaya dikey mesafesi, h = L cos(θ)
        </KeyConcept>
      </KeyConcepts>

      <h3>Geometrik İlişkiler</h3>

      <CodeBlock language="latex" filename="Konik Sarkaç Geometrisi">
{`Konik Sarkaç Geometri:

         ● Sabit nokta (asma noktası)
         |\\
         | \\
       h |  \\ L (ip)
         |   \\
         | θ  \\
         |     \\
    -----+------● Cisim (kütle m)
         |<-r->|

Geometrik İlişkiler:

Yarıçap:
r = L sin(θ)

Yükseklik:
h = L cos(θ)

Açı-yarıçap:
tan(θ) = r / h

Pisagor:
L² = r² + h²

Birimler:
- L: m (ip uzunluğu)
- r: m (yarıçap)
- h: m (yükseklik)
- θ: derece veya radyan (açı)

Not:
- θ arttıkça r artar, h azalır
- θ = 0° → r = 0 (dikey sarkaç)
- θ = 90° → r = L (yatay, imkansız)`}
      </CodeBlock>

      <Figure
        src="/images/physics/konik-sarkac-geometri.png"
        alt="Konik sarkaç geometrik ilişkileri ve kuvvet bileşenleri"
        caption="Konik sarkaç: Yan görünüm ve geometrik ilişkiler"
        width={800}
        height={600}
      />

      <h2>Kuvvet Analizi</h2>

      <p>
        Konik sarkacın kuvvet analizi iki boyutta yapılır: dikey (denge) ve yatay (merkezcil).
      </p>

      <h3>İp Geriliminin Bileşenleri</h3>

      <p>
        İp gerilimi T, θ açısıyla iki bileşene ayrılır:
      </p>

      <p>
        <strong>Dikey Bileşen (Tᵧ):</strong><br />
        Tᵧ = T cos(θ) (yukarı doğru)
      </p>

      <p>
        <strong>Yatay Bileşen (Tₓ):</strong><br />
        Tₓ = T sin(θ) (merkeze doğru)
      </p>

      <StepGuide title="Konik Sarkaç Kuvvet Analizi">
        <Step number={1} title="Kuvvetleri Belirle">
          <ul>
            <li>İp gerilimi: T (ip boyunca)</li>
            <li>Yerçekimi: mg (dikey aşağı)</li>
          </ul>
        </Step>

        <Step number={2} title="Bileşenlere Ayır">
          <ul>
            <li>Dikey: T cos(θ) yukarı, mg aşağı</li>
            <li>Yatay: T sin(θ) merkeze doğru</li>
          </ul>
        </Step>

        <Step number={3} title="Dikey Dengeyi Yaz">
          <p>Dikey ivme yok (cisim sabit h'de):<br />
             T cos(θ) = mg<br />
             T = mg / cos(θ)</p>
        </Step>

        <Step number={4} title="Yatay (Merkezcil) Denklemi Yaz">
          <p>Yatay kuvvet merkezcil kuvvet sağlar:<br />
             T sin(θ) = mv²/r</p>
        </Step>

        <Step number={5} title="T'yi Yerine Koy ve Sadeleştir">
          <p>(mg / cos(θ)) × sin(θ) = mv²/r<br />
             mg tan(θ) = mv²/r<br />
             g tan(θ) = v²/r</p>
        </Step>
      </StepGuide>

      <CodeBlock language="latex" filename="Konik Sarkaç Kuvvet Denklemleri">
{`Konik Sarkaç Kuvvet Analizi:

Kuvvetler:
- İp gerilimi: T (ip boyunca)
- Yerçekimi: W = mg (dikey aşağı)

Bileşenler:
Dikey: Tᵧ = T cos(θ)
Yatay: Tₓ = T sin(θ)

DİKEY DENGE:
T cos(θ) = mg
T = mg / cos(θ)

YATAY (MERKEZCİL):
T sin(θ) = mv²/r

İki denklemi birleştir:
(mg / cos(θ)) × sin(θ) = mv²/r
mg tan(θ) = mv²/r

Basitleştir:
g tan(θ) = v²/r
tan(θ) = v² / (gr)

Hız formülü:
v = √(gr tan(θ))

r = L sin(θ) kullanarak:
v = √(gL sin(θ) tan(θ))
v = √(gL sin²(θ) / cos(θ))

İp gerilimi:
T = mg / cos(θ)

Birimler:
- T: N (newton)
- v: m/s
- g: 9.8 m/s²
- θ: derece (tan için radyan)`}
      </CodeBlock>

      <Callout type="tip" title="Önemli İlişki">
        tan(θ) = v²/(gr) formülü eğimli virajlarla aynıdır! Fizik prensipleri farklı durumlarda aynı formülleri verir.
      </Callout>

      <h2>Periyot Formülü</h2>

      <p>
        Konik sarkacın periyodu (bir tam tur süresi) açıya ve ip uzunluğuna bağlıdır.
      </p>

      <h3>Periyot Türetme</h3>

      <StepGuide title="Periyot Formülü Türetme">
        <Step number={1} title="Periyot Tanımı">
          <p>Bir tam tur mesafesi: 2πr<br />
             Hız: v<br />
             Periyot: T = 2πr / v</p>
        </Step>

        <Step number={2} title="r'yi Yerine Koy">
          <p>r = L sin(θ)<br />
             T = 2π(L sin(θ)) / v</p>
        </Step>

        <Step number={3} title="v'yi Yerine Koy">
          <p>Daha önce bulduk: g tan(θ) = v²/r<br />
             v² = gr tan(θ) = g(L sin(θ)) tan(θ)<br />
             v² = gL sin(θ) × sin(θ)/cos(θ)<br />
             v² = gL sin²(θ) / cos(θ)<br />
             v = √[gL sin²(θ) / cos(θ)]</p>
        </Step>

        <Step number={4} title="T Formülüne Yerleştir ve Sadeleştir">
          <p>T = 2π(L sin(θ)) / √[gL sin²(θ) / cos(θ)]<br />
             T = 2π√[L² sin²(θ) cos(θ) / (gL sin²(θ))]<br />
             T = 2π√[L cos(θ) / g]</p>
        </Step>
      </StepGuide>

      <CodeBlock language="latex" filename="Konik Sarkaç Periyot Formülü">
{`Konik Sarkaç Periyot:

Periyot (T):
T = 2π√(L cos(θ) / g)

Alternatif (h = L cos(θ)):
T = 2π√(h / g)

Frekans (f):
f = 1/T = (1/2π)√(g / (L cos(θ)))

Açısal Hız (ω):
ω = 2π/T = √(g / (L cos(θ)))

Özel Durumlar:

θ = 0° (dikey sarkaç):
T = 2π√(L/g)
(basit sarkaç formülü)

θ arttıkça:
cos(θ) azalır → T azalır
(Daha yatay → Daha hızlı döner)

θ → 90° (yatay):
cos(θ) → 0 → T → 0
(Sonsuz hız, imkansız)

Birimler:
- T: saniye (s)
- L: m
- θ: derece/radyan
- g: 9.8 m/s²

ÖNEMLİ:
Periyot kütleden BAĞIMSIZDIR!
(Basit sarkaç gibi)`}
      </CodeBlock>

      <Callout type="success" title="Periyot Kütle Bağımsız">
        Konik sarkacın periyodu cismin kütlesine bağlı değildir - sadece ip uzunluğu (L), açı (θ) ve yerçekimi (g)'ye bağlıdır. Bu, basit sarkacın özelliğine benzer!
      </Callout>

      <h2>Problem Örnekleri</h2>

      <h3>Örnek 1: Temel Konik Sarkaç</h3>

      <p>
        2 m uzunluğunda bir ipe bağlı 0.5 kg kütle, dikey ile 30° açı yaparak yatay düzlemde dönüyor.<br />
        a) Yarıçap ne kadardır?<br />
        b) İp gerilimi kaçtır?<br />
        c) Cismin hızı kaçtır?
      </p>

      <p>
        <strong>Çözüm:</strong>
      </p>

      <p>
        <strong>a) Yarıçap:</strong><br />
        r = L sin(θ)<br />
        r = 2 × sin(30°)<br />
        r = 2 × 0.5<br />
        r = <strong>1 m</strong>
      </p>

      <p>
        <strong>b) İp gerilimi:</strong><br />
        T = mg / cos(θ)<br />
        T = (0.5 × 9.8) / cos(30°)<br />
        T = 4.9 / 0.866<br />
        T ≈ <strong>5.66 N</strong>
      </p>

      <p>
        <strong>c) Hız:</strong><br />
        v = √(gr tan(θ))<br />
        v = √(9.8 × 1 × tan(30°))<br />
        v = √(9.8 × 1 × 0.577)<br />
        v = √(5.65)<br />
        v ≈ <strong>2.38 m/s</strong>
      </p>

      <hr />

      <h3>Örnek 2: Periyot Hesabı</h3>

      <p>
        3 m uzunluğunda ipe bağlı bir cisim, dikey ile 45° açı yaparak konik sarkaç hareketi yapıyor. Periyodu ne kadardır?
      </p>

      <p>
        <strong>Çözüm:</strong><br />
        Verilen: L = 3 m, θ = 45°, g = 9.8 m/s²
      </p>

      <p>
        T = 2π√(L cos(θ) / g)<br />
        T = 2π√(3 × cos(45°) / 9.8)<br />
        T = 2π√(3 × 0.707 / 9.8)<br />
        T = 2π√(2.12 / 9.8)<br />
        T = 2π√(0.216)<br />
        T = 2π × 0.465<br />
        T ≈ <strong>2.92 s</strong>
      </p>

      <p>Bir tam tur yaklaşık 3 saniye sürer.</p>

      <hr />

      <h3>Örnek 4: Lunapark Zincirli Salıncak</h3>

      <p>
        Lunapark salıncağı 6 m uzunluğunda zincirlerle asılıdır. Salıncak dikey ile 50° açı yaparak dönüyor.<br />
        a) Salıncağın periyodu ne kadardır?<br />
        b) Salıncağın hızı kaçtır?<br />
        c) 70 kg yolcu için zincir gerilimi kaçtır?
      </p>

      <p>
        <strong>Çözüm:</strong>
      </p>

      <p>
        <strong>a) Periyot:</strong><br />
        T = 2π√(L cos(θ) / g)<br />
        T = 2π√(6 × cos(50°) / 9.8)<br />
        T = 2π√(6 × 0.643 / 9.8)<br />
        T = 2π√(3.858 / 9.8)<br />
        T = 2π√(0.394)<br />
        T = 2π × 0.628<br />
        T ≈ <strong>3.94 s</strong>
      </p>

      <p>
        <strong>b) Hız:</strong><br />
        r = L sin(θ) = 6 × sin(50°) = 6 × 0.766 ≈ 4.60 m<br />
        v = √(gr tan(θ))<br />
        v = √(9.8 × 4.60 × tan(50°))<br />
        v = √(9.8 × 4.60 × 1.192)<br />
        v = √(53.7)<br />
        v ≈ <strong>7.33 m/s</strong> (≈ 26.4 km/h)
      </p>

      <p>
        <strong>c) Zincir Gerilimi:</strong><br />
        T = mg / cos(θ)<br />
        T = (70 × 9.8) / cos(50°)<br />
        T = 686 / 0.643<br />
        T ≈ <strong>1067 N</strong>
      </p>

      <Callout type="tip" title="Yarıçap-Periyot İlişkisi">
        Yarıçap arttıkça (θ artar) → cos(θ) azalır → Periyot azalır. Daha dışarıda olan salıncaklar daha hızlı döner!
      </Callout>

      <h2>Helikopter Rotoru Analojisi</h2>

      <p>
        Helikopter rotorunun dönüşü konik sarkaç prensibine benzer.
      </p>

      <ComparisonTable
        title="Konik Sarkaç vs Helikopter Rotoru"
        rowLabels={['Sabit Nokta', 'İp/Kanat', 'Açı θ', 'Merkezcil Kuvvet', 'Denge', 'Dönüş Nedeni', 'Periyot']}
        columns={[
          {
            header: 'Konik Sarkaç',
            rows: [
              'İpin bağlandığı nokta',
              'Esnek ip',
              'Dikey ile açı',
              'T sin(θ)',
              'T cos(θ) = mg',
              'Dış kuvvet (el ile itme)',
              'T = 2π√(L cos(θ)/g)'
            ]
          },
          {
            header: 'Helikopter Rotoru',
            rows: [
              'Rotor mili',
              'Rijit kanat',
              'Rotor açısı (flapping)',
              'Kanat kaldırma kuvveti bileşeni',
              'Kaldırma kuvveti dikey bileşeni',
              'Motor torku',
              'RPM ile belirlenir'
            ]
          }
        ]}
      />

      <h2>Gerçek Hayat Uygulamaları</h2>

      <ol>
        <li>
          <strong>Lunapark Zincirli Salıncak (Chain Swing Ride)</strong>
          <ul>
            <li>6-10 m uzunluk</li>
            <li>30-60° açı</li>
            <li>3-5 saniye periyot</li>
            <li>Merkezkaç kuvvet hissi</li>
          </ul>
        </li>

        <li>
          <strong>Kurutma Makinesi (Spin Dryer)</strong>
          <ul>
            <li>Su damlacıkları konik yörüngede</li>
            <li>Merkezkaç kuvvet ile su atılır</li>
            <li>Yüksek açı = hızlı döngü</li>
          </ul>
        </li>

        <li>
          <strong>Helikopter Rotor Flapping</strong>
          <ul>
            <li>Kanatlar konik yüzey çizer</li>
            <li>Kararlılık sağlar</li>
            <li>Yük değişimine adapte olur</li>
          </ul>
        </li>

        <li>
          <strong>Santrifüj</strong>
          <ul>
            <li>Numuneler konik yörüngede</li>
            <li>Yüksek hız = büyük açı</li>
            <li>Ayrıştırma işlemi</li>
          </ul>
        </li>
      </ol>

      <Callout type="info" title="Günlük Hayat: Bucket Swing">
        Bir kova suyu ipe bağlayıp başınızın üstünde çevirin - konik sarkaç! Yeterince hızlı döndürürseniz su dökülmez, daha yavaş döndürürseniz açı azalır ve su dökülür.
      </Callout>

      <h2>Problem Çözme Stratejileri</h2>

      <StepGuide title="Konik Sarkaç Problemleri İçin Yaklaşım">
        <Step number={1} title="Verilen ve İsteneni Belirle">
          <p>L, θ, m, v, T, r hangisi verili?<br />
             Ne soruluyor? (T, v, θ, T_periyot, r, ...)</p>
        </Step>

        <Step number={2} title="Geometrik İlişkileri Kullan">
          <ul>
            <li>r = L sin(θ)</li>
            <li>h = L cos(θ)</li>
            <li>Bu ilişkiler çoğu problemde kullanılır</li>
          </ul>
        </Step>

        <Step number={3} title="Uygun Formülü Seç">
          <p>
            <strong>İp gerilimi sorusu:</strong> T = mg / cos(θ)<br />
            <strong>Hız sorusu:</strong> v = √(gr tan(θ))<br />
            <strong>Periyot sorusu:</strong> T_periyot = 2π√(L cos(θ) / g)<br />
            <strong>Açı sorusu:</strong> tan(θ) = v² / (gr)
          </p>
        </Step>

        <Step number={4} title="Birimleri Kontrol Et">
          <ul>
            <li>Açı derece mi radyan mı? (Hesap makinesine dikkat!)</li>
            <li>Hız m/s mi km/h mi?</li>
            <li>Periyot saniye mi?</li>
          </ul>
        </Step>

        <Step number={5} title="Fiziksel Anlamı Kontrol Et">
          <ul>
            <li>θ = 0-90° arasında mı?</li>
            <li>T (gerilim) &gt; mg mi? (Olmalı!)</li>
            <li>v mantıklı mı? (1-50 m/s arası tipik)</li>
            <li>Periyot mantıklı mı? (1-10 s arası tipik)</li>
          </ul>
        </Step>
      </StepGuide>

      <Callout type="warning" title="Sık Yapılan Hatalar">
        <ol>
          <li><strong>Açı birim hatası:</strong> Derece/radyan karışıklığı (tan, sin, cos hesaplarında)</li>
          <li><strong>Periyot-frekans karışıklığı:</strong> T (periyot) ile T (gerilim) farklı şeyler!</li>
          <li><strong>r = L hatası:</strong> r = L sin(θ), sadece θ=90° ise r=L</li>
          <li><strong>Kütle bağımlılığı:</strong> Periyot kütleden bağımsız, ama T (gerilim) kütle ile orantılı</li>
        </ol>
      </Callout>

      <h2>Özet ve Formül Kartı</h2>

      <KeyConcepts title="Öğrendikleriniz">
        <KeyConcept term="Konik sarkaç">
          Cisim yatay düzlemde çembersel hareket, ip sabit θ açısı yapar
        </KeyConcept>
        <KeyConcept term="Yarıçap">
          r = L sin(θ), açı arttıkça yarıçap artar
        </KeyConcept>
        <KeyConcept term="İp gerilimi">
          T = mg/cos(θ), açı arttıkça gerilim artar
        </KeyConcept>
        <KeyConcept term="Hız">
          v = √(gr tan(θ)), açı arttıkça hız artar
        </KeyConcept>
        <KeyConcept term="Periyot">
          T = 2π√(L cos(θ)/g), açı arttıkça periyot azalır
        </KeyConcept>
        <KeyConcept term="Kütle bağımsız">
          Periyot kütleden bağımsız, sadece L ve θ'ya bağlı
        </KeyConcept>
      </KeyConcepts>

      <CodeBlock language="latex" filename="Konik Sarkaç Formülleri - Hızlı Referans">
{`KONİK SARKAÇ:

GEOMETRİ:
Yarıçap: r = L sin(θ)
Yükseklik: h = L cos(θ)
tan(θ) = r / h

KUVVET ANALİZİ:
Dikey denge: T cos(θ) = mg
İp gerilimi: T = mg / cos(θ)

Yatay (merkezcil): T sin(θ) = mv²/r
Birleştir: g tan(θ) = v²/r

HIZ:
v = √(gr tan(θ))
v = √(gL sin(θ) tan(θ))

PERİYOT:
T_periyot = 2π√(L cos(θ) / g)
Alternatif: T = 2π√(h / g)

FREKANS:
f = 1/T = (1/2π)√(g / (L cos(θ)))

AÇISAL HIZ:
ω = 2π/T = √(g / (L cos(θ)))

İLİŞKİLER:
- θ artar → r artar, h azalır
- θ artar → v artar, T artar
- θ artar → T_periyot azalır (daha hızlı)

ÖZEL DURUM:
θ = 0° → Dikey sarkaç (T = 2π√(L/g))

SABİTLER:
g = 9.8 m/s²`}
      </CodeBlock>

      <Callout type="success" title="Tebrikler!">
        Konik sarkaç konusunu tamamladınız! Artık lunapark salıncaklarının fiziğini, helikopter rotor mekaniğini ve açı-hız-periyot ilişkilerini anlıyorsunuz. Bir sonraki sayfada uydu hareketi ve yörünge mekaniğine geçeceğiz!
      </Callout>
    </article>
  );
}
// AI:SAFE-EDIT END
