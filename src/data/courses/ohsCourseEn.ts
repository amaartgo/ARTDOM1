export interface LectureTranslation {
  shortLabel: string;
  title: string;
  summary: string;
  keyTopics: string[];
}

export interface QuestionTranslation {
  topic: string;
  question: string;
  highlightPhrase?: string;
  options: string[];
  explanation: string;
  hint: string;
  slideRef: string;
}

export const OHS_COURSE_META_EN = {
  title: 'Occupational Health and Safety',
  institution: 'Stardom University',
  instructor: 'Dr. Hend Nabil',
  description:
    'A comprehensive course covering modern OHS principles, ILO-OSH 2001 guidelines, global regulations and standards, and safety reporting and documentation.',
  sourceNotice: 'Interactive slide-referenced questions covering all four course lectures.',
};

export const OHS_LECTURES_EN: Record<number, LectureTranslation> = {
  1: {
    shortLabel: 'Lecture 1',
    title: 'Foundations of Occupational Health & Safety, HRM & Strategic Objectives',
    summary:
      'Four elements of production, traditional vs. modern concepts, occupational hygiene vs. medicine, hazard categories, safety committee, new-hire onboarding, historical milestones, WHO data, and the AREC cycle.',
    keyTopics: ['Four Elements of Production', 'Hygiene & Medicine', 'Safety Committee', 'AREC Cycle'],
  },
  2: {
    shortLabel: 'Lecture 2',
    title: 'ILO-OSH 2001 Guidelines & Occupational Safety Management',
    summary:
      'Financial ROI of prevention vs. incidents, core OHS terminology, competent persons, SMS pillars, AI & IoT trends, ILO-OSH 5-step cycle, tripartite partnerships, and behavior modification.',
    keyTopics: ['Prevention ROI', 'Proactive vs. Reactive', 'ILO-OSH 5-Step Cycle', 'Behavior Modification (80%)'],
  },
  3: {
    shortLabel: 'Lecture 3',
    title: 'Legislation, Standards & Rules Governing Occupational Health & Safety',
    summary:
      'ISO 45001 & ISO 14001, ILO participatory model, US OSHA (LOTO), UK HSE, NASP, OHSAS 18001, worker rights & responsibilities, and global safety signage.',
    keyTopics: ['ISO 45001 & 14001', 'OSHA & LOTO', 'HSE & OHSAS 18001', 'Safety Signage'],
  },
  4: {
    shortLabel: 'Lecture 4',
    title: 'Writing Safety & Security Reports and Operational Documentation',
    summary:
      'Documents vs. reports, inspection templates, four operational documents, MSDS, seven report types, three report elements, six writing steps, and strategic documentation pillars.',
    keyTopics: ['4 Operational Docs', 'MSDS Sheets', '7 Report Types', '6 Writing Steps'],
  },
};

/**
 * Complete English translations for all 56 slide-verified OHS questions (L1-Q01 to L4-Q14).
 * Option arrays strictly mirror the original index order of ohsCourse.ts so mid-question
 * Arabic <-> English switching preserves exact shuffled slots and user selections.
 */
