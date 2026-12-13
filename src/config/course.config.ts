import { CourseConfig } from './course.schema';

// Edit ONLY this file and src/data/curriculum.ts when spinning up a new field repo.
export const courseConfig: CourseConfig = {
  courseSlug: 'cjnf-template-v1',
  orgName: 'CJNF Solutions LLC',
  courseTitle: 'Technical Certification Academy',
  certificationCode: 'CORE-101',
  subtitle: 'Modular Study Engine, Applied Field Labs & Diagnostic Exam Simulator',
  scoring: {
    mode: 'percentage', // Switch to 'scaled-100-900' for CompTIA tracks
    passingScore: 70,
    maxScore: 100,
    minScore: 0,
  },
  labSectionTitle: 'Applied Labs & Field Checklists',
};
