import { CurriculumData } from '../config/course.schema';

export const curriculumData: CurriculumData = {
  modules: [
    {
      id: 'mod-1',
      domainCode: 'D1',
      title: 'Core Fundamentals & Safety Protocols',
      weightPercent: 50,
      sourceRef: 'Syllabus Unit 1 / Textbook Ch. 1–2',
      keyTopics: [
        'Standard operating procedures and hazard isolation',
        'Measurement tolerances and baseline verification',
        'Documentation and compliance logging',
      ],
    },
    {
      id: 'mod-2',
      domainCode: 'D2',
      title: 'System Diagnostics & Fault Isolation',
      weightPercent: 50,
      sourceRef: 'Syllabus Unit 2 / Textbook Ch. 3–5',
      keyTopics: [
        'Root-cause isolation under load conditions',
        'Component-level testing and verification',
        'Post-repair validation and sign-off',
      ],
    },
  ],
  labs: [
    {
      id: 'lab-1',
      title: 'Baseline Inspection & Fault Isolation Checklist',
      labType: 'field-diagnostic',
      objective: 'Verify baseline operating parameters and document anomalies before intervention.',
      toolsRequired: ['Diagnostic Meter / Scanner', 'Manufacturer Spec Sheet', 'Inspection Log'],
      sourceRef: 'Lab Manual Exercise 1.1',
      tasks: [
        {
          id: 'lab-1-t1',
          label: 'Verify power/supply isolation and baseline safety checks',
          verificationNote: 'Confirm zero energy state or safe operating envelope before testing.',
        },
        {
          id: 'lab-1-t2',
          label: 'Record primary sensor/circuit readings against spec tolerances',
          verificationNote: 'Log raw values and flag any variance > 5%.',
        },
        {
          id: 'lab-1-t3',
          label: 'Complete post-test verification and export lab evidence',
        },
      ],
    },
  ],
  questions: [
    {
      id: 'q-1',
      domainCode: 'D1',
      prompt: 'Which step must be completed before opening a live panel or pressurized assembly during diagnostics?',
      options: [
        'Reset all fault counters first',
        'Verify hazard isolation and baseline safety state',
        'Replace suspected components immediately',
        'Skip documentation until testing finishes',
      ],
      correctIndex: 1,
      explanation: 'Hazard isolation and baseline verification prevent injury and preserve pre-fault diagnostic evidence.',
      sourceRef: 'Syllabus Unit 1 / Textbook Ch. 1',
      weight: 1,
    },
    {
      id: 'q-2',
      domainCode: 'D2',
      prompt: 'When an intermittent fault occurs under load, what provides the most reliable root-cause confirmation?',
      options: [
        'Visual inspection at idle only',
        'Clearing logs and returning the unit to service',
        'Measuring live operating parameters under simulated load',
        'Replacing the primary controller without testing',
      ],
      correctIndex: 2,
      explanation: 'Measuring live values under load isolates components that pass static checks but fail under stress.',
      sourceRef: 'Syllabus Unit 2 / Textbook Ch. 4',
      weight: 1,
    },
  ],
};
