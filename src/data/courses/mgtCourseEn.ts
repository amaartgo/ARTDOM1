import type { LectureId } from './types';

export interface MgtCourseMetaEn {
  title: string;
  institution: string;
  instructor: string;
  description: string;
  sourceNotice: string;
}

export interface MgtLectureEn {
  shortLabel: string;
  title: string;
  summary: string;
  keyTopics: string[];
}

export interface MgtQuestionEn {
  topic: string;
  question: string;
  highlightPhrase?: string;
  options: string[];
  explanation: string;
  hint: string;
  slideRef: string;
}

export const MGT_COURSE_META_EN: MgtCourseMetaEn = {
  title: 'Introduction to Business Management',
  institution: 'Stardom University',
  instructor: 'Dr. Asma Obaid',
  description:
    'An interactive Q&A bank built strictly from Dr. Asma Obaid’s four Business Management lectures and official Midterm Review: management concepts and skills, evolution of management schools, organizational environment and SWOT/change management, planning and decision-making, and the 23-question Midterm Exam preparation set.',
  sourceNotice:
    'Every question and explanation is referenced by exact lecture/slide or review page from Dr. Asma Obaid’s four lectures and official Midterm Review for Introduction to Business Management.',
};

export const MGT_LECTURES_EN: Record<LectureId, MgtLectureEn> = {
  1: {
    shortLabel: 'Lecture 1',
    title: 'Concept, Functions, Levels & Managerial Skills',
    summary:
      'Management as science and art, definitions (Fayol, Robbins & Coulter, TVTC), the 5 characteristics, efficiency vs. effectiveness, the 4 functions, 3 managerial levels, Katz’s skills, and modern challenges.',
    keyTopics: [
      'Science & Art',
      'Efficiency & Effectiveness',
      'Four Functions',
      'Management Levels',
      'Katz’s Skills',
      'Modern Challenges',
    ],
  },
  2: {
    shortLabel: 'Lecture 2',
    title: 'Evolution of Management Thought & Schools',
    summary:
      'Classical School (Taylor, Fayol, Weber), Human Relations & Behavioural School (Hawthorne Studies, McGregor, Maslow, Herzberg), and Modern Schools (Systems, Contingency, Total Quality Management).',
    keyTopics: [
      'Classical School',
      'Hawthorne Studies',
      'Theory X/Y, Maslow & Herzberg',
      'Systems Approach',
      'Contingency Approach',
      'TQM',
    ],
  },
  3: {
    shortLabel: 'Lecture 3',
    title: 'Organizational Environment, SWOT Analysis & Change Management',
    summary:
      'Concept of organizational environment, internal and external components, the 4 steps of environmental analysis, SWOT analysis, proactive change management, the 3 types of change, and environmental interaction.',
    keyTopics: [
      'Internal & External Environment',
      'Environmental Analysis Steps',
      'SWOT Analysis',
      'Change Management',
      'Three Types of Change',
      'Environmental Interaction',
    ],
  },
  4: {
    shortLabel: 'Lecture 4',
    title: 'The Planning Function and Decision-Making',
    summary:
      'Concept and importance of planning (TVTC & Robbins/Coulter), types and levels of planning (by management level, time frame, and nature), six steps of effective planning, decision-making concepts, types, seven stages, and the relationship between planning and decision-making.',
    keyTopics: [
      'Planning Concept & Importance',
      'Types & Levels of Planning',
      'Steps of Effective Planning',
      'Programmed vs. Non-Programmed',
      '7 Decision-Making Stages',
      'Planning & Decision Relationship',
    ],
  },
  5: {
    shortLabel: 'Midterm Review',
    title: 'Comprehensive Review — Midterm Exam Preparation',
    summary:
      'Official Midterm Exam Preparation review set (23 questions: 8 True/False and 15 Multiple Choice covering efficiency vs. effectiveness, management schools, SWOT, change management, planning, and decision-making).',
    keyTopics: [
      'True / False (8 Questions)',
      'Multiple Choice (15 Questions)',
      'Management Theories & Schools',
      'Efficiency, Effectiveness & Planning',
      'SWOT, Change & Decision-Making',
    ],
  },
};

