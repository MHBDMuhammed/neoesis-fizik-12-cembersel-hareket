import type { LessonMeta } from '@/types/lesson';
import {
  Callout,
  CodeBlock,
  KeyConcepts,
  KeyConcept,
  StepGuide,
  Step,
  ComparisonTable,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent
} from '@/components/lesson/content';

// AI:PROTECTED - Do not modify
export const meta: LessonMeta = {
  slug: 'karmasik-problemler',
  title: 'Karmaşık Çembersel Hareket Problemleri ve Stratejiler',
  order: 15,
  section: 'physics-12',
  description: 'Çok aşamalı problemler, sınav stratejileri ve çözüm teknikleri',
  estimatedMinutes: 16,
  objectives: [
    'Karmaşık çok aşamalı problemleri çözebilmek',
    'Uygun problem çözme stratejisini seçebilmek',
    'Sık yapılan hatalardan kaçınmak'
  ]
};

// AI:SAFE-EDIT START - Lesson content
export default function KarmasikProblemlerLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Çembersel hareket konusunda şimdiye kadar temel kavramları, formülleri ve standart problem türlerini öğrendiniz. Peki gerçek hayatta veya sınavlarda karşınıza çıkan karmaşık, çok aşamalı, farklı kavramları birleştiren problemleri nasıl çözeceksiniz? Bu sayfada problem çözme stratejilerini, sık yapılan hataları ve üniversite sınavlarında çıkabilecek zorlu örnekleri çözeceğiz.
      </p>

      <p>
        Karmaşık problemler genellikle birden fazla fizik kavramını birleştirir: Çembersel hareket + Enerji korunumu + Sürtünme + Elastik çarpışma gibi. Anahtar, problemi adımlara bölmek ve her aşamada doğru yöntemi seçmektir.
      </p>

      <Callout type="info" title="Karmaşık Problem Nedir?">
        Karmaşık problem, birden fazla fizik prensibini, farklı aşamaları ve çoklu bilinmeyenleri içeren problemdir. Örneğin: Bir cisim eğik düzlemden kayıp, sürtünmeli yatay yüzeyde ilerleyip, sonra dikey döngüye giriyor - bu 3 aşamalı, enerji-sürtünme-çembersel hareket birleşimidir. Başarı için sistematik yaklaşım şarttır!
      </Callout>

      <h2>Problem Tipleri ve Çözüm Stratejileri</h2>

      <KeyConcepts title="Problem Tipleri ve Yaklaşımlar">
        <KeyConcept term="Kuvvet Analizi Problemleri">
          Serbest cisim diyagramı, ΣF=ma, her noktada ayrı
        </KeyConcept>
        <KeyConcept term="Enerji Korunumu Problemleri">
          E_i = E_f, başlangıç-bitiş, skaler hesap
        </KeyConcept>
        <KeyConcept term="Momentum Problemleri">
          Çarpışmalar, p=mv, korunur
        </KeyConcept>
        <KeyConcept term="Çok Aşamalı Problemler">
          Aşamaları böl, her aşamada uygun yöntem
        </KeyConcept>
        <KeyConcept term="Hibrit Problemler">
          Enerji + Newton, Momentum + Enerji kombinasyonları
        </KeyConcept>
      </KeyConcepts>

      <h3>Problem Çözme Master Stratejisi</h3>

      <StepGuide title="Karmaşık Problem Çözme Adımları">
        <Step number={1} title="OKU ve ANLA">
          <ul>
            <li>Problemi 2-3 kez dikkatlice oku</li>
            <li>Hangi fiziksel kavramlar var? (Çembersel, enerji, sürtünme...)</li>
            <li>Kaç aşama var? (Eğik düzlem → Yatay → Döngü: 3 aşama)</li>
            <li>Ne soruluyor? (Hız mı, kuvvet mi, açı mı, yükseklik mi?)</li>
          </ul>
        </Step>

        <Step number={2} title="ÇİZ">
          <ul>
            <li>Sistemi görsel olarak çiz (şematik diyagram)</li>
            <li>Her aşamayı ayrı göster</li>
            <li>Kuvvetleri, hızları, yükseklikleri işaretle</li>
            <li>Referans noktası belirle (h=0 nerede?)</li>
          </ul>
        </Step>

        <Step number={3} title="VERİLEN ve İSTENENİ LISTELE">
          <ul>
            <li>Verilen değerleri yaz (m, r, h, v, θ, μ, ...)</li>
            <li>İstenen değeri belirle</li>
            <li>Hangi formüller gerekli? (ön seçim yap)</li>
          </ul>
        </Step>

        <Step number={4} title="AŞAMALARA BÖL">
          <ul>
            <li>Her aşamayı ayrı alt-problem olarak düşün</li>
            <li>Aşama 1 → Sonuç → Aşama 2'ye girdi → Sonuç → ...</li>
            <li>Her aşamada uygun yöntemi seç (Enerji/Newton/Momentum)</li>
          </ul>
        </Step>

        <Step number={5} title="HER AŞAMAYI ÇÖZ">
          <ul>
            <li>Denklemleri yaz</li>
            <li>Birimleri kontrol et</li>
            <li>Ara değerleri sakla (sonraki aşamalarda gerekebilir)</li>
          </ul>
        </Step>

        <Step number={6} title="KONTROL ET">
          <ul>
            <li>Sonuç fiziksel olarak mantıklı mı?</li>
            <li>Birimler doğru mu?</li>
            <li>Sınır durumları test et (θ=0, v=0 gibi)</li>
            <li>Enerji korunuyor mu? (sürtünmesizse E_i = E_f kontrolü)</li>
          </ul>
        </Step>
      </StepGuide>

      <Callout type="tip" title="Sınav İpucu - Zaman Yönetimi">
        <p>Karmaşık problemlerde zaman kısıtı varsa:</p>
        <ol>
          <li><strong>İlk 2 dakika:</strong> Problemi anla, çiz, planla</li>
          <li><strong>Sonraki 5-8 dakika:</strong> Adım adım çöz</li>
          <li><strong>Son 1 dakika:</strong> Kontrol et, birim yaz</li>
        </ol>
        <p>Takıldığınız problemi atlayıp kolay olanları çözün, sonra geri dönün!</p>
      </Callout>

      <h2>Sık Yapılan Hatalar ve Nasıl Önlenir</h2>

      <ComparisonTable
        title="Sık Hatalar vs Doğru Yaklaşım"
        rowLabels={[
          'r = L (konik sarkaç)',
          'Yatay virajda T = mg',
          'Enerji her zaman korunur',
          'Kritik hız her noktada aynı',
          'Derece/radyan karışıklığı',
          'm iptal olur sanılır',
          'Yön hatası (dikey düzlem)',
          'Referans noktası değişir',
          'v² / r yerine v/r',
          'g = 10 yerine 9.8'
        ]}
        columns={[
          {
            header: 'Hata',
            rows: [
              'r ≠ L, r = L sin(θ)',
              'T ≠ mg, N = mg (dikey), T yatay',
              'Sürtünme varsa korunmaz',
              'En üst noktada v=√(gr), altta farklı',
              'sin(30) ≠ sin(30°) kalkulatörde',
              'Kuvvet sorularında m iptal olmaz',
              'En üstte T ve mg aynı yönde',
              'h referansı sabit olmalı',
              'Merkezcil ivme v²/r\'dir',
              'Hassas hesaplarda fark önemli'
            ]
          },
          {
            header: 'Neden Yanlış / Doğru Yaklaşım',
            rows: [
              'Geometrik ilişkileri kontrol et',
              'Koordinat sistemi seç, kuvvet yönleri',
              'E_kayıp = μNd ekle',
              'Her nokta için ayrı hesapla',
              'Mod kontrolü: DEG/RAD',
              'T = m(v²/r ± g) formülünde m var',
              'Merkezcil yön pozitif, her şeyi ona göre yaz',
              'Başta belirle, tüm problemde aynı kullan',
              'Formülü kontrol et, kare unutma',
              'Soru belirtmiyorsa 9.8 kullan'
            ]
          }
        ]}
      />

      <Callout type="warning" title="En Kritik 3 Hata">
        <ol>
          <li><strong>Yön hatası:</strong> Merkezcil yönü belirle, tüm kuvvetleri ona göre işaretle</li>
          <li><strong>Birim hatası:</strong> km → m (×10³), saat → saniye (×3600), derece → radyan</li>
          <li><strong>Referans hatası:</strong> Potansiyel enerji için h=0 noktasını başta belirle, değiştirme</li>
        </ol>
      </Callout>

      <h2>Zorlu Problem Örnekleri</h2>

      <h3>Örnek 1: Çok Aşamalı - Eğik Düzlem + Döngü + Sürtünme</h3>

      <p>
        Bir cisim h = 30 m yükseklikten eğik düzlemden (μ = 0.1, uzunluk d = 40 m) kayıyor. Sonra 8 m sürtünmeli yatay yüzeyde (μ = 0.2) ilerliyor. Ardından r = 5 m yarıçaplı dikey döngüye giriyor (sürtünmesiz). Cisim döngüyü tamamlar mı? [m = 2 kg]
      </p>

      <p><strong>Çözüm:</strong></p>

      <p><strong>Aşama 1: Eğik Düzlemde Enerji Kaybı</strong></p>
      <p>
        Eğik düzlem açısı: sin(θ) = 30/40 = 0.75 → θ ≈ 48.6°<br/>
        N = mg cos(θ) = 2 × 9.8 × cos(48.6°) ≈ 13.0 N
      </p>
      <p>
        E_kayıp_1 = μ × N × d = 0.1 × 13.0 × 40 = 52 J
      </p>
      <p>
        Eğik düzlem sonunda kinetik enerji:<br/>
        E_i = mgh = 2 × 9.8 × 30 = 588 J<br/>
        E_f = E_i - E_kayıp_1 = 588 - 52 = 536 J<br/>
        ½mv₁² = 536<br/>
        v₁² = 536 J / 1 kg = 536<br/>
        v₁ ≈ 23.2 m/s
      </p>

      <p><strong>Aşama 2: Yatay Yüzeyde Enerji Kaybı</strong></p>
      <p>
        N = mg = 2 × 9.8 = 19.6 N<br/>
        E_kayıp_2 = μ × N × d = 0.2 × 19.6 × 8 = 31.4 J
      </p>
      <p>
        Yatay yüzey sonunda:<br/>
        E = 536 - 31.4 = 504.6 J<br/>
        ½mv₂² = 504.6<br/>
        v₂ ≈ 22.5 m/s
      </p>

      <p><strong>Aşama 3: Döngüye Giriş - Kontrol</strong></p>
      <p>
        En alt noktada v₂ = 22.5 m/s<br/>
        Döngüyü tamamlamak için minimum: v_min = √(5gr) = √(5 × 9.8 × 5) = √245 ≈ 15.7 m/s
      </p>
      <p>
        22.5 &gt; 15.7 → <strong>Evet, döngüyü tamamlar!</strong>
      </p>

      <p>
        <strong>En üstte hız:</strong><br/>
        v_alt² = v_üst² + 4gr<br/>
        v_üst² = v_alt² - 4gr = 22.5² - 4(9.8)(5) = 506.25 - 196 = 310.25<br/>
        v_üst ≈ 17.6 m/s
      </p>

      <Callout type="success" title="Çok Aşamalı Problem Çözüldü!">
        Toplam 3 aşama, 2 enerji kaybı, 1 döngü kontrolü. Her aşamayı sırayla çözerek hedefe ulaştık!
      </Callout>

      <h3>Örnek 2: Değişken Yarıçaplı Yol</h3>

      <p>
        Bir cisim yarıçapı r₁ = 10 m olan yatay virajdan r₂ = 5 m olan yatay viraja geçiyor. İlk virajda v₁ = 15 m/s. İkinci virajda maksimum güvenli hızı aşmamak için ne yapmalı? [μ = 0.6]
      </p>

      <p><strong>Çözüm:</strong></p>

      <p>
        <strong>Viraj 1 (r₁ = 10 m):</strong><br/>
        v_max_1 = √(μgr₁) = √(0.6 × 9.8 × 10) = √58.8 ≈ 7.67 m/s<br/>
        Ama v₁ = 15 m/s → Hızlı gidiyor! Kayması gerekirdi (problem varsayımı: özel lastik veya eğimli viraj)
      </p>

      <p>
        <strong>Viraj 2 (r₂ = 5 m):</strong><br/>
        v_max_2 = √(μgr₂) = √(0.6 × 9.8 × 5) = √29.4 ≈ 5.42 m/s
      </p>

      <p>
        Araç 15 m/s ile r₂'ye girerse kesinlikle kayar!
      </p>

      <p>
        <strong>Cevap:</strong> Viraj 1 ve 2 arasında fren yapıp en az 15 - 5.42 = 9.58 m/s yavaşlamalı.
      </p>

      <p>
        Gereken fren mesafesi (μ_fren = 0.8 diyelim):<br/>
        d = (v₁² - v₂²) / (2μg)<br/>
        d = (15² - 5.42²) / (2 × 0.8 × 9.8)<br/>
        d = (225 - 29.4) / 15.68<br/>
        d ≈ 12.5 m
      </p>

      <p>En az 12.5 m önceden fren yapmalı!</p>

      <h3>Örnek 3: İki Cisim Etkileşimi - Dönen Platform</h3>

      <p>
        Yarıçapı r = 2 m olan döner platform ω = 3 rad/s açısal hızla dönüyor. Platform üzerinde m = 1 kg cisim merkeze d = 1.5 m mesafede duruyor. Cisim ile platform arası sürtünme μ = 0.4. Cisim kayar mı?
      </p>

      <p><strong>Çözüm:</strong></p>

      <p>
        <strong>Cismin merkezcil ivme ihtiyacı:</strong><br/>
        a_m = ω²r = ω²d = 3² × 1.5 = 9 × 1.5 = 13.5 m/s²
      </p>

      <p>
        <strong>Gerekli merkezcil kuvvet:</strong><br/>
        F_m = ma_m = 1 × 13.5 = 13.5 N
      </p>

      <p>
        <strong>Maksimum sürtünme kuvveti:</strong><br/>
        f_max = μN = μmg = 0.4 × 1 × 9.8 = 3.92 N
      </p>

      <p>
        <strong>Karşılaştırma:</strong><br/>
        F_m (13.5 N) &gt; f_max (3.92 N)
      </p>

      <p>
        <strong>Cevap:</strong> Evet, cisim kayar! Sürtünme merkezcil kuvveti sağlayamaz.
      </p>

      <p>
        <strong>Kaymamak için maksimum açısal hız:</strong><br/>
        f_max = mω²d<br/>
        ω_max = √(f_max / (md))<br/>
        ω_max = √(3.92 / (1 × 1.5))<br/>
        ω_max = √(2.61)<br/>
        ω_max ≈ 1.62 rad/s
      </p>

      <p>Platform 1.62 rad/s altında dönerse cisim kaymaz.</p>

      <h3>Örnek 4: Sürtünmeli ve Sürtünmesiz Yüzey Birlikte</h3>

      <p>
        Yatay yüzeyin ilk 10 m'si sürtünmesiz, sonraki 5 m'si μ = 0.3 sürtünmeli. Cisim v₀ = 12 m/s ile başlıyor. Ardından r = 3 m yarıçaplı dikey döngüye giriyor. En üstte ip gerilimi kaçtır? [m = 2 kg]
      </p>

      <p><strong>Çözüm:</strong></p>

      <p>
        <strong>Aşama 1: Sürtünmesiz bölge (10 m)</strong><br/>
        Enerji korunur, hız sabit: v₁ = 12 m/s
      </p>

      <p>
        <strong>Aşama 2: Sürtünmeli bölge (5 m)</strong><br/>
        E_kayıp = μmgd = 0.3 × 2 × 9.8 × 5 = 29.4 J
      </p>

      <p>
        E_giriş = ½mv₁² = ½ × 2 × 12² = 144 J<br/>
        E_çıkış = 144 - 29.4 = 114.6 J<br/>
        ½mv₂² = 114.6<br/>
        v₂² = 114.6 (v = 10.7 m/s)
      </p>

      <p>
        <strong>Aşama 3: Döngü - En Üste Kadar Enerji</strong><br/>
        v₂² = v_üst² + 4gr<br/>
        114.6 = v_üst² + 4(9.8)(3)<br/>
        114.6 = v_üst² + 117.6
      </p>

      <p>
        <strong>Problem:</strong> v_üst² = -3 (negatif - imkansız!)
      </p>

      <p>
        <strong>Cevap:</strong> Cisim en üste ulaşamaz! Döngüyü tamamlayamaz, daha önce raydan düşer.
      </p>

      <p>
        <strong>Minimum başlangıç hızı:</strong><br/>
        En üstte v_kritik = √(gr) = √(9.8 × 3) ≈ 5.42 m/s olmalı<br/>
        v₀² = v_üst² + 4gr + 2μgd<br/>
        v₀² = 5.42² + 4(9.8)(3) + 2(0.3)(9.8)(5)<br/>
        v₀² = 29.4 + 117.6 + 29.4 = 176.4<br/>
        v₀ ≈ 13.3 m/s gerekir
      </p>

      <p>12 m/s yetmez!</p>

      <h3>Örnek 5: Elastik Çarpışma + Çembersel Hareket</h3>

      <p>
        m₁ = 2 kg cisim v₁ = 10 m/s hızla durgun m₂ = 3 kg cisme elastik çarpıyor. Çarpışma sonrası m₂, r = 4 m yarıçaplı yatay virajdan geçiyor. Virajda minimum sürtünme katsayısı ne olmalı?
      </p>

      <p><strong>Çözüm:</strong></p>

      <p><strong>Aşama 1: Elastik Çarpışma (Momentum + Enerji Korunumu)</strong></p>

      <p>
        Momentum korunumu:<br/>
        m₁v₁ + 0 = m₁v₁' + m₂v₂'<br/>
        2(10) = 2v₁' + 3v₂'<br/>
        20 = 2v₁' + 3v₂' ... (1)
      </p>

      <p>
        Enerji korunumu (elastik):<br/>
        ½m₁v₁² = ½m₁v₁'² + ½m₂v₂'²<br/>
        m₁v₁² = m₁v₁'² + m₂v₂'²<br/>
        2(100) = 2v₁'² + 3v₂'²<br/>
        200 = 2v₁'² + 3v₂'² ... (2)
      </p>

      <p>
        Elastik çarpışma formülü (daha hızlı):<br/>
        v₁' = [(m₁ - m₂)/(m₁ + m₂)] × v₁ = [(2-3)/(2+3)] × 10 = (-1/5) × 10 = -2 m/s<br/>
        v₂' = [2m₁/(m₁ + m₂)] × v₁ = [2(2)/(2+3)] × 10 = (4/5) × 10 = 8 m/s
      </p>

      <p>m₂ cismi 8 m/s hızla viraja giriyor.</p>

      <p><strong>Aşama 2: Yatay Virajda Sürtünme</strong></p>

      <p>
        Kaymamak için:<br/>
        v_max = √(μgr)<br/>
        μ ≥ v²/(gr)<br/>
        μ ≥ 8² / (9.8 × 4)<br/>
        μ ≥ 64 / 39.2<br/>
        μ ≥ 1.63
      </p>

      <p>
        <strong>Cevap:</strong> μ_min ≈ 1.63 (çok yüksek - özel yarış lastiği gerekir!)
      </p>

      <h3>Örnek 6: Yaylı Sistem + Çembersel Hareket</h3>

      <p>
        Yay sabiti k = 500 N/m olan yay x = 0.4 m sıkıştırılmış. Bırakılınca m = 1 kg cismi itiyor. Cisim sürtünmesiz yüzeyde ilerleyip r = 2 m yarıçaplı dikey döngüye giriyor. En üstte ip gerilimi kaçtır?
      </p>

      <p><strong>Çözüm:</strong></p>

      <p>
        <strong>Aşama 1: Yay Enerjisi → Kinetik Enerji</strong><br/>
        PE_yay = ½kx² = ½ × 500 × 0.4² = ½ × 500 × 0.16 = 40 J
      </p>

      <p>
        Cisim yaydan ayrıldığında:<br/>
        ½mv₀² = 40<br/>
        v₀² = 80<br/>
        v₀ ≈ 8.94 m/s
      </p>

      <p>
        <strong>Aşama 2: En Alt Nokta (Döngü Girişi)</strong><br/>
        v_alt = v₀ = 8.94 m/s (sürtünmesiz)
      </p>

      <p>
        <strong>Aşama 3: En Üst Noktada Hız</strong><br/>
        v_alt² = v_üst² + 4gr<br/>
        80 = v_üst² + 4(9.8)(2)<br/>
        80 = v_üst² + 78.4<br/>
        v_üst² = 1.6<br/>
        v_üst ≈ 1.26 m/s
      </p>

      <p>
        <strong>Kritik hız:</strong> v_kritik = √(9.8 × 2) ≈ 4.43 m/s<br/>
        1.26 &lt; 4.43 → <strong>Cisim en üste ulaşamaz!</strong>
      </p>

      <p>
        <strong>Gerekli yay sıkışması:</strong><br/>
        En üstte v_kritik = √(gr) için:<br/>
        ½kx² = ½m(v_kritik)² + mg(2r)<br/>
        ½(500)x² = ½(1)(9.8 × 2) + 1(9.8)(4)<br/>
        250x² = 9.8 + 39.2 = 49<br/>
        x² = 0.196<br/>
        x ≈ 0.44 m
      </p>

      <p>En az 0.44 m sıkıştırmalı!</p>

      <h3>Örnek 7: Dönme + Öteleme Hareketi (İleri Seviye)</h3>

      <p>
        Yarıçapı R = 0.5 m, kütlesi M = 5 kg olan silindir eğik düzlemden (h = 3 m) yuvarlanarak iniyor (kayma yok). Sonra r = 2 m yarıçaplı döngüye giriyor. Döngüyü tamamlar mı?
      </p>

      <p>
        <strong>Not:</strong> Yuvarlanma durumunda hem öteleme hem dönme kinetik enerjisi vardır.
      </p>

      <p><strong>Çözüm:</strong></p>

      <p>
        <strong>Yuvarlanma Enerjisi:</strong><br/>
        E_toplam = ½Mv² + ½Iω²
      </p>

      <p>
        Silindir için: I = ½MR², ω = v/R
      </p>

      <p>
        E_toplam = ½Mv² + ½(½MR²)(v/R)²<br/>
        E_toplam = ½Mv² + ¼Mv²<br/>
        E_toplam = ¾Mv²
      </p>

      <p>
        <strong>Eğik Düzlemde:</strong><br/>
        Mgh = ¾Mv²<br/>
        gh = ¾v²<br/>
        v² = (4/3)gh = (4/3) × 9.8 × 3 = 39.2<br/>
        v ≈ 6.26 m/s (alt noktada)
      </p>

      <p>
        <strong>Döngü İçin Minimum (Sadece öteleme için):</strong><br/>
        v_min = √(5gr) = √(5 × 9.8 × 2) = √98 ≈ 9.90 m/s
      </p>

      <p>
        <strong>Karşılaştırma:</strong><br/>
        6.26 &lt; 9.90 → <strong>Hayır, tamamlayamaz!</strong>
      </p>

      <p>Yuvarlanma nedeniyle enerjinin bir kısmı dönmeye harcanır, döngü için yeterli değildir.</p>

      <h3>Örnek 8: GPS Uydusu - Yörünge Değişimi (Uzay Mekaniği)</h3>

      <p>
        Bir GPS uydu LEO yörüngesinden (h₁ = 400 km) MEO yörüngesine (h₂ = 20,200 km) transfer ediliyor. Hohmann transfer yörüngesi kullanılıyor. Transfer için gereken toplam hız değişimi (Δv) nedir?
      </p>

      <p><strong>Çözüm:</strong></p>

      <p>
        <strong>LEO Yörünge Hızı:</strong><br/>
        r₁ = R_Dünya + h₁ = 6,371 + 400 = 6,771 km = 6.771 × 10⁶ m<br/>
        v₁ = √(μ/r₁) = √(3.986 × 10¹⁴ / 6.771 × 10⁶) ≈ 7,669 m/s
      </p>

      <p>
        <strong>MEO Yörünge Hızı:</strong><br/>
        r₂ = 6,371 + 20,200 = 26,571 km = 2.6571 × 10⁷ m<br/>
        v₂ = √(μ/r₂) = √(3.986 × 10¹⁴ / 2.6571 × 10⁷) ≈ 3,874 m/s
      </p>

      <p>
        <strong>Hohmann Transfer:</strong><br/>
        Transfer yörüngesi periapsis (r₁) ve apoapsis (r₂) noktalarına sahip eliptir.
      </p>

      <p>
        Δv₁ (LEO'dan transfer yörüngesine):<br/>
        v_transfer_perigee = √[μ(2/r₁ - 2/(r₁+r₂))]<br/>
        v_tp ≈ √[3.986×10¹⁴(2/6.771×10⁶ - 2/3.3281×10⁷)]<br/>
        v_tp ≈ 10,152 m/s
      </p>

      <p>Δv₁ = 10,152 - 7,669 = 2,483 m/s</p>

      <p>
        Δv₂ (Transfer yörüngesinden MEO'ya):<br/>
        v_transfer_apogee = √[μ(2/r₂ - 2/(r₁+r₂))]<br/>
        v_ta ≈ 1,605 m/s
      </p>

      <p>Δv₂ = 3,874 - 1,605 = 2,269 m/s</p>

      <p>
        <strong>Toplam:</strong><br/>
        Δv_total = Δv₁ + Δv₂ ≈ 2,483 + 2,269 ≈ <strong>4,752 m/s</strong>
      </p>

      <p>Bu yaklaşık 4.75 km/s hız değişimi gerekir - devasa enerji!</p>

      <h3>Örnek 9: Çoklu Yörünge - Karmaşık Geometri</h3>

      <p>
        Bir cisim A noktasından (h_A = 20 m) başlayıp, B (h_B = 5 m, yatay 15 m uzakta), C (h_C = 12 m, B'den 8 m uzakta), D (h_D = 0, C'den 10 m uzakta) noktalarından geçiyor. Sürtünme sadece B-C arasında var (μ = 0.2). A'da v=0 ise D'de hız kaçtır? [m = 3 kg]
      </p>

      <p><strong>Çözüm:</strong></p>

      <p>
        <strong>A → B (Sürtünmesiz):</strong><br/>
        E_A = E_B<br/>
        mgh_A = ½mv_B² + mgh_B<br/>
        g(20) = ½v_B² + g(5)<br/>
        v_B² = 2g(15) = 2(9.8)(15) = 294<br/>
        v_B ≈ 17.1 m/s
      </p>

      <p>
        <strong>B → C (Sürtünmeli, yatay değil - eğimli):</strong><br/>
        h değişimi: Δh = h_C - h_B = 12 - 5 = 7 m (yukarı)<br/>
        Mesafe: d = 8 m
      </p>

      <p>
        Sürtünme kaybı (yatay bileşen üzerinde):<br/>
        Ortalama N ≈ mg cos(θ), θ ≈ arctan(7/8) ≈ 41°<br/>
        N ≈ 3 × 9.8 × cos(41°) ≈ 22.2 N<br/>
        E_kayıp = 0.2 × 22.2 × 8 ≈ 35.5 J
      </p>

      <p>
        Enerji:<br/>
        E_B = ½(3)(17.1²) + 3(9.8)(5) = 438.9 + 147 = 585.9 J<br/>
        E_C = E_B + mgh_C - mgh_B - E_kayıp<br/>
        E_C = 585.9 + 3(9.8)(12-5) - 35.5<br/>
        E_C = 585.9 + 205.8 - 35.5 = 756.2 J
      </p>

      <p>
        ½(3)v_C² + 3(9.8)(12) = 756.2<br/>
        1.5v_C² + 352.8 = 756.2<br/>
        v_C² = 268.9<br/>
        v_C ≈ 16.4 m/s
      </p>

      <p>
        <strong>C → D (Sürtünmesiz):</strong><br/>
        E_C = E_D<br/>
        ½(3)(16.4²) + 3(9.8)(12) = ½(3)v_D² + 0<br/>
        403.2 + 352.8 = 1.5v_D²<br/>
        756 = 1.5v_D²<br/>
        v_D² = 504<br/>
        v_D ≈ <strong>22.4 m/s</strong>
      </p>

      <h3>Örnek 10: Üniversite Sınavı Seviyesi - Tümü Bir Arada</h3>

      <p>
        Bir cisim h = 25 m yükseklikten durgun bırakılıyor. 20 m sürtünmesiz eğik düzlemden kayıp, 10 m sürtünmeli yatay yüzeyde (μ = 0.15) ilerliyor. Sonra r₁ = 3 m yarıçaplı yatay virajdan (μ = 0.5) geçip, r₂ = 4 m yarıçaplı dikey döngüye giriyor.
      </p>

      <p>
        a) Yatay viraja giriş hızı kaçtır?<br/>
        b) Yatay virajda kayma olur mu?<br/>
        c) Dikey döngünün en üstünde ip gerilimi kaçtır? [m = 2 kg]
      </p>

      <p><strong>Çözüm:</strong></p>

      <p><strong>a) Yatay Viraja Giriş Hızı:</strong></p>

      <p>
        Eğik düzlem (sürtünmesiz):<br/>
        E = mgh = 2 × 9.8 × 25 = 490 J<br/>
        v₁ = √(2gh) = √(2 × 9.8 × 25) = √490 ≈ 22.1 m/s
      </p>

      <p>
        Sürtünmeli yatay yüzey:<br/>
        E_kayıp = μmgd = 0.15 × 2 × 9.8 × 10 = 29.4 J<br/>
        E_viraj_giriş = 490 - 29.4 = 460.6 J<br/>
        ½(2)v_viraj² = 460.6<br/>
        v_viraj = √460.6 ≈ <strong>21.5 m/s</strong>
      </p>

      <p><strong>b) Yatay Virajda Kayma Kontrolü:</strong></p>

      <p>
        v_max = √(μgr₁) = √(0.5 × 9.8 × 3) = √14.7 ≈ 3.83 m/s
      </p>

      <p>
        v_viraj (21.5 m/s) &gt;&gt; v_max (3.83 m/s)
      </p>

      <p>
        <strong>Evet, kayma olur!</strong> (Gerçekte bu virajı dönemez, problem varsayımı: özel tasarım)
      </p>

      <p><strong>c) Dikey Döngüde İp Gerilimi:</strong></p>

      <p>
        Viraj sürtünmesiz varsayarak (veya özel durum) döngüye 21.5 m/s ile giriyor.
      </p>

      <p>
        En üstte hız:<br/>
        v_alt² = v_üst² + 4gr₂<br/>
        21.5² = v_üst² + 4(9.8)(4)<br/>
        462.25 = v_üst² + 156.8<br/>
        v_üst² = 305.45<br/>
        v_üst ≈ 17.5 m/s
      </p>

      <p>
        İp gerilimi (en üst):<br/>
        T + mg = mv²/r<br/>
        T = m(v²/r - g)<br/>
        T = 2 × (305.45/4 - 9.8)<br/>
        T = 2 × (76.4 - 9.8)<br/>
        T = 2 × 66.6<br/>
        T ≈ <strong>133.2 N</strong>
      </p>

      <h2>Sınav Hazırlık İpuçları</h2>

      <StepGuide title="Sınav Öncesi Hazırlık">
        <Step number={1} title="2 Hafta Önce">
          <ul>
            <li>Tüm formülleri bir kağıda topla (formül kartı)</li>
            <li>Her problem türünden 5-10 örnek çöz</li>
            <li>Zayıf olduğun konuları belirle, tekrar et</li>
          </ul>
        </Step>

        <Step number={2} title="1 Hafta Önce">
          <ul>
            <li>Zamanlı deneme sınavları yap (50 dakika, 10 soru)</li>
            <li>Hataları analiz et: Kavramsal mı, hesap mı?</li>
            <li>Hızlı çözüm teknikleri geliştir</li>
          </ul>
        </Step>

        <Step number={3} title="1 Gün Önce">
          <ul>
            <li>Formül kartını gözden geçir</li>
            <li>2-3 orta zorlukta problem çöz (özgüven)</li>
            <li>Erken uyu, kafan dinlensin!</li>
          </ul>
        </Step>

        <Step number={4} title="Sınav Günü">
          <ul>
            <li>İlk 5 dakika: Tüm soruları gözden geçir, kolaydan başla</li>
            <li>Her soru için max 8-10 dakika ayır</li>
            <li>Takıldığın soruyu atla, sonra dön</li>
            <li>Son 10 dakika: Kontrol, birim yazma</li>
          </ul>
        </Step>
      </StepGuide>

      <Callout type="tip" title="Sınav Taktikleri">
        <p><strong>Hızlı çözüm için:</strong></p>
        <ul>
          <li>Dikey döngü: 2.5r ve √(5gr) formüllerini ezberle</li>
          <li>GEO: 35,786 km ve 3.07 km/s direkt yaz</li>
          <li>Konik sarkaç: r = L sin(θ) hemen kullan</li>
          <li>Enerji mi Newton mu? Hız → Enerji, Kuvvet → Newton</li>
        </ul>
      </Callout>

      <h2>Sık Sorulan Sorular (FAQ)</h2>

      <Accordion type="single" collapsible className="mt-6">
        <AccordionItem value="q1">
          <AccordionTrigger>Q1: Hangi formülü ne zaman kullanmalıyım?</AccordionTrigger>
          <AccordionContent>
            <p><strong>Hız sorusu + Yükseklik değişimi:</strong></p>
            <p>→ Enerji korunumu (E_i = E_f)</p>

            <p><strong>Kuvvet sorusu (T, N, fs):</strong></p>
            <p>→ Newton yasaları (ΣF = ma_m)</p>

            <p><strong>Periyot sorusu:</strong></p>
            <p>→ T = 2πr/v veya özel formüller (konik sarkaç, uydu)</p>

            <p><strong>Açı sorusu (viraj, konik sarkaç):</strong></p>
            <p>→ tan(θ) = v²/(gr) veya geometrik ilişkiler</p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="q2">
          <AccordionTrigger>Q2: Enerji mi, kuvvet mi yaklaşımı seçeyim?</AccordionTrigger>
          <AccordionContent>
            <p><strong>Sadece başlangıç-bitiş önemli:</strong> Enerji</p>
            <p><strong>Ara noktalarda kuvvet gerekli:</strong> Newton</p>
            <p><strong>İkisine de ihtiyaç var:</strong> Önce enerji (hız bul), sonra Newton (kuvvet bul)</p>

            <p><strong>Örnek:</strong> "En üstte ip gerilimi kaçtır?" → Önce enerji ile v_üst bul, sonra T = m(v²/r - g)</p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="q3">
          <AccordionTrigger>Q3: Kritik hız nedir, nasıl bulunur?</AccordionTrigger>
          <AccordionContent>
            <p><strong>Dikey düzlem en üst noktada:</strong></p>
            <p>v_kritik = √(gr) (ip gerilimi sıfır olduğunda)</p>

            <p><strong>En alttan başlarken:</strong></p>
            <p>v_alt_kritik = √(5gr) (en üste √(gr) ile ulaşmak için)</p>

            <p><strong>Yatay virajda:</strong></p>
            <p>v_kritik = √(μsgr) (kayma sınırı)</p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="q4">
          <AccordionTrigger>Q4: İp gerilimi nasıl hesaplanır?</AccordionTrigger>
          <AccordionContent>
            <p><strong>Dikey düzlem:</strong></p>
            <ul>
              <li><strong>En üst:</strong> T = m(v²/r - g)</li>
              <li><strong>En alt:</strong> T = m(v²/r + g)</li>
              <li><strong>Yan:</strong> T = mv²/r (mg dik)</li>
            </ul>

            <p><strong>Konik sarkaç:</strong></p>
            <p>T = mg/cos(θ)</p>

            <p><strong>Yatay düzlem:</strong></p>
            <p>İp yok, normal kuvvet N kullanılır</p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="q5">
          <AccordionTrigger>Q5: Merkezcil kuvvet nereden gelir?</AccordionTrigger>
          <AccordionContent>
            <p>Duruma bağlı:</p>
            <ul>
              <li><strong>Dikey döngü:</strong> İp gerilimi ± Yerçekimi bileşeni</li>
              <li><strong>Yatay viraj:</strong> Sürtünme (fs) veya Normal kuvvet bileşeni (N sin θ)</li>
              <li><strong>Konik sarkaç:</strong> İp gerilimi bileşeni (T sin θ)</li>
              <li><strong>Uydu:</strong> Yerçekimi (GMm/r²)</li>
              <li><strong>Gezegen:</strong> Güneşin yerçekimi</li>
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="q6">
          <AccordionTrigger>Q6: Sürtünme varsa enerji korunur mu?</AccordionTrigger>
          <AccordionContent>
            <p><strong>Hayır!</strong> Enerji korunumunu modifiye et:</p>
            <p>E_i = E_f + E_kayıp</p>
            <p>E_kayıp = μ_k × N × d</p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="q7">
          <AccordionTrigger>Q7: r ve h karışıklığı nasıl önlenir?</AccordionTrigger>
          <AccordionContent>
            <p><strong>r:</strong> Çember yarıçapı, yörünge yarıçapı, merkeze mesafe</p>
            <p><strong>h:</strong> Potansiyel enerji için yükseklik, referansa göre</p>

            <p><strong>Uydu problemlerinde:</strong></p>
            <p>r = R_Dünya + h (toplam yarıçap)</p>

            <p><strong>Konik sarkaçta:</strong></p>
            <p>r = L sin(θ) (yatay yarıçap)</p>
            <p>h = L cos(θ) (dikey yükseklik)</p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="q8">
          <AccordionTrigger>Q8: Kütle formülde iptal olur mu?</AccordionTrigger>
          <AccordionContent>
            <p><strong>İptal olur:</strong></p>
            <ul>
              <li>Yörünge hızı: v = √(GM/r) (m yok)</li>
              <li>Periyot: T = 2π√(r³/GM) (m yok)</li>
              <li>Enerji korunumu: E_i/m = E_f/m (m sadeleşir)</li>
            </ul>

            <p><strong>İptal olmaz:</strong></p>
            <ul>
              <li>Kuvvet: T = m(v²/r ± g) (m var)</li>
              <li>Enerji değeri: E = ½mv² + mgh (m var)</li>
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="q9">
          <AccordionTrigger>Q9: Derece mi radyan mı kullanmalıyım?</AccordionTrigger>
          <AccordionContent>
            <p><strong>Açısal hız (ω), açısal ivme (α):</strong> Radyan/s</p>
            <p><strong>Açı (θ) hesaplamalarında:</strong> Kalkulatörü kontrol et!</p>
            <ul>
              <li>sin(30°) ≠ sin(30 rad)</li>
              <li>DEG modunda derece, RAD modunda radyan</li>
            </ul>

            <p><strong>Formüllerde:</strong></p>
            <ul>
              <li>tan(θ) = v²/(gr) → θ derece veya radyan (tutarlı ol)</li>
              <li>ω = 2π/T → Sonuç radyan/s</li>
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="q10">
          <AccordionTrigger>Q10: Birim dönüşümlerinde dikkat edilecekler?</AccordionTrigger>
          <AccordionContent>
            <p><strong>Uzunluk:</strong></p>
            <ul>
              <li>1 km = 1000 m = 10³ m</li>
              <li>Uydu problemlerinde çok kullanılır!</li>
            </ul>

            <p><strong>Hız:</strong></p>
            <ul>
              <li>1 m/s = 3.6 km/h</li>
              <li>100 km/h = 100/3.6 ≈ 27.8 m/s</li>
            </ul>

            <p><strong>Zaman:</strong></p>
            <ul>
              <li>1 saat = 3600 saniye</li>
              <li>1 dakika = 60 saniye</li>
            </ul>

            <p><strong>Açı:</strong></p>
            <ul>
              <li>1 tam tur = 2π radyan = 360°</li>
              <li>1 radyan ≈ 57.3°</li>
            </ul>

            <p><strong>Kütle:</strong></p>
            <ul>
              <li>Genellikle kg (SI birimi)</li>
              <li>1 ton = 1000 kg</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <h2>Hızlı Formül Referansı (Tüm Batchler)</h2>

      <KeyConcepts title="Master Formül Listesi">
        <KeyConcept term="Batch 1 - Açısal Büyüklükler">
          θ = s/r, ω = Δθ/Δt, α = Δω/Δt, v = ωr, a_t = αr, T = 2π/ω, f = 1/T = ω/(2π)
        </KeyConcept>

        <KeyConcept term="Batch 2 - Merkezcil Kavramlar">
          a_m = v²/r = ω²r, F_m = ma_m = mv²/r, Yatay viraj: v_max = √(μsgr), Eğimli viraj: tan(θ) = v²/(gr)
        </KeyConcept>

        <KeyConcept term="Batch 3 - Uygulamalar">
          Dikey düzlem: v_kritik_üst = √(gr), v_alt_min = √(5gr), Konik sarkaç: T = 2π√(L cos θ / g), v = √(gr tan θ), Uydu: v = √(GM/r), T = 2π√(r³/GM), GEO: h = 35,786 km, v = 3.07 km/s, Enerji: E_i = E_f (sürtünmesiz), E_kayıp = μNd
        </KeyConcept>

        <KeyConcept term="Sabitler">
          g = 9.8 m/s² (≈ 10 m/s²), G = 6.674 × 10⁻¹¹ N·m²/kg², μ_Dünya = GM = 3.986 × 10¹⁴ m³/s², R_Dünya = 6.371 × 10⁶ m ≈ 6371 km
        </KeyConcept>
      </KeyConcepts>

      <CodeBlock language="latex" filename="Ultimate Cheat Sheet - Çembersel Hareket">
{`ÇEMBERSEL HAREKET - ULTIMATE CHEAT SHEET

TEMEL:
v = ωr
a_m = v²/r = ω²r
F_m = mv²/r

PERIYOT & FREKANS:
T = 2πr/v = 2π/ω
f = 1/T
ω = 2πf

YATAY VİRAJ:
Yatay: v_max = √(μsgr)
Eğimli: tan(θ) = v²/(rg)

DİKEY DÜZLEM:
Üst: T = m(v²/r - g), v_kritik = √(gr)
Alt: T = m(v²/r + g)
Enerji: v_alt² = v_üst² + 4gr
Min başlangıç: h = 2.5r, v = √(5gr)

KONİK SARKAÇ:
r = L sin(θ), h = L cos(θ)
T_ip = mg/cos(θ)
v = √(gr tan(θ))
T_periyot = 2π√(L cos(θ)/g)

UYDU:
v = √(GM/r) = √(μ/r)
T = 2π√(r³/GM)
T²/r³ = 4π²/GM (Kepler)
GEO: h=35,786 km, v=3.07 km/s, T=24h
Kaçış: v = √(2GM/R) ≈ 11.2 km/s

ENERJİ:
E = ½mv² + mgh
E_i = E_f (sürtünmesiz)
E_i = E_f + μNd (sürtünmeli)
W = ΔKE (iş-enerji)

PROBLEM ÇÖZME:
Hız → Enerji
Kuvvet → Newton
İkisi → Enerji sonra Newton
Sürtünme → E_kayıp ekle`}
      </CodeBlock>

      <Callout type="success" title="Çembersel Hareket Master Seviyesi Tamamlandı!">
        <p>Tebrikler! 15 sayfalık çembersel hareket yolculuğunu tamamladınız. Artık:</p>
        <ul>
          <li>Temel açısal büyüklüklerden uydu mekaniğine</li>
          <li>Basit virajlardan karmaşık çok aşamalı problemlere</li>
          <li>Kuvvet analizinden enerji yaklaşımına</li>
          <li>Gerçek hayat uygulamalarından üniversite sınav sorularına</li>
        </ul>
        <p>Hepsine hakimsiniz! Fizik yasaları artık bir arkadaşınız. Sınavlarda ve gerçek hayatta başarılar! 🎓🚀</p>
      </Callout>

      <p><strong>Bu sayfa ile Batch 3 ve Çembersel Hareket konusu tamamlanmıştır. Mükemmel çalışmalar!</strong> 🌟</p>

    </article>
  );
}
// AI:SAFE-EDIT END
