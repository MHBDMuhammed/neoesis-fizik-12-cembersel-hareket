import type { LessonMeta } from '@/types/lesson';
import { Callout, CodeBlock } from '@/components/lesson/content';

// AI:PROTECTED
export const meta: LessonMeta = {
  slug: 'final-test',
  title: 'Çembersel Hareket - Final Test ve Değerlendirme',
  order: 21,
  section: 'physics-12',
  description: '10 kapsamlı soru ile tüm konuları kapsayan final değerlendirmesi ve detaylı çözümler',
  estimatedMinutes: 18,
  objectives: [
    'Tüm çembersel hareket konularını entegre problem çözme',
    'Çok aşamalı problemlerde doğru yaklaşımı seçme',
    'Enerji, Newton ve kinematik yaklaşımlarını birlikte kullanma',
    'Sınav benzeri sorularda zaman yönetimi ve stratejik düşünme'
  ]
};

// AI:SAFE-EDIT START
export default function FinalTestLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        21 sayfalık çembersel hareket yolculuğunuzun son durağına hoş geldiniz! Açısal kinematikten yuvarlanma dinamiğine, merkezcil kuvvetten açısal momentuma kadar her şeyi öğrendiniz. Şimdi bilginizi ölçme zamanı!
      </p>

      <p>
        Bu final test, 10 kapsamlı sorudan oluşuyor. Her soru birden fazla kavramı birleştiriyor ve gerçek sınav sorularını yansıtıyor. Zorluk seviyesi orta-zor arası. Test süreniz 90 dakika (ortalama 9 dk/soru). Sorular çoktan seçmeli ve açık uçludur.
      </p>

      <p><strong>Test Kuralları:</strong></p>
      <ul>
        <li>Kalkulatör kullanabilirsiniz</li>
        <li>Formül listesi sayfa 20&apos;de (bir önceki sayfa)</li>
        <li>Tüm hesapları gösterin (kısmi puan için)</li>
        <li>Birim yazmayı unutmayın!</li>
      </ul>

      <Callout type="info" title="Final Test Hakkında">
        Bu test üniversite sınavlarındaki çembersel hareket sorularını simüle ediyor. Her soru bir veya daha fazla alt sorudan oluşuyor. Toplam 25 puan. 20+ puan: Mükemmel, 15-19: İyi, 10-14: Orta, &lt;10: Tekrar çalış! Sorular sonunda detaylı çözümler var - önce kendiniz deneyin!
      </Callout>

      <h2>Test Soruları</h2>

      <h3>Soru 1: Döner Platform ve Açısal Momentum (2.5 puan)</h3>

      <p>Yarıçapı R = 2 m, kütlesi M = 100 kg olan yatay döner platform ω₀ = 1.5 rad/s açısal hızla dönüyor. Platform üzerinde m = 60 kg kütleli bir kişi r₁ = 1.5 m mesafede duruyor.</p>

      <p><strong>a)</strong> Platformun (disk şeklinde) eylemsizlik momentini hesaplayın. (0.5 puan)</p>
      <p><strong>b)</strong> Sistem (platform + kişi) başlangıç açısal momentumunu bulun. (0.5 puan)</p>
      <p><strong>c)</strong> Kişi yürüyerek merkeze gelirse (r₂ = 0), yeni açısal hız ne olur? (1 puan)</p>
      <p><strong>d)</strong> Kinetik enerji arttı mı, azaldı mı? Ne kadar? Neden? (0.5 puan)</p>

      <hr />

      <h3>Soru 2: Eğik Düzlemde Yuvarlanma Yarışı (2.5 puan)</h3>

      <p>h = 10 m yüksekliğinden, aynı kütleli (M = 2 kg) ve yarıçaplı (R = 0.2 m) dört cisim yuvarlanarak iniyor: A: Dolu küre, B: Dolu silindir, C: İçi boş küre (kabuk), D: İnce halka</p>

      <p><strong>a)</strong> Hangi sırayla (hızdan yavaşa) alt noktaya varırlar? (1 puan)</p>
      <p><strong>b)</strong> Dolu kürenin (A) alt noktadaki hızını hesaplayın. (0.75 puan)</p>
      <p><strong>c)</strong> Dolu kürenin (A) kinetik enerjisinin yüzde kaçı dönme, yüzde kaçı öteleme? (0.75 puan)</p>

      <hr />

      <h3>Soru 3: Dikey Döngü - Kritik Analiz (3 puan)</h3>

      <p>Bir cisim r = 0.8 m yarıçaplı dikey döngüde hareket ediyor. Cisim h yüksekliğinden serbest bırakılıyor.</p>

      <p><strong>a)</strong> Cismin döngüyü tam tamamlaması için minimum başlangıç yüksekliği (h_min) kaçtır? (1 puan)</p>
      <p><strong>b)</strong> h = 3.5 m yükseklikten başlıyorsa, en üst noktadaki ip gerilimi kaçtır? [m = 0.5 kg] (1 puan)</p>
      <p><strong>c)</strong> En alt noktadaki ip gerilimi kaçtır? (1 puan)</p>

      <hr />

      <h3>Soru 4: Konik Sarkaç - Tam Analiz (2.5 puan)</h3>

      <p>L = 1.2 m uzunluğunda bir ip ucunda m = 0.4 kg kütle konik sarkaç hareketi yapıyor. İp düşeyle θ = 30° açı yapıyor.</p>

      <p><strong>a)</strong> Kütlenin çember yarıçapını (r) ve hızını (v) bulun. (1 puan)</p>
      <p><strong>b)</strong> İp gerilimini (T) hesaplayın. (0.75 puan)</p>
      <p><strong>c)</strong> Periyodu (T_periyot) bulun. (0.75 puan)</p>

      <hr />

      <h3>Soru 5: Uydu Transferi (3 puan)</h3>

      <p>Bir uydu LEO yörüngesinde (h₁ = 400 km) v₁ = 7.67 km/s hızla dönüyor.</p>

      <p><strong>a)</strong> LEO yörüngesinin periyodunu hesaplayın. (1 puan)</p>
      <p><strong>b)</strong> Uydu GEO yörüngesine (h₂ = 35,786 km) transfer ediliyor. GEO&apos;daki hızı ne olur? (1 puan)</p>
      <p><strong>c)</strong> LEO&apos;da ve GEO&apos;da açısal momentumu karşılaştırın. Değişti mi? Neden? (1 puan)</p>

      <p>[R_Dünya = 6,371 km, μ = GM = 3.986×10¹⁴ m³/s²]</p>

      <hr />

      <Callout type="warning" title="Dikkat!">
        Önce tüm soruları kendiniz çözmeyi deneyin! Çözümler aşağıda - hemen bakmayın. Gerçek öğrenme kendi çabanızla olur!
      </Callout>

      <h2>Detaylı Çözümler</h2>

      <h3>Soru 1 Çözümü</h3>

      <CodeBlock language="latex">
{`a) Platform eylemsizlik momenti:
Disk: I_platform = ½MR² = ½ × 100 × 2² = 200 kg·m²

b) Başlangıç açısal momentumu:
I_kişi = mr₁² = 60 × 1.5² = 135 kg·m²
I_toplam = 200 + 135 = 335 kg·m²
L = Iω = 335 × 1.5 = 502.5 kg·m²/s

c) Yeni açısal hız (merkeze gelince r₂=0):
I'_kişi = 0 (r=0)
I'_toplam = 200 kg·m²

Açısal momentum korunur:
L' = L
200ω' = 502.5
ω' = 2.51 rad/s

d) Kinetik enerji değişimi:
KE₁ = ½Iω² = ½ × 335 × 1.5² = 377 J
KE₂ = ½ × 200 × 2.51² = 630 J

ΔKE = 630 - 377 = +253 J (arttı)

Neden? Kişi yürürken iç kuvvetlerle (kaslar) iş yaptı. 
Açısal momentum korundu ama enerji arttı (kimyasal enerji → kinetik).`}
      </CodeBlock>

      <h3>Soru 2 Çözümü</h3>

      <CodeBlock language="latex">
{`a) Sıralama (β = I/(MR²) küçük → hızlı):

A (Küre): β = 2/5 = 0.40
B (Silindir): β = 1/2 = 0.50
C (Kabuk): β = 2/3 = 0.67
D (Halka): β = 1 = 1.00

Sıra: A > B > C > D (Küre en hızlı, halka en yavaş)

b) Dolu küre hızı:
v = √{2gh/(1+β)} = √{2×9.8×10/(1+0.4)}
v = √{196/1.4} = √140 = 11.83 m/s

c) Enerji dağılımı:
Öteleme %: 100/(1+β) = 100/1.4 = 71.4%
Dönme %: 100β/(1+β) = 40/1.4 = 28.6%`}
      </CodeBlock>

      <h3>Soru 3 Çözümü</h3>

      <CodeBlock language="latex">
{`a) Minimum yükseklik:
h_min = 2.5r = 2.5 × 0.8 = 2 m

b) En üst noktada (h=3.5m):

Enerji korunumu (üst noktaya kadar):
mgh = ½mv_üst² + mg(2r)
gh = ½v_üst² + 2gr
v_üst² = 2g(h - 2r) = 2×9.8×(3.5 - 1.6) = 37.24

İp gerilimi:
T = m(v²/r - g) = 0.5 × (37.24/0.8 - 9.8)
T = 0.5 × (46.55 - 9.8) = 18.4 N

c) En alt nokta:

Enerji:
mgh = ½mv_alt²
v_alt² = 2gh = 2×9.8×3.5 = 68.6

İp gerilimi:
T = m(v²/r + g) = 0.5 × (68.6/0.8 + 9.8)
T = 0.5 × (85.75 + 9.8) = 47.8 N`}
      </CodeBlock>

      <h3>Soru 4 Çözümü</h3>

      <CodeBlock language="latex">
{`a) Yarıçap ve hız:
r = L sin θ = 1.2 × sin(30°) = 1.2 × 0.5 = 0.6 m

v = √(rg tan θ) = √(0.6 × 9.8 × tan 30°)
v = √(0.6 × 9.8 × 0.577) = √3.39 = 1.84 m/s

b) İp gerilimi:
T = mg/cos θ = 0.4 × 9.8 / cos(30°)
T = 3.92 / 0.866 = 4.53 N

c) Periyot:
T_periyot = 2π√(L cos θ / g)
T_periyot = 2π√(1.2 × 0.866 / 9.8)
T_periyot = 2π√0.106 = 2π × 0.326 = 2.05 s`}
      </CodeBlock>

      <h3>Soru 5 Çözümü</h3>

      <CodeBlock language="latex">
{`a) LEO periyodu:
r₁ = R + h₁ = 6,371 + 400 = 6,771 km = 6.771×10⁶ m

T₁ = 2π√(r₁³/μ) = 2π√((6.771×10⁶)³ / 3.986×10¹⁴)
T₁ ≈ 5,530 s ≈ 92.2 dakika

b) GEO hızı:
r₂ = 6,371 + 35,786 = 42,157 km = 4.2157×10⁷ m

v₂ = √(μ/r₂) = √(3.986×10¹⁴ / 4.2157×10⁷)
v₂ = 3,073 m/s ≈ 3.07 km/s

c) Açısal momentum karşılaştırması:
L₁ = mv₁r₁ = m × 7,670 × 6.771×10⁶ = m × 5.19×10¹⁰
L₂ = mv₂r₂ = m × 3,073 × 4.2157×10⁷ = m × 1.30×10¹¹

L₂ > L₁ (yaklaşık 2.5 kat büyük)

Neden değişti? Yörünge değişimi sırasında roketlerle tork uygulandı 
(dış tork ≠ 0). İzole sistem değil, açısal momentum korunmadı.`}
      </CodeBlock>

      <h2>Test Değerlendirmesi</h2>

      <p><strong>Puanlama:</strong></p>
      <ul>
        <li>0-10 puan: Tekrar çalış! Temel kavramları gözden geçir.</li>
        <li>10-15 puan: Orta seviye. Problemlere daha çok çalış.</li>
        <li>15-20 puan: İyi! Sınava hazırsın.</li>
        <li>20-25 puan: Mükemmel! Çembersel hareket ustasısın!</li>
      </ul>

      <p><strong>Hata Analizi:</strong></p>
      <p>Hangi soruları yanlış yaptınız?</p>
      <ul>
        <li>S1-2: Açısal momentum, yuvarlanma → Sayfa 16, 19 tekrar</li>
        <li>S3: Dikey döngü → Sayfa 11 tekrar</li>
        <li>S4: Konik sarkaç → Sayfa 12 tekrar</li>
        <li>S5: Uydu → Sayfa 13 tekrar</li>
      </ul>

      <Callout type="success" title="Final Test Tamamlandı - Çembersel Hareket Yolculuğu Sonu!">
        <p>🎉 <strong>TEBRİKLER!</strong> 21 sayfalık çembersel hareket serisini tamamladınız!</p>

        <p><strong>Öğrendikleriniz:</strong></p>
        <ul>
          <li>Açısal kinematik (θ, ω, α)</li>
          <li>Merkezcil kavramlar (a_m, F_m)</li>
          <li>Virajlar, dikey döngü, konik sarkaç, uydu</li>
          <li>Açısal momentum, tork, eylemsizlik momenti</li>
          <li>Yuvarlanma ve dönme kinetik enerjisi</li>
        </ul>

        <p><strong>Artık yapabilirsiniz:</strong></p>
        <ul>
          <li>✅ Çembersel hareket problemlerini çözmek</li>
          <li>✅ Doğrusal-açısal analojisini kullanmak</li>
          <li>✅ Enerji ve Newton yaklaşımlarını uygulamak</li>
          <li>✅ Gerçek hayat olaylarını fizikle açıklamak</li>
          <li>✅ Üniversite sınavlarında başarılı olmak</li>
        </ul>

        <p><strong>Sonraki adımlar:</strong></p>
        <ol>
          <li>Zayıf olduğun konuları tekrar et</li>
          <li>Sayfa 20 formül özetini yazdır, çalışma masanda tut</li>
          <li>Her gün 5-10 problem çöz</li>
          <li>Sınav öncesi bu sayfayı tekrar çöz</li>
        </ol>

        <p><strong>Fizik yasaları artık bir arkadaşınız. Başarılar!</strong> 🚀🎓</p>
      </Callout>

      <hr />

      <p><strong>📌 Final Özet:</strong></p>
      <ul>
        <li>10 kapsamlı soru, tüm konuları kapsayan</li>
        <li>Detaylı çözümler, adım adım açıklamalar</li>
        <li>Gerçek sınav simülasyonu</li>
        <li>Puanlama ve hata analizi</li>
        <li>21 sayfalık yolculuk tamamlandı!</li>
        <li>Artık çembersel hareket ustasısınız! 🏆</li>
      </ul>
    </article>
  );
}
// AI:SAFE-EDIT END
