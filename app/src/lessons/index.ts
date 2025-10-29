import type { LessonMeta, LessonWithMeta, SectionWithLessons, CurriculumRegistry } from '@/types/lesson';
import { LessonMetaSchema } from '@/contracts/lesson-meta.schema';
import { sections } from '@/lib/curriculum';

/**
 * Lesson Registry - Aggregates all lessons into a curriculum structure
 *
 * Explicitly imports all lesson files for Next.js compatibility
 * Validates metadata with Zod schemas at build time
 * Builds prev/next links and section groupings
 */

// Explicit imports for all lessons
// Note: Add new lessons here following the pattern
// Physics 12 - Çembersel Hareket lessons (Batch 1, 2 & 3)
import * as Physics12_01Giris from './physics-12/cembersel-hareket/01-giris';
import * as Physics12_02AcisalKonum from './physics-12/cembersel-hareket/02-acisal-konum';
import * as Physics12_03AcisalHiz from './physics-12/cembersel-hareket/03-acisal-hiz';
import * as Physics12_04AcisalIvme from './physics-12/cembersel-hareket/04-acisal-ivme';
import * as Physics12_05PeriyotFrekans from './physics-12/cembersel-hareket/05-periyot-frekans';
import * as Physics12_06MerkezciIvme from './physics-12/cembersel-hareket/06-merkezcil-ivme';
import * as Physics12_07MerkezciKuvvet from './physics-12/cembersel-hareket/07-merkezcil-kuvvet';
import * as Physics12_08DuzgunCembersel from './physics-12/cembersel-hareket/08-duzgun-cembersel-hareket';
import * as Physics12_09DuzgunDegisen from './physics-12/cembersel-hareket/09-duzgun-degisen-cembersel-hareket';
import * as Physics12_10Virajlar from './physics-12/cembersel-hareket/10-virajlarda-hareket';
import * as Physics12_11DikeyDuzlem from './physics-12/cembersel-hareket/11-dikey-duzlemde-hareket';
import * as Physics12_12KonikSarkac from './physics-12/cembersel-hareket/12-konik-sarkac';
import * as Physics12_13UyduHareketi from './physics-12/cembersel-hareket/13-uydu-hareketi';
import * as Physics12_14EnerjiYaklasimi from './physics-12/cembersel-hareket/14-enerji-yaklasimi';
import * as Physics12_15KarmasikProblemler from './physics-12/cembersel-hareket/15-karmasik-problemler';
import * as Physics12_16AcisalMomentum from './physics-12/cembersel-hareket/16-acisal-momentum';
import * as Physics12_17TorkDonme from './physics-12/cembersel-hareket/17-tork-donme';
import * as Physics12_18EylemsizlikMomenti from './physics-12/cembersel-hareket/18-eylemsizlik-momenti';
import * as Physics12_19DonmeKinetikEnerji from './physics-12/cembersel-hareket/19-donme-kinetik-enerji';
import * as Physics12_20FormulOzeti from './physics-12/cembersel-hareket/20-formul-ozeti';
import * as Physics12_21FinalTest from './physics-12/cembersel-hareket/21-final-test';

const lessonModules: Record<string, { meta: LessonMeta; default: React.ComponentType }> = {
  './physics-12/cembersel-hareket/01-giris.tsx': Physics12_01Giris,
  './physics-12/cembersel-hareket/02-acisal-konum.tsx': Physics12_02AcisalKonum,
  './physics-12/cembersel-hareket/03-acisal-hiz.tsx': Physics12_03AcisalHiz,
  './physics-12/cembersel-hareket/04-acisal-ivme.tsx': Physics12_04AcisalIvme,
  './physics-12/cembersel-hareket/05-periyot-frekans.tsx': Physics12_05PeriyotFrekans,
  './physics-12/cembersel-hareket/06-merkezcil-ivme.tsx': Physics12_06MerkezciIvme,
  './physics-12/cembersel-hareket/07-merkezcil-kuvvet.tsx': Physics12_07MerkezciKuvvet,
  './physics-12/cembersel-hareket/08-duzgun-cembersel-hareket.tsx': Physics12_08DuzgunCembersel,
  './physics-12/cembersel-hareket/09-duzgun-degisen-cembersel-hareket.tsx': Physics12_09DuzgunDegisen,
  './physics-12/cembersel-hareket/10-virajlarda-hareket.tsx': Physics12_10Virajlar,
  './physics-12/cembersel-hareket/11-dikey-duzlemde-hareket.tsx': Physics12_11DikeyDuzlem,
  './physics-12/cembersel-hareket/12-konik-sarkac.tsx': Physics12_12KonikSarkac,
  './physics-12/cembersel-hareket/13-uydu-hareketi.tsx': Physics12_13UyduHareketi,
  './physics-12/cembersel-hareket/14-enerji-yaklasimi.tsx': Physics12_14EnerjiYaklasimi,
  './physics-12/cembersel-hareket/15-karmasik-problemler.tsx': Physics12_15KarmasikProblemler,
  './physics-12/cembersel-hareket/16-acisal-momentum.tsx': Physics12_16AcisalMomentum,
  './physics-12/cembersel-hareket/17-tork-donme.tsx': Physics12_17TorkDonme,
  './physics-12/cembersel-hareket/18-eylemsizlik-momenti.tsx': Physics12_18EylemsizlikMomenti,
  './physics-12/cembersel-hareket/19-donme-kinetik-enerji.tsx': Physics12_19DonmeKinetikEnerji,
  './physics-12/cembersel-hareket/20-formul-ozeti.tsx': Physics12_20FormulOzeti,
  './physics-12/cembersel-hareket/21-final-test.tsx': Physics12_21FinalTest
};

