import { InteractiveLesson } from './types';
import { cs504Lecture1 } from './cs504/lecture-1';

const LESSONS: Record<string, InteractiveLesson> = {
  'cs504:1': cs504Lecture1,
};

export function getInteractiveLesson(
  subjectSlug: string,
  lectureNumber: number
): InteractiveLesson | null {
  return LESSONS[`${subjectSlug.toLowerCase()}:${lectureNumber}`] ?? null;
}

export * from './types';
