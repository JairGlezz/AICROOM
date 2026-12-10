import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COURSES } from '../src/data/aicroomData';
import {
  COURSE_CONTENT,
  PRACTICAL_TASKS,
  RESOURCES,
  getCourseContent,
  getLesson,
  getModule,
  getResource,
  getTask,
} from '../src/data/trainingContent';
import { VIDEO_SOURCES } from '../src/data/videoSources';

test('el catálogo contiene seis cursos, 24 módulos, 96 temas, 24 retos y 30 guiones', () => {
  const modules = COURSE_CONTENT.flatMap((course) => course.modules);
  const lessons = modules.flatMap((module) => module.lessons);
  const videos = [...COURSE_CONTENT.map((course) => course.video), ...modules.map((module) => module.video)];
  assert.deepEqual(COURSE_CONTENT.map((course) => course.id), COURSES.map((course) => course.id));
  assert.equal(COURSE_CONTENT.length, 6);
  assert.equal(modules.length, 24);
  assert.equal(lessons.length, 96);
  assert.equal(PRACTICAL_TASKS.length, 24);
  assert.equal(videos.length, 30);
  assert.deepEqual(VIDEO_SOURCES, {});

  const ids = [...COURSE_CONTENT, ...modules, ...lessons, ...PRACTICAL_TASKS, ...RESOURCES, ...videos]
    .map(({ id }) => id);
  assert.equal(new Set(ids).size, ids.length);

  for (const course of COURSE_CONTENT) {
    assert.equal(getCourseContent(course.id), course);
    assert.equal(course.modules.length, 4);
    assert.equal(course.video.id, `video-${course.id}`);
    const mainTasks = PRACTICAL_TASKS.filter((task) => task.courseId === course.id && task.isMain);
    assert.deepEqual(mainTasks.map((task) => task.id), [course.mainTaskId]);
    for (const module of course.modules) {
      assert.equal(getModule(module.id), module);
      assert.equal(module.id, `${course.id}-m${module.order}`);
      assert.equal(module.video.id, `video-${module.id}`);
      assert.equal(module.video.scenes.length, 3);
      assert.equal(module.lessons.length, 4);
      const task = getTask(module.practicalTaskId);
      assert.ok(task);
      assert.equal(task.id, `reto-${module.id}`);
      assert.equal(task.moduleId, module.id);
      assert.equal(task.courseId, course.id);
      for (const id of [...module.resourceIds, ...task.resourceIds]) {
        assert.equal(getResource(id)?.courseId, course.id, id);
      }
      for (const [index, lesson] of module.lessons.entries()) {
        assert.equal(lesson.id, `${module.id}-t${index + 1}`);
        assert.equal(getLesson(lesson.id), lesson);
      }
    }
  }
});

test('los cuatro cursos nuevos incluyen el contenido y los materiales de práctica de cada módulo', () => {
  for (const course of COURSE_CONTENT.slice(2)) {
    assert.equal(RESOURCES.filter((resource) => resource.courseId === course.id).length, 4);
    for (const module of course.modules) {
      assert.equal(module.keyConcepts.length, 3);
      assert.equal(module.commonMistakes.length, 3);
      assert.equal(module.goodPractices.length, 3);
      assert.equal(module.recommendations.length, 3);
      assert.equal(module.successIndicators.length, 3);
      assert.ok(Object.values(module.example).every(Boolean));
      assert.ok(module.expectedResult && module.reflection);
      for (const lesson of module.lessons) {
        assert.equal(lesson.content.length, 2);
        assert.ok(lesson.title && lesson.summary && lesson.keyIdea && lesson.content.every(Boolean));
      }
      const task = getTask(module.practicalTaskId);
      assert.ok(task && task.steps.length >= 3 && task.phrases.length >= 2);
      assert.equal(task.successIndicators.length, 3);
      assert.ok(task.expectedResult && task.reflectionPrompt);
    }
  }
});
