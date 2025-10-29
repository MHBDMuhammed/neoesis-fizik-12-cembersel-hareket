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
  slug: 'acisal-hiz',
  title: 'Açısal Hız (ω - Omega)',
  order: 3,
  section: 'physics-12',
  description: 'Açısal hızın tanımı, ortalama ve anlık açısal hız, doğrusal hız ile ilişkisi ve problem örnekleri',
  estimatedMinutes: 12,
  objectives: [
    'Açısal hız kavramını tanımlamak',
    'Ortalama ve anlık açısal hız arasındaki farkı anlamak',
    'Doğrusal hız (v) ile açısal hız (ω) arasındaki ilişkiyi öğrenmek',
    'RPM ve rad/s arasında dönüşüm yapabilmek',
    'Farklı yarıçaplardaki noktaların doğrusal hızlarının nasıl değiştiğini kavramak',
  ],
};

// AI:SAFE-EDIT START - Lesson content
export default function AcisalHizLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Doğrusal harekette <strong>hız</strong>, konumun zamana göre değişim hızıydı. Çembersel harekette ise <strong>açısal hız</strong>, açısal konumun zamana göre değişim hızıdır. Açısal hız, bir cismin ne kadar hızlı döndüğünü söyler.
      </p>

      <p>
        Bir vantilatör yavaş mı, yoksa hızlı mı dönüyor? Bir arabanın tekerleği saniyede kaç tur atıyor? Dünya kendi ekseni etrafında ne kadar hızla dönüyor? Tüm bu soruların cevabı <strong>açısal hız</strong> kavramında saklıdır.
      </p>

      <p>
        Bu sayfada, açısal hızı detaylıca inceleyecek, doğrusal hız ile ilişkisini kuracak ve çok sayıda problem çözeceğiz.
      </p>

      <Callout type="info" title="Bu Sayfada Öğrenecekleriniz">
        <ul>
          <li>Açısal hız nedir ve nasıl tanımlanır?</li>
          <li>Ortalama açısal hız vs anlık açısal hız</li>
          <li>Doğrusal hız (v) ile açısal hız (ω) arasındaki ilişki: v = rω</li>
          <li>RPM (devir/dakika) ve rad/s arasındaki dönüşümler</li>
          <li>Farklı yarıçaplardaki noktaların doğrusal hızları nasıl farklılaşır?</li>
        </ul>
      </Callout>

      <h2>Açısal Hızın Tanımı</h2>

      <p>
        <strong>Açısal hız (ω)</strong>, açısal yer değiştirmenin zamana oranıdır. Yunanca omega (ω) harfi ile gösterilir.
      </p>

      <CodeBlock language="latex" filename="Açısal Hız Tanımı">
{`ω = Δθ / Δt

ω: Açısal hız (rad/s)
Δθ: Açısal yer değiştirme (rad)
Δt: Geçen zaman (s)`}
      </CodeBlock>

      <KeyConcepts title="Açısal Hız Temelleri">
        <KeyConcept term="Sembol">
          ω (Yunanca omega)
        </KeyConcept>
        <KeyConcept term="SI Birimi">
          rad/s (radyan/saniye)
        </KeyConcept>
        <KeyConcept term="Diğer Birimler">
          devir/dk (rpm), derece/s
        </KeyConcept>
        <KeyConcept term="Vektörel Büyüklük">
          Yönü vardır (+ veya −)
        </KeyConcept>
        <KeyConcept term="Sağ El Kuralı">
          Dönüş yönüne göre vektör yönü belirlenir
        </KeyConcept>
      </KeyConcepts>

      <h3>Ortalama Açısal Hız vs Anlık Açısal Hız</h3>

      <p>Doğrusal hareketle benzer şekilde, iki tür açısal hız vardır:</p>

      <p><strong>1. Ortalama Açısal Hız (ωₒᵣₜ):</strong></p>

      <p>Belirli bir zaman aralığındaki ortalama dönme hızıdır.</p>

      <CodeBlock language="latex" filename="Ortalama Açısal Hız">
{`ωₒᵣₜ = Δθ / Δt = (θ₂ - θ₁) / (t₂ - t₁)`}
      </CodeBlock>

      <p><strong>2. Anlık Açısal Hız (ω):</strong></p>

      <p>Belirli bir andaki dönme hızıdır. Calculus ile:</p>

      <CodeBlock language="latex" filename="Anlık Açısal Hız (Calculus)">
{`ω = dθ / dt

(Zaman aralığı sıfıra yaklaştığında)`}
      </CodeBlock>

      <p>Bu derste çoğunlukla <strong>sabit açısal hızlı</strong> çembersel hareketler ele alacağız, bu durumda ortalama ve anlık açısal hız eşit olur.</p>

      <Callout type="tip" title="Pozitif vs Negatif Açısal Hız">
        <ul>
          <li><strong>ω &gt; 0 (Pozitif):</strong> Saat yönünün tersi dönüş</li>
          <li><strong>ω &lt; 0 (Negatif):</strong> Saat yönü dönüş</li>
          <li><strong>ω = 0:</strong> Dönmüyor (durağan)</li>
        </ul>
      </Callout>

      <h2>Doğrusal Hız ile Açısal Hız İlişkisi</h2>

      <p>Çembersel hareket yapan bir cismin iki türlü hızı vardır:</p>
      <ol>
        <li><strong>Açısal hız (ω):</strong> Ne kadar hızlı <strong>döndüğü</strong> (rad/s)</li>
        <li><strong>Doğrusal hız (v):</strong> Ne kadar hızlı <strong>hareket ettiği</strong> (m/s)</li>
      </ol>

      <p>Bu iki hız arasında çok önemli bir ilişki vardır:</p>

      <CodeBlock language="latex" filename="Temel İlişki - Doğrusal ve Açısal Hız" highlightLines={[1]}>
{`v = rω

v: Doğrusal hız (m/s)
r: Yarıçap (m)
ω: Açısal hız (rad/s)`}
      </CodeBlock>

      <h3>Formül Türetmesi</h3>

      <p>Bu formülü, yay uzunluğu formülünden türetebiliriz:</p>

      <StepGuide title="v = rω Formülünün Türetilmesi">
        <Step number={1} title="Yay Uzunluğu Formülünü Hatırlayın">
          <p>Önceki sayfadan: s = rθ</p>
        </Step>

        <Step number={2} title="Her İki Tarafı Zamana Bölün">
          <p>s/Δt = (rθ)/Δt = r(θ/Δt)</p>
        </Step>

        <Step number={3} title="Tanımları Uygulayın">
          <ul>
            <li>Sol taraf: s/Δt = v (doğrusal hız)</li>
            <li>Sağ taraf: θ/Δt = ω (açısal hız)</li>
          </ul>
        </Step>

        <Step number={4} title="Sonuç">
          <p>v = rω ✓</p>
        </Step>
      </StepGuide>

      <Callout type="warning" title="ÖNEMLİ: Birim Kontrolü">
        Bu formülde ω <strong>mutlaka rad/s</strong> cinsinden olmalıdır! Eğer açısal hız devir/dk (rpm) veya derece/s cinsindeyse, önce rad/s'ye çevirin.
      </Callout>

      <h3>Farklı Yarıçaplarda Doğrusal Hız</h3>

      <p>v = rω formülünden çok önemli bir sonuç çıkar:</p>

      <p><strong>Aynı açısal hızla dönen bir cismin farklı noktalarındaki doğrusal hızlar, yarıçapla doğru orantılıdır.</strong></p>

      <ComparisonTable
        title="Farklı Yarıçaplarda Hız Karşılaştırması"
        rowLabels={['Merkez', 'İç nokta', 'Dış nokta']}
        columns={[
          {
            header: 'Yarıçap',
            rows: ['r = 0', 'r = R/2', 'r = R'],
          },
          {
            header: 'Açısal Hız',
            rows: ['ω', 'ω', 'ω'],
          },
          {
            header: 'Doğrusal Hız',
            rows: ['v = 0', 'v = (R/2)ω', 'v = Rω'],
          },
        ]}
      />

      <p><strong>Sonuç:</strong> Dış noktalar daha hızlı hareket eder!</p>

      <p><strong>Günlük Hayat Örneği:</strong></p>
      <p>
        Bir karıncayı dönen bir plaklara düşünün. Plak dönerken:
      </p>
      <ul>
        <li>Merkezde olan karınca neredeyse hareket etmez (v ≈ 0)</li>
        <li>Kenarda olan karınca çok hızlı hareket eder (v = Rω, maksimum)</li>
      </ul>

      <Figure
        src="/images/physics/angular-vs-linear-velocity.png"
        alt="Dönen disk üzerinde farklı yarıçaplardaki noktaların hızları"
        caption="Şekil 3: Aynı açısal hızda (ω), dış noktaların doğrusal hızı (v) daha büyüktür"
        width={800}
        height={600}
      />

      <h2>Problem Örnekleri - Açısal Hız</h2>

      <h3>ÖRNEK 1: Basit Açısal Hız Hesabı</h3>

      <p><strong>Soru:</strong> Bir cisim 4 saniyede 8π radyan açısal yer değiştirme yapıyor. Açısal hızı nedir?</p>

      <StepGuide title="Basit Açısal Hız Problemi">
        <Step number={1} title="Verilenleri Yazın">
          <ul>
            <li>Δθ = 8π rad</li>
            <li>Δt = 4 s</li>
            <li>İstenen: ω = ?</li>
          </ul>
        </Step>

        <Step number={2} title="Formülü Yazın">
          <p>ω = Δθ / Δt</p>
        </Step>

        <Step number={3} title="Değerleri Yerleştirin">
          <p>ω = 8π rad / 4 s = 2π rad/s ≈ 6.28 rad/s</p>
        </Step>

        <Step number={4} title="Yorumlayın">
          <p>Cisim saniyede 2π radyan (tam 1 tur) dönüyor.</p>
        </Step>
      </StepGuide>

      <p><strong>Cevap:</strong> ω = 2π rad/s ≈ 6.28 rad/s</p>

      <hr />

      <h3>ÖRNEK 2: Doğrusal Hız ↔ Açısal Hız Dönüşümü</h3>

      <p><strong>Soru:</strong> Yarıçapı 0.5 m olan bir çark, 4 rad/s açısal hızla dönüyor. Çarkın kenarındaki bir noktanın doğrusal hızı nedir?</p>

      <p><strong>Çözüm:</strong></p>

      <p>Verilen:</p>
      <ul>
        <li>r = 0.5 m</li>
        <li>ω = 4 rad/s</li>
        <li>İstenen: v = ?</li>
      </ul>

      <p>Formül: v = rω</p>

      <p>v = 0.5 m × 4 rad/s = 2 m/s</p>

      <p><strong>Cevap:</strong> Çarkın kenarındaki noktanın doğrusal hızı 2 m/s'dir.</p>

      <hr />

      <h3>ÖRNEK 3: Farklı Yarıçaplarda Doğrusal Hız</h3>

      <p><strong>Soru:</strong> Yarıçapı 10 m olan bir dönme dolap, 0.2 rad/s açısal hızla dönüyor.</p>
      <p>a) Kenar noktadaki bir yolcunun doğrusal hızı nedir?</p>
      <p>b) Yarıçapın ortasında (r = 5 m) bir nokta olsaydı, doğrusal hızı ne olurdu?</p>

      <p><strong>Çözüm:</strong></p>

      <p>Verilen: ω = 0.2 rad/s</p>

      <p><strong>a) Kenar noktası (r = 10 m):</strong></p>
      <p>v = rω = 10 m × 0.2 rad/s = 2 m/s</p>

      <p><strong>b) Orta nokta (r = 5 m):</strong></p>
      <p>v = rω = 5 m × 0.2 rad/s = 1 m/s</p>

      <p><strong>Yorum:</strong> Kenar noktası, orta noktadan 2 kat daha hızlı hareket eder. Açısal hız aynı olsa da, yarıçap iki kat büyük olduğu için doğrusal hız da iki kat büyüktür.</p>

      <p><strong>Cevap:</strong></p>
      <p>a) 2 m/s</p>
      <p>b) 1 m/s</p>

      <Callout type="tip" title="Önemli Nokta">
        Aynı cismin farklı noktaları aynı açısal hıza sahiptir, ancak farklı doğrusal hızlara sahiptir!
      </Callout>

      <hr />

      <h3>ÖRNEK 4: Günlük Hayat - Araba Lastiği</h3>

      <p><strong>Soru:</strong> Bir arabanın tekerleği 60 km/saat hızla giderken, 50 cm çapındaki lastiğin açısal hızı kaç rad/s'dir?</p>

      <StepGuide title="Gerçek Hayat Problemi - Araba Tekerleği">
        <Step number={1} title="Birimleri Standart Hale Getirin">
          <ul>
            <li>v = 60 km/h → m/s'ye çevir
              <ul>
                <li>60 km/h = 60 × (1000 m / 3600 s) = 16.67 m/s</li>
              </ul>
            </li>
            <li>Çap = 50 cm → Yarıçap = 25 cm = 0.25 m</li>
          </ul>
        </Step>

        <Step number={2} title="Formülü Yazın">
          <p>v = rω  →  ω = v/r</p>
        </Step>

        <Step number={3} title="Hesaplayın">
          <p>ω = 16.67 m/s / 0.25 m = 66.68 rad/s</p>
        </Step>

        <Step number={4} title="Yorumlayın">
          <p>66.68 rad/s / (2π rad/tur) ≈ 10.6 tur/s ≈ 636 tur/dk</p>
        </Step>
      </StepGuide>

      <p><strong>Cevap:</strong> Lastiğin açısal hızı yaklaşık 66.68 rad/s veya 636 rpm'dir.</p>

      <hr />

      <h3>ÖRNEK 5: CD Okuyucu</h3>

      <p><strong>Soru:</strong> Bir CD, 200 devir/dakika (rpm) hızla dönüyor. Yarıçapı 6 cm olan CD'nin kenarındaki bir noktanın doğrusal hızı nedir?</p>

      <p><strong>Çözüm:</strong></p>

      <p><strong>Adım 1: rpm'i rad/s'ye Çevirin</strong></p>

      <p>1 devir = 2π rad</p>
      <p>1 dakika = 60 s</p>

      <p>ω = 200 devir/dk × (2π rad/devir) × (1 dk / 60 s)</p>
      <p>ω = 200 × 2π / 60 rad/s</p>
      <p>ω = 400π / 60 rad/s = 20π/3 rad/s ≈ 20.94 rad/s</p>

      <p><strong>Adım 2: Doğrusal Hızı Hesaplayın</strong></p>

      <p>r = 6 cm = 0.06 m</p>

      <p>v = rω = 0.06 m × (20π/3) rad/s = 0.4π m/s ≈ 1.26 m/s</p>

      <p><strong>Cevap:</strong> CD'nin kenarındaki bir noktanın doğrusal hızı yaklaşık 1.26 m/s'dir.</p>

      <Callout type="tip" title="RPM ↔ rad/s Dönüşümü">
        <p><strong>RPM → rad/s:</strong></p>
        <p>ω(rad/s) = RPM × (2π/60) = RPM × (π/30)</p>
        <p><strong>rad/s → RPM:</strong></p>
        <p>RPM = ω(rad/s) × (60/2π) = ω(rad/s) × (30/π)</p>
        <p><strong>Hızlı formül:</strong> RPM × 0.1047 ≈ rad/s</p>
      </Callout>

      <hr />

      <h3>ÖRNEK 6: Karmaşık Çoklu Adımlı Problem</h3>

      <p><strong>Soru:</strong></p>
      <p>Bir bisiklet, 8 m/s hızla düz bir yolda gidiyor. Bisikletin arka tekerleğinin çapı 70 cm'dir.</p>
      <p>a) Tekerleğin açısal hızı kaç rad/s'dir?</p>
      <p>b) 10 saniye içinde tekerlek kaç tam tur atar?</p>
      <p>c) Bu sürede tekerleğin açısal yer değiştirmesi kaç radyandır?</p>

      <p><strong>Çözüm:</strong></p>

      <p><strong>a) Açısal Hız:</strong></p>

      <p>Yarıçap: r = 70 cm / 2 = 35 cm = 0.35 m</p>
      <p>Doğrusal hız: v = 8 m/s</p>

      <p>ω = v / r = 8 m/s / 0.35 m ≈ 22.86 rad/s</p>

      <p><strong>b) Tur Sayısı:</strong></p>

      <p>Yöntem 1: Açısal yer değiştirmeden</p>
      <ul>
        <li>10 saniyede: Δθ = ω × Δt = 22.86 rad/s × 10 s = 228.6 rad</li>
        <li>Tur sayısı = 228.6 rad / (2π rad/tur) ≈ 36.4 tur</li>
      </ul>

      <p>Yöntem 2: Doğrusal mesafeden</p>
      <ul>
        <li>10 saniyede alınan yol: s = v × t = 8 m/s × 10 s = 80 m</li>
        <li>Tekerlek çevresi: C = 2πr = 2π × 0.35 m ≈ 2.2 m</li>
        <li>Tur sayısı = 80 m / 2.2 m ≈ 36.4 tur</li>
      </ul>

      <p><strong>c) Açısal Yer Değiştirme:</strong></p>

      <p>Δθ = ω × Δt = 22.86 rad/s × 10 s ≈ 228.6 rad</p>

      <p>Veya: Δθ = 36.4 tur × 2π rad/tur ≈ 228.6 rad</p>

      <p><strong>Cevaplar:</strong></p>
      <p>a) ≈ 22.86 rad/s</p>
      <p>b) ≈ 36.4 tur (yaklaşık 36 tam tur)</p>
      <p>c) ≈ 228.6 rad</p>

      <h2>Formül Özeti ve İlişkiler</h2>

      <KeyConcepts title="Açısal Hız - Formül Özeti">
        <KeyConcept term="Açısal Hız Tanımı">
          ω = Δθ / Δt
        </KeyConcept>
        <KeyConcept term="Doğrusal-Açısal İlişki">
          v = rω
        </KeyConcept>
        <KeyConcept term="Ters İlişki">
          ω = v / r
        </KeyConcept>
        <KeyConcept term="RPM Dönüşümü">
          ω(rad/s) = RPM × (π/30)
        </KeyConcept>
        <KeyConcept term="Yay Uzunluğu ile">
          s = vt = rωt
        </KeyConcept>
        <KeyConcept term="Açısal Yer Değiştirme ile">
          Δθ = ωΔt (sabit ω için)
        </KeyConcept>
      </KeyConcepts>

      <h2>Doğrusal vs Açısal Büyüklükler Karşılaştırması</h2>

      <ComparisonTable
        title="Doğrusal ve Açısal Büyüklükler"
        rowLabels={['Konum', 'Yer Değiştirme', 'Hız', 'İvme']}
        columns={[
          {
            header: 'Doğrusal',
            rows: ['x (m)', 'Δx (m)', 'v (m/s)', 'a (m/s²)'],
          },
          {
            header: 'Açısal',
            rows: ['θ (rad)', 'Δθ (rad)', 'ω (rad/s)', 'α (rad/s²)'],
          },
          {
            header: 'İlişki',
            rows: ['x = rθ (yay boyunca)', 'Δx = rΔθ', 'v = rω', 'aₜ = rα (teğetsel)'],
          },
        ]}
      />

      <h2>Problem Çözme Stratejileri</h2>

      <StepGuide title="Açısal Hız Problemlerinde Genel Yaklaşım">
        <Step number={1} title="Verilenleri ve İsteneni Belirleyin">
          <p>Hangi büyüklükler veriliyor? (v, r, ω, Δθ, Δt, RPM?)</p>
        </Step>

        <Step number={2} title="Birimleri Kontrol Edin">
          <ul>
            <li>ω için → rad/s</li>
            <li>v için → m/s</li>
            <li>r için → m</li>
            <li>Gerekirse dönüşüm yapın (RPM → rad/s, km/h → m/s)</li>
          </ul>
        </Step>

        <Step number={3} title="Uygun Formülü Seçin">
          <ul>
            <li>Açısal hız tanımı: ω = Δθ / Δt</li>
            <li>Doğrusal-açısal ilişki: v = rω</li>
            <li>Açısal yer değiştirme: Δθ = ωΔt</li>
          </ul>
        </Step>

        <Step number={4} title="Hesaplayın ve Birimi Yazın">
          <p>Sonucu doğru birimle ifade edin.</p>
        </Step>

        <Step number={5} title="Mantık Kontrolü Yapın">
          <p>Sonuç mantıklı mı? (Örn: Bir bisiklet tekerleği saniyede 1000 tur atamaz!)</p>
        </Step>
      </StepGuide>

      <Callout type="warning" title="Sık Yapılan Hatalar">
        <ol>
          <li><strong>RPM'i direkt kullanmak:</strong> RPM'i rad/s'ye çevirmeden formüle koymak</li>
          <li><strong>Çap-yarıçap karışıklığı:</strong> Çap verildiğinde yarıçapa çevirmeyi unutmak</li>
          <li><strong>Birim dönüşümü:</strong> km/h'yi m/s'ye çevirmeden kullanmak</li>
          <li><strong>v = rω'da birim:</strong> ω'nın derece/s değil, rad/s olması gerektiğini unutmak</li>
        </ol>
      </Callout>

      <hr />

      <p><strong>📌 Sayfa Özeti:</strong></p>
      <ul>
        <li>Açısal hız (ω), açısal yer değiştirmenin zamana oranıdır: ω = Δθ / Δt</li>
        <li>Doğrusal hız ile açısal hız arasındaki ilişki: v = rω</li>
        <li>Aynı açısal hızla dönen cismin farklı noktaları farklı doğrusal hızlara sahiptir</li>
        <li>Yarıçap büyüdükçe doğrusal hız artar (v ∝ r)</li>
        <li>RPM (devir/dk), rad/s'ye çevrilmeli: ω(rad/s) = RPM × (π/30)</li>
      </ul>

      <p><strong>Sıradaki Sayfa:</strong> Açısal İvme (α) - Açısal hızın zamana göre değişimi</p>
    </article>
  );
}
// AI:SAFE-EDIT END
