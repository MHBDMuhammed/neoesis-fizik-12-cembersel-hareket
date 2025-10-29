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
  slug: 'dikey-duzlemde-hareket',
  title: 'Dikey Düzlemde Çembersel Hareket',
  order: 11,
  section: 'physics-12',
  description: 'Dikey düzlemde çembersel hareket, kritik hız ve enerji analizi',
  estimatedMinutes: 14,
  objectives: [
    'Dikey düzlemde hareket analizi yapabilmek',
    'Kritik hız kavramını anlamak',
    'Enerji korunumu ile problem çözebilmek'
  ]
};

// AI:SAFE-EDIT START - Lesson content
export default function DikeyDuzlemdeHareketLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Hiç lunapark treninin döngüde baş aşağı giderken neden düşmediğini merak ettiniz mi? Veya iple bağlı bir topu başınızın üstünde çevirdiğinizde en üst noktada ip neden gevşemiyor? Bu sayfada dikey düzlemde çembersel hareketin fiziğini ve bu olayların arkasındaki matematiksel prensipleri öğreneceksiniz.
      </p>

      <p>
        Dikey düzlemde çembersel hareket, yatay düzlemden farklıdır çünkü yerçekimi kuvveti her noktada farklı etki eder. En üst noktada yerçekimi merkezcil kuvvete yardımcı olur, en alt noktada ise engeller. Bu durum kritik hız kavramını doğurur.
      </p>

      <Callout type="info" title="Dikey Düzlemde Hareket">
        Dikey düzlemde çembersel hareket yapan bir cisim için merkezcil kuvvet her noktada farklı kaynaklardan gelir. En üst noktada hem ip gerilimi (veya normal kuvvet) hem de yerçekimi merkeze doğru çeker. En alt noktada ise ip gerilimi yerçekimini yenerek merkezcil kuvveti sağlar. Bu fark kritik hız hesaplamalarını gerektirir.
      </Callout>

      <h2>Dikey Düzlemde Kuvvet Analizi</h2>

      <p>
        Dikey düzlemde dönen bir cisim (iple bağlı top veya lunapark treni) için farklı noktalarda kuvvet analizi yapalım.
      </p>

      <KeyConcepts title="Dikey Düzlem Temel Kavramları">
        <KeyConcept term="En Üst Nokta">
          Hem T hem mg merkeze doğru (aynı yönde)
        </KeyConcept>
        <KeyConcept term="En Alt Nokta">
          T yukarı, mg aşağı (zıt yönde)
        </KeyConcept>
        <KeyConcept term="Yan Noktalar">
          T merkeze, mg aşağı (dik açı)
        </KeyConcept>
        <KeyConcept term="Kritik Hız">
          En üst noktada T=0 olduğunda minimum hız
        </KeyConcept>
      </KeyConcepts>

      <h3>En Üst Noktada Kuvvetler</h3>

      <p>
        En üst noktada cisim baş aşağıdır. İki kuvvet vardır:
      </p>

      <p>
        <strong>Kuvvetler:</strong>
      </p>
      <ul>
        <li>İp gerilimi: T (merkeze doğru, aşağı)</li>
        <li>Yerçekimi: mg (merkeze doğru, aşağı)</li>
      </ul>

      <p>
        <strong>Merkezcil Kuvvet:</strong><br />
        Her iki kuvvet aynı yönde olduğundan toplamları merkezcil kuvveti verir.
      </p>

      <CodeBlock language="latex" filename="En Üst Nokta Formülleri">
{`En Üst Noktada:

Merkezcil kuvvet:
Fₘ = T + mg = mv²/r

İp gerilimi:
T = mv²/r - mg
T = m(v²/r - g)

Kritik Hız (T = 0):
0 = m(v²/r - g)
v²/r = g

v_kritik = √(gr)

Birimler:
- v_kritik: m/s (kritik hız)
- g: 9.8 m/s² (yerçekimi)
- r: m (yarıçap)
- T: N (ip gerilimi)
- m: kg (kütle)

ÖNEMLİ:
- v < v_kritik → İp gevşer, hareket devam etmez
- v = v_kritik → T = 0, tehlikeli durum
- v > v_kritik → T > 0, güvenli hareket`}
      </CodeBlock>

      <Callout type="warning" title="Kritik Hız Uyarısı!">
        En üst noktada hız v_kritik = √(gr) değerinin altına düşerse ip gerilimi sıfır olur ve cisim serbest düşmeye başlar. Lunapark trenlerinde bu hızın üstünde kalınması yaşamsal önem taşır!
      </Callout>

      <h3>En Alt Noktada Kuvvetler</h3>

      <p>
        En alt noktada cisim dik konumdadır. İki kuvvet vardır:
      </p>

      <p>
        <strong>Kuvvetler:</strong>
      </p>
      <ul>
        <li>İp gerilimi: T (merkeze doğru, yukarı)</li>
        <li>Yerçekimi: mg (merkezden uzak, aşağı)</li>
      </ul>

      <p>
        <strong>Merkezcil Kuvvet:</strong><br />
        İp gerilimi hem yerçekimini yenmeli hem de merkezcil kuvveti sağlamalıdır.
      </p>

      <CodeBlock language="latex" filename="En Alt Nokta Formülleri">
{`En Alt Noktada:

Merkezcil kuvvet:
Fₘ = T - mg = mv²/r

İp gerilimi:
T = mv²/r + mg
T = m(v²/r + g)

Özel Durum (v = v_kritik = √(gr) üstte):
T_alt = m(v²/r + g)

Üst ve alt arasında fark:
ΔT = T_alt - T_üst
ΔT = [m(v²/r + g)] - [m(v²/r - g)]
ΔT = 2mg

Sonuç:
En alt noktada ip gerilimi en az 2mg kadar daha fazladır!`}
      </CodeBlock>

      <Callout type="tip" title="Gerçek Hayat Bağlantısı">
        <strong>Lunapark Döngüsü:</strong>
        <ul>
          <li>En üst noktada: Vücudunuz hafif hisseder (T azalır)</li>
          <li>En alt noktada: Koltuk sizi bastırır (T artar)</li>
          <li>Bu fark minimum 2mg kadardır!</li>
        </ul>
        <strong>İple Top Çevirmek:</strong>
        <ul>
          <li>En üstte ip gerginliği azalır</li>
          <li>En altta ip gerginliği maksimum olur</li>
          <li>Yeterince hızlı çevirmezseniz en üstte ip gevşer</li>
        </ul>
      </Callout>

      <h3>Yan Noktalarda Kuvvetler</h3>

      <p>
        Yan noktalarda (yatay eksen üzerinde) cisim yanlarda durur. İp gerilimi merkeze doğru, yerçekimi aşağıdır - dik açı yaparlar.
      </p>

      <CodeBlock language="latex" filename="Yan Nokta Formülleri">
{`Yan Noktalarda:

Merkezcil kuvvet (yatay):
Fₘ = T = mv²/r
T = mv²/r

Yerçekimi (dikey):
W = mg (aşağı)

Not:
- T ve mg dik açı yapar
- T sadece merkezcil kuvveti sağlar
- mg teğetsel ivmeye neden olur
- Bu noktada hız değişir (düzgün değildir)

Toplam kuvvet:
F_toplam = √(T² + (mg)²)`}
      </CodeBlock>

      <Figure
        src="/images/physics/dikey-duzlem-kuvvetler.png"
        alt="Dikey düzlemde farklı noktalarda kuvvet analizi"
        caption="Dikey düzlemde kuvvet vektörleri: En üst, yan ve en alt noktalarda T ve mg"
        width={800}
        height={600}
      />

      <h2>Enerji Korunumu Yaklaşımı</h2>

      <p>
        Dikey düzlemde hareket eden bir cisim için enerji korunumu kullanarak hız-yükseklik ilişkisini bulabiliriz.
      </p>

      <StepGuide title="Enerji Yaklaşımı ile Problem Çözme">
        <Step number={1} title="Referans Noktası Belirle">
          <p>En alt noktayı h=0 referansı olarak al. En üst nokta h=2r olur.</p>
        </Step>

        <Step number={2} title="Enerji Denklemini Yaz">
          <p>Mekanik enerji korunur (sürtünme yok):<br />E_alt = E_üst</p>
        </Step>

        <Step number={3} title="Kinetik ve Potansiyel Enerjileri Yaz">
          <p>En alt: KE_alt + PE_alt = ½mv_alt² + 0<br />
             En üst: KE_üst + PE_üst = ½mv_üst² + mg(2r)</p>
        </Step>

        <Step number={4} title="Eşitle ve Sadeleştir">
          <p>½mv_alt² = ½mv_üst² + 2mgr<br />
             v_alt² = v_üst² + 4gr</p>
        </Step>

        <Step number={5} title="Kritik Hız Koşulunu Uygula">
          <p>En üstte minimum hız: v_üst = √(gr)<br />
             v_alt² = gr + 4gr = 5gr<br />
             v_alt = √(5gr)</p>
        </Step>
      </StepGuide>

      <CodeBlock language="latex" filename="Enerji Korunumu Formülleri">
{`Enerji Korunumu (Dikey Düzlem):

Mekanik enerji korunur:
E_i = E_f
KE_i + PE_i = KE_f + PE_f

Referans: En alt nokta (h=0)
- En alt nokta: h = 0
- Yan nokta: h = r
- En üst nokta: h = 2r

En Alt → En Üst:
½mv_alt² + 0 = ½mv_üst² + mg(2r)
v_alt² = v_üst² + 4gr

Kritik Durum (v_üst = √(gr)):
v_alt = √(5gr)

Genel İlişki:
v² = v_0² - 2g(h - h_0)
(h arttıkça v azalır)

Minimum Başlangıç Hızı:
En alttan başlatırsak, en üste kritik hızla ulaşmak için:
v_başlangıç = √(5gr)`}
      </CodeBlock>

      <Callout type="success" title="Enerji Yaklaşımının Avantajı">
        Enerji korunumu ile kuvvet analizi yapmadan hızları bulabilirsiniz! En alttan ne hızla başlatılırsa en üste güvenle ulaşılır sorusuna cevap: v_min = √(5gr)
      </Callout>

      <h2>Problem Örnekleri</h2>

      <h3>Örnek 1: Kritik Hız Hesabı</h3>

      <p>
        2 m yarıçaplı dikey bir çemberde dönen 0.5 kg kütleli bir top, en üst noktada güvenle dönebilmek için minimum kaç m/s hıza sahip olmalıdır?
      </p>

      <p>
        <strong>Çözüm:</strong><br />
        Verilen: r = 2 m, m = 0.5 kg, g = 9.8 m/s²<br />
        İstenen: v_kritik = ?
      </p>

      <p>
        En üst noktada kritik hız:<br />
        v_kritik = √(gr)<br />
        v_kritik = √(9.8 × 2)<br />
        v_kritik = √(19.6)<br />
        v_kritik ≈ <strong>4.43 m/s</strong>
      </p>

      <p>Bu hızın altında ip gevşer ve top düşer.</p>

      <hr />

      <h3>Örnek 2: En Alt Noktada İp Gerilimi</h3>

      <p>
        Yukarıdaki top en üst noktada kritik hızla (4.43 m/s) dönüyorsa, en alt noktada ip gerilimi ne kadardır?
      </p>

      <p>
        <strong>Çözüm:</strong><br />
        Önce en alt noktada hızı bulalım (enerji korunumu):<br />
        v_alt = √(5gr) = √(5 × 9.8 × 2) = √(98) ≈ 9.90 m/s
      </p>

      <p>
        En alt noktada ip gerilimi:<br />
        T_alt = m(v²/r + g)<br />
        T_alt = 0.5 × (9.90²/2 + 9.8)<br />
        T_alt = 0.5 × (98/2 + 9.8)<br />
        T_alt = 0.5 × (49 + 9.8)<br />
        T_alt = 0.5 × 58.8<br />
        T_alt ≈ <strong>29.4 N</strong>
      </p>

      <hr />

      <h3>Örnek 3: Farklı Noktalarda İp Gerilimi Karşılaştırması</h3>

      <p>
        1.5 m yarıçaplı dikey çemberde dönen 0.8 kg top için:<br />
        a) En üst noktada v = 5 m/s ise T_üst = ?<br />
        b) En alt noktada v = ? ve T_alt = ?
      </p>

      <p>
        <strong>Çözüm:</strong>
      </p>

      <p>
        <strong>a) En üst noktada:</strong><br />
        T_üst = m(v²/r - g)<br />
        T_üst = 0.8 × (5²/1.5 - 9.8)<br />
        T_üst = 0.8 × (25/1.5 - 9.8)<br />
        T_üst = 0.8 × (16.67 - 9.8)<br />
        T_üst = 0.8 × 6.87<br />
        T_üst ≈ <strong>5.5 N</strong>
      </p>

      <p>
        <strong>b) En alt noktada:</strong><br />
        Önce hızı bul (enerji):<br />
        v_alt² = v_üst² + 4gr<br />
        v_alt² = 25 + 4(9.8)(1.5) = 25 + 58.8 = 83.8<br />
        v_alt ≈ 9.15 m/s
      </p>

      <p>
        T_alt = m(v²/r + g)<br />
        T_alt = 0.8 × (83.8/1.5 + 9.8)<br />
        T_alt = 0.8 × (55.87 + 9.8)<br />
        T_alt = 0.8 × 65.67<br />
        T_alt ≈ <strong>52.5 N</strong>
      </p>

      <p><strong>Fark:</strong> T_alt - T_üst = 52.5 - 5.5 = 47 N (çok büyük fark!)</p>

      <hr />

      <h3>Örnek 4: İpin Kopma Analizi</h3>

      <p>
        3 m yarıçaplı dikey çemberde dönen 1.2 kg top için ip maksimum 100 N gerilime dayanıyor. En üst noktada kritik hızla başlatılırsa ip kopar mı?
      </p>

      <p>
        <strong>Çözüm:</strong>
      </p>

      <p>
        <strong>Adım 1:</strong> En üst noktada kritik hız:<br />
        v_üst = √(gr) = √(9.8 × 3) ≈ 5.42 m/s<br />
        (Bu noktada T_üst = 0)
      </p>

      <p>
        <strong>Adım 2:</strong> En alt noktada hız:<br />
        v_alt = √(5gr) = √(5 × 9.8 × 3) ≈ 12.1 m/s
      </p>

      <p>
        <strong>Adım 3:</strong> En alt noktada ip gerilimi:<br />
        T_alt = m(v²/r + g)<br />
        T_alt = 1.2 × (12.1²/3 + 9.8)<br />
        T_alt = 1.2 × (146.4/3 + 9.8)<br />
        T_alt = 1.2 × (48.8 + 9.8)<br />
        T_alt = 1.2 × 58.6<br />
        T_alt ≈ <strong>70.3 N</strong>
      </p>

      <p><strong>Sonuç:</strong> 70.3 N &lt; 100 N → İp kopmaz, güvenlidir!</p>

      <Callout type="tip" title="İp Kopma Kontrolü">
        İpin kopup kopmayacağını kontrol etmek için her zaman <strong>en alt noktadaki gerilimi</strong> hesaplayın - maksimum gerilim orada olur!
      </Callout>

      <hr />

      <h3>Örnek 5: Lunapark Döngüsü</h3>

      <p>
        Lunapark treninin döngüsü 8 m yarıçaplıdır. 60 kg ağırlığında bir yolcu en üst noktada 12 m/s hızla geçiyor.<br />
        a) En üst noktada koltuk yolcuya kaç N kuvvet uygular?<br />
        b) En alt noktada koltuk kuvveti ne olur?
      </p>

      <p>
        <strong>Çözüm:</strong>
      </p>

      <p>
        <strong>a) En üst noktada:</strong><br />
        N_üst = m(v²/r - g)<br />
        N_üst = 60 × (12²/8 - 9.8)<br />
        N_üst = 60 × (144/8 - 9.8)<br />
        N_üst = 60 × (18 - 9.8)<br />
        N_üst = 60 × 8.2<br />
        N_üst = <strong>492 N</strong> (yukarı doğru)
      </p>

      <p>
        <strong>Not:</strong> Yolcu 60 kg × 9.8 = 588 N ağırlığında. Ama koltuk sadece 492 N itiyorsa, kalan 96 N yerçekimi tarafından sağlanıyor. Yolcu hafiflik hisseder!
      </p>

      <p>
        <strong>b) En alt noktada:</strong><br />
        Önce hızı bul:<br />
        v_alt² = v_üst² + 4gr = 144 + 4(9.8)(8) = 144 + 313.6 = 457.6<br />
        v_alt ≈ 21.4 m/s
      </p>

      <p>
        N_alt = m(v²/r + g)<br />
        N_alt = 60 × (457.6/8 + 9.8)<br />
        N_alt = 60 × (57.2 + 9.8)<br />
        N_alt = 60 × 67<br />
        N_alt = <strong>4020 N</strong> (yukarı doğru)
      </p>

      <p><strong>Yorum:</strong> Yolcu en alt noktada kendi ağırlığının yaklaşık 6.8 katı kuvvet hisseder! (4020/588 ≈ 6.8G)</p>

      <hr />

      <h3>Örnek 6: Minimum Başlangıç Yüksekliği</h3>

      <p>
        Sürtünmesiz bir eğik düzlemden bırakılan bir top, ardından r yarıçaplı dikey bir döngüye giriyor. Döngüyü tamamlayabilmesi için minimum h yüksekliğinden bırakılmalıdır. h=? (r cinsinden)
      </p>

      <p>
        <strong>Çözüm:</strong>
      </p>

      <p>
        <strong>Adım 1:</strong> En üst noktada kritik hız:<br />
        v_üst = √(gr)
      </p>

      <p>
        <strong>Adım 2:</strong> Enerji korunumu (başlangıç → en üst nokta):
      </p>
      <ul>
        <li>Başlangıç: h yükseklikte, v=0</li>
        <li>En üst nokta döngüde: 2r yükseklikte, v=√(gr)</li>
      </ul>

      <p>
        E_başlangıç = E_üst<br />
        mgh + 0 = ½m(gr) + mg(2r)<br />
        gh = ½gr + 2gr<br />
        gh = 2.5gr<br />
        h = <strong>2.5r</strong>
      </p>

      <p><strong>Sonuç:</strong> Topu en az 2.5r yüksekliğinden bırakmalısınız!</p>

      <hr />

      <h3>Örnek 7: Bucket Swing (Kova Sallanması)</h3>

      <p>
        1 m uzunluğunda bir iple bağlı kovayı baş üstünde çeviriyorsunuz. Kova suyun dökülmemesi için en üst noktada minimum kaç m/s hıza sahip olmalıdır?
      </p>

      <p>
        <strong>Çözüm:</strong><br />
        Verilen: r = 1 m, g = 9.8 m/s²
      </p>

      <p>
        Kritik hız:<br />
        v_kritik = √(gr)<br />
        v_kritik = √(9.8 × 1)<br />
        v_kritik = √(9.8)<br />
        v_kritik ≈ <strong>3.13 m/s</strong> (≈ 11.3 km/h)
      </p>

      <p>Bu hızın altında su merkezkaç kuvvet yetersiz kalır ve dökülür!</p>

      <Callout type="success" title="Günlük Hayat: Bucket Challenge">
        Daha önce kova ile su taşımayı denediniz mi? Yeterince hızlı döndürürseniz su dökülmez çünkü merkezcil kuvvet suyu kovada tutar. En üst noktada minimum v = √(gr) gerekir!
      </Callout>

      <h2>Karşılaştırma: Yatay vs Dikey Düzlem</h2>

      <ComparisonTable
        title="Yatay vs Dikey Düzlem Çembersel Hareket"
        rowLabels={[
          'Yerçekimi Etkisi',
          'Merkezcil Kuvvet',
          'Hız',
          'Kritik Hız',
          'İp/N Kuvveti',
          'Enerji Analizi',
          'Örnek'
        ]}
        columns={[
          {
            header: 'Yatay Düzlem',
            rows: [
              'Dikey yönde (denge)',
              'Sadece sürtünme veya N sin(θ)',
              'Sabit (düzgün çembersel)',
              'Kaymama koşulu',
              'Sabit',
              'Kinetik sabit',
              'Virajlar, konik sarkaç'
            ]
          },
          {
            header: 'Dikey Düzlem',
            rows: [
              'Merkezcil/teğetsel değişken',
              'T ve mg bileşenleri',
              'Değişken (düzgün değil)',
              'En üst nokta için v=√(gr)',
              'Her noktada farklı',
              'Kinetik + Potansiyel değişir',
              'Lunapark döngüsü, ip ile top'
            ]
          }
        ]}
      />

      <h2>Problem Çözme Stratejileri</h2>

      <StepGuide title="Dikey Düzlem Problemleri İçin Yaklaşım">
        <Step number={1} title="Hangi Yöntem?">
          <ul>
            <li><strong>Kuvvet analizi:</strong> Belirli bir noktada T veya N sorusu varsa</li>
            <li><strong>Enerji korunumu:</strong> Farklı noktalarda hız ilişkisi sorusu varsa</li>
            <li><strong>İkisi birden:</strong> Karmaşık problemlerde</li>
          </ul>
        </Step>

        <Step number={2} title="Kuvvet Analizi İçin">
          <ol>
            <li>Serbest cisim diyagramı çiz</li>
            <li>Hangi noktada olduğunu belirle (üst/alt/yan)</li>
            <li>Merkezcil yönü belirle (merkeze doğru pozitif)</li>
            <li>ΣF = ma_m = mv²/r yaz</li>
            <li>T veya N çöz</li>
          </ol>
        </Step>

        <Step number={3} title="Enerji Analizi İçin">
          <ol>
            <li>Referans noktası seç (en alt h=0 uygun)</li>
            <li>Başlangıç ve bitiş enerji yaz: E_i = E_f</li>
            <li>½mv² + mgh = ½mv'² + mgh'</li>
            <li>v veya h çöz</li>
          </ol>
        </Step>

        <Step number={4} title="Kritik Hız Kontrolü">
          <ul>
            <li>En üst noktada: v_min = √(gr)</li>
            <li>En alttan başlangıç: v_min = √(5gr)</li>
            <li>v &lt; v_min → Hareket devam etmez</li>
          </ul>
        </Step>

        <Step number={5} title="Fiziksel Anlam Kontrolü">
          <ul>
            <li>T veya N negatif mi? → Hata var!</li>
            <li>v çok büyük mü? → Hesabı kontrol et</li>
            <li>Enerji korunuyor mu? → Birimler doğru mu?</li>
          </ul>
        </Step>
      </StepGuide>

      <Callout type="warning" title="Sık Yapılan Hatalar">
        <ol>
          <li><strong>Yön hatası:</strong> En üst noktada T ve mg aynı yönde, ikiside eklenir!</li>
          <li><strong>Enerji hatası:</strong> h farkını unutmak (Δh = 2r üst-alt arasında)</li>
          <li><strong>Kritik hız karışıklığı:</strong> v_üst_kritik = √(gr), v_alt_başlangıç = √(5gr)</li>
          <li><strong>Birim hatası:</strong> g = 9.8 m/s², hız m/s, kuvvet N</li>
        </ol>
      </Callout>

      <h2>Özet ve Formül Kartı</h2>

      <KeyConcepts title="Öğrendikleriniz">
        <KeyConcept term="En üst nokta">
          T + mg = mv²/r → T = m(v²/r - g), kritik hız v=√(gr)
        </KeyConcept>
        <KeyConcept term="En alt nokta">
          T - mg = mv²/r → T = m(v²/r + g)
        </KeyConcept>
        <KeyConcept term="Yan nokta">
          T = mv²/r (mg diktir, teğetsel)
        </KeyConcept>
        <KeyConcept term="Enerji korunumu">
          v_alt² = v_üst² + 4gr
        </KeyConcept>
        <KeyConcept term="Minimum başlangıç">
          v_alt = √(5gr) (üstte kritik hızla ulaşmak için)
        </KeyConcept>
        <KeyConcept term="İp gerilimi farkı">
          T_alt - T_üst ≥ 2mg (en az)
        </KeyConcept>
      </KeyConcepts>

      <CodeBlock language="latex" filename="Dikey Düzlem Formülleri - Hızlı Referans">
{`DİKEY DÜZLEM ÇEMBERSELHareKET:

KRİTİK HIZ:
En üst noktada minimum: v_kritik = √(gr)
En alttan başlangıç: v_başlangıç = √(5gr)

KUVVET ANALİZİ:

En Üst Nokta:
T + mg = mv²/r
T = m(v²/r - g)
T_min = 0 (kritik)

En Alt Nokta:
T - mg = mv²/r
T = m(v²/r + g)

Yan Nokta:
T = mv²/r (yatay)
mg = teğetsel (dikey)

ENERJİ KORUNUMU:

E_alt = E_üst
½mv_alt² + 0 = ½mv_üst² + mg(2r)
v_alt² = v_üst² + 4gr

Genel:
v² = v_0² - 2g(h - h_0)

GERİLİM FARKI:
ΔT = T_alt - T_üst = 2mg (minimum)

SABİTLER:
g = 9.8 m/s² (≈ 10 m/s²)
h_üst - h_alt = 2r`}
      </CodeBlock>

      <Callout type="success" title="Tebrikler!">
        Dikey düzlemde çembersel hareketi tamamladınız! Artık lunapark döngülerinin fiziğini, kritik hız kavramını ve enerji-kuvvet ilişkisini anlıyorsunuz. Bir sonraki sayfada konik sarkaç konusuna geçeceğiz!
      </Callout>
    </article>
  );
}
// AI:SAFE-EDIT END