export const MGT_QUESTIONS_EN: Record<string, MgtQuestionEn> = {
  // Lecture 1 (14)
  'mgt-l1-q1': {
    topic: 'Nature of Management',
    question: 'Why is management considered both a "science and an art" according to Lecture 1?',
    highlightPhrase: 'science and an art',
    options: [
      'It uses systematic rules as science and judgment and skill as art',
      'It relies strictly on pure mathematical formulas without teamwork',
      'It depends solely on memorizing theory without practical exercise',
      'It is taught exclusively inside fine arts and physics departments',
    ],
    explanation:
      'Management is a science because it is grounded in systematic principles and rules, and an art because applying it effectively requires judgment, skill, experience, and creativity.',
    hint: 'Connect systematic principles (science) with practical skill and creativity (art).',
    slideRef: 'Lecture 1 · Slide 2',
  },
  'mgt-l1-q2': {
    topic: 'Definitions of Management',
    question:
      'Which management scholar defined management in 1916 as consisting of forecasting, planning, organizing, commanding, and controlling?',
    highlightPhrase: 'forecasting, planning, organizing, commanding, and controlling',
    options: [
      'Management scholar Max Weber',
      'Management scholar Henri Fayol',
      'Management scholar Abraham Maslow',
      'Management scholar F. Herzberg',
    ],
    explanation:
      'Henri Fayol (1916) defined management as forecasting, planning, organizing, commanding, and controlling, whereas Robbins & Coulter (2020) defined it as coordinating and overseeing others’ work efficiently and effectively.',
    hint: 'Think of the French management pioneer from 1916.',
    slideRef: 'Lecture 1 · Slide 7',
  },
  'mgt-l1-q3': {
    topic: 'Core Summary of Management',
    question:
      'What is the overarching summary of management presented after the definitions of Fayol, Robbins & Coulter, and TVTC?',
    highlightPhrase: 'overarching summary of management',
    options: [
      'Completing all operational tasks alone without involving employees',
      'Focusing strictly on paperwork regardless of organizational results',
      'Achieving goals through others efficiently and effectively',
      'Hiring more employees regardless of available resources',
    ],
    explanation:
      'The lecture summarizes management as "achieving goals through others efficiently and effectively," echoing Robbins & Coulter’s (2020) focus on coordinating and overseeing work.',
    hint: 'It combines working "through others" with "efficiently and effectively."',
    slideRef: 'Lecture 1 · Slide 8',
  },
  'mgt-l1-q4': {
    topic: 'Characteristics of Management',
    question:
      'Which characteristic of management states that it is practiced in all types of organizations, whether for-profit or non-profit?',
    highlightPhrase: 'practiced in all types of organizations',
    options: [
      'Universality trait',
      'Continuity feature',
      'Flexibility aspect',
      'Human orientation',
    ],
    explanation:
      'Universality means management is practiced across all types of organizations; continuity means it is ongoing; flexibility means adapting to change; human orientation focuses on people; and goal orientation directs effort toward goals.',
    hint: 'Look for the trait expressing universal applicability across organizations.',
    slideRef: 'Lecture 1 · Slide 9',
  },
  'mgt-l1-q5': {
    topic: 'Applied Characteristics Example',
    question:
      'A hospital is cited as an applied example of management coordinating efforts among doctors, administrators, and nurses to deliver integrated medical services.',
    highlightPhrase: 'doctors, administrators, and nurses',
    options: ['True', 'False'],
    explanation:
      'True. The lecture uses a hospital as a direct practical example showing how management coordinates doctors, administrators, and nurses to deliver integrated healthcare.',
    hint: 'Recall the applied example immediately following the five characteristics.',
    slideRef: 'Lecture 1 · Slide 10',
  },
  'mgt-l1-q6': {
    topic: 'Importance of Management',
    question:
      'Which global company is cited as an applied example of implementing "Lean Management" to minimize waste and improve quality?',
    highlightPhrase: 'Lean Management',
    options: ['Ford Motor Company', 'Western Electric Co.', 'Amazon Corporation', 'Toyota Corporation'],
    explanation:
      'Toyota is presented as an applied example of the importance of management: by implementing Lean Management to minimize waste and improve quality, it became a global model of efficiency.',
    hint: 'The Japanese automaker renowned for eliminating production waste.',
    slideRef: 'Lecture 1 · Slide 12',
  },
  'mgt-l1-q7': {
    topic: 'Efficiency vs. Effectiveness',
    question: 'What is the exact distinction between "Efficiency" and "Effectiveness" in management?',
    highlightPhrase: 'Efficiency and Effectiveness',
    options: [
      'Efficiency means reaching targets only, while effectiveness cuts work hours',
      'Efficiency uses resources with less waste, while effectiveness achieves goals',
      'Efficiency and effectiveness are identical concepts with no practical gap',
      'Efficiency belongs solely to top leaders, while effectiveness fits supervisors',
    ],
    explanation:
      'Efficiency focuses on optimal resource use and reducing waste (e.g., lowering costs without sacrificing quality), while effectiveness focuses on achieving planned goals on schedule (e.g., meeting sales targets).',
    hint: 'Link efficiency to resource utilization/waste reduction and effectiveness to goal achievement.',
    slideRef: 'Lecture 1 · Slide 13',
  },
  'mgt-l1-q8': {
    topic: 'Efficiency vs. Effectiveness',
    question:
      'It is enough for a successful manager to focus on effectiveness alone in everyday decisions without combining it with efficiency.',
    highlightPhrase: 'effectiveness alone',
    options: ['True', 'False'],
    explanation:
      'False. A successful manager combines both efficiency and effectiveness in everyday decisions to meet goals while using resources wisely.',
    hint: 'Does a successful manager choose one or combine both?',
    slideRef: 'Lecture 1 · Slide 14',
  },
  'mgt-l1-q9': {
    topic: 'Four Functions of Management',
    question:
      'Which of the four management functions involves monitoring actual performance against the plan, evaluating results, and taking corrective actions?',
    highlightPhrase: 'monitoring actual performance against the plan',
    options: ['Planning function', 'Organizing function', 'Leading function', 'Controlling function'],
    explanation:
      'Controlling measures actual performance against the plan, evaluates results, and implements corrective actions to fix deviations.',
    hint: 'It is the fourth function that compares performance to plans and corrects deviations.',
    slideRef: 'Lecture 1 · Slide 15',
  },
  'mgt-l1-q10': {
    topic: 'The Management Process',
    question: 'How do the four functions of management (Planning, Organizing, Leading, Controlling) operate?',
    highlightPhrase: 'four functions of management',
    options: [
      'As a continuous loop where control results feed into new plans',
      'Only once during company founding before stopping permanently',
      'Independently in total isolation without affecting one another',
      'Starting with control and ending with planning without leading',
    ],
    explanation:
      'The four functions operate in an ongoing continuous loop: planning leads to organizing, leading, and controlling, whose results feed back into new plans.',
    hint: 'Think of the circular continuous nature of the management process.',
    slideRef: 'Lecture 1 · Slide 16',
  },
  'mgt-l1-q11': {
    topic: 'Three Levels of Management',
    question:
      'Which group of roles belongs to "Middle Management," responsible for implementing plans and monitoring performance across departments?',
    highlightPhrase: 'Middle Management',
    options: [
      'Chief Executive Officer, Board, and Dean',
      'Department Manager and Division Head',
      'Frontline Supervisor and Team Leader',
      'Non-supervisory assembly line worker',
    ],
    explanation:
      'Middle Management includes Department Managers, Heads of Divisions, and Program Coordinators; Top Management includes CEOs, Deans, and Boards; Lower Management includes Supervisors, Team Leaders, and Work Inspectors.',
    hint: 'Distinguish top policymakers, department-level managers, and frontline supervisors.',
    slideRef: 'Lecture 1 · Slide 18',
  },
  'mgt-l1-q12': {
    topic: 'Managerial Skills (Katz, 1974)',
    question:
      'According to Katz (1974), which managerial skill is essential across ALL levels of management?',
    highlightPhrase: 'ALL levels of management',
    options: [
      'Technical Skills solely',
      'Conceptual Skills solely',
      'Human and Social Skills',
      'Accounting Skills solely',
    ],
    explanation:
      'In Katz’s (1974) model, technical skills are most important at lower management, conceptual skills are critical at top management, and human skills (communication and teamwork) are essential at every level.',
    hint: 'Every manager works with people regardless of hierarchy level.',
    slideRef: 'Lecture 1 · Slide 20',
  },
  'mgt-l1-q13': {
    topic: 'Conceptual & Technical Skills',
    question:
      'Which statement accurately describes the distribution of conceptual and technical skills across managerial levels (Katz, 1974)?',
    highlightPhrase: 'conceptual and technical skills',
    options: [
      'Conceptual skills lead at top levels; technical skills at lower levels',
      'Technical skills lead at top levels; conceptual skills at lower levels',
      'Lower management teams do not require any technical skills whatsoever',
      'Conceptual skills become completely unnecessary at top executive levels',
    ],
    explanation:
      'Conceptual skills (seeing the organization as a whole and thinking strategically) are vital at Top Management, whereas Technical skills (specialized tasks and tools) matter most at Lower Management.',
    hint: 'Top leaders focus on strategic vision; frontline managers oversee specialized tasks.',
    slideRef: 'Lecture 1 · Slide 19',
  },
  'mgt-l1-q14': {
    topic: 'Modern Management Challenges',
    question:
      'Which company is highlighted as a model of modern management for adopting "Digital Transformation" across all its operations?',
    highlightPhrase: 'Digital Transformation',
    options: ['Toyota Motor Corp', 'Bethlehem Steel', 'Amazon Corporation', 'Western Electric'],
    explanation:
      'Among the five modern challenges (globalization, digital transformation, sustainability & CSR, cultural diversity, and innovation), Amazon is cited as a model of comprehensive digital transformation.',
    hint: 'The global e-commerce and cloud leader cited in Slide 22.',
    slideRef: 'Lecture 1 · Slide 22',
  },

  // Lecture 2 (14)
  'mgt-l2-q1': {
    topic: 'Classical School',
    question: 'How did the Classical School (1880–1930) view the organization, the worker, and management?',
    highlightPhrase: 'Classical School',
    options: [
      'The organization as an open social system and the worker as a partner',
      'The organization as a machine, worker as a part, and manager as engineer',
      'The organization as a shifting context governed by no fixed formal rules',
      'The worker solely as a psychological actor with no regard for output',
    ],
    explanation:
      'Emerging during the Second Industrial Revolution, the Classical School sought maximum efficiency and "one best way," viewing the organization as a machine, the worker as a part, and management as the engineer.',
    hint: 'Recall the classic mechanical metaphor of this school.',
    slideRef: 'Lecture 2 · Slide 6',
  },
  'mgt-l2-q2': {
    topic: 'Divisions of the Classical School',
    question: 'What are the three main divisions of the Classical School and their founders?',
    highlightPhrase: 'three main divisions of the Classical School',
    options: [
      'Scientific Management, Administrative, and Bureaucracy',
      'Hawthorne Studies, Theory X and Y, and Maslow’s Needs',
      'Systems Approach, Contingency, and Quality Management',
      'Two-Factor Theory, Lean Management, and SWOT Analysis',
    ],
    explanation:
      'The Classical School comprises Scientific Management (Frederick Taylor — factory & worker), Administrative Theory (Henri Fayol — manager & organization), and Bureaucratic Theory (Max Weber — institution & society).',
    hint: 'Pair Taylor, Fayol, and Weber with their respective branches.',
    slideRef: 'Lecture 2 · Slide 8',
  },
  'mgt-l2-q3': {
    topic: 'Scientific Management — Taylor',
    question:
      'Which set of tools did Frederick Taylor use in Scientific Management, later applied by Ford Motor Company to double output and cut costs by 60%?',
    highlightPhrase: 'Ford Motor Company',
    options: [
      'Removing specialization and letting workers act by guesswork',
      'Time and motion studies, incentive pay, and task specialization',
      'Applying the five-tier hierarchy of needs without supervision',
      'Relying entirely on transformational leaders and remote teams',
    ],
    explanation:
      'Frederick Taylor (engineer at Bethlehem Steel) used time and motion studies, performance-based incentives, and task specialization; Ford Motor Company applied them to double production and reduce costs by 60%.',
    hint: 'Recall Taylor’s three tools replacing guesswork with scientific measurement.',
    slideRef: 'Lecture 2 · Slide 10',
  },
  'mgt-l2-q4': {
    topic: 'Administrative Theory — Fayol',
    question: 'What distinguishes Henri Fayol’s contribution as founder of the "Management Process Approach"?',
    highlightPhrase: 'Management Process Approach',
    options: [
      'Set 5 functions and 14 principles, noting management can be taught',
      'Proposed only 3 shop-floor rules restricted to U.S. assembly lines',
      'Rejected unity of command and division of work across organizations',
      'Argued management is purely innate and cannot be formally taught',
    ],
    explanation:
      'Henri Fayol (a French mining executive) founded the Management Process Approach with 5 functions and 14 principles (such as division of work, unity of command, equity, and initiative) and declared that management can be taught and learned like engineering or medicine.',
    hint: 'Remember Fayol’s 5 functions, 14 principles, and famous quote on teaching management.',
    slideRef: 'Lecture 2 · Slide 13',
  },
  'mgt-l2-q5': {
    topic: 'Bureaucratic Model — Max Weber',
    question: 'What primary goal did Max Weber design the Bureaucratic Model to achieve?',
    highlightPhrase: 'Bureaucratic Model',
    options: [
      'Slowing down routine decisions and multiplying unnecessary red tape',
      'Ending favouritism and chaos through formal rules and merit hiring',
      'Allowing managers to hire staff based on personal ties and loyalty',
      'Abolishing formal hierarchy and division of labour in public bodies',
    ],
    explanation:
      'Weber designed bureaucracy to eliminate chaos, favouritism, and arbitrary decisions via five principles: division of labour, clear hierarchy, formal rules, impersonality/objectivity, and employment based on merit and competence.',
    hint: 'Despite later rigidity, Weber’s core purpose was fairness, clarity, and competence.',
    slideRef: 'Lecture 2 · Slide 16',
  },
  'mgt-l2-q6': {
    topic: 'Evaluating Bureaucracy',
    question:
      'Key disadvantages of the Bureaucratic Model include rigidity, slow decision-making, and restricted creativity due to over-reliance on formal rules.',
    highlightPhrase: 'rigidity, slow decision-making',
    options: ['True', 'False'],
    explanation:
      'True. While bureaucracy brings fairness, clarity, and stability, its major drawbacks are rigidity, slow decisions, and limited innovation—which modern ministries and universities address through digital transformation.',
    hint: 'Compare the advantages and disadvantages of Weber’s model in Slides 17–18.',
    slideRef: 'Lecture 2 · Slide 17',
  },
  'mgt-l2-q7': {
    topic: 'Hawthorne Studies — Elton Mayo',
    question:
      'What key finding emerged from the Hawthorne Studies (1924–1932) led by Elton Mayo at Western Electric Company in Chicago?',
    highlightPhrase: 'Hawthorne Studies',
    options: [
      'Lighting and shift length were the sole drivers of worker output',
      'Financial wages alone motivate workers without social dynamics',
      'Output rose as workers felt valued through respect and relations',
      'Strict formal supervision and penalties maximize job satisfaction',
    ],
    explanation:
      'The Hawthorne Studies proved that productivity increased primarily because workers felt valued and cared for, revealing the power of social relationships, group norms, recognition, respect, and participation.',
    hint: 'Focus on what influenced output even more than physical lighting.',
    slideRef: 'Lecture 2 · Slide 23',
  },
  'mgt-l2-q8': {
    topic: 'Theory X & Theory Y — McGregor',
    question: 'According to Douglas McGregor (1960), which statement distinguishes Theory Y from Theory X?',
    highlightPhrase: 'Theory Y',
    options: [
      'Theory Y assumes workers are lazy and need strict penalties',
      'Theory Y assumes workers enjoy work with trust and empowerment',
      'Theory Y fits rigid factories while Theory X fits creative hubs',
      'Both theories assume staff perform only under tight threats',
    ],
    explanation:
      'Theory X assumes workers avoid responsibility and need tight control (traditional industrial settings), whereas Theory Y assumes workers thrive on trust, empowerment, and participation (innovative modern environments).',
    hint: 'Theory Y is participative and empowering; Theory X is directive and controlling.',
    slideRef: 'Lecture 2 · Slide 25',
  },
  'mgt-l2-q9': {
    topic: 'Hierarchy of Needs — Maslow',
    question: 'What is the correct ascending order of Abraham Maslow’s (1943) five-level Hierarchy of Needs from bottom to top?',
    highlightPhrase: 'five-level Hierarchy of Needs',
    options: [
      'Safety → Physiological → Esteem → Social → Self-actualization',
      'Physiological → Safety → Social → Esteem → Self-actualization',
      'Social → Physiological → Safety → Self-actualization → Esteem',
      'Self-actualization → Esteem → Social → Safety → Physiological',
    ],
    explanation:
      'Maslow’s hierarchy rises from Physiological (salary, food, rest) → Safety → Social → Esteem → Self-actualization (creativity, growth); once one level is satisfied, the next becomes the motivator.',
    hint: 'Starts with basic survival (Physiological) and peaks at personal growth (Self-actualization).',
    slideRef: 'Lecture 2 · Slide 27',
  },
  'mgt-l2-q10': {
    topic: 'Motivation-Hygiene Theory — Herzberg',
    question:
      'In Frederick Herzberg’s (1959) theory, how are "salary, company policies, and physical working conditions" classified compared to "achievement, recognition, and career growth"?',
    highlightPhrase: 'Frederick Herzberg’s (1959) theory',
    options: [
      'Pay and policies are Hygiene Factors, while achievement motivates',
      'Pay and policies are sole Motivators, while recognition is Hygiene',
      'Lack of achievement causes distress while pay creates innovation',
      'All workplace factors belong to a single undifferentiated group',
    ],
    explanation:
      'Herzberg separates Hygiene Factors (salary, policies, physical conditions—removing them prevents dissatisfaction but does not motivate) from Motivators (achievement, recognition, career growth—which generate genuine motivation and satisfaction).',
    hint: 'Effective managers first eliminate dissatisfaction, then strengthen true motivators.',
    slideRef: 'Lecture 2 · Slide 29',
  },
  'mgt-l2-q11': {
    topic: 'Critique of Behavioural School',
    question:
      'A noted weakness of the Human Relations & Behavioural School is that it overemphasized the human aspect while sometimes neglecting efficiency, productivity, and practical profitability solutions.',
    highlightPhrase: 'overemphasized the human aspect',
    options: ['True', 'False'],
    explanation:
      'True. Although the Behavioural School pioneered HRM and Organizational Behaviour, critics noted its limited focus on efficiency/profitability and difficulty in large bureaucratic organizations.',
    hint: 'Recall the strengths vs. weaknesses analysis in Slide 32.',
    slideRef: 'Lecture 2 · Slide 32',
  },
  'mgt-l2-q12': {
    topic: 'Systems Approach',
    question: 'What are the four elements of an open system in the "Systems Approach"?',
    highlightPhrase: 'Systems Approach',
    options: [
      'Planning, Organizing, Leading, and Controlling',
      'Strengths, Weaknesses, Opportunities, and Threats',
      'Inputs, Processes, Outputs, and Feedback',
      'Authority, Delegation, and Centralization',
    ],
    explanation:
      'The Systems Approach views an organization as an open system of interdependent parts operating through four elements: Inputs, Processes, Outputs, and Feedback.',
    hint: 'Follow the flow from resources entering the system to feedback returning for improvement.',
    slideRef: 'Lecture 2 · Slide 34',
  },
  'mgt-l2-q13': {
    topic: 'Contingency Approach',
    question:
      'What core principle defines the "Contingency Approach" in contrast to the Classical School?',
    highlightPhrase: 'Contingency Approach',
    options: [
      'There is one single best way to manage every organization always',
      'No single best way exists; management adapts to each situation',
      'An authoritarian leadership style must be enforced in all cases',
      'External environment and culture have no effect on leadership',
    ],
    explanation:
      'The Contingency Approach holds that there is no single best way to manage; leaders adapt their style (authoritarian, participative, or transformational) to fit the specific situation.',
    hint: 'Contingency means "it depends on the situation."',
    slideRef: 'Lecture 2 · Slide 35',
  },
  'mgt-l2-q14': {
    topic: 'Total Quality Management (TQM)',
    question:
      'Which list correctly captures the five key principles of Total Quality Management (TQM) that led to ISO standards?',
    highlightPhrase: 'Total Quality Management (TQM)',
    options: [
      'Customer focus, continuous improvement, staff input, and data',
      'Inspecting final goods only after defects occur without staff',
      'Separating top leaders from quality and leaving it to auditors',
      'Ignoring customer feedback in favour of cutting prices strictly',
    ],
    explanation:
      'TQM rests on five principles: customer focus, continuous improvement, employee involvement, data-based decision making, and leadership commitment to quality, paving the way for ISO standards.',
    hint: 'TQM unites customers, continuous improvement, employees, data, and committed leadership.',
    slideRef: 'Lecture 2 · Slide 38',
  },

  // Lecture 3 (14)
  'mgt-l3-q1': {
    topic: 'Organizational Environment Concept',
    question: 'What is meant by the "Organizational Environment" in Lecture 3?',
    highlightPhrase: 'Organizational Environment',
    options: [
      'Only the physical office building and furniture used by workers',
      'The internal and external framework shaping firm goals and work',
      'Only government regulations and taxes imposed outside the firm',
      'A static paper chart disconnected from markets and competitors',
    ],
    explanation:
      'The organizational environment is the overall framework surrounding an organization, composed of both internal and external factors that shape its activities, goals, and decisions.',
    hint: 'It encompasses both internal and external factors affecting the organization.',
    slideRef: 'Lecture 3 · Slide 4',
  },
  'mgt-l3-q2': {
    topic: 'Proactive Environmental Awareness',
    question:
      'A successful organization understands its environment, anticipates shifts, and adapts before it is forced to.',
    highlightPhrase: 'before it is forced to',
    options: ['True', 'False'],
    explanation:
      'True. Slide 5 emphasizes that successful management understands its environment and adapts proactively before external pressures force it to react.',
    hint: 'Anticipation and proactive adaptation define successful management.',
    slideRef: 'Lecture 3 · Slide 5',
  },
  'mgt-l3-q3': {
    topic: 'Internal Environment',
    question:
      'Which group of factors represents the "Internal Environment" controllable by the organization?',
    highlightPhrase: 'Internal Environment',
    options: [
      'Economy, laws and regulations, and market rivals',
      'Human resources, firm culture, and internal tech',
      'Broad social trends and global inflation rates',
      'Customs policies and external demographic shifts',
    ],
    explanation:
      'The internal environment comprises controllable factors inside the organization, specifically human resources, organizational culture, and internal technology.',
    hint: 'Select the factors inside the organization that management directly controls.',
    slideRef: 'Lecture 3 · Slide 6',
  },
  'mgt-l3-q4': {
    topic: 'External Environment',
    question: 'Which of the following belongs to the "External Environment" of an organization?',
    highlightPhrase: 'External Environment',
    options: [
      'Internal organizational culture shared by employees',
      'Economy, laws, competition, and external trends',
      'Internal staff skill sets and training programs',
      'Internal software systems owned solely by the firm',
    ],
    explanation:
      'The external environment consists of outside forces—economy, laws, competition, and social/technological trends—which managers must monitor alongside internal factors (Robbins & Coulter, 2020).',
    hint: 'Look for outside forces beyond direct organizational control.',
    slideRef: 'Lecture 3 · Slide 6',
  },
  'mgt-l3-q5': {
    topic: 'Environmental Analysis Steps',
    question:
      'What is the correct sequence of the four steps in management’s environmental analysis process?',
    highlightPhrase: 'four steps',
    options: [
      'Make proactive decisions → Collect data → Identify factors → Assess impacts',
      'Identify factors → Collect data → Assess impacts → Make proactive decisions',
      'Collect data → Make proactive decisions → Identify factors → Assess impacts',
      'Assess impacts → Identify factors → Make proactive decisions → Collect data',
    ],
    explanation:
      'Environmental analysis follows four ordered steps: (1) identify key environmental factors, (2) collect and analyze data, (3) assess potential impacts, and (4) make proactive decisions.',
    hint: 'Starts by identifying key factors and concludes with proactive decisions.',
    slideRef: 'Lecture 3 · Slide 7',
  },
  'mgt-l3-q6': {
    topic: 'SWOT Analysis',
    question:
      'In SWOT analysis, which two elements examine the "internal environment" and which two examine the "external environment"?',
    highlightPhrase: 'SWOT analysis',
    options: [
      'Strengths and Opportunities are internal; Weaknesses and Threats are external',
      'Strengths and Weaknesses are internal; Opportunities and Threats are external',
      'Opportunities and Threats are internal; Strengths and Weaknesses are external',
      'All four SWOT elements are external factors outside management control',
    ],
    explanation:
      'SWOT evaluates internal Strengths and Weaknesses alongside external Opportunities and Threats to reveal the organization’s true strategic position.',
    hint: 'Strengths/Weaknesses belong inside; Opportunities/Threats arise outside.',
    slideRef: 'Lecture 3 · Slide 8',
  },
  'mgt-l3-q7': {
    topic: 'SWOT — Strengths',
    question:
      'How are "skilled staff, strong reputation, and advanced technology" classified in SWOT analysis?',
    highlightPhrase: 'skilled staff, strong reputation, and advanced technology',
    options: [
      'Strengths — internal competitive advantages',
      'Opportunities — positive external conditions',
      'Threats — external risks harming market share',
      'Weaknesses — internal limits slowing output',
    ],
    explanation:
      'Skilled staff, strong reputation, and advanced technology are classic Strengths—internal advantages that give the organization a competitive edge.',
    hint: 'Internal assets that make the organization stand out competitively.',
    slideRef: 'Lecture 3 · Slide 9',
  },
  'mgt-l3-q8': {
    topic: 'SWOT — Weaknesses vs. Threats',
    question: 'What is the difference between "Weaknesses" and "Threats" in SWOT analysis?',
    highlightPhrase: 'Weaknesses and Threats',
    options: [
      'Weaknesses are internal limits, while Threats are external risks',
      'Weaknesses come from rivals, while Threats are internal disputes',
      'Both are favourable outside trends supporting growth and expansion',
      'Weaknesses cannot be improved, while Threats are easily erased',
    ],
    explanation:
      'Weaknesses are internal shortcomings requiring improvement, whereas Threats are external conditions that can jeopardize organizational stability or competitive standing.',
    hint: 'Remember the origin: internal for Weaknesses, external for Threats.',
    slideRef: 'Lecture 3 · Slide 9',
  },
  'mgt-l3-q9': {
    topic: 'SWOT — Opportunities',
    question:
      'In SWOT analysis, "Opportunities" are external positive conditions that an organization can leverage for growth and expansion.',
    highlightPhrase: 'external positive conditions',
    options: ['True', 'False'],
    explanation:
      'True. Opportunities represent favourable external conditions that the organization can capitalize on to grow and expand.',
    hint: 'Opportunities are positive and come from the external environment.',
    slideRef: 'Lecture 3 · Slide 9',
  },
  'mgt-l3-q10': {
    topic: 'Change Management Concept',
    question: 'How does modern management view "Change Management" according to Lecture 3?',
    highlightPhrase: 'Change Management',
    options: [
      'Merely a short-term reaction triggered only after crises strike',
      'A proactive strategy preparing firms to adapt to major shifts',
      'A routine cosmetic effort limited to redesigning company logos',
      'A defensive mechanism to resist and block market transformations',
    ],
    explanation:
      'Change management is not simply a reaction to events; it is a proactive strategic approach that prepares organizations for economic, technological, and social shifts and embeds adaptability into daily culture.',
    hint: 'Focus on "proactive approach" rather than mere reaction.',
    slideRef: 'Lecture 3 · Slide 10',
  },
  'mgt-l3-q11': {
    topic: 'Types of Change — Structural',
    question:
      'When an organization redesigns its organizational structure and redefines authority and tasks to improve workflow efficiency, which type of change is this?',
    highlightPhrase: 'redesigns its organizational structure',
    options: [
      'Cultural Change type',
      'Technological Change',
      'Structural Change',
      'Random Change event',
    ],
    explanation:
      'Structural Change involves redesigning the organizational structure, redefining authority and responsibilities, and streamlining workflows.',
    hint: 'Redesigning structure and authority directly matches the name of this change type.',
    slideRef: 'Lecture 3 · Slide 11',
  },
  'mgt-l3-q12': {
    topic: 'Types of Change — Technological',
    question: 'What defines "Technological Change" among the three types of organizational change?',
    highlightPhrase: 'Technological Change',
    options: [
      'Integrating digital systems into daily work to boost output',
      'Reassigning department duties without adopting digital tools',
      'Changing only team habits and informal interpersonal norms',
      'Relocating the corporate headquarters to another city area',
    ],
    explanation:
      'Technological Change focuses on integrating modern technologies and digital systems into daily operations to boost productivity.',
    hint: 'Look for digital systems and new technologies in daily work.',
    slideRef: 'Lecture 3 · Slide 11',
  },
  'mgt-l3-q13': {
    topic: 'Types of Change — Cultural',
    question:
      'Which organizational values does "Cultural Change" seek to embed according to Slide 11?',
    highlightPhrase: 'Cultural Change',
    options: [
      'Rigidity and strict adherence to routines',
      'Innovation, teamwork, continuous learning',
      'Isolated effort and minimal team dialogue',
      'Reducing training and freezing old habits',
    ],
    explanation:
      'Cultural Change embeds forward-looking organizational values—specifically innovation, teamwork, and continuous learning.',
    hint: 'Three positive, growth-oriented values listed in Slide 11.',
    slideRef: 'Lecture 3 · Slide 11',
  },
  'mgt-l3-q14': {
    topic: 'Environmental Interaction & Leading Change',
    question:
      'According to "Environmental Interaction" and the TVTC (2020) quote closing Lecture 3, what characterizes effective management and a successful organization?',
    highlightPhrase: 'Environmental Interaction',
    options: [
      'Settling for passive adaptation without influencing surroundings',
      'Isolating completely from society and the economy for stability',
      'Balancing response and leadership of change via innovation',
      'Postponing organizational change until rivals force reaction',
    ],
    explanation:
      'A successful organization goes beyond passive adaptation to positively shape its environment via innovation, initiative, and societal/economic contribution—balancing responding to change and leading it (TVTC, 2020).',
    hint: 'Combines both responding to change and leading change.',
    slideRef: 'Lecture 3 · Slide 12',
  },

  // Lecture 4 (14)
  'mgt-l4-q1': {
    topic: 'Concept of Planning',
    question: 'What is the position of "Planning" among managerial functions, and how does Lecture 4 define it?',
    highlightPhrase: 'first and most fundamental managerial function',
    options: [
      'The first function defining future goals and needed actions',
      'The final function after control solely to log past errors',
      'A formal paperwork routine unrelated to leading or control',
      'An accounting duty limited to writing annual fiscal reports',
    ],
    explanation:
      'Planning is the first and most fundamental managerial function on which all other functions are built; it involves defining future objectives and identifying the actions and resources needed to achieve them.',
    hint: 'Think of the foundational first step of the entire management process.',
    slideRef: 'Lecture 4 · Slide 4',
  },
  'mgt-l4-q2': {
    topic: 'Definitions of Planning',
    question:
      'How do Robbins & Coulter (2020) define planning compared with the TVTC (2020) definition in Lecture 4?',
    highlightPhrase: 'Robbins & Coulter (2020)',
    options: [
      'Defining goals, setting strategies, and integrating firm plans',
      'Supervising workers daily without setting goals or strategies',
      'Removing formal policies and relying solely on improvisation',
      'Separating planning activities from future company objectives',
    ],
    explanation:
      'Robbins & Coulter (2020) define planning as defining goals, establishing strategies, and developing plans to integrate organizational activities, while TVTC (2020) defines it as determining future objectives and identifying the policies, procedures, and programs required.',
    hint: 'Connect Robbins & Coulter with goals, strategies, and integrating organizational activities.',
    slideRef: 'Lecture 4 · Slide 4',
  },
  'mgt-l4-q3': {
    topic: 'Importance of Planning',
    question: 'Which statement accurately lists the five points of the "Importance of Planning" in Lecture 4?',
    highlightPhrase: 'Importance of Planning',
    options: [
      'Directing efforts, reducing risks, and aiding coordination',
      'Increasing uncertainty and weakening inter-team alignment',
      'Eliminating control and review once a draft plan is ready',
      'Spending company funds randomly without linking to targets',
    ],
    explanation:
      'Lecture 4 lists five benefits of planning: directing efforts toward common goals, reducing risks and uncertainty, providing a basis for control and evaluation, enhancing efficient resource utilization, and improving coordination among departments.',
    hint: 'Recall the five numbered points under Importance of Planning in Slide 4.',
    slideRef: 'Lecture 4 · Slide 4',
  },
  'mgt-l4-q4': {
    topic: 'Planning by Management Level',
    question:
      'Which type of planning is developed by "middle managers" to translate strategies into actionable programs?',
    highlightPhrase: 'middle managers',
    options: [
      'Strategic Planning level',
      'Tactical Planning level',
      'Operational Planning tier',
      'Informal ad-hoc planning',
    ],
    explanation:
      'By management level: Strategic Planning is long-term by top management; Tactical (Managerial) Planning is medium-term by middle managers translating strategies into actionable programs; Operational Planning is short-term for daily operations.',
    hint: 'It bridges top-level strategy and daily operational tasks.',
    slideRef: 'Lecture 4 · Slide 6',
  },
  'mgt-l4-q5': {
    topic: 'Operational Planning',
    question:
      'Operational Planning is short-term planning that focuses on daily activities and operations.',
    highlightPhrase: 'daily activities and operations',
    options: ['True', 'False'],
    explanation:
      'True. Operational Planning is short-term planning centered on daily activities and routine organizational operations.',
    hint: 'Link "operational" to day-to-day execution.',
    slideRef: 'Lecture 4 · Slide 6',
  },
  'mgt-l4-q6': {
    topic: 'Planning by Time Frame',
    question:
      'According to the "By Time Frame" classification in Lecture 4, what are the spans for Long-term, Medium-term, and Short-term planning respectively?',
    highlightPhrase: 'By Time Frame',
    options: [
      'Over 5 years, 1 to 5 years, and under 1 year',
      'One full year, 6 months, and 1 single week',
      'Over 20 years, 10 years, and 5 full years',
      'One fixed span lasting at least three years',
    ],
    explanation:
      'By time frame, planning is divided into Long-term (over 5 years), Medium-term (1–5 years), and Short-term (less than 1 year).',
    hint: 'The two boundary thresholds are 1 year and 5 years.',
    slideRef: 'Lecture 4 · Slide 6',
  },
  'mgt-l4-q7': {
    topic: 'Planning by Nature',
    question: 'How is planning classified "By Nature" in Lecture 4?',
    highlightPhrase: 'By Nature',
    options: [
      'Goal-oriented planning and project-based planning',
      'Internal department plans and external market plans',
      'Financial budget planning and legal compliance plans',
      'Programmed routine plans and non-programmed plans',
    ],
    explanation:
      'By nature, planning is categorized into (1) Goal-oriented planning and (2) Program or project-based planning.',
    hint: 'Two categories: goal-oriented and program/project-based.',
    slideRef: 'Lecture 4 · Slide 6',
  },
  'mgt-l4-q8': {
    topic: 'Steps of Effective Planning',
    question: 'What is the correct order of the six "Steps of Effective Planning" presented in Lecture 4?',
    highlightPhrase: 'Steps of Effective Planning',
    options: [
      'Set goals → Analyze environment → List options → Pick best → Make plan → Control',
      'Make plan → Set goals → List options → Analyze environment → Pick best → Control',
      'Control → Pick best → Set goals → Analyze environment → List options → Make plan',
      'Analyze environment → Make plan → Pick best → Set goals → Control → List options',
    ],
    explanation:
      'Effective planning follows six sequential steps: setting clear objectives, analysing the internal/external environment, identifying possible alternatives, selecting the best alternative via objective analysis, developing an implementation plan and timeline, and establishing monitoring and control mechanisms.',
    hint: 'Starts with setting clear objectives and ends with monitoring and control mechanisms.',
    slideRef: 'Lecture 4 · Slide 9',
  },
  'mgt-l4-q9': {
    topic: 'Concept of Decision-Making',
    question: 'Why is decision-making described as the "core of managerial work" in Lecture 4?',
    highlightPhrase: 'core of managerial work',
    options: [
      'It picks the best option, and every function depends on it',
      'It permanently replaces planning, organizing, and control',
      'It applies strictly to minor tasks inside lower management',
      'It means picking the first idea without weighing alternatives',
    ],
    explanation:
      'Decision-making selects the best alternative among available options to reach a specific goal; it is the core of managerial work because planning, organizing, and controlling all depend on sound decisions.',
    hint: 'Think of how every management function depends on sound decisions.',
    slideRef: 'Lecture 4 · Slide 11',
  },
  'mgt-l4-q10': {
    topic: 'Types of Decisions',
    question: 'What is the key difference between "Programmed Decisions" and "Non-Programmed Decisions"?',
    highlightPhrase: 'Programmed Decisions and Non-Programmed Decisions',
    options: [
      'Programmed ones are routine by rules; non-programmed are novel',
      'Programmed ones are complex; non-programmed follow routine rules',
      'Programmed ones fit top leaders; non-programmed use fixed rules',
      'Neither decision type relies on formal rules or expert judgment',
    ],
    explanation:
      'Programmed decisions handle routine, repetitive situations via established rules and procedures, whereas Non-Programmed decisions address novel, complex issues requiring judgment, experience, and creativity.',
    hint: 'Pair "programmed" with routine/rules and "non-programmed" with novel/complex/judgment.',
    slideRef: 'Lecture 4 · Slide 11',
  },
  'mgt-l4-q11': {
    topic: 'Decision-Making Stage 1 — Problem Identification',
    question:
      'What does Stage 1 ("Problem Identification") of managerial decision-making entail?',
    highlightPhrase: 'gap between the current situation and desired objectives',
    options: [
      'Recognizing the gap between current state and desired goals',
      'Assigning team tasks and duties to execute a chosen solution',
      'Comparing total costs, risks, and outcomes across all options',
      'Reviewing decision effects after rollout to make adjustments',
    ],
    explanation:
      'Stage 1 (Problem Identification) means recognizing the gap between the current situation and desired objectives—for example, low sales or poor employee performance.',
    hint: 'A managerial problem is always a gap between actual and desired performance.',
    slideRef: 'Lecture 4 · Slide 13',
  },
  'mgt-l4-q12': {
    topic: 'Evaluating & Selecting Alternatives',
    question:
      'On what basis are alternatives evaluated and the best alternative selected in the decision-making stages?',
    highlightPhrase: 'cost, risk, and expected outcomes',
    options: [
      'Assessed by cost and risk, picking max benefit at min cost',
      'Picked completely at random with no regard to risk or cost',
      'Choosing the costliest option regardless of expected gains',
      'Implementing action first before collecting any option data',
    ],
    explanation:
      'In Stage 4 each alternative is evaluated by cost, risk, and expected outcomes, and in Stage 5 the best alternative is chosen to deliver maximum benefit with minimum cost.',
    hint: 'Link evaluation to cost/risk/outcomes and selection to maximum benefit with minimum cost.',
    slideRef: 'Lecture 4 · Slide 13',
  },
  'mgt-l4-q13': {
    topic: 'Monitoring & Evaluating Results',
    question:
      'The managerial decision-making process ends as soon as the decision is implemented, without reviewing outcomes or making adjustments.',
    highlightPhrase: 'ends as soon as the decision is implemented',
    options: ['True', 'False'],
    explanation:
      'False. Stage 7 (Monitoring and Evaluating Results) reviews the outcomes after implementation to confirm goals are met and make adjustments if needed.',
    hint: 'Recall the final 7th stage following decision implementation.',
    slideRef: 'Lecture 4 · Slide 13',
  },
  'mgt-l4-q14': {
    topic: 'Relationship Between Planning & Decision-Making',
    question:
      'Which three dimensions explain the interrelated nature of Planning and Decision-Making in Lecture 4?',
    highlightPhrase: 'Every plan involves decisions, and every decision is based on a plan',
    options: [
      'Planning precedes decisions, includes them, and feedback corrects',
      'Decisions replace planning, remove feedback, and act independently',
      'Planning fits middle managers while decisions fit frontline staff',
      'Feedback occurs before goals exist and ignores execution outcomes',
    ],
    explanation:
      'Every plan involves decisions and every decision is based on a plan through three links: (1) planning comes before decision-making, (2) decision-making is part of planning, and (3) feedback and control trigger corrective decisions after implementation.',
    hint: 'Recall the three-row table in Slide 15.',
    slideRef: 'Lecture 4 · Slide 15',
  },

  // Midterm Exam Preparation Review (23 Official Questions)
  'mgt-rev-q1': {
    topic: 'Midterm Review — True / False',
    question: 'An effective manager focuses on achieving the goal even if many resources are used.',
    highlightPhrase: 'achieving the goal',
    options: ['True', 'False'],
    explanation:
      'True. Effectiveness focuses on achieving desired goals, whereas conserving resources and minimizing waste pertains to efficiency.',
    hint: 'Distinguish goal achievement (effectiveness) from resource conservation (efficiency).',
    slideRef: 'Midterm Review · Page 1 (Q1)',
  },
  'mgt-rev-q2': {
    topic: 'Midterm Review — True / False',
    question: 'Efficiency and effectiveness are contradictory in management.',
    highlightPhrase: 'contradictory',
    options: ['True', 'False'],
    explanation:
      'False. Efficiency and effectiveness are complementary concepts—successful managers combine both to meet goals while using resources wisely.',
    hint: 'Do efficiency and effectiveness oppose each other or complement each other?',
    slideRef: 'Midterm Review · Page 1 (Q2)',
  },
  'mgt-rev-q3': {
    topic: 'Midterm Review — True / False',
    question: 'The quantitative school relies on statistical methods in decision-making.',
    highlightPhrase: 'statistical methods',
    options: ['True', 'False'],
    explanation:
      'True. The quantitative school applies mathematical models, statistical techniques, and operations research to support objective managerial decisions.',
    hint: '"Quantitative" refers directly to numbers, data, and statistics.',
    slideRef: 'Midterm Review · Page 1 (Q3)',
  },
  'mgt-rev-q4': {
    topic: 'Midterm Review — True / False',
    question: 'Scientific management focuses more on relations than productivity.',
    highlightPhrase: 'more on relations than productivity',
    options: ['True', 'False'],
    explanation:
      'False. Scientific Management (Taylor) focused primarily on productivity, efficiency, and time-and-motion studies, whereas the Human Relations School prioritized workplace relationships.',
    hint: 'Contrast Taylor’s productivity focus with Mayo’s human relations focus.',
    slideRef: 'Midterm Review · Page 1 (Q4)',
  },
  'mgt-rev-q5': {
    topic: 'Midterm Review — True / False',
    question: 'Threats in SWOT analysis are internal weaknesses.',
    highlightPhrase: 'internal weaknesses',
    options: ['True', 'False'],
    explanation:
      'False. Threats are external environmental risks that could harm the organization, whereas Weaknesses are internal shortcomings.',
    hint: 'In SWOT, Strengths & Weaknesses are internal; Opportunities & Threats are external.',
    slideRef: 'Midterm Review · Page 1 (Q5)',
  },
  'mgt-rev-q6': {
    topic: 'Midterm Review — True / False',
    question: 'Effective management anticipates and adapts to change before it happens.',
    highlightPhrase: 'anticipates and adapts to change',
    options: ['True', 'False'],
    explanation:
      'True. Effective management takes a proactive stance—monitoring shifts, anticipating change early, and adapting before external pressure forces it.',
    hint: 'Proactivity and early adaptation are hallmarks of effective management.',
    slideRef: 'Midterm Review · Page 2 (Q6)',
  },
  'mgt-rev-q7': {
    topic: 'Midterm Review — True / False',
    question: 'Planning provides flexibility to deal with future changes.',
    highlightPhrase: 'flexibility to deal with future changes',
    options: ['True', 'False'],
    explanation:
      'True. Sound planning reduces uncertainty and prepares alternatives so organizations can respond flexibly to future changes.',
    hint: 'Preparing alternatives in advance increases adaptability.',
    slideRef: 'Midterm Review · Page 2 (Q7)',
  },
  'mgt-rev-q8': {
    topic: 'Midterm Review — True / False',
    question: 'A good decision depends only on the manager’s intuition, not on data.',
    highlightPhrase: 'only on the manager’s intuition',
    options: ['True', 'False'],
    explanation:
      'False. Sound managerial decision-making relies on gathering and analyzing internal and external data and objectively evaluating alternatives—not intuition alone.',
    hint: 'Recall Stage 2 of decision-making: Information Gathering.',
    slideRef: 'Midterm Review · Page 2 (Q8)',
  },
  'mgt-rev-q9': {
    topic: 'Midterm Review — Multiple Choice',
    question: 'Fayol focused on ______ while Taylor focused on ______:',
    highlightPhrase: 'Fayol ... Taylor',
    options: [
      'worker – organization',
      'organization – worker',
      'technology – leadership',
      'culture – relations',
    ],
    explanation:
      'Henri Fayol focused on the overall organization and top-down administrative process, whereas Frederick Taylor focused on the individual worker and shop-floor task efficiency.',
    hint: 'Fayol looked at the whole organization; Taylor started with the factory worker.',
    slideRef: 'Midterm Review · Page 2 (Q9)',
  },
  'mgt-rev-q10': {
    topic: 'Midterm Review — Multiple Choice',
    question: 'The human relations school contributed to:',
    highlightPhrase: 'human relations school',
    options: [
      'Increasing rigid workplace bureaucracy',
      'Focusing on motivation and human needs',
      'Ignoring social dynamics inside teams',
      'Reducing employee value across offices',
    ],
    explanation:
      'The Human Relations School highlighted employee motivation, human needs, recognition, and social dynamics in the workplace.',
    hint: 'Connect "human relations" to human needs and motivation.',
    slideRef: 'Midterm Review · Page 3 (Q10)',
  },
  'mgt-rev-q11': {
    topic: 'Midterm Review — Multiple Choice',
    question: 'When a university adopts a new digital system to improve performance, it represents:',
    highlightPhrase: 'new digital system',
    options: [
      'Cultural value change',
      'Technological change',
      'Structural role change',
      'Economic policy change',
    ],
    explanation:
      'Adopting a new digital system to enhance academic performance is a direct example of Technological Change.',
    hint: 'Integrating digital systems matches which type of organizational change?',
    slideRef: 'Midterm Review · Page 3 (Q11)',
  },
  'mgt-rev-q12': {
    topic: 'Midterm Review — Multiple Choice',
    question: 'When an organization interacts positively with society, it applies the concept of:',
    highlightPhrase: 'interacts positively with society',
    options: [
      'Environmental interaction',
      'Market rivalry competition',
      'Corporate risk management',
      'Organizational isolation',
    ],
    explanation:
      'Actively engaging with and positively shaping society reflects the concept of Environmental Interaction.',
    hint: 'Recall the closing concept of Lecture 3 on positively influencing the surrounding environment.',
    slideRef: 'Midterm Review · Page 3 (Q12)',
  },
  'mgt-rev-q13': {
    topic: 'Midterm Review — Multiple Choice',
    question: 'Which step follows "developing alternatives" in the decision-making process?',
    highlightPhrase: 'follows "developing alternatives"',
    options: [
      'Implementing the decision',
      'Evaluating alternatives',
      'Gathering relevant data',
      'Reviewing final feedback',
    ],
    explanation:
      'In the seven-stage decision-making process, Stage 4 (Evaluating alternatives) comes immediately after Stage 3 (Developing alternatives).',
    hint: 'Once feasible options are listed, what must happen before choosing the best one?',
    slideRef: 'Midterm Review · Page 3 (Q13)',
  },
  'mgt-rev-q14': {
    topic: 'Midterm Review — Multiple Choice',
    question:
      'The manager studies work steps carefully to increase productivity and reduce waste. Which theory does this belong to?',
    highlightPhrase: 'studies work steps carefully to increase productivity',
    options: [
      'Scientific Management',
      'Human Relations School',
      'Behavioral Management',
      'Bureaucratic Management',
    ],
    explanation:
      'Carefully studying work steps (time-and-motion analysis) to raise productivity and eliminate waste is the hallmark of Taylor’s Scientific Management.',
    hint: 'Think of Frederick Taylor’s time and motion studies.',
    slideRef: 'Midterm Review · Page 4 (Q14)',
  },
  'mgt-rev-q15': {
    topic: 'Midterm Review — Multiple Choice',
    question:
      'The manager relies on formal rules and regulations to distribute authority and responsibility. Which school does this represent?',
    highlightPhrase: 'formal rules and regulations',
    options: [
      'Bureaucratic (Weber)',
      'Classical Management',
      'Human Relations Model',
      'Quantitative Approach',
    ],
    explanation:
      'Relying on formal written rules, regulations, and structured authority defines Max Weber’s Bureaucratic School.',
    hint: 'Formal rules and clear hierarchy point directly to Max Weber.',
    slideRef: 'Midterm Review · Page 4 (Q15)',
  },
  'mgt-rev-q16': {
    topic: 'Midterm Review — Multiple Choice',
    question:
      'If management sets a 10-year plan to expand the university, this is an example of:',
    highlightPhrase: '10-year plan',
    options: [
      'Operational planning',
      'Strategic planning',
      'Tactical planning',
      'Short-term planning',
    ],
    explanation:
      'A 10-year long-term expansion plan (over 5 years) setting overall institutional direction is a clear example of Strategic Planning.',
    hint: 'Long-term direction over 5 years corresponds to which planning level?',
    slideRef: 'Midterm Review · Page 4 (Q16)',
  },
  'mgt-rev-q17': {
    topic: 'Midterm Review — Multiple Choice',
    question:
      'The manager believes employees are naturally lazy and need strict supervision. Which theory explains this?',
    highlightPhrase: 'naturally lazy and need strict supervision',
    options: [
      'McGregor’s Theory X',
      'McGregor’s Theory Y',
      'Maslow’s Needs Model',
      'Reinforcement Theory',
    ],
    explanation:
      'Douglas McGregor’s Theory X assumes employees are inherently lazy, avoid responsibility, and require strict supervision and control.',
    hint: 'McGregor’s strict, control-oriented assumption.',
    slideRef: 'Midterm Review · Page 4–5 (Q17)',
  },
  'mgt-rev-q18': {
    topic: 'Midterm Review — Multiple Choice',
    question: 'Which represents integration between classical and modern management thought?',
    highlightPhrase: 'integration between classical and modern',
    options: [
      'Focusing solely on workers and task output',
      'Enforcing strict formal rules exclusively',
      'Combining efficiency with human relations',
      'Ignoring modern technology and digital tools',
    ],
    explanation:
      'Combining classical efficiency with modern human relations and motivation bridges traditional and contemporary management thought.',
    hint: 'Look for the option that blends productivity/efficiency with the human element.',
    slideRef: 'Midterm Review · Page 5 (Q18)',
  },
  'mgt-rev-q19': {
    topic: 'Midterm Review — Multiple Choice',
    question:
      'The manager trusts employees have self-motivation when given freedom and responsibility. Which theory supports this belief?',
    highlightPhrase: 'self-motivation when given freedom and responsibility',
    options: [
      'McGregor’s Theory Y',
      'McGregor’s Theory X',
      'Maslow’s Hierarchy',
      'Scientific Management',
    ],
    explanation:
      'Theory Y assumes workers possess self-motivation and creativity when granted trust, freedom, and responsibility.',
    hint: 'McGregor’s positive, empowering assumption.',
    slideRef: 'Midterm Review · Page 5 (Q19)',
  },
  'mgt-rev-q20': {
    topic: 'Midterm Review — Multiple Choice',
    question:
      'The manager adapts his style depending on the situation and team members. Which theory is applied?',
    highlightPhrase: 'depending on the situation',
    options: [
      'Contingency Theory',
      'Scientific Management',
      'Human Relations Model',
      'Open Systems Theory',
    ],
    explanation:
      'Contingency Theory teaches that no single management style fits all contexts; effective leaders adapt their approach to the situation and team.',
    hint: 'Adapting style to each situation defines which modern school?',
    slideRef: 'Midterm Review · Page 5 (Q20)',
  },
  'mgt-rev-q21': {
    topic: 'Midterm Review — Multiple Choice',
    question:
      'Management observes that removing negative factors does not motivate employees unless motivators are present. Which theory explains this?',
    highlightPhrase: 'removing negative factors does not motivate ... unless motivators are present',
    options: [
      'Herzberg’s Two-Factor Theory',
      'Maslow’s Hierarchy of Needs',
      'McGregor’s Theory X and Y',
      'Human Relations Management',
    ],
    explanation:
      'Herzberg’s Two-Factor Theory distinguishes Hygiene Factors (removing them prevents dissatisfaction) from true Motivators (achievement, recognition, growth) that actively drive motivation.',
    hint: 'The theory separating hygiene factors from true motivators.',
    slideRef: 'Midterm Review · Page 5–6 (Q21)',
  },
  'mgt-rev-q22': {
    topic: 'Midterm Review — Multiple Choice',
    question: 'When a manager uses the fewest possible resources to achieve a goal, he demonstrates:',
    highlightPhrase: 'fewest possible resources',
    options: [
      'Effectiveness',
      'Efficiency',
      'Leadership',
      'Controlling',
    ],
    explanation:
      'Achieving a goal with minimal resources and minimal waste directly demonstrates Efficiency.',
    hint: 'Doing things right with the least resource waste = Efficiency.',
    slideRef: 'Midterm Review · Page 6 (Q22)',
  },
  'mgt-rev-q23': {
    topic: 'Midterm Review — Multiple Choice',
    question: 'Which statement best describes modern management?',
    highlightPhrase: 'best describes modern management',
    options: [
      'Isolated individual work relying strictly on personal experience',
      'A continuous cycle of planning, organizing, leading, and control',
      'A narrow supervisory activity restricted solely to lower levels',
      'A purely technical duty focused only on operating shop machines',
    ],
    explanation:
      'Modern management is a continuous, integrated process of planning, organizing, leading, and controlling across all organizational levels.',
    hint: 'Choose the statement covering continuity and all four core functions.',
    slideRef: 'Midterm Review · Page 6 (Q23)',
  },
};
