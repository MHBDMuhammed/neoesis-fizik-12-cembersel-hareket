import type { LessonMeta } from '@/types/lesson';
import { Callout, CodeBlock, KeyConcepts, KeyConcept, StepGuide, Step, ComparisonTable } from '@/components/lesson/content';

// AI:PROTECTED
export const meta: LessonMeta = {
  slug: 'tork-donme',
  title: 'Tork ve Dönme - Açısal İvmenin Nedeni',
  order: 17,
  section: 'physics-12',
  description: 'Tork tanımı, τ = Iα ilişkisi, moment kolu ve günlük hayat örnekleri',
  estimatedMinutes: 11,
  objectives: [
    'Tork kavramını anlama ve τ = rF sin(θ) formülünü kullanma',
    'Moment kolu (kaldıraç kolu) kavramını kavrama',
    'Newton\'un ikinci yasasının dönme formu τ = Iα\'yı uygulama',
    'Mekanik avantaj ve denge şartlarını problem çözmede kullanma'
  ]
};

// AI:SAFE-EDIT START
export default function TorkDonmeLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Bir kapıyı açmak için kolu tutarsınız, menteşeye yakın itseniz kapı zor açılır. Vidayı sıkmak için uzun anahtarla daha kolay, kısa anahtarla zor. Terazinin bir kolu daha uzunsa, oradaki az ağırlık bile diğer tarafı kaldırabilir. Tüm bu durumlar <strong>tork</strong> kavramıyla açıklanır.
      </p>

      <p>
        Tork, döndürme etkisi yaratan fiziksel büyüklüktür. Doğrusal harekette kuvvet (F) nasıl ivme (a) yaratıyorsa, dönme hareketinde tork (τ) açısal ivme (α) yaratır. Tork, hem kuvvetin büyüklüğüne hem de kuvvetin uygulandığı noktanın dönme eksenine olan uzaklığına bağlıdır.
      </p>

      <p>
        Bu sayfada, torkun tanımını, nasıl hesaplandığını, hangi faktörlere bağlı olduğunu ve Newton&apos;un ikinci yasasının dönme hareketindeki karşılığı olan τ = Iα ilişkisini öğreneceğiz. Kapı kolundan teraziye, vidalama anahtarından çocuk parkındaki tahtaravallıya kadar birçok örnek inceleyeceğiz.
      </p>

      <Callout type="info" title="Tork Nedir?">
        Tork (τ, tau harfi ile gösterilir), bir kuvvetin bir cismi dönme ekseni etrafında döndürme etkisinin ölçüsüdür. Tork = Kuvvet × Moment Kolu (τ = r × F). Birim: N·m (Newton-metre). Tork ne kadar büyükse, döndürme etkisi o kadar güçlüdür. Kapıyı menteşeden uzak tutarsanız daha az kuvvetle dönderürsünüz - çünkü tork artar!
      </Callout>

      <h2>Tork Tanımı ve Formülü</h2>

      <p><strong>Tork</strong>, bir kuvvetin dönme ekseni etrafında yarattığı döndürme etkisidir.</p>

      <KeyConcepts title="Tork Temel Kavramlar">
        <KeyConcept term="Tanım (Vektörel)">
          τ = r × F (konum vektörü × kuvvet vektörü)
        </KeyConcept>
        <KeyConcept term="Büyüklük">
          τ = rF sin(θ) (r: kol uzunluğu, F: kuvvet, θ: aralarındaki açı)
        </KeyConcept>
        <KeyConcept term="Dik durumda">
          τ = rF (θ = 90° için, en etkili)
        </KeyConcept>
        <KeyConcept term="Birim">
          N·m (Newton-metre) veya J (joule - aynı birim, farklı anlam)
        </KeyConcept>
        <KeyConcept term="Yön">
          Sağ el kuralı (parmaklar F yönünde, başparmak τ yönünde)
        </KeyConcept>
        <KeyConcept term="İşaret">
          Saat yönünde (-), saat yönü tersine (+) (genelde)
        </KeyConcept>
      </KeyConcepts>

      <h3>Moment Kolu (Kaldıraç Kolu)</h3>

      <p><strong>Moment kolu (r_⊥)</strong>, kuvvetin dönme eksenine olan <strong>dik uzaklığıdır</strong>.</p>

      <p><strong>Üç eşdeğer tanım:</strong></p>
      <ol>
        <li><strong>τ = rF sin(θ)</strong>: r ve F arasındaki açı θ</li>
        <li><strong>τ = r_⊥ F</strong>: r_⊥ = r sin(θ) (moment kolu)</li>
        <li><strong>τ = rF_⊥</strong>: F_⊥ = F sin(θ) (kuvvetin dik bileşeni)</li>
      </ol>

      <Callout type="tip" title="Moment Kolu = Dik Mesafe!">
        <p>Moment kolu, kuvvet doğrultusundan dönme eksenine çizilen <strong>dik mesafedir</strong>.</p>

        <p><strong>Örnek:</strong> Kapı kolu:</p>
        <ul>
          <li>Menteşe = Dönme ekseni</li>
          <li>Kuvvet doğrultusu = Tuttuğunuz yön</li>
          <li>Moment kolu = Menteşeden kuvvet doğrultusuna dik mesafe</li>
        </ul>

        <p>Kuvvet menteşeye doğruysa (θ=0°) → r_⊥ = 0 → τ = 0 (kapı dönmez!)</p>
      </Callout>

      <StepGuide title="Tork Hesaplama Adımları">
        <Step number={1} title="Dönme Eksenini Belirle">
          <p>Cisim hangi nokta etrafında dönüyor? (Menteşe, pivot, temas noktası vb.)</p>
        </Step>

        <Step number={2} title="Konum Vektörünü Bul">
          <p>r = Dönme ekseninden kuvvetin uygulandığı noktaya vektör</p>
        </Step>

        <Step number={3} title="Kuvvet Vektörünü Belirle">
          <p>F = Uygulanan kuvvetin büyüklüğü ve yönü</p>
        </Step>

        <Step number={4} title="Açıyı Bul">
          <p>θ = r ve F arasındaki açı</p>
        </Step>

        <Step number={5} title="Tork Hesapla">
          <ul>
            <li><strong>Yöntem 1:</strong> τ = rF sin(θ)</li>
            <li><strong>Yöntem 2:</strong> Moment kolunu bul (r_⊥ = r sin θ), τ = r_⊥ F</li>
            <li><strong>Yöntem 3:</strong> Kuvvetin dik bileşenini bul (F_⊥ = F sin θ), τ = rF_⊥</li>
          </ul>
        </Step>

        <Step number={6} title="İşareti Belirle">
          <p>Saat yönü tersine (+), saat yönünde (-)</p>
        </Step>
      </StepGuide>

      <h2>Tork Örnekleri - Günlük Hayat</h2>

      <h3>1. Kapı Açma</h3>

      <p>Bir kapının menteşesi dönme eksenidir. Kapı genişliği d = 0.8 m.</p>

      <ul>
        <li><strong>Durum A: Kolu Tutma (r = 0.8 m, F = 20 N, θ = 90°)</strong><br />
          τ = rF sin(90°) = 0.8 × 20 × 1 = <strong>16 N·m</strong></li>

        <li><strong>Durum B: Ortadan İtme (r = 0.4 m, F = 20 N, θ = 90°)</strong><br />
          τ = 0.4 × 20 × 1 = <strong>8 N·m</strong> (Yarı etkili!)</li>

        <li><strong>Durum C: Menteşeye Yakın (r = 0.1 m, F = 20 N, θ = 90°)</strong><br />
          τ = 0.1 × 20 × 1 = <strong>2 N·m</strong> (Çok zayıf!)</li>

        <li><strong>Durum D: Menteşeye Doğru İtme (r = 0.8 m, F = 20 N, θ = 0°)</strong><br />
          τ = 0.8 × 20 × sin(0°) = 0.8 × 20 × 0 = <strong>0 N·m</strong> (Kapı dönmez!)</li>
      </ul>

      <p><strong>Sonuç:</strong> Kapı kolu neden dışarıda? Maksimum tork için (r maksimum)!</p>

      <h3>2. Vidalama Anahtarı (Tornavida)</h3>

      <p>Bir vidayı sıkmak için gerekli tork τ = 30 N·m.</p>

      <p><strong>Kısa anahtar (r = 0.15 m):</strong></p>
      <p>τ = rF → F = τ/r = 30/0.15 = <strong>200 N</strong> (Çok güçlü tutmalısınız!)</p>

      <p><strong>Uzun anahtar (r = 0.30 m):</strong></p>
      <p>F = 30/0.30 = <strong>100 N</strong> (Yarı kuvvet yeter!)</p>

      <p><strong>Elektrikli vidalama (tork sınırlı):</strong></p>
      <p>Elektrikli vidalama anahtarları 50-100 N·m tork verebilir. Elle ulaşılmaz!</p>

      <Callout type="success" title="Mühendislik Tasarımı">
        <p><strong>Neden uzun kol?</strong></p>
        <ul>
          <li>τ = rF → Sabit τ için r arttıkça F azalır</li>
          <li>İnsan kuvveti sınırlı (~50-100 N)</li>
          <li>Uzun kol ile daha az kuvvetle daha fazla tork</li>
          <li>Mekanik avantaj: MA = r_uzun / r_kısa</li>
        </ul>

        <p><strong>Örnekler:</strong></p>
        <ul>
          <li>Vidalama anahtarı: Uzun sap</li>
          <li>İngiliz anahtarı: Ayarlanabilir uzunluk</li>
          <li>Cırcır: Küçük dönme, büyük tork</li>
          <li>Kaldıraç: &quot;Dünyayı yerinden oynatırım&quot; (Arşimet)</li>
        </ul>
      </Callout>

      <h2>Newton&apos;un İkinci Yasası - Dönme Formu</h2>

      <p>Doğrusal harekette: F = ma (kuvvet = kütle × ivme)</p>

      <p>Dönme hareketinde: <strong>τ = Iα</strong> (tork = eylemsizlik momenti × açısal ivme)</p>

      <KeyConcepts title="τ = Iα İlişkisi">
        <KeyConcept term="Tork (τ)">
          Dönme eksenine etki eden net tork (N·m)
        </KeyConcept>
        <KeyConcept term="Eylemsizlik momenti (I)">
          Dönme direnci (kg·m²)
        </KeyConcept>
        <KeyConcept term="Açısal ivme (α)">
          Açısal hızın değişim hızı (rad/s²)
        </KeyConcept>
        <KeyConcept term="Analoji">
          F = ma gibi (kuvvet → tork, kütle → I, ivme → α)
        </KeyConcept>
        <KeyConcept term="Sonuç">
          Tork büyükse α büyük (hızlı açısal ivme), I büyükse α küçük (zor hızlanır)
        </KeyConcept>
      </KeyConcepts>

      <h3>τ = Iα Türetmesi</h3>

      <p>Rijit bir cisim dönme ekseni etrafında dönüyor. Cismi küçük parçacıklara bölelim.</p>

      <StepGuide title="τ = Iα Formülü Türetme">
        <Step number={1} title="Bir Parçacık İçin">
          <p>Parçacık i: kütlesi mᵢ, ekseneden uzaklığı rᵢ</p>
          <p>Teğetsel kuvvet: Fₜ,ᵢ = mᵢaₜ,ᵢ</p>
          <p>Teğetsel ivme: aₜ,ᵢ = rᵢα (tüm cisim α ile döner)</p>
        </Step>

        <Step number={2} title="Kuvvet ve İvme İlişkisi">
          <p>Fₜ,ᵢ = mᵢ(rᵢα) = mᵢrᵢα</p>
        </Step>

        <Step number={3} title="Parçacığın Torku">
          <p>τᵢ = rᵢFₜ,ᵢ = rᵢ(mᵢrᵢα) = mᵢrᵢ²α</p>
        </Step>

        <Step number={4} title="Toplam Tork">
          <p>τ_toplam = Σ τᵢ = Σ(mᵢrᵢ²α) = α × Σ(mᵢrᵢ²)</p>
        </Step>

        <Step number={5} title="Eylemsizlik Momenti">
          <p>I = Σ(mᵢrᵢ²) → <strong>τ = Iα</strong></p>
        </Step>
      </StepGuide>

      <ComparisonTable
        title="Doğrusal vs Dönme - Newton II"
        rowLabels={['Neden', 'Direnç', 'Sonuç', 'Newton II', 'Birim', 'Örnek']}
        columns={[
          {
            header: 'Doğrusal Hareket',
            rows: [
              'Kuvvet (F)',
              'Kütle (m)',
              'İvme (a)',
              'F = ma',
              'N = kg·m/s²',
              '10 N kuvvet, 2 kg cisim → a = 5 m/s²'
            ]
          },
          {
            header: 'Dönme Hareketi',
            rows: [
              'Tork (τ)',
              'Eylemsizlik momenti (I)',
              'Açısal ivme (α)',
              'τ = Iα',
              'N·m = kg·m²·rad/s²',
              '10 N·m tork, 2 kg·m² cisim → α = 5 rad/s²'
            ]
          }
        ]}
      />

      <CodeBlock language="latex" filename="Tork ve Dönme Formülleri">
{`TORK TANIMI:

Vektörel Form:
τ = r × F  (vektörel çarpım)

Skaler Büyüklük:
τ = rF sin(θ)       [genel]
τ = rF              [dik, θ=90°]
τ = r_⊥ × F         [moment kolu kullanarak]
τ = r × F_⊥         [dik bileşen kullanarak]

Moment Kolu:
r_⊥ = r sin(θ)      [dik mesafe]

NEWTON'UN İKİNCİ YASASI (Dönme):
τ = Iα

τ: Net tork (N·m)
I: Eylemsizlik momenti (kg·m²)
α: Açısal ivme (rad/s²)

Sonuç:
α = τ / I           [tork büyük → ivme büyük]
                    [I büyük → ivme küçük]

İlişkiler:
α = Δω / Δt
ω = ω₀ + αt
θ = θ₀ + ω₀t + ½αt²
v_t = rω            [teğetsel hız]
a_t = rα            [teğetsel ivme]

Denge Şartı:
Σ τ = 0             [net tork sıfır, dönüş yok]

Birim:
[τ] = N·m = kg·m²/s²
[I] = kg·m²
[α] = rad/s²`}
      </CodeBlock>

      <h2>Problem Örnekleri</h2>

      <h3>Örnek 1: Kapı Kolu - Tork Hesabı</h3>

      <p>Kapı genişliği 90 cm. Koldan 15 N kuvvetle dik açıyla itiyorsunuz. Tork kaçtır?</p>

      <p><strong>Çözüm:</strong></p>
      <CodeBlock language="latex">
{`r = 0.9 m, F = 15 N, θ = 90° (dik)
τ = rF sin(θ) = 0.9 × 15 × 1 = 13.5 N·m`}
      </CodeBlock>

      <p><strong>Yorum:</strong> Bu tork, kapının açılmasını sağlar.</p>

      <h3>Örnek 2: Tekerlek İvmesi - τ = Iα</h3>

      <p>Yarıçapı r = 0.4 m, kütlesi M = 10 kg olan disk şeklinde bir tekerlek (I = ½Mr²) durgun durumdayken kenarına F = 50 N teğet kuvvet uygulanıyor. Açısal ivme kaçtır?</p>

      <p><strong>Çözüm:</strong></p>

      <p><strong>Eylemsizlik momenti:</strong></p>
      <CodeBlock language="latex">
{`I = ½Mr² = ½ × 10 × 0.4² = 0.8 kg·m²`}
      </CodeBlock>

      <p><strong>Tork:</strong></p>
      <CodeBlock language="latex">
{`τ = rF = 0.4 × 50 = 20 N·m (teğet, θ=90°)`}
      </CodeBlock>

      <p><strong>Açısal ivme:</strong></p>
      <CodeBlock language="latex">
{`τ = Iα
α = τ/I = 20/0.8 = 25 rad/s²`}
      </CodeBlock>

      <p><strong>Yorum:</strong> Tekerlek saniyede 25 rad/s hızlanır (yaklaşık 4 devir/s²).</p>

      <Callout type="tip" title="Eylemsizlik Momenti ve İvme İlişkisi">
        <p>α = τ/I → Aynı tork için:</p>
        <ul>
          <li>I küçük → α büyük (hızlı hızlanır)</li>
          <li>I büyük → α küçük (zor hızlanır)</li>
        </ul>

        <p>Disk &lt; Silindir &lt; Halka (kütle dağılımı)</p>
        <p>Disk en çabuk hızlanır, halka en yavaş!</p>
      </Callout>

      <h2>Problem Çözme Stratejileri</h2>

      <StepGuide title="Tork Problemleri İçin Rehber">
        <Step number={1} title="Dönme Eksenini Belirle">
          <ul>
            <li>Menteşe, pivot, temas noktası?</li>
            <li>Eksen sabit mi, hareket ediyor mu?</li>
          </ul>
        </Step>

        <Step number={2} title="Tüm Kuvvetleri Göster">
          <ul>
            <li>Serbest cisim diyagramı çiz</li>
            <li>Yerçekimi, normal, sürtünme, uygulanan kuvvetler</li>
          </ul>
        </Step>

        <Step number={3} title="Her Kuvvet İçin Tork Hesapla">
          <ul>
            <li>τᵢ = rᵢFᵢ sin(θᵢ)</li>
            <li>İşaretleri belirle (+/-)</li>
          </ul>
        </Step>

        <Step number={4} title="Net Tork Bul">
          <ul>
            <li>τ_net = Σ τᵢ</li>
            <li>Denge ise τ_net = 0</li>
          </ul>
        </Step>

        <Step number={5} title="τ = Iα veya Denge Kullan">
          <ul>
            <li>Dinamik: α = τ_net / I</li>
            <li>Statik: Σ τ = 0</li>
          </ul>
        </Step>

        <Step number={6} title="İstenen Değeri Çöz">
          <p>Kinematik: ω = ω₀ + αt, θ = ω₀t + ½αt²</p>
        </Step>
      </StepGuide>

      <h2>Özet ve Formül Kartı</h2>

      <KeyConcepts title="Öğrendikleriniz">
        <KeyConcept term="Tork">
          Döndürme etkisi, τ = rF sin(θ) veya τ = r_⊥ F
        </KeyConcept>
        <KeyConcept term="Moment kolu">
          Kuvvet doğrultusundan eksene dik mesafe
        </KeyConcept>
        <KeyConcept term="τ = Iα">
          Newton&apos;un ikinci yasası (dönme formu)
        </KeyConcept>
        <KeyConcept term="Denge">
          Σ τ = 0 (net tork sıfır, dönüş yok)
        </KeyConcept>
        <KeyConcept term="Uygulama">
          Kapı, vidalama, tekerlek, terazı, kaldıraç
        </KeyConcept>
        <KeyConcept term="Prensip">
          Uzun kol → Az kuvvet, çok tork (mekanik avantaj)
        </KeyConcept>
      </KeyConcepts>

      <CodeBlock language="latex" filename="Tork Formülleri - Hızlı Referans">
{`TORK:
τ = r × F = rF sin(θ)
τ = r_⊥ F              [moment kolu]
τ = r F_⊥              [dik bileşen]

NEWTON İKİNCİ YASA (Dönme):
τ = Iα

α = τ / I              [açısal ivme]

KİNEMATİK (Sabit α):
ω = ω₀ + αt
θ = ω₀t + ½αt²
ω² = ω₀² + 2αθ

DENGE:
Σ τ = 0                [statik denge]
Σ F = 0                [öteleme dengesi]

TAHTARAVALLI:
m₁r₁ = m₂r₂            [denge şartı]

MEKANİK AVANTAJ:
MA = r_uzun / r_kısa   [kaldıraç avantajı]
F_giriş × r_giriş = F_çıkış × r_çıkış

Birim:
[τ] = N·m
[α] = rad/s²
[I] = kg·m²`}
      </CodeBlock>

      <Callout type="success" title="Tork Konusu Tamamlandı!">
        <p>Döndürme etkisinin kaynağını öğrendiniz! Kapı kolunun neden dışarıda olduğunu, uzun anahtarın neden daha etkili olduğunu ve τ = Iα ilişkisini kavradınız. Bir sonraki sayfada <strong>Eylemsizlik Momenti</strong> konusunu derinlemesine işleyeceğiz - farklı şekiller için I formüllerini ve paralel eksen teoremini (Steiner) öğreneceğiz!</p>
      </Callout>

      <p><strong>Sonraki Sayfa:</strong> Eylemsizlik Momenti (I hesaplamaları, Steiner teoremi) →</p>

      <hr />

      <p><strong>📌 Özet:</strong></p>
      <ul>
        <li>Tork: Döndürme etkisi, τ = rF sin(θ)</li>
        <li>Moment kolu: Dik mesafe (r_⊥)</li>
        <li>τ = Iα: Dönme dinamiği (Newton II)</li>
        <li>Uzun kol → Büyük tork (mekanik avantaj)</li>
        <li>Denge: Σ τ = 0 (tahtaravalli)</li>
      </ul>
    </article>
  );
}
// AI:SAFE-EDIT END