export const OHS_QUESTIONS_EN: Record<string, QuestionTranslation> = {
  // =========================================================================
  // LECTURE 1
  // =========================================================================
  'L1-Q01': {
    topic: 'Four Elements of Production',
    question:
      'According to the comprehensive modern concept, OHS serves as a "protective shield" safeguarding the four elements of production, which are:',
    highlightPhrase: 'four elements of production',
    options: [
      'Humans, raw and finished materials, machinery and equipment, and the surrounding environment',
      'Humans, liquid capital, advertising, and administrative buildings',
      'Equipment, legal contracts, medical insurance, and warehouses only',
      'Internal workforce only, excluding the environment and equipment',
    ],
    explanation:
      'Slides 10–11 and 47–50 state that modern OHS protects four core elements: humans (inside and outside the facility), raw and produced materials, machinery and equipment, and the surrounding environment (water, air, and soil).',
    hint: 'The four elements combine human, material, mechanical, and environmental dimensions.',
    slideRef: 'Lecture 1 · Slide 11',
  },
  'L1-Q02': {
    topic: 'Traditional vs. Modern Concept',
    question:
      'How was the traditional (old) concept of occupational health and safety characterized compared to the modern concept?',
    highlightPhrase: 'traditional (old) concept',
    options: [
      'It was limited to reactive protection and paying financial compensation after injury without studying how to redesign the machine to prevent recurrence',
      'It relied on proactive scientific planning and risk assessment before launching production lines',
      'It covered environmental protection, smoke filtration, and wastewater treatment',
      'It integrated AI and 3D modeling before constructing factories',
    ],
    explanation:
      'Per Slide 51, the traditional view focused solely on reactive protection and financial compensation after an injury, without examining how to improve the machine itself to prevent future injuries.',
    hint: 'Recall the example of the injured machine operator under the traditional concept.',
    slideRef: 'Lecture 1 · Slide 51',
  },
  'L1-Q03': {
    topic: 'Two Branches of Occupational Health',
    question:
      'In the vertical chain (Work Activity → Exposure → Disease), what is the exact difference between Occupational Hygiene and Occupational Medicine?',
    highlightPhrase: 'Occupational Hygiene and Occupational Medicine',
    options: [
      'Occupational Hygiene addresses the exposure stage through preventive and engineering controls, while Occupational Medicine addresses the disease stage via diagnosis, treatment, and rehabilitation',
      'Occupational Hygiene handles the disease stage through surgery, while Occupational Medicine designs machines',
      'Both deal solely with post-retirement financial compensation',
      'Occupational Medicine prevents exposure before work begins and does not handle diagnosis or treatment',
    ],
    explanation:
      'Slides 14–16 clarify that Occupational Hygiene intervenes at the exposure stage with preventive, organizational, and engineering measures before illness occurs, whereas Occupational Medicine addresses the disease stage through diagnosis, treatment, and rehabilitation.',
    hint: 'Link "Hygiene" with preventive exposure control, and "Medicine" with disease and treatment.',
    slideRef: 'Lecture 1 · Slide 16',
  },
  'L1-Q04': {
    topic: 'Work-Related Injury',
    question:
      'When is an injury caused by an accident while commuting to or from work classified as a "work-related injury" under standard OHS definitions?',
    highlightPhrase: 'work-related injury',
    options: [
      'Provided there is no delay or deviation from the normal commuting route',
      'Only if the employee is driving a company-registered vehicle',
      'Only if the injury occurs inside the administrative building boundaries',
      'On any route, even if the employee detours for extended personal errands',
    ],
    explanation:
      'Slide 18 defines a work injury as an occupational disease or an accident occurring during or due to work, or while commuting to and from work, provided there is no delay or deviation from the normal route.',
    hint: 'The exact legal condition on the slide relates to staying on the normal route.',
    slideRef: 'Lecture 1 · Slide 18',
  },
  'L1-Q05': {
    topic: 'Workplace Hazard Categories',
    question:
      'Among the six workplace hazard categories, which group belongs under "Physical Hazards"?',
    highlightPhrase: 'Physical Hazards',
    options: [
      'Industrial noise, excessive heat, high humidity, radiation, poor lighting, and poor ventilation',
      'Acids, bases, and reactive chemical gases',
      'Cranes, gears, presses, and sharp machine edges',
      'Alteration of stored material properties due to improper storage',
    ],
    explanation:
      'Slides 19–21 classify workplace hazards into six types: Fire (fire triangle: fuel + heat + oxygen), Chemical (acids/bases/gases), Physical (noise, heat, humidity, radiation, poor lighting, poor ventilation), Mechanical, Electrical, and Poor Storage.',
    hint: 'Distinguish ambient environmental/physical factors from chemicals or mechanical equipment.',
    slideRef: 'Lecture 1 · Slide 20',
  },
  'L1-Q06': {
    topic: 'Occupational Deafness',
    question:
      'According to Lecture 1, irreversible "Occupational Deafness" occurs due to continuous exposure to noise above 85 decibels for:',
    highlightPhrase: 'Occupational Deafness',
    options: [
      '8 hours/day, 6 days/week, for more than 10 years',
      '4 hours/day, 5 days/week, for 1 year',
      '8 hours/day, 3 days/week, for 6 months',
      '10 hours/day for two consecutive weeks only',
    ],
    explanation:
      'Slide 22 defines occupational deafness as the gradual, irreversible loss of hearing efficiency caused by continuous exposure for 8 hours/day, 6 days/week, over more than 10 years to noise exceeding 85 dB.',
    hint: 'It is cumulative exposure spanning over a decade on a near-full weekly schedule.',
    slideRef: 'Lecture 1 · Slide 22',
  },
  'L1-Q07': {
    topic: 'Direct vs. Indirect Outcomes',
    question:
      'Which of the following is classified as an "Indirect Outcome" of operating an OHS system within an organization?',
    highlightPhrase: 'Indirect Outcome',
    options: [
      'Redirecting funds previously spent on repairing damaged machines toward buying new equipment and expanding operations',
      'Directly reducing work injuries and occupational diseases among workers',
      'Rarity of work-related accidents and disasters inside the facility',
      'Limiting OHS action to paying compensation after an incident',
    ],
    explanation:
      'Slide 24 distinguishes Direct Outcomes (reducing injuries/diseases and rarity of accidents/disasters) from Indirect Outcomes (retaining skilled labor, boosting productivity, higher savings, and redirecting repair funds to purchase new machinery).',
    hint: 'Direct outcomes lower injuries/incidents; indirect outcomes reflect financial savings and growth.',
    slideRef: 'Lecture 1 · Slide 24',
  },
  'L1-Q08': {
    topic: 'Occupational Safety Committee',
    question:
      'In the facility Safety Committee structure, who serves as "Member and Committee Secretary" and may request an emergency meeting upon a serious incident?',
    highlightPhrase: 'Member and Committee Secretary',
    options: [
      'The facility Occupational Safety Supervisor',
      'The facility physician',
      'The technical department representative',
      'The labor union or workers representative',
    ],
    explanation:
      'Slides 26–27 explain that the committee consists of 6 parties chaired by the facility manager, with the Occupational Safety Supervisor serving as member and secretary who can call emergency meetings upon any serious accident or urgent issue.',
    hint: 'The manager chairs the committee—who oversees daily safety reporting?',
    slideRef: 'Lecture 1 · Slides 26–27',
  },
  'L1-Q09': {
    topic: 'New Employee Onboarding Program',
    question:
      'The initial OHS training program for new employees includes having the employee sign an initial training acknowledgment form and storing those records securely.',
    highlightPhrase: 'sign an initial training acknowledgment form',
    options: ['True', 'False'],
    explanation:
      'True; Step 11 (Slide 30) requires the new hire to sign an acknowledgment form covering job role instructions, hazards, permitted and prohibited actions, with records archived in a secure location.',
    hint: 'Review Step 11 of the new-hire safety training program.',
    slideRef: 'Lecture 1 · Slide 30',
  },
  'L1-Q10': {
    topic: 'Historical Pioneers of Industrial Medicine',
    question:
      'Which pioneer earned the title "Father of Industrial Medicine" in the early 18th century by adding the question "What is your occupation?" to medical diagnosis?',
    highlightPhrase: 'Father of Industrial Medicine',
    options: [
      'Bernardino Ramazzini',
      'Hippocrates',
      'Paracelsus',
      'Georgius Agricola',
    ],
    explanation:
      'Slide 35 notes that Ramazzini founded industrial medicine by adding "What is your occupation?" to clinical diagnosis, whereas Hippocrates documented mercury poisoning (400 BC), Paracelsus described silicosis (1540), and Agricola wrote De Re Metallica (1556).',
    hint: 'His famous question connected patient symptoms to their trade, such as leather tanning or stone cutting.',
    slideRef: 'Lecture 1 · Slide 35',
  },
  'L1-Q11': {
    topic: 'Haldane Experiments & Early Warning',
    question:
      'What was the scientific contribution of John Scott Haldane’s 1890 experiments in occupational health history?',
    highlightPhrase: 'Haldane’s 1890 experiments',
    options: [
      'Establishing the dose-vs-time relationship in toxicology and using canaries in mines for early detection of carbon monoxide',
      'Inventing the first activated-charcoal lined respirator mask for toxic gases',
      'Dividing munitions factories into three 8-hour shifts',
      'Conducting field studies on lead poisoning in paint factories',
    ],
    explanation:
      'Slide 39 explains that Haldane established modern toxicology principles (dose vs. time) and introduced mine canaries as an early warning for odorless carbon monoxide (Stenhouse invented the charcoal mask in 1854; Alice Hamilton studied lead in 1910).',
    hint: 'His work is famously linked to a small bird highly sensitive to odorless mine gas.',
    slideRef: 'Lecture 1 · Slide 39',
  },
  'L1-Q12': {
    topic: 'Munition Workers Committee (1917)',
    question:
      'Which modern concepts were introduced by the Health of Munition Workers Committee during WWI (1917) to prevent fatigue and explosions?',
    highlightPhrase: 'Munition Workers Committee during WWI',
    options: [
      'Ergonomics, occupational psychology, and shift scheduling (three 8-hour shifts with scheduled rest breaks)',
      'The US OSHA Act and the UK Health and Safety at Work Act',
      'Mandating CO2 measurements in cotton mills to prevent factory asthma',
      '3D simulation software to model dust dispersion in cement plants',
    ],
    explanation:
      'Slide 41 highlights that the committee pioneered ergonomics, occupational psychology, and shift systems dividing the 24-hour day into three 8-hour shifts with defined rest breaks to prevent exhaustion and accidents.',
    hint: 'Think of how fatigue was solved in 24-hour wartime factories.',
    slideRef: 'Lecture 1 · Slide 41',
  },
  'L1-Q13': {
    topic: 'WHO Global OHS Statistics',
    question:
      'According to WHO reports cited in Lecture 1, what percentage of global lower back pain is attributed to workplace conditions, poor posture, and improper lifting?',
    highlightPhrase: 'global lower back pain',
    options: ['37%', '12%', '65%', '80%'],
    explanation:
      'Slides 45–46 cite WHO data: 2,000,000 annual deaths (~228/hour), 386,000 from airborne particles, 152,000 from carcinogens, and 37% of global lower back pain linked to work posture and improper lifting.',
    hint: 'Slightly under 40%, mentioned alongside adjustable ergonomic chairs.',
    slideRef: 'Lecture 1 · Slides 45–46',
  },
  'L1-Q14': {
    topic: 'AREC Hazard Management Cycle',
    question:
      'In the four-stage AREC occupational hazard management cycle, which stage quantitatively measures worker exposure and compares it against Occupational Exposure Limits (OEL)?',
    highlightPhrase: 'Occupational Exposure Limits (OEL)',
    options: [
      'Stage 3: Evaluation',
      'Stage 1: Anticipation',
      'Stage 2: Recognition',
      'Stage 4: Control',
    ],
    explanation:
      'Slides 60–63 outline AREC in order: (1) Anticipation before hazards emerge, (2) Recognition via field inspection, (3) Evaluation by sampling (e.g., an 8-hour lapel vapor monitor) and comparing to OEL limits, and (4) Control.',
    hint: 'It follows field Recognition and precedes applying Control measures.',
    slideRef: 'Lecture 1 · Slide 62',
  },

  // =========================================================================
  // LECTURE 2
  // =========================================================================
  'L2-Q01': {
    topic: 'Financial Impact: Prevention vs. Incident',
    question:
      'In Lecture 2’s financial case ($10,000 single-incident loss vs. $2,500 annual prevention cost), how was the $10,000 incident loss broken down?',
    highlightPhrase: '$10,000 incident loss broken down',
    options: [
      '$5,000 compensation & treatment + $3,000 damaged goods & 2-hour downtime + $2,000 HR turnover & replacement training ($7,500 net savings)',
      '$8,000 government fine + $2,000 electricity with no medical costs',
      '$6,000 building maintenance + $4,000 marketing ads',
      'All $10,000 spent on a single item: purchasing personal protective equipment',
    ],
    explanation:
      'Slide 9 details the $10,000 incident cost: $5,000 medical/compensation, $3,000 damaged goods and 2-hour production stop, and $2,000 HR hiring/training loss—yielding $7,500 net savings against $2,500 in prevention.',
    hint: 'Add medical care, downtime/damage, and HR replacement training to reach $10,000.',
    slideRef: 'Lecture 2 · Slide 9',
  },
  'L2-Q02': {
    topic: 'Proactive vs. Reactive Monitoring',
    question:
      'What is the administrative difference between "Proactive Monitoring" and "Reactive Monitoring" in the HR Manager model answer?',
    highlightPhrase: 'Proactive Monitoring" and "Reactive Monitoring',
    options: [
      'Proactive monitoring conducts preventive rounds to detect hazards before they happen, while reactive monitoring only logs incidents after they occur',
      'Reactive monitoring discovers hazards beforehand, while proactive monitoring waits for an injury',
      'Both simply mean writing an annual financial report at year-end',
      'Proactive monitoring applies solely to government inspectors and not to HR',
    ],
    explanation:
      'Slide 10 emphasizes that proactive monitoring (preventive walkthroughs via a competent person) detects hazards before occurrence and shields employers from penalties, unlike reactive monitoring which only records incidents afterward.',
    hint: '"Proactive" aligns with preventive rounds before an accident happens.',
    slideRef: 'Lecture 2 · Slide 10',
  },
  'L2-Q03': {
    topic: 'Public Safety vs. Health',
    question:
      'How does Lecture 2 distinguish between "Public Safety" and "Health" in the workplace?',
    highlightPhrase: 'Public Safety" and "Health',
    options: [
      'Public Safety protects against immediate physical harm (fractures, cuts, burns, suffocation), while Health protects against physical and psychological illnesses',
      'Public Safety addresses mental illness only, while Health protects buildings from fire',
      'Public Safety applies only to visitors, while Health applies only to executives',
      'There is no difference; both cover fractures and burns exclusively',
    ],
    explanation:
      'Slide 11 defines Public Safety as protecting human resources from immediate harm (fractures, cuts, burns, suffocation), while Slide 12 defines Health as protection from physical and psychological illnesses caused by work climate or job nature.',
    hint: 'Contrast immediate visible injuries with ongoing physical and psychological illnesses.',
    slideRef: 'Lecture 2 · Slides 11–12',
  },
  'L2-Q04': {
    topic: 'Corporate Well-being & ESG',
    question:
      'Modern OHS management is restricted strictly to physical hazards, excludes psychological safety or burnout, and places criminal liability solely on technicians.',
    highlightPhrase: 'restricted strictly to physical hazards',
    options: ['True', 'False'],
    explanation:
      'False; Slides 17–18 establish that modern OHS is administrative and psychological (Corporate Well-being), covering stress, burnout, and ESG evaluation, while labor laws place legal and criminal accountability on senior management and HR—not technicians.',
    hint: 'Recall HR’s strategic role in psychological well-being and legal accountability.',
    slideRef: 'Lecture 2 · Slides 17–18',
  },
  'L2-Q05': {
    topic: 'Competent Institution vs. Competent Person',
    question:
      'What formula defines a "Competent Person", and what is HR’s practical responsibility toward them?',
    highlightPhrase: 'Competent Person',
    options: [
      'Combines (Certification + Experience + Skill), and HR’s role is "Recruitment & Verification" of credentials and license renewals',
      'A theoretical certificate without experience suffices, and HR performs technical engineering inspections itself',
      'It refers to the government authority such as the Ministry of Labor setting national policy',
      'Any external elevator contractor regardless of licensing status',
    ],
    explanation:
      'Slide 21 specifies that a Competent Person combines Certification + Experience + Skill, and HR’s role is Recruitment & Verification (checking credentials, renewing authorizations, shielding management), while Slide 20 defines the Competent Institution as a government body like the Ministry of Labor.',
    hint: 'Remember the three elements in parentheses and the phrase "Recruitment & Verification".',
    slideRef: 'Lecture 2 · Slide 21',
  },
  'L2-Q06': {
    topic: 'Hazard, Risk & Risk Assessment',
    question:
      'How does Lecture 2 distinguish between "Hazard", "Risk", and "Risk Assessment"?',
    highlightPhrase: 'Hazard", "Risk", and "Risk Assessment',
    options: [
      'A Hazard is a source like exposed electrical wires; Risk is the probability of harm; Risk Assessment combines probability with injury severity',
      'Hazard and Risk are synonyms, and Risk Assessment only calculates daily working hours',
      'Risk is the exposed wire itself, and Hazard is the annual insurance premium',
      'Risk Assessment is conducted only after an accident occurs and compensation is paid',
    ],
    explanation:
      'Slides 23, 24, and 27 define Hazard as a condition/act that may cause loss (e.g., exposed wires), Risk as the likelihood of harm (e.g., slipping on an oily floor), and Risk Assessment as evaluating both probability and severity of injury.',
    hint: 'Connect Hazard to the source, Risk to likelihood, and Assessment to likelihood × severity.',
    slideRef: 'Lecture 2 · Slides 23 & 27',
  },
  'L2-Q07': {
    topic: 'Core Characteristics of OHS',
    question:
      'Which of the following is one of the core characteristics of Occupational Health and Safety stated in Lecture 2?',
    highlightPhrase: 'core characteristics of Occupational Health and Safety',
    options: [
      'It is the responsibility of all employees regardless of rank, requiring coordinated administrative activities to protect both mental and physical capabilities',
      'It is solely the safety supervisor’s responsibility and does not apply to senior management',
      'It protects physical/muscular strength only and ignores mental capabilities',
      'It is executed individually without coordinated administrative policies',
    ],
    explanation:
      'Slide 32 states three core characteristics: OHS is the responsibility of all employees at every level, requires coordinated administrative collaboration, and protects humans against threats to both mental and physical (muscular) capabilities.',
    hint: 'Responsibility includes everyone and protects both mental and physical capabilities.',
    slideRef: 'Lecture 2 · Slide 32',
  },
  'L2-Q08': {
    topic: 'Five Pillars of a Safety Management System (SMS)',
    question:
      'Among the five components of an effective Safety Management System (SMS), which element is described as the "cornerstone" of OHS management?',
    highlightPhrase: 'cornerstone',
    options: [
      'Periodic risk assessment to identify mechanical, electrical, chemical, and environmental sources',
      'Purchasing complex industrial systems without assessing the facility’s nature',
      'Eliminating emergency plans and relying solely on theoretical training',
      'Converting all inspection activities exclusively into paper logs',
    ],
    explanation:
      'Slide 35 identifies "Periodic Risk Assessment" as the cornerstone of OHS management, integrated with emergency response plans, continuous training, monitoring systems (ISO 45001), and accident prevention.',
    hint: 'It is the first item in the five-component SMS list.',
    slideRef: 'Lecture 2 · Slide 35',
  },
  'L2-Q09': {
    topic: 'Modern Trends: AI vs. IoT',
    question:
      'How does Lecture 2 differentiate the role of Artificial Intelligence (AI) from the Internet of Things (IoT) in modern safety management?',
    highlightPhrase: 'Artificial Intelligence (AI) from the Internet of Things (IoT)',
    options: [
      'AI analyzes workplace data to detect risk indicators proactively, while IoT provides smart sensors monitoring gas, heat, and pressure in real time linked to instant alarms',
      'IoT is used solely to print paper regulations, while AI replaces employment contracts',
      'Both are classified as challenges of weak safety awareness and staff shortages',
      'AI monitors field pressure and temperature without performing data analysis',
    ],
    explanation:
      'Slide 37 details three modern trends: Digital Transformation (replacing paper), AI (analyzing workplace data to predict risk indicators before accidents), and IoT (real-time smart sensors for gas, heat, and pressure tied to immediate alerts).',
    hint: 'Link AI with data analysis/prediction, and IoT with real-time smart sensors.',
    slideRef: 'Lecture 2 · Slide 37',
  },
  'L2-Q10': {
    topic: 'Tailoring to Nature & Scale',
    question:
      'In the school "Tailoring by Nature & Scale" case study, HR allocated $12,000 for a tailored system instead of a $40,000 industrial factory system. What was the outcome?',
    highlightPhrase: 'Tailoring by Nature & Scale',
    options: [
      'Saved $28,000 from the budget while achieving 100% protection for the school’s actual risks',
      'Saved only $12,000 while leaving 50% of hazards uncovered',
      'Lost $28,000 due to a three-day school closure',
      'Increased total annual cost to $52,000',
    ],
    explanation:
      'Slide 41 compares a $40,000 industrial system against a $12,000 tailored school/training-center system (fire alarms, lab/yard safety, first aid, staff training), saving $28,000 with 100% relevant risk coverage.',
    hint: 'Subtract the tailored school budget from the complex industrial system cost.',
    slideRef: 'Lecture 2 · Slide 41',
  },
  'L2-Q11': {
    topic: 'ILO-OSH 2001 Five-Element Cycle',
    question:
      'What is the correct sequence of the five core elements in the ILO-OSH 2001 continuous improvement cycle?',
    highlightPhrase: 'five core elements in the ILO-OSH 2001',
    options: [
      'Policy → Organizing → Planning & Implementation → Evaluation → Action for Improvement',
      'Planning & Implementation → Policy → Evaluation → Organizing → Action for Improvement',
      'Evaluation → Organizing → Policy → Action for Improvement → Planning',
      'Action for Improvement → Policy → Evaluation → Organizing → Implementation',
    ],
    explanation:
      'Slides 42–43 present the five sequential elements: Policy (with worker participation), Organizing (with documentation), Planning & Implementation, Evaluation, and Action for Improvement.',
    hint: 'The cycle begins with setting Policy and ends with Action for Improvement.',
    slideRef: 'Lecture 2 · Slides 42–43',
  },
  'L2-Q12': {
    topic: 'Initial Review & Planning',
    question:
      'Under "Planning & Implementation" in ILO-OSH 2001, what must an organization start with before building an action plan specifying "by whom, and when"?',
    highlightPhrase: 'specifying "by whom, and when"',
    options: [
      'An Initial Review conducted by competent persons in consultation with workers to identify laws and anticipate hazards',
      'Issuing immediate fines to workers before assessing existing conditions',
      'Revoking workers’ right to access workplace and health monitoring records',
      'Waiting until a government inspector issues a citation',
    ],
    explanation:
      'Slides 46–47 explain that Planning & Implementation starts with an "Initial Review" carried out by competent persons in consultation with workers, followed by setting measurable objectives, plans (who & when), metrics, and resources.',
    hint: 'It is the baseline comprehensive examination before launching system plans.',
    slideRef: 'Lecture 2 · Slides 46–47',
  },
  'L2-Q13': {
    topic: 'Labor Inspection & Tripartite Partnerships',
    question:
      'Under international labor standards, who are the "Tripartite" social partners, and what is HR’s role regarding labor inspection?',
    highlightPhrase: 'Tripartite" social partners',
    options: [
      'Tripartite means (Unions + Employers + Government), and HR’s role is "Proactive Compliance" via regular internal audits',
      'Tripartite means (Suppliers + Customers + Banks), and HR’s role is postponing inspections',
      'Tripartite means (Manager + Accountant + Marketer), and HR eliminates advisory committees',
      'Tripartite includes only the government and workers without employers',
    ],
    explanation:
      'Slides 53 and 55 explain that HR’s inspection role is "Proactive Compliance" through periodic internal audits, while social partnerships manage tripartite relations (unions + employers + government) to avoid disputes and strikes.',
    hint: 'The three parties represent workers, employers, and the state together.',
    slideRef: 'Lecture 2 · Slides 53 & 55',
  },
  'L2-Q14': {
    topic: 'Behavior Modification & Safety Culture',
    question:
      'Human error accounts for over 80% of incidents. In the behavior modification case ($8,000 investment saving $22,000/year), what were the incident reduction rate and net financial savings?',
    highlightPhrase: 'behavior modification',
    options: [
      'Human-error incidents dropped by 85% with net financial savings of $14,000',
      'Human-error incidents dropped by 20% with net savings of $30,000',
      'Incidents dropped by 50% with net savings of $8,000',
      'Incident rates and costs remained unchanged',
    ],
    explanation:
      'Slides 56–57 show that human errors exceed 80% of accidents, and HR investing $8,000 in workshops and safety rewards cut human-error incidents by 85% and saved $22,000/year—yielding $14,000 net savings.',
    hint: 'Subtract the $8,000 program cost from the $22,000 annual savings.',
    slideRef: 'Lecture 2 · Slides 56–57',
  },

  // =========================================================================
  // LECTURE 3
  // =========================================================================
  'L3-Q01': {
    topic: 'Evolution of Legislation & Employee Handbook',
    question:
      'The earliest safety laws emerged during the Industrial Revolution (such as UK "Factory Acts"). What is the HR officer’s executive mission today?',
    highlightPhrase: 'Factory Acts',
    options: [
      'Translating legislation into clear behavioral rules inside the "Employee Handbook", updating it periodically, and documenting mandatory training',
      'Leaving employees to read government statutes themselves without updating the Employee Handbook',
      'Limiting legislative training strictly to executives and excluding staff',
      'Relying on verbal instructions without maintaining a compliance log',
    ],
    explanation:
      'Slides 9–11 note that safety law began with the UK Factory Acts, and HR’s operational task is translating laws into the Employee Handbook, updating it periodically, and documenting training (saving over $40,000 and $50,000/year in the lecture examples).',
    hint: 'Which internal HR document translates statutes into clear daily workplace rules?',
    slideRef: 'Lecture 3 · Slides 9–11',
  },
  'L3-Q02': {
    topic: 'ISO 45001 International Standard',
    question:
      'What are the key defining characteristics of the international OHS standard ISO 45001 presented in Lecture 3?',
    highlightPhrase: 'ISO 45001',
    options: [
      'A unified global system applicable to organizations of all sizes, boosting organizational resilience via proactive prevention and continuous improvement',
      'A local standard restricted solely to heavy industrial plants and inapplicable to small businesses',
      'A system focused exclusively on waste and environmental emissions without worker safety',
      'A reactive fine schedule applied only after major disasters occur',
    ],
    explanation:
      'Slide 13 explains that ISO 45001 reduces workplace accidents as a unified global standard for companies of any size, enhancing resilience, proactive hazard prevention, legal compliance, and loss reduction.',
    hint: 'Does ISO 45001 require a minimum company size to apply?',
    slideRef: 'Lecture 3 · Slide 13',
  },
  'L3-Q03': {
    topic: 'ISO 14001 Environmental Management Elements',
    question:
      'ISO 14001 governs Environmental Management Systems. What are its five core management elements shown in Lecture 3?',
    highlightPhrase: 'ISO 14001',
    options: [
      'Environmental Policy, Environmental Plan, Plan Implementation, Monitoring & Corrective Actions, and Management Review',
      'Recruitment, Compensation, Evacuation, Energy Lockout, and Onboarding',
      'Anticipation, Recognition, Evaluation, Control, and Proper Storage',
      'Introduction, Body, Conclusion, First Draft, and Legal Review',
    ],
    explanation:
      'Slide 14 lists the five core elements of ISO 14001: Environmental Policy, Environmental Plan, Plan Implementation, Monitoring & Corrective Actions, and Management Review.',
    hint: 'Start with Environmental Policy, then Plan, Implementation, Monitoring, and Management Review.',
    slideRef: 'Lecture 3 · Slide 14',
  },
  'L3-Q04': {
    topic: 'ILO Participatory Governance — University Case',
    question:
      'In Lecture 3’s university case study, arbitrary transfer of 15 staff caused $85,000/year in losses. How did the Joint Safety Committee resolve the crisis?',
    highlightPhrase: 'Joint Safety Committee',
    options: [
      'Implemented a "Part-time Allocation" model with an $8,000 investment, cutting stress by 80% and saving $77,000 net per year',
      'Terminated 15 additional employees to cut payroll',
      'Shut down the College of Education and Central Library completely',
      'Spent an extra $85,000 without involving employee representatives',
    ],
    explanation:
      'Slides 16–17 show that top-down transfers spiked sick leave and stress by 40% ($85,000 loss). Activating the Joint Safety Committee with Part-time Allocation and 3 temporary library staff ($8,000) slashed stress by 80% and saved $77,000 net annually.',
    hint: 'The committee used collaborative workload balancing instead of unilateral orders.',
    slideRef: 'Lecture 3 · Slides 16–17',
  },
  'L3-Q05': {
    topic: 'US OSHA & Compliance Log',
    question:
      'What is the official OSHA-linked compliance document managed by HR in Lecture 3?',
    highlightPhrase: 'official OSHA-linked compliance document',
    options: [
      'OSHA Compliance & Regulatory Inspection Log (covering regulations list, periodic inspections like LOTO, non-compliance tracking, and financial risks)',
      'Student classroom attendance log',
      'Chemical Material Safety Data Sheet issued solely by manufacturers',
      'Quarterly company sales and profit report',
    ],
    explanation:
      'Slide 21 names the formal document "OSHA Compliance & Regulatory Inspection Log", covering four essentials: regulatory checklist, periodic inspections such as LOTO, non-compliance tracking, and pre-inspection risk reports.',
    hint: 'The log combines regulatory compliance with tracking inspection fines and pre-inspection audits.',
    slideRef: 'Lecture 3 · Slide 21',
  },
  'L3-Q06': {
    topic: 'OSHA Lockout/Tagout (LOTO) ROI',
    question:
      'In the OSHA Lockout/Tagout (LOTO) case, a plant suffered a $140,000 fine plus $80,000 in medical/downtime costs. How much net annual savings resulted from investing $10,000 in LOTO to reach zero accidents?',
    highlightPhrase: 'Lockout/Tagout (LOTO)',
    options: ['$210,000/year', '$220,000/year', '$130,000/year', '$70,000/year'],
    explanation:
      'Slide 23 (and Slide 47 activity) shows total accidental startup losses of $220,000 ($140,000 fine + $80,000 medical/downtime). Spending $10,000 on training, locks, and safety tags eliminated accidents and saved $210,000 net annually.',
    hint: 'Sum the fine and medical/downtime losses, then subtract the $10,000 LOTO cost.',
    slideRef: 'Lecture 3 · Slide 23',
  },
  'L3-Q07': {
    topic: 'UK HSE Model',
    question:
      'What core principle underpins the UK Health and Safety Executive (HSE) model, and which record does HR keep as legal proof?',
    highlightPhrase: 'UK Health and Safety Executive (HSE)',
    options: [
      'Flexible, risk-assessment-based rules following "Reasonably Practicable" measures and proving "Due Diligence" via the Risk Assessment Record',
      'Rigid fixed penalty lists that do not require conducting risk assessments',
      'Transferring all staff administratively without consulting committees',
      'Removing job descriptions when relocating employees to new work sites',
    ],
    explanation:
      'Slides 25–27 explain that the UK HSE model relies on flexible legislation, risk assessment, proportionality ("Reasonably Practicable"), and HR preserving the Risk Assessment Record to prove "Due Diligence".',
    hint: 'The UK model emphasizes flexibility, proportional cost/effort vs. risk, and Due Diligence.',
    slideRef: 'Lecture 3 · Slides 25–27',
  },
  'L3-Q08': {
    topic: 'NASP Accreditation & High-Risk Sectors',
    question:
      'What distinguishes the National Association of Safety Professionals (NASP / internationally IASP) and its certifications in business management?',
    highlightPhrase: 'National Association of Safety Professionals (NASP',
    options: [
      'US-based, accredited by the UN and US Dept. of Veterans Affairs, offers Train-the-Trainer programs, and its standards are prerequisites for international tenders in oil, construction, and logistics',
      'A local European agency that bars companies from international tenders',
      'Produces safety signboards only without training or consulting programs',
      'Requires business managers to personally repair heavy machinery instead of understanding standards',
    ],
    explanation:
      'Slides 28–31 note that NASP (IASP internationally) is US-based, accredited by the UN and US Dept. of Veterans Affairs, delivers Train-the-Trainer courses, and high-risk sectors (oil, construction, logistics) require standardized safety certifications to bid on tenders.',
    hint: 'Recall NASP’s accreditations and why its credentials matter for international contracts.',
    slideRef: 'Lecture 3 · Slides 28 & 31',
  },
  'L3-Q09': {
    topic: 'Cost-Cutting Mindset vs. Safety ROI',
    question:
      'In the NASP "cost-cutting mindset" case, a school cut $5,000 for anti-slip flooring; a teacher slipped, costing $11,000 ($8,000 compensation + $3,000 substitute). What would the net savings have been with prevention?',
    highlightPhrase: 'cost-cutting mindset',
    options: ['$6,000 net', '$16,000 net', '$3,000 net', '$5,000 net'],
    explanation:
      'Slide 32 demonstrates that trying to cut $5,000 resulted in an $11,000 loss, whereas investing in anti-slip protection would have avoided the injury and saved $6,000 net ($11,000 − $5,000).',
    hint: 'Subtract the $5,000 anti-slip cost from the $11,000 incident loss.',
    slideRef: 'Lecture 3 · Slide 32',
  },
  'L3-Q10': {
    topic: 'OHSAS 18001 ("What" vs. "How")',
    question:
      'What is the operational rule of OHSAS 18001, and what is HR’s role regarding "Near-misses" and "KPIs"?',
    highlightPhrase: 'OHSAS 18001',
    options: [
      'It defines "What" must be controlled without dictating "How" to design it; HR maintains a Near-misses log and links safety to KPIs',
      'It imposes one rigid "How" template preventing adaptation between factories, universities, and hospitals',
      'It prohibits reporting Near-misses and separates safety from annual performance KPIs',
      'It applies exclusively to hospitals and not universities or factories',
    ],
    explanation:
      'Slides 34–37 explain that OHSAS 18001 specifies "What" without forcing "How" for full flexibility; HR owns the handbook, competency records, Near-misses log, and KPI integration (cutting university accidents by 75% and saving $375,000/year in the example).',
    hint: 'Distinguish defining the required objective ("What") from designing internal mechanics ("How").',
    slideRef: 'Lecture 3 · Slides 35–36',
  },
  'L3-Q11': {
    topic: 'Duties of OHS Officers',
    question:
      'Which of the following is among the duties of Occupational Health and Safety officers listed on Slide 38?',
    highlightPhrase: 'duties of Occupational Health and Safety officers',
    options: [
      'Delivering training in an understandable language, regular inspections, accident investigations, and maintaining accurate incident statistics',
      'Concealing workplace accident statistics from OSHA and withholding injury reports',
      'Leaving PPE selection completely up to workers without supervision',
      'Inspecting the workplace only once upon initial opening',
    ],
    explanation:
      'Slide 38 lists ten officer duties including providing hazard-free workplaces, OSHA compliance and injury reporting, understandable-language training, regular inspections, accident investigation, PPE oversight, and accurate statistics.',
    hint: 'Their duties center on prevention, clear training, inspection, investigation, and statistics.',
    slideRef: 'Lecture 3 · Slide 38',
  },
  'L3-Q12': {
    topic: 'Worker Rights vs. Responsibilities',
    question:
      'Which of the following belongs under "Worker Rights" rather than "Worker Responsibilities"?',
    highlightPhrase: 'Worker Rights',
    options: [
      'Having a safe workplace, submitting safety feedback, receiving hazard training, and participating in safety inspections',
      'Following safety instructions and guidelines without negligence',
      'Wearing personal protective equipment (PPE) for every required task',
      'Reporting hazard sources to the employer or supervisor to prevent accidents',
    ],
    explanation:
      'Slides 39–40 separate Worker Responsibilities (following instructions, exercising caution, wearing PPE, reporting hazards) from their four Rights (safe workplace, submitting feedback, receiving training, and participating in inspections).',
    hint: 'Rights are what the organization guarantees workers; responsibilities are daily worker duties.',
    slideRef: 'Lecture 3 · Slides 39–40',
  },
  'L3-Q13': {
    topic: 'Global Safety Color-Coding System',
    question:
      'In the global four-color safety sign system (Yellow, Red, Green, Blue), what do Blue and Yellow signify respectively?',
    highlightPhrase: 'Blue and Yellow',
    options: [
      'Blue denotes mandatory compliance (e.g., wearing PPE and restricted areas), while Yellow denotes warning of potential hazards (e.g., cranes and high voltage)',
      'Blue denotes emergency exits and assembly points, while Yellow denotes firefighting gear and no-smoking',
      'Blue warns of fire, while Yellow marks first aid exclusively',
      'Both are reserved solely for no-smoking and fire extinguisher locations',
    ],
    explanation:
      'Slide 45 summarizes the four colors: Yellow (Warning: cranes/high voltage), Red (Danger, prohibition & firefighting: no smoking/extinguishers), Green (Emergency & guidance: exits, assembly point, first aid), and Blue (Mandatory compliance: PPE & restricted zones).',
    hint: 'Red = danger/prohibition/fire, Green = safe exit/first aid, Blue = mandatory, Yellow = warning.',
    slideRef: 'Lecture 3 · Slide 45',
  },
  'L3-Q14': {
    topic: 'Visual Management & Evacuation Impact',
    question:
      'In the case study of a building housing 1,000 students and staff, installing safety signs and evacuation maps reduced evacuation time from 12 minutes to 3 minutes and prevented fines up to $15,000.',
    highlightPhrase: 'from 12 minutes to 3 minutes',
    options: ['True', 'False'],
    explanation:
      'True; Slides 41–43 emphasize Organizational Visual Management and safety signage inspection logs—clear signage cut drill evacuation time from 12 to 3 minutes and avoided $15,000 in penalties.',
    hint: 'Review the evacuation drill numbers in the campus building signage example.',
    slideRef: 'Lecture 3 · Slide 43',
  },

  // =========================================================================
  // LECTURE 4
  // =========================================================================
  'L4-Q01': {
    topic: 'Document vs. Report',
    question:
      'How does Lecture 4 distinguish between a "Document" and a "Report"?',
    highlightPhrase: 'Document" and a "Report',
    options: [
      'A Document is an electronic or written record of evidence, photos, tables, or presentations kept for reference, whereas a Report is a written scientific/technical document describing or analyzing an incident/problem with recommendations',
      'A Document is used only for verbal reports, while a Report consists strictly of photographs',
      'Unlike a Document, a Report never includes proposals or recommendations',
      'A Document cannot be electronic and is never kept as a reference',
    ],
    explanation:
      'Slide 8 defines a Document as an electronic or written record of evidence, images, tables, drawings, or presentations kept for reference, whereas a Report is a written scientific/technical document analyzing an emergency or problem with solutions and recommendations.',
    hint: 'Documents span multiple media formats; reports provide written analysis and recommendations.',
    slideRef: 'Lecture 4 · Slide 8',
  },
  'L4-Q02': {
    topic: 'Periodic Inspection Template Structure',
    question:
      'What are the five administrative components required in a comprehensive Periodic Safety Inspection Report template?',
    highlightPhrase: 'Periodic Safety Inspection Report template',
    options: [
      'Inspection details, emergency exits & alarm evaluation, PPE compliance measurement, risk level classification, and a time-bound corrective action plan',
      'Supplier names, employee salaries, vacation hours, and electricity bills only',
      'Exterior building photos, company logo, and customer reviews only',
      'Monthly sales summary and advertising budget only',
    ],
    explanation:
      'Slide 9 outlines the audit structure: inspection data, evaluating emergency exits and alarm systems, measuring worker PPE compliance, rating risk severity, and a corrective action plan with a completion schedule.',
    hint: 'It begins with inspection metadata and concludes with a scheduled corrective action plan.',
    slideRef: 'Lecture 4 · Slide 9',
  },
  'L4-Q03': {
    topic: 'Operational Layouts & Drawings',
    question:
      'Among HR’s four operational documents, which one serves as "visual maps" illustrating safe evacuation routes and hazard zones?',
    highlightPhrase: 'visual maps',
    options: [
      'Layouts & Drawings',
      'Bill of Materials (BOM)',
      'Environmental Impact Assessment (EIA)',
      'Feasibility Report',
    ],
    explanation:
      'Slides 11 and 13 explain that Layouts & Drawings serve as visual maps showing evacuation routes, hazard zones, and safety responsibilities (such as simplified floor maps posted in universities and hospitals).',
    hint: 'Look for the visual/engineering drawing among the four operational documents.',
    slideRef: 'Lecture 4 · Slides 11 & 13',
  },
  'L4-Q04': {
    topic: 'BOM vs. Technical Documentation (SOPs)',
    question:
      'What are the administrative roles of the Bill of Materials (BOM) and Technical Documentation (operating manuals & incident logs)?',
    highlightPhrase: 'Bill of Materials (BOM)',
    options: [
      'BOM is a financial planning tool for approving PPE budgets and comparing vendors, while Technical Documentation yields SOPs for training and incident Troubleshooting',
      'BOM is used for criminal investigations, and Technical Documentation is used strictly for tax filing',
      'Both are dedicated solely to drawing fire exit floor plans',
      'BOM replaces ISO 45001 certification in factories and hospitals',
    ],
    explanation:
      'Slides 12 and 14 specify that BOM defines quantities, costs, and vendor details (e.g., procuring 1,000 helmets and safety shoes at optimal quality and cost), while Technical Documentation provides SOPs for onboarding and rapid incident troubleshooting.',
    hint: 'Connect BOM with procurement/budgets, and Technical Documentation with SOPs/troubleshooting.',
    slideRef: 'Lecture 4 · Slides 12 & 14',
  },
  'L4-Q05': {
    topic: 'Material Safety Data Sheet (MSDS)',
    question:
      'Who prepares the Material Safety Data Sheet (MSDS), and how does HR use its "Physical Properties" and "Flammability" sections?',
    highlightPhrase: 'Material Safety Data Sheet (MSDS)',
    options: [
      'Prepared by the chemical’s manufacturer; Physical Properties guide storage/ventilation budgets, and Flammability determines the right fire extinguisher type (powder or foam)',
      'Prepared by new hires; used only to pick uniform colors',
      'Prepared by the sales team; omits fire and ventilation data',
      'Prepared by a labor court only after a poisoning incident occurs',
    ],
    explanation:
      'Slides 15–16 explain that the manufacturer authors the MSDS; HR uses Physical Properties for warehouse/ventilation budgets, Health Hazards for periodic medical checkups, and Flammability to select suitable fire extinguishers (powder or foam).',
    hint: 'The manufacturer knows the chemical’s exact properties and appropriate fire suppression agent.',
    slideRef: 'Lecture 4 · Slides 15–16',
  },
  'L4-Q06': {
    topic: 'Practical MSDS Sector Applications',
    question:
      'In Lecture 4’s practical MSDS examples, how do the "First Aid" section in university labs and the "Storage" section in large restaurants protect people?',
    highlightPhrase: 'university labs and the "Storage" section in large restaurants',
    options: [
      'In university labs it ensures proper action (giving water instead of inducing vomiting upon hazardous ingestion), and in restaurants it prevents storing sanitizers next to food to avoid food poisoning',
      'In university labs it always mandates immediate vomiting, and in restaurants it allows storing sanitizers with dry food',
      'In university labs it prices lab equipment, and in restaurants it designs menus',
      'MSDS applies only to steel plants and never to restaurants or university labs',
    ],
    explanation:
      'Slide 17 illustrates three sectors: heavy manufacturing (Health Hazards for acid-resistant goggles/gloves), major restaurants (Storage rules separating sanitizers from food), and university labs (First Aid giving water rather than inducing vomiting).',
    hint: 'Recall the correct first-aid step in university labs and preventing food contamination in restaurants.',
    slideRef: 'Lecture 4 · Slide 17',
  },
  'L4-Q07': {
    topic: 'Incident & Injury Reports',
    question:
      'Among the seven report types, which report is described as "HR’s most important legal document" for establishing liability and protecting the company in labor courts and insurance claims?',
    highlightPhrase: 'HR’s most important legal document',
    options: [
      'Incident & Injury Reports',
      'Progress & KPI Reports',
      'Technical Specification Reports',
      'Training Case Studies',
    ],
    explanation:
      'Slide 19 emphasizes that Incident & Injury Reports are HR’s most critical legal document, establishing whether fault stemmed from worker error or workplace conditions and protecting the organization in court and insurance disputes.',
    hint: 'It documents the incident and clarifies whether the root cause was human error or work conditions.',
    slideRef: 'Lecture 4 · Slide 19',
  },
  'L4-Q08': {
    topic: 'Applying All 7 Reports — Factory Gas Leak Crisis',
    question:
      'In the comprehensive "Factory Gas Leak Crisis" example, which report did HR use to secure budget approval from Finance, and which proved to regulators that the surrounding environment was uncontaminated?',
    highlightPhrase: 'Factory Gas Leak Crisis',
    options: [
      'Feasibility Report (ROI) for funding/budget, and Environmental Impact Assessment (EIA) to prove zero external pollution and protect brand reputation',
      'Progress Report (KPIs) for funding, and Case Study to prove clean outdoor air',
      'SOP manuals for funding, and Technical Specifications to prove environmental safety',
      'Only an Incident Report without needing any other reports',
    ],
    explanation:
      'Slide 25 maps all 7 reports in the gas leak crisis: (1) Incident for legal protection, (2) Specifications for updated PPE, (3) Feasibility (ROI) for funding, (4) SOPs for staff sign-off, (5) EIA proving no external pollution, (6) Progress KPIs showing a 40% drop in absence after 6 months, and (7) Case Study for onboarding.',
    hint: 'Link budget approval with Feasibility/ROI, and outdoor safety with Environmental Impact.',
    slideRef: 'Lecture 4 · Slide 25',
  },
  'L4-Q09': {
    topic: 'Three Elements of a Report',
    question:
      'Within the three elements of a report (Introduction, Body, Conclusion), where does HR place incident facts, witness statements, and Root Cause Analysis?',
    highlightPhrase: 'Root Cause Analysis',
    options: [
      'Body / Subject',
      'Introduction (which contains the executive summary only)',
      'Conclusion (reserved for recommendations and strategic decisions)',
      'The outer cover page only',
    ],
    explanation:
      'Slides 26–29 map the three report sections for HR: Introduction (executive summary), Body/Subject (incident facts, witness testimonies, Root Cause Analysis, and handbook/PPE compliance), and Conclusion (recommendations and strategic decisions).',
    hint: 'Facts, testimonies, and root-cause analysis form the core middle section.',
    slideRef: 'Lecture 4 · Slide 28',
  },
  'L4-Q10': {
    topic: 'Informational vs. Interpretive Reports',
    question:
      'In Step 2 of the six report-writing steps (Defining Strategic Purpose), what is the difference between Informational and Interpretive reports?',
    highlightPhrase: 'Informational and Interpretive reports',
    options: [
      'Informational reports state facts only (such as routine inspections), while Interpretive reports analyze data and provide recommendations to adjust policies or take corrective action',
      'Informational reports give financial advice only, while Interpretive reports list raw facts without analysis',
      'Both rely on memory weeks after an event without field notes',
      'Interpretive reports are written solely for new hires and Informational reports only for courts',
    ],
    explanation:
      'Slide 30 explains that Step 1 is real-time documentation without relying on memory, and Step 2 defines the goal: Informational (facts only) vs. Interpretive (analyzing data and recommending policy updates or corrective actions).',
    hint: '"Interpretive" adds analysis and actionable recommendations to modify policies.',
    slideRef: 'Lecture 4 · Slide 30',
  },
  'L4-Q11': {
    topic: 'Target Audience & Executive Summary',
    question:
      'According to Steps 3 and 4 of report writing, which section is "the most important section for senior management", and how should language differ for financial leaders vs. the company physician?',
    highlightPhrase: 'most important section for senior management',
    options: [
      'The Executive Summary is most important; financial leaders are addressed with numbers and costs without technical jargon, while the company physician receives precise medical details',
      'The Background is most important; financial leaders are addressed with complex chemical and medical formulas',
      'Conclusions are omitted for the CFO and only raw data is shared',
      'The same complex medical terminology is used for all audiences without adaptation',
    ],
    explanation:
      'Slides 31–32 emphasize tailoring tone to the reader (numbers and costs for financial leaders; exact medical details for the company doctor) and structuring the report around the Executive Summary (vital for executives), Background, Findings (objective facts), and Conclusions.',
    hint: 'Executives read the concise summary focused on numbers and decisions first.',
    slideRef: 'Lecture 4 · Slides 31–32',
  },
  'L4-Q12': {
    topic: 'First Draft vs. Legal Editing',
    question:
      'In Step 5 (First Draft), the writer focuses on capturing information and logical flow without worrying about linguistic polishing, then clearly separates facts from personal opinions in Step 6 (Legal Review & Editing).',
    highlightPhrase: 'without worrying about linguistic polishing',
    options: ['True', 'False'],
    explanation:
      'True; Slide 33 states that the First Draft focuses on getting facts down in logical sequence without getting bogged down in editing, while Step 6 ensures clear, concise, error-free language that sharply distinguishes "facts" from "personal opinions".',
    hint: 'Recall the separation between drafting flow and final legal proofreading.',
    slideRef: 'Lecture 4 · Slide 33',
  },
  'L4-Q13': {
    topic: 'Packaging Area Slip Case Study',
    question:
      'In the "Packaging Area Slip" case study (3 injuries costing $5,000 vs. a $2,000 anti-slip flooring recommendation), what evidence-backed facts appeared in the Findings section?',
    highlightPhrase: 'Findings section',
    options: [
      'CCTV cameras confirmed continuous water leakage from the cooling machine, and logs showed 40% of workers were not wearing approved safety shoes',
      'A week-long total power outage caused by improper storage',
      'A toxic gas leak that forced 1,000 students to evacuate in 3 minutes',
      'Zero water leakage with 100% worker compliance in wearing safety shoes',
    ],
    explanation:
      'Slides 35–36 detail the interpretive report to the CFO/CEO: 3 injuries ($5,000) vs. $2,000 anti-slip flooring (2-month ROI payback), with Findings proving via CCTV continuous cooling-machine water leaks and logs showing 40% lacked approved safety shoes.',
    hint: 'Recall the two concrete pieces of evidence in Findings: CCTV footage and safety-shoe compliance rate.',
    slideRef: 'Lecture 4 · Slides 35–36',
  },
  'L4-Q14': {
    topic: 'Four Strategic Pillars of Documentation',
    question:
      'What are the four strategic pillars illustrating the importance of administrative OHS documentation in corporate governance?',
    highlightPhrase: 'four strategic pillars',
    options: [
      'Legal Shield (Compliance), Decision Support & KPIs, Standardization (Operational Constitution), and Business Continuity & Knowledge Transfer (Onboarding)',
      'Increasing paperwork, slowing audits, relying on personal guesswork, and hiding metrics',
      'Commercial promotion, cutting training, eliminating rules, and relying on memory',
      'Keeping attendance sheets only without documenting incidents or policies',
    ],
    explanation:
      'Slide 37 concludes Lecture 4 with the four pillars of administrative documentation: (1) Legal Shield/Compliance, (2) Decision Support & KPI evaluation, (3) Standardization as an operational constitution, and (4) Business Continuity & Knowledge Transfer across leadership changes.',
    hint: 'They span legal protection, KPI-driven decisions, standardization, and business continuity.',
    slideRef: 'Lecture 4 · Slide 37',
  },
};
