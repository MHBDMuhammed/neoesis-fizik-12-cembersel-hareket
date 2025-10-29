import type { LessonMeta } from '@/types/lesson';
import {
  Callout,
  KeyConcepts,
  KeyConcept,
  ComparisonTable,
} from '@/components/lesson/content';

// AI:PROTECTED - Do not modify
export const meta: LessonMeta = {
  slug: 'giris',
  title: 'Çembersel Harekete Giriş',
  order: 1,
  section: 'physics-12',
  description: 'Çembersel hareketin tanımı, günlük hayat örnekleri ve temel kavramlara giriş',
  estimatedMinutes: 8,
  objectives: [
    'Çembersel hareketin tanımını anlamak',
    'Günlük hayattan örnekleri tanımak',
    'Temel kavramları öğrenmek',
    'Doğrusal hareket ile çembersel hareket arasındaki farkları bilmek',
    'Çembersel hareketin önemini kavramak',
  ],
};

// AI:SAFE-EDIT START - Lesson content
export default function CemberselHareketGirisLesson() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>{meta.title}</h1>

      <p>
        Dönme dolaba binerken, bir arabayla viraja girerken ya da Dünya'nın Güneş etrafında dönüşünü düşünürken ortak bir nokta var mı? Evet! Tüm bu olaylarda cisimler sabit bir merkez etrafında hareket ediyor. İşte bu tür hareketlere <strong>çembersel hareket</strong> diyoruz.
      </p>

      <p>
        Çembersel hareket, fiziğin en temel ve en yaygın hareket türlerinden biridir. Mikroskobik dünyadan makroskobik evrene kadar her ölçekte bu hareketi gözlemleyebiliriz. Elektronların atom çekirdeği etrafındaki hareketi, çamaşır makinesinin tamburunun dönüşü, bir CD'nin dönmesi, gezegenlerin yıldızlar etrafındaki hareketi... Hepsi çembersel hareket örnekleridir.
      </p>

      <p>
        Bu ders boyunca, çembersel hareketi anlamak için gereken tüm kavramları, formülleri ve problem çözme stratejilerini öğreneceğiz. Doğrusal hareketten farklı olarak, çembersel harekette hem hız hem de ivme sürekli yön değiştirir. Bu özellik, çembersel hareketi benzersiz ve ilginç kılar.
      </p>

      <Callout type="info" title="Çembersel Hareket Nedir?">
        Çembersel hareket, bir cismin sabit bir merkez nokta etrafında dairesel bir yol izlediği harekettir. Bu harekette cismin merkeze olan uzaklığı (yarıçap) sabittir, ancak konumu sürekli değişir.
      </Callout>

      <h2>Günlük Hayattan Çembersel Hareket Örnekleri</h2>

      <p>Çembersel hareket, etrafımızda sayısız şekilde karşımıza çıkar. Bazı ilginç örnekler:</p>

      <p><strong>Makroskopik Dünya:</strong></p>
      <ul>
        <li><strong>Gezegen Hareketleri:</strong> Dünya, Güneş etrafında yaklaşık 365 günde bir tam tur atar. Bu hareket (yaklaşık olarak) çemberseldir.</li>
        <li><strong>Uydu Yörüngeleri:</strong> GPS uydularının Dünya etrafındaki hareketi çembersel yörüngelerdir.</li>
        <li><strong>Lunapark Eğlenceleri:</strong> Dönme dolap, rotor, salıncak gibi tüm dairesel hareketli oyuncaklar.</li>
        <li><strong>Arabaların Virajdaki Hareketi:</strong> Bir araç rotonda dönerken çembersel hareket yapar.</li>
      </ul>

      <p><strong>Günlük Teknoloji:</strong></p>
      <ul>
        <li><strong>Çamaşır Makinesi:</strong> Tambur, yüksek hızlarda dönerek çembersel hareket yapar.</li>
        <li><strong>Vantilatör ve Fan:</strong> Kanatlar, merkez etrafında dönüş yapar.</li>
        <li><strong>CD/DVD Oynatıcılar:</strong> Disk, okuma kafası veriyi okurken döner.</li>
        <li><strong>Arabaların Tekerlekleri:</strong> Hareket halindeki bir aracın tekerlekleri çembersel hareket yapar.</li>
      </ul>

      <Callout type="tip" title="İpucu: Çemberin Merkezi">
        Çembersel hareketi anlamak için önce merkezin nerede olduğunu belirleyin. Merkez, cismin etrafında döndüğü sabit noktadır. Örneğin, Dünya'nın hareketi için merkez Güneş'tir.
      </Callout>

      <h2>Doğrusal Hareket vs Çembersel Hareket</h2>

      <p>Çembersel hareketi daha iyi anlamak için, daha önce öğrendiğimiz doğrusal hareketle karşılaştıralım:</p>

      <ComparisonTable
        title="Doğrusal vs Çembersel Hareket"
        rowLabels={['Yol', 'Hız Yönü', 'İvme', 'Konum Tanımı', 'Temel Büyüklükler']}
        columns={[
          {
            header: 'Doğrusal Hareket',
            rows: [
              'Düz çizgi',
              'Sabit (tek boyutta)',
              'Hız değişirse var',
              'x (tek koordinat)',
              'x, v, a',
            ],
          },
          {
            header: 'Çembersel Hareket',
            rows: [
              'Daire/çember',
              'Sürekli değişir',
              'Her zaman var (yön değişimi)',
              'θ (açı) veya (x,y)',
              'θ, ω, α, aₘ',
            ],
          },
        ]}
      />

      <KeyConcepts title="Doğrusal ve Çembersel Hareket Farkları">
        <KeyConcept term="Yol Farkı">
          Doğrusal harekette yol düz çizgi, çembersel harekette dairedir
        </KeyConcept>
        <KeyConcept term="Hız Yönü">
          Doğrusal harekette hız yönü sabit kalabilir, çembersel harekette sürekli değişir
        </KeyConcept>
        <KeyConcept term="İvme Gerekliliği">
          Çembersel harekette yön değişimi olduğu için her zaman ivme vardır
        </KeyConcept>
        <KeyConcept term="Koordinat Sistemi">
          Doğrusal harekette Kartezyen koordinatlar yeterli, çembersel harekette kutupsal koordinatlar daha kullanışlıdır
        </KeyConcept>
      </KeyConcepts>

      <h2>Çembersel Hareketin Temel Kavramları</h2>

      <p>Çembersel hareketi anlamak için bazı temel kavramlara ihtiyacımız var. Bu kavramları ilerleyen sayfalarda detaylıca işleyeceğiz:</p>

      <KeyConcepts title="Temel Kavramlar - İlk Bakış">
        <KeyConcept term="Açısal Konum (θ)">
          Cismin çember üzerindeki konumunu belirten açı (radyan cinsinden)
        </KeyConcept>
        <KeyConcept term="Açısal Hız (ω)">
          Açısal konumun zamana göre değişim hızı (rad/s)
        </KeyConcept>
        <KeyConcept term="Açısal İvme (α)">
          Açısal hızın zamana göre değişim hızı (rad/s²)
        </KeyConcept>
        <KeyConcept term="Periyot (T)">
          Bir tam turunu tamamlama süresi (saniye)
        </KeyConcept>
        <KeyConcept term="Frekans (f)">
          Birim zamandaki tur sayısı (Hz veya 1/s)
        </KeyConcept>
        <KeyConcept term="Merkezcil İvme (aₘ)">
          Cismi merkeze doğru çeken ivme (m/s²)
        </KeyConcept>
        <KeyConcept term="Teğetsel Hız (v)">
          Cismin anlık hızının büyüklüğü (m/s)
        </KeyConcept>
      </KeyConcepts>

      <Callout type="warning" title="Önemli Not">
        Çembersel harekette cismin hızı sabit olsa bile (sabit hızlı çembersel hareket), yön değiştiği için mutlaka ivme vardır. Bu ivmeye <strong>merkezcil ivme</strong> denir ve her zaman merkeze doğrudur.
      </Callout>

      <h2>Neden Çembersel Hareket Önemlidir?</h2>

      <p>Çembersel hareket, sadece akademik bir konu değildir. Günlük yaşamımızda ve teknolojide kritik öneme sahiptir:</p>

      <p><strong>Mühendislik Uygulamaları:</strong></p>
      <ul>
        <li><strong>Ulaşım:</strong> Tren raylarının virajlarının tasarımı</li>
        <li><strong>Havacılık:</strong> Uçakların dönüş manevraları</li>
        <li><strong>Uzay Teknolojisi:</strong> Uydu yörüngelerinin hesaplanması</li>
        <li><strong>Enerji:</strong> Rüzgar türbinlerinin kanatlarının optimizasyonu</li>
      </ul>

      <p><strong>Güvenlik:</strong></p>
      <ul>
        <li>Yol virajlarının eğim açılarının belirlenmesi</li>
        <li>Maksimum güvenli hız limitlerinin hesaplanması</li>
        <li>Salıncak ve lunapark aletlerinin güvenlik standartları</li>
      </ul>

      <p><strong>Bilimsel Araştırma:</strong></p>
      <ul>
        <li>Atom fiziğinde elektron yörüngeleri</li>
        <li>Astrofizikte gök cisimlerinin hareketleri</li>
        <li>Santrifüj teknikleri (kan testi, DNA izolasyonu)</li>
      </ul>

      <h2>Bu Derste Öğrenecekleriniz</h2>

      <p>21 sayfalık bu kapsamlı ders boyunca şunları öğreneceksiniz:</p>

      <ol>
        <li><strong>Açısal Büyüklükler:</strong> Açısal konum, açısal hız, açısal ivme</li>
        <li><strong>Periyot ve Frekans:</strong> Dönüş zamanı ve sıklığı</li>
        <li><strong>Doğrusal ve Açısal Büyüklükler Arası İlişkiler:</strong> v = rω, aₜ = rα</li>
        <li><strong>Merkezcil İvme ve Kuvvet:</strong> aₘ = v²/r, Fₘ = mv²/r</li>
        <li><strong>Düzgün ve Düzgün Değişen Çembersel Hareket:</strong> Farklı hareket türleri</li>
        <li><strong>Problem Çözme Stratejileri:</strong> Gerçek hayat problemlerini çözme teknikleri</li>
      </ol>

      <Callout type="success" title="Hazır mısınız?">
        Çembersel hareket dünyasına hoş geldiniz! Sonraki sayfalarda, her kavramı detaylıca öğrenecek, çok sayıda örnek problem çözecek ve günlük hayat uygulamalarını keşfedeceğiz.
      </Callout>

      <h2>Ön Bilgiler</h2>

      <p>Bu dersi daha iyi anlayabilmek için şu konuları bilmeniz önerilir:</p>
      <ul>
        <li>Doğrusal hareket (hız, ivme)</li>
        <li>Newton'un hareket yasaları</li>
        <li>Vektörler ve bileşenler</li>
        <li>Temel trigonometri (sin, cos, tan)</li>
        <li>Birim dönüşümleri</li>
      </ul>

      <p>Hazırsanız, bir sonraki sayfada <strong>Açısal Konum ve Açısal Yer Değiştirme</strong> konusunu öğrenmeye başlayalım!</p>

      <hr />

      <p><strong>📌 Özet:</strong></p>
      <ul>
        <li>Çembersel hareket, cismin sabit bir merkez etrafında dairesel yol izlemesidir</li>
        <li>Günlük hayatta sayısız çembersel hareket örneği vardır</li>
        <li>Doğrusal hareketten farklı olarak, çembersel harekette yön sürekli değişir</li>
        <li>Çembersel hareket için açısal büyüklükler (θ, ω, α) kullanılır</li>
        <li>Bu ders, çembersel hareketin tüm yönlerini kapsamlı şekilde öğretir</li>
      </ul>
    </article>
  );
}
// AI:SAFE-EDIT END
