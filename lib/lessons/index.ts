import { InteractiveLesson } from './types';
import { cs504Lecture1 } from './cs504/lecture-1';
import { mgt501Lecture1 } from './mgt501/lecture-1';
import { mgt501Lecture2 } from './mgt501/lecture-2';
import { mgt501Lecture3 } from './mgt501/lecture-3';

const LESSONS: Record<string, InteractiveLesson> = {
  'cs504:1': cs504Lecture1,
  'mgt501:1': mgt501Lecture1,
  'mgt501:2': mgt501Lecture2,
  'mgt501:3': mgt501Lecture3,
};

export function getInteractiveLesson(
  subjectSlug: string,
  lectureNumber: number
): InteractiveLesson | null {
  return LESSONS[`${subjectSlug.toLowerCase()}:${lectureNumber}`] ?? null;
}

export * from './types';
