import type { Course, LessonProgress, TrainingModule } from '../types/domain';

export function completedLessons(progress: readonly LessonProgress[], leaderId: string) {
  return new Set(progress.filter((entry) => entry.leaderId === leaderId).map((entry) => entry.lessonId));
}

export function moduleProgress(module: TrainingModule, completed: ReadonlySet<string>) {
  return progressOf(module.lessons.map(({ id }) => id), completed);
}

export function courseProgress(course: Course, completed: ReadonlySet<string>) {
  return progressOf(course.modules.flatMap((module) => module.lessons.map(({ id }) => id)), completed);
}

function progressOf(ids: string[], completed: ReadonlySet<string>) {
  const count = ids.filter((id) => completed.has(id)).length;
  return { count, total: ids.length, percent: ids.length ? Math.round(100 * count / ids.length) : 0 };
}

export function resumeLesson(course: Course, completed: ReadonlySet<string>, lastLesson?: string) {
  const entries = course.modules.flatMap((module) => module.lessons.map((lesson) => ({ module, lesson })));
  return entries.find(({ lesson }) => lesson.id === lastLesson && !completed.has(lesson.id))
    ?? entries.find(({ lesson }) => !completed.has(lesson.id))
    ?? entries.find(({ lesson }) => lesson.id === lastLesson)
    ?? entries[0];
}