/**
 * Builds the complete curriculum structure
 * - Validates all lesson metadata
 * - Sorts lessons by section order, then lesson order
 * - Links prev/next for navigation
 * - Groups lessons by section
 * - Creates fast lookup map by slug
 */
function buildCurriculum(): CurriculumRegistry {
  const lessons: LessonWithMeta[] = [];
  const errors: string[] = [];

  // Validate and collect all lessons
  for (const [path, module] of Object.entries(lessonModules)) {
    if (path === './index.ts') continue; // Skip self

    const { meta, default: Component } = module;

    // Validate meta with Zod schema
    const result = LessonMetaSchema.safeParse(meta);
    if (!result.success) {
      errors.push(`${path}: ${result.error.message}`);
      continue;
    }

    // Verify section exists
    const sectionExists = sections.some(s => s.id === result.data.section);
    if (!sectionExists) {
      errors.push(`${path}: Invalid section "${result.data.section}" - must be one of: ${sections.map(s => s.id).join(', ')}`);
      continue;
    }

    lessons.push({
      meta: result.data,
      Component,
      prev: null, // Linked in next step
      next: null
    });
  }

  // Fail build if validation errors
  if (errors.length > 0) {
    throw new Error(`Lesson validation failed:\n${errors.join('\n')}`);
  }

  // Check for duplicate slugs
  const slugs = new Set<string>();
  for (const lesson of lessons) {
    if (slugs.has(lesson.meta.slug)) {
      throw new Error(`Duplicate slug: ${lesson.meta.slug}`);
    }
    slugs.add(lesson.meta.slug);
  }

  // Sort lessons by section order, then lesson order
  lessons.sort((a, b) => {
    const sectionA = sections.find(s => s.id === a.meta.section)!;
    const sectionB = sections.find(s => s.id === b.meta.section)!;

    if (sectionA.order !== sectionB.order) {
      return sectionA.order - sectionB.order;
    }
    return a.meta.order - b.meta.order;
  });

  // Link prev/next
  for (let i = 0; i < lessons.length; i++) {
    lessons[i].prev = i > 0 ? lessons[i - 1] : null;
    lessons[i].next = i < lessons.length - 1 ? lessons[i + 1] : null;
  }

  // Group lessons by section
  const sectionMap = new Map<string, LessonWithMeta[]>();
  for (const lesson of lessons) {
    const sectionLessons = sectionMap.get(lesson.meta.section) || [];
    sectionLessons.push(lesson);
    sectionMap.set(lesson.meta.section, sectionLessons);
  }

  const sectionsWithLessons: SectionWithLessons[] = sections.map(section => {
    const sectionLessons = sectionMap.get(section.id) || [];

    // Check for duplicate orders within section
    const orders = new Set<number>();
    for (const lesson of sectionLessons) {
      if (orders.has(lesson.meta.order)) {
        throw new Error(
          `Duplicate order ${lesson.meta.order} in section ${section.id}`
        );
      }
      orders.add(lesson.meta.order);
    }

    return {
      section,
      lessons: sectionLessons,
      totalMinutes: sectionLessons.reduce((sum, l) => sum + l.meta.estimatedMinutes, 0)
    };
  });

  // Build lesson map for fast lookup
  const lessonMap = new Map(
    lessons.map(lesson => [lesson.meta.slug, lesson])
  );

  return {
    lessons,
    lessonMap,
    sections: sectionsWithLessons
  };
}

// Export curriculum singleton
export const curriculum = buildCurriculum();
export const { lessons, lessonMap, sections: sectionsWithLessons } = curriculum;
