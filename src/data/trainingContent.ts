import type { Course, EducationalResource, PracticalTask } from '../types/domain';
import { conoceEquipo } from './training/conoceEquipo';
import { delegacion } from './training/delegacion';
import { empatia } from './training/empatia';
import { trabajoEquipo } from './training/trabajoEquipo';
import { liderazgoEstrategico } from './training/liderazgoEstrategico';
import { comunicacionAsertiva } from './training/comunicacionAsertiva';

const catalog = [conoceEquipo, delegacion, empatia, trabajoEquipo, liderazgoEstrategico, comunicacionAsertiva];

export const COURSE_CONTENT: readonly Course[] = catalog.map(({ course }) => course);
export const RESOURCES: readonly EducationalResource[] = catalog.flatMap(({ resources }) => resources);
export const PRACTICAL_TASKS: readonly PracticalTask[] = catalog.flatMap(({ tasks }) => tasks);

const modules = COURSE_CONTENT.flatMap(({ modules }) => modules);
const lessons = modules.flatMap(({ lessons }) => lessons);

export const getCourseContent = (id: string) => COURSE_CONTENT.find((course) => course.id === id);
export const getModule = (id: string) => modules.find((module) => module.id === id);
export const getLesson = (id: string) => lessons.find((lesson) => lesson.id === id);
export const getResource = (id: string) => RESOURCES.find((resource) => resource.id === id);
export const getTask = (id: string) => PRACTICAL_TASKS.find((task) => task.id === id);
