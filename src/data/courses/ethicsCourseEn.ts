import type { LectureTranslation, QuestionTranslation } from './ohsCourseEn';

export const ETHICS_COURSE_META_EN = {
  title: 'Professional Ethics',
  institution: 'Stardom University',
  instructor: 'Dr. Anas Al-Sabri',
  description:
    'A comprehensive interactive course in Professional Ethics covering the concept and status of ethics, the concept and importance of a profession, conditions of a profession, and the core professional virtues of sincerity, truthfulness, trustworthiness, integrity, justice, good conduct, cooperation, initiative, competence, and excellence.',
  sourceNotice:
    'Interactive questions drawn from the main text of the seven attached units: Quranic verses, hadiths, their explanations, speakers, and definitions.',
};

export const ETHICS_LECTURES_EN: Record<number, LectureTranslation> = {
  1: {
    shortLabel: 'Unit 1',
    title: 'Concept and Status of Ethics',
    summary:
      'Linguistic and technical definitions of ethics (Khulq vs. Khalq and Khim), status of ethics in Islam, effects on individuals and society, and links to creed, worship, and Islamic systems.',
    keyTopics: [
      'Khulq vs. Khalq & Khim',
      'Al-Ghazali Definition',
      'Hadiths on Good Character',
      'Ethics, Creed & Worship',
    ],
  },
  2: {
    shortLabel: 'Unit 2',
    title: 'Concept and Importance of Profession',
    summary:
      'Linguistic and technical definitions of profession, its role in building society, Islam’s call to work and lawful earning, crafts of the prophets, and unemployment and its remedies.',
    keyTopics: [
      'Definition of Profession',
      'Earth Stewardship & Strength',
      'Work, Jihad & Prophets',
      'Unemployment Remedies',
    ],
  },
  3: {
    shortLabel: 'Unit 3',
    title: 'Conditions of a Profession',
    summary:
      'The five conditions of a profession in Islam: lawful nature, usefulness and avoiding three types of harm, valid contract and fulfillment, not leading to forbidden acts, and respecting workers.',
    keyTopics: [
      'Lawful & Useful Work',
      'Three Types of Harm',
      'Employment Contract',
      'Respecting the Worker',
    ],
  },
  4: {
    shortLabel: 'Unit 4',
    title: 'Virtues of Sincerity and Truthfulness',
    summary:
      'Definition of professional ethics, its importance for the four stakeholders, the eight core virtues, sincerity and acceptance conditions, workplace domains of sincerity, and truthfulness and its types.',
    keyTopics: [
      'Professional Ethics Defined',
      'Sincerity & Acceptance',
      'Workplace Sincerity',
      'Truthfulness Types & Levels',
    ],
  },
  5: {
    shortLabel: 'Unit 5',
    title: 'Virtues of Trustworthiness, Integrity, and Justice',
    summary:
      'Trustworthiness (Amanah), its Quranic facets and workplace manifestations; integrity (Afaf), its types, ruling on employee gifts, and enforcement means; justice and its four workplace dimensions.',
    keyTopics: [
      'Trustworthiness & Manifestations',
      'Integrity & Employee Gifts',
      'Enforcement of Integrity',
      'Four Dimensions of Justice',
    ],
  },
  6: {
    shortLabel: 'Unit 6',
    title: 'Virtues of Good Conduct, Cooperation, and Initiative',
    summary:
      'Good conduct and treating the four workplace groups, cooperation and its benefits in the workplace, initiative and its forms, and participatory decision-making.',
    keyTopics: [
      'Good Conduct & 4 Groups',
      'Workplace Cooperation',
      'Initiative & Its Status',
      'Participatory Decisions',
    ],
  },
  7: {
    shortLabel: 'Unit 7',
    title: 'Competence and Excellence (Itqan)',
    summary:
      'Definition and three elements of competence, strength and trustworthiness in leadership, how to achieve competence, definition and status of excellence (Itqan), and four causes of weak excellence.',
    keyTopics: [
      'Competence & 3 Elements',
      'Strength & Trustworthiness',
      'Excellence (Itqan) Defined',
      'Causes of Weak Excellence',
    ],
  },
};

export const ETHICS_QUESTIONS_EN: Record<string, QuestionTranslation> = {
  // Unit 1
  'pe-u1-q1': {
    topic: 'Linguistic Definition of Ethics',
    question:
      'What is the correct linguistic definition of "Ethics" (Akhlaq), and how does Khulq differ from Khalq as stated in Unit 1?',
    highlightPhrase: 'linguistic definition of "Ethics"',
    options: [
      'Plural of Khulq (disposition); Khalq is forms seen by sight, Khulq is traits by insight',
      'Plural of Khalq (appearance); Khulq and Khalq are exact synonyms with no real difference',
      'Plural of Khim (forced habits); Khalq is perceived solely by insight rather than by sight',
      'Plural of Khulq (written administrative bylaws); Khalq refers strictly to inner traits',
    ],
    explanation:
      'Linguistically, Akhlaq is the plural of Khulq (disposition and character). Khalq pertains to outward shapes and forms perceived by sight, while Khulq pertains to inner strengths and dispositions perceived by insight.',
    hint: 'Recall sight (Khalq) versus inner insight (Khulq).',
    slideRef: 'Unit 1 · p. 7',
  },
  'pe-u1-q2': {
    topic: 'Technical Definition of Character — Who Said It?',
    question:
      'Who defined character (Khulq) technically as: "A firmly rooted state in the soul from which actions proceed with ease and facility without needing deliberation or thought"?',
    highlightPhrase: 'firmly rooted state in the soul from which actions proceed with ease',
    options: ['Imam Al-Ghazali', 'Allamah Ibn Khaldun', 'Imam Al-Qurtubi', 'Imam Al-Mawardi'],
    explanation:
      'This renowned technical definition of Khulq was formulated by Imam Al-Ghazali, who then classified these dispositions into praiseworthy and blameworthy according to their nature.',
    hint: 'The scholar who described Khulq as a firmly rooted disposition yielding effortless actions.',
    slideRef: 'Unit 1 · p. 7',
  },
  'pe-u1-q3': {
    topic: 'Khulq vs. Khim — Who Said It?',
    question:
      'Who stated in his exegesis while distinguishing Khulq from Khim: "Thus Khulq is the cultivated/acquired character, and Khim is the innate/instinctive nature"?',
    highlightPhrase: 'Khulq is the cultivated/acquired character, and Khim is the innate/instinctive nature',
    options: ['Imam Al-Qurtubi', 'Imam Ibn Taymiyyah', 'Al-Raghib Al-Isfahani', 'Imam Ibn Al-Athir'],
    explanation:
      'Imam Al-Qurtubi explained that etiquette a person trains themselves upon is called Khulq (cultivated character), whereas etiquette one is naturally born with is Khim (instinctive nature).',
    hint: 'The exegete who contrasted cultivated character with instinctive nature.',
    slideRef: 'Unit 1 · p. 7',
  },
  'pe-u1-q4': {
    topic: 'Status of Ethics — Who Said It?',
    question:
      'Who said: "The entire religion is good character; whoever surpasses you in character has surpassed you in religion"?',
    highlightPhrase: 'The entire religion is good character',
    options: ['Imam Ibn Al-Qayyim', 'Al-Fudayl ibn Iyad', 'Abu Al-Aliyah Al-Riyahi', 'Imam Al-Munawi'],
    explanation:
      'This quote is by Ibn Al-Qayyim (may Allah have mercy on him), cited in Unit 1 to highlight how ethics permeate every dimension of Islam.',
    hint: 'Cited immediately after the hadith "I was sent only to perfect noble character."',
    slideRef: 'Unit 1 · p. 8',
  },
  'pe-u1-q5': {
    topic: 'Prophetic Hadiths — Choose the Meaning',
    question:
      'The Prophet (peace be upon him) said: "The most complete of the believers in faith are those with the best character." Which point of ethical importance does this hadith establish?',
    highlightPhrase: 'most complete of the believers in faith',
    options: [
      'Good character is among the greatest traits of faith and its ranks',
      'Good character attains the rank of one continuously fasting and praying',
      'Good character was personal advice given exclusively to Abu Dharr',
      'Good character affects strictly material output and market production',
    ],
    explanation:
      'Narrated by Abu Hurairah, this hadith proves that good character is one of the greatest qualities and highest degrees of faith.',
    hint: 'Link "most complete in faith" to the highest degrees of faith.',
    slideRef: 'Unit 1 · p. 8',
  },
  'pe-u1-q6': {
    topic: 'Prophetic Hadiths — Choose the Explanation',
    question:
      'The Prophet (peace be upon him) told Abdullah ibn Amr: "Four traits, if they are in you, do not grieve over what you miss of this world: keeping a trust, truthful speech, good character, and purity in sustenance." What principle does this illustrate?',
    highlightPhrase: 'do not grieve over what you miss of this world',
    options: [
      'Good character is better than this world and all that is in it',
      'Good character fosters affection strictly within the household',
      'Engaging in commerce is superior to agriculture and industry',
      'Good character removes any need for written legal contracts',
    ],
    explanation:
      'Unit 1 presents this hadith as evidence that good character is better than the world and everything in it.',
    hint: 'Focus on the phrase "do not grieve over what you miss of this world."',
    slideRef: 'Unit 1 · p. 9',
  },
  'pe-u1-q7': {
    topic: 'Prophetic Hadiths — Matching Evidence',
    question:
      'Which Prophetic hadith is cited as evidence that "good character is among the greatest acts of devotion and noblest blessings"?',
    highlightPhrase: 'greatest acts of devotion and noblest blessings',
    options: [
      '"Nothing is heavier on the believer’s scale on Resurrection Day than good character."',
      '"Indeed, the believer attains by good character the rank of one fasting and praying."',
      '"Righteousness is good character, and sin is what wavers within your own chest."',
      '"Indeed, the best among you and closest to me in seat are those best in character."',
    ],
    explanation:
      'The hadith of Abu Al-Darda regarding the weight of good character on the believer’s scale on the Day of Resurrection illustrates that it is among the greatest acts of devotion and blessings.',
    hint: 'Look for the hadith mentioning the believer’s scale on the Day of Resurrection.',
    slideRef: 'Unit 1 · p. 9',
  },
  'pe-u1-q8': {
    topic: 'Quranic Verses — Effects of Good Ethics',
    question:
      'Allah says: "And those who are patient, seeking the countenance of their Lord, establish prayer, spend from what We provided them secretly and publicly, and repel evil with good—those will have the ultimate home." Which effect of good ethics does this verse support?',
    highlightPhrase: 'seeking the countenance of their Lord',
    options: [
      'Earning the pleasure of Allah in both worlds',
      'Accomplishing job tasks and raising output',
      'Helping combat crimes and social deviations',
      'Reducing unproductive commercial rivalry',
    ],
    explanation:
      'This verse from Surah Al-Ra’d (22) supports the first effect of good ethics: earning Allah’s pleasure, followed by spreading affection, accomplishing work and boosting production, and combating crime.',
    hint: 'Notice the phrase "seeking the countenance of their Lord."',
    slideRef: 'Unit 1 · p. 10',
  },
  'pe-u1-q9': {
    topic: 'Ethics and Acts of Worship',
    question:
      'According to Unit 1 on the moral goals of the major acts of worship in Islam, which pairing is completely accurate?',
    highlightPhrase: 'moral goals of the major acts of worship',
    options: [
      'Prayer: self-restraint — Zakah: purifying greed — Fasting: curbing desires — Hajj: rising above luxury',
      'Prayer: rising above luxury — Zakah: curbing desires — Fasting: self-restraint — Hajj: purifying greed',
      'Prayer: raising output only — Zakah: banning monopoly — Fasting: keeping trusts — Hajj: fulfilling terms',
      'Prayer: removing resentment — Zakah: self-restraint — Fasting: rising above luxury — Hajj: avoiding lies',
    ],
    explanation:
      'Prayer builds self-restraint, Zakah purifies from resentment and greed while nurturing altruism, Fasting trains self-control over desires to attain taqwa, and Hajj trains rising above worldly adornments.',
    hint: 'Prayer = inner restraint; Zakah = purifying greed; Fasting = curbing desires; Hajj = transcending luxury.',
    slideRef: 'Unit 1 · pp. 13–14',
  },
  'pe-u1-q10': {
    topic: 'Ethics in Islamic Systems — Governance',
    question:
      'The Prophet (peace be upon him) said: "Those before you were destroyed because they enforced punishment on the weak and spared the noble; by Him in whose hand is my soul, if Fatimah had done that, I would have cut off her hand." In which domain and on what occasion was this cited?',
    highlightPhrase: 'if Fatimah had done that, I would have cut off her hand',
    options: [
      'In governance, when companions sought intercession for the Makhzumi thief',
      'In economics and trade, prohibiting hoarding and consuming wealth unjustly',
      'In family upbringing, calling to honor parents and shoulder full duties',
      'In acts of worship, linking fasting directly to abandoning false speech',
    ],
    explanation:
      'This hadith is cited under politics and governance to establish impartial justice in applying the law, spoken when intercession was attempted for the Makhzumi woman.',
    hint: 'It addresses equal enforcement of legal rulings in governance.',
    slideRef: 'Unit 1 · p. 15',
  },

  // Unit 2
  'pe-u2-q1': {
    topic: 'Definition of Profession',
    question:
      'What are the correct linguistic and technical definitions of "Profession" (Mihnah) in Unit 2?',
    highlightPhrase: 'linguistic and technical definitions of "Profession"',
    options: [
      'Linguistically: skill in service; technically: activity adopted for lawful earning',
      'Linguistically: equality/equivalence; technically: virtues practiced by employees',
      'Linguistically: mastery/quality; technically: integrated work by a skilled expert',
      'Linguistically: innate character; technically: isolating oneself from any earning',
    ],
    explanation:
      'Linguistically, Mihnah means proficiency in service and work; technically, it is an activity a person adopts as a means of lawful earning, requiring specific skills honed through training.',
    hint: 'Remember "proficiency in service and work" linguistically and "lawful earning" technically.',
    slideRef: 'Unit 2 · p. 19',
  },
  'pe-u2-q2': {
    topic: 'Quranic Exegesis — Who Explained It?',
    question:
      'Regarding Allah’s words: "It is He who made the earth tame for you—so walk among its slopes and eat of His provision," which exegete explained: "He subjected the earth to you so you may obtain all you need of planting, building, and farming; walking among its slopes means seeking provision and livelihood"?',
    highlightPhrase: 'walking among its slopes means seeking provision and livelihood',
    options: [
      'Sheikh Abdur-Rahman Al-Sa’di',
      'Imam Isma’il ibn Kathir',
      'Imam Muhammad Al-Qurtubi',
      'Imam Abdur-Rahman Al-Jawzi',
    ],
    explanation:
      'Sheikh Abdur-Rahman Al-Sa’di gave this explanation of Surah Al-Mulk (15), highlighting that subduing the earth enables planting, building, farming, and earning lawful provision.',
    hint: 'The same exegete quoted on Surah Al-Jumu’ah and Surah Al-Qasas.',
    slideRef: 'Unit 2 · pp. 19 & 22',
  },
  'pe-u2-q3': {
    topic: 'Importance of Profession — Who Said It?',
    question:
      'Who stated regarding the importance of human labor: "Human labor is indispensable in every earned and accumulated wealth; if it is labor itself such as crafts, that is clear, and if it is acquired from animals, plants, or minerals, human labor is still necessary—otherwise no benefit occurs"?',
    highlightPhrase: 'Human labor is indispensable in every earned and accumulated wealth',
    options: ['Allamah Ibn Khaldun', 'Imam Ibn Taymiyyah', 'Al-Raghib Al-Isfahani', 'Imam Al-Mawardi'],
    explanation:
      'Ibn Khaldun highlighted that human work is essential for all economic value, whether direct crafts or extracting benefit from natural resources.',
    hint: 'The renowned Muslim sociologist and historian.',
    slideRef: 'Unit 2 · pp. 19–20',
  },
  'pe-u2-q4': {
    topic: 'Quranic Verses — Choose the Meaning',
    question:
      'Allah says: "He has produced you from the earth and settled you in it (to cultivate and build it)." Which societal role of a profession does this verse establish?',
    highlightPhrase: 'settled you in it',
    options: [
      'Cultivating the earth and fulfilling human stewardship',
      'Preventing harms from unemployment and idleness',
      'Pairing lawful work with striving in Allah’s cause',
      'Distributing wealth and banning market monopolies',
    ],
    explanation:
      'This verse from Surah Hud (61) establishes the first societal role of professions: cultivating and developing the earth in fulfillment of stewardship.',
    hint: 'Connect "ista’marakum" with cultivating and developing the earth.',
    slideRef: 'Unit 2 · p. 20',
  },
  'pe-u2-q5': {
    topic: 'Crafts of the Prophets — Who Said It?',
    question:
      'Commenting on Allah’s words about Prophet Dawud: "And We taught him the fashioning of coats of armor to protect you from your violence," who said: "This verse is a foundation for adopting crafts and practical means—the view of people of intellect, not of ignorant fools who claim it was only for the weak"?',
    highlightPhrase: 'foundation for adopting crafts and practical means',
    options: ['Imam Al-Qurtubi', 'Imam Al-Ghazali', 'Imam Ibn Al-Qayyim', 'Imam Ibn Hajar'],
    explanation:
      'Imam Al-Qurtubi stated this, noting that Dawud made armor and palm-leaf baskets, Adam farmed, and Nuh was a carpenter, showing how crafts preserve dignity and ward off harm.',
    hint: 'The exegete who also explained the verse pairing lawful earning with jihad.',
    slideRef: 'Unit 2 · p. 23',
  },
  'pe-u2-q6': {
    topic: 'Quranic Verses — Choose the Explanation',
    question:
      'Allah says: "And others traveling throughout the land seeking of the bounty of Allah, and others fighting for the cause of Allah." What explanation did the text quote from Imam Al-Qurtubi?',
    highlightPhrase: 'seeking of the bounty of Allah',
    options: [
      'Lawful earning to support one’s family equals jihad as both are paired',
      'Traveling for livelihood applies strictly to merchants, not craftsmen',
      'Striving in Allah’s cause bars a Muslim from holding any profession',
      'The verse applies only to benevolent loans funding small enterprises',
    ],
    explanation:
      'Imam Al-Qurtubi noted that pairing those who seek lawful provision with those who strive in Allah’s cause proves the lofty status of earning lawful income for one’s family and benevolence.',
    hint: 'The verse pairs seeking Allah’s bounty with striving in Allah’s cause.',
    slideRef: 'Unit 2 · p. 24',
  },
  'pe-u2-q7': {
    topic: 'Prophetic Hadiths — Choose the Meaning',
    question:
      'The Prophet (peace be upon him) said: "If the Final Hour comes while one of you has a palm shoot in his hand, if he is able not to rise until he plants it, let him do so." Which form of prophetic encouragement toward work does this show?',
    highlightPhrase: 'has a palm shoot in his hand',
    options: [
      'Encouraging agriculture and persistent beneficial labor always',
      'Encouraging commerce and honoring the truthful, honest trader',
      'Reviving unclaimed barren land to gain lawful ownership of it',
      'Prohibiting hoarding essential goods and food in marketplaces',
    ],
    explanation:
      'Narrated by Anas, this hadith demonstrates the Prophet’s strong encouragement of agriculture and continuous productive effort.',
    hint: 'Planting a palm shoot directly refers to agriculture.',
    slideRef: 'Unit 2 · p. 25',
  },
  'pe-u2-q8': {
    topic: 'Prophetic Hadiths — Status of the Honest Merchant',
    question:
      'The Prophet (peace be upon him) said: "The truthful, trustworthy merchant is with the prophets, the truthful ones, and the martyrs." What condition does the text highlight for attaining this rank?',
    highlightPhrase: 'truthful, trustworthy merchant',
    options: [
      'Upholding trustworthiness and honesty in his trade',
      'Amassing the largest fortune by any available way',
      'Engaging strictly in global rather than local trade',
      'Abandoning agriculture and industry wholly for trade',
    ],
    explanation:
      'The Prophet elevated the merchant to the company of prophets, the truthful, and martyrs so long as he adheres to honesty and trustworthiness in his trade.',
    hint: 'Notice the two qualities in the hadith: truthful and trustworthy.',
    slideRef: 'Unit 2 · p. 25',
  },
  'pe-u2-q9': {
    topic: 'Hadith Explanation — Who Explained the Wisdom?',
    question:
      'In the hadith: "No one has ever eaten food better than that earned by the work of his own hand, and Prophet Dawud used to eat from the work of his hand," which scholar explained that Dawud was singled out because he did so not out of need (as he was a ruler) but to choose the best livelihood?',
    highlightPhrase: 'not out of need (as he was a ruler)',
    options: ['Imam Ibn Hajar', 'Imam Ibn Taymiyyah', 'Allamah Ibn Khaldun', 'Imam Al-Mawardi'],
    explanation:
      'Ibn Hajar explained that the hadith highlights the virtue of manual labor and that Prophet Dawud worked with his own hands despite being a ruler on earth solely to seek the noblest form of earning.',
    hint: 'The renowned hadith commentator who highlighted the virtue of earning by one’s own hand.',
    slideRef: 'Unit 2 · p. 26',
  },
  'pe-u2-q10': {
    topic: 'Definition & Remedies of Unemployment',
    question:
      'How is "Unemployment" defined in Unit 2, and which option lists remedies included among the six remedies in the text?',
    highlightPhrase: 'Unemployment',
    options: [
      'Jobless working-age people; treated by youth training, loans, and anti-monopoly',
      'Children and elderly unable to work; treated strictly by permanent cash payouts',
      'Craft workers exclusively; treated by halting expansion in university education',
      'Holding two jobs simultaneously; treated by cutting daily hours and adding leave',
    ],
    explanation:
      'Unemployment covers those without work who have reached working and productive age. Its six remedies are: qualifying youth for the job market, optimal use of resources, benevolent loans, fair distribution of wealth, preventing monopoly, and spreading the proper Islamic view of professions.',
    hint: 'Focus on people of working age who are jobless, plus practical economic and educational remedies.',
    slideRef: 'Unit 2 · pp. 26–28',
  },

  // Unit 3
  'pe-u3-q1': {
    topic: 'Five Conditions of a Profession',
    question:
      'Unit 3 outlines five core conditions for a profession in Islam. Which list accurately states all five?',
    highlightPhrase: 'five core conditions for a profession',
    options: [
      'Lawful, useful, fulfilled contract, no forbidden outcome, worker respect',
      'High-paying, governmental, unwritten terms, long hours, individual rivalry',
      'Truthful speech, sincere intent, voluntary teamwork, initiative, tech',
      'Farming crops, open commerce, manual industry, higher teaching, medicine',
    ],
    explanation:
      'The five conditions are: (1) lawful work, (2) useful work, (3) concluding and fulfilling the contract, (4) not leading to a forbidden matter, and (5) respecting and properly treating the worker.',
    hint: 'Lawful, useful, contract fulfillment, no forbidden outcome, and respecting the worker.',
    slideRef: 'Unit 3 · pp. 31–39',
  },
  'pe-u3-q2': {
    topic: 'First Condition — Who Stated the Principle?',
    question:
      'Who stated the principle regarding lawful dealings: "The default ruling in acts of worship is restriction—nothing is legislated except what Allah prescribed—while the default in customs and dealings is permissibility—nothing is forbidden except what He prohibited"?',
    highlightPhrase: 'default ruling in acts of worship is restriction... while the default in customs and dealings is permissibility',
    options: ['Imam Ibn Taymiyyah', 'Imam Al-Ghazali', 'Imam Ibn Al-Qayyim', 'Imam Al-Dhahabi'],
    explanation:
      'Sheikh Al-Islam Ibn Taymiyyah articulated this principle, showing that prohibited transactions are few compared to the vast sphere of lawful dealings.',
    hint: 'The well-known legal maxim contrasting acts of worship with everyday dealings.',
    slideRef: 'Unit 3 · p. 32',
  },
  'pe-u3-q3': {
    topic: 'Prophetic Hadiths — Choose the Condition',
    question:
      'The Prophet (peace be upon him) said: "This wealth is sweet; whoever takes it rightfully and puts it in its right place, what a great aid it is, and whoever takes it without right is like one who eats and is never satisfied." Under which condition is this hadith cited?',
    highlightPhrase: 'takes it rightfully and puts it in its right place',
    options: [
      'Condition 1: Work being lawful and earning pure provision',
      'Condition 3: Concluding the contract and setting duration',
      'Condition 4: Avoiding unlawful seclusion in the workplace',
      'Condition 5: Respecting workers and avoiding any mockery',
    ],
    explanation:
      'Narrated by Abu Sa’id Al-Khudri, this hadith supports the first condition (lawfulness of work), stressing that pure lawful income is the true foundation of livelihood.',
    hint: 'Taking wealth "rightfully" vs. "without right" relates directly to lawful earning.',
    slideRef: 'Unit 3 · p. 31',
  },
  'pe-u3-q4': {
    topic: 'Second Condition — Three Categories of Harm',
    question:
      'Harm that renders a job forbidden falls into three categories: spiritual/intellectual harm, moral harm, and physical/sensory harm. Which example is classified as "spiritual/intellectual harm" (Al-Darar Al-Ma’nawi)?',
    highlightPhrase: 'spiritual/intellectual harm',
    options: [
      'Harming creed and thought via media casting doubt on Islam or atheism',
      'Spreading indecency, explicit media firms, and pornographic websites',
      'Building tobacco or alcohol firms or making counterfeit harmful drugs',
      'Delaying monthly staff wages or assigning tasks outside contract terms',
    ],
    explanation:
      'Spiritual/intellectual harm targets creed and thought; moral harm corrupts societal morals (e.g., indecency); physical/sensory harm injures body and health (e.g., tobacco, alcohol, drugs, adulterated goods).',
    hint: 'Distinguish harm to creed/thought (Ma’nawi), societal morals (Akhlaqi), and body/health (Hissi).',
    slideRef: 'Unit 3 · p. 33',
  },
  'pe-u3-q5': {
    topic: 'Third Condition — Employment Contract Definition',
    question:
      'How is the "Employment Contract" defined in Condition 3 of Unit 3?',
    highlightPhrase: 'Employment Contract',
    options: [
      'An Ijarah agreement for defined work and known wage with consent, no Gharar',
      'A single rigid verbal formula allowing neither party to add lawful clauses',
      'A non-binding oral favor performed without specifying wages or work period',
      'An open agreement allowing Shariah violations as long as both sides consent',
    ],
    explanation:
      'An employment contract is a form of Ijarah: an agreement between two parties for defined work in return for a known wage, grounded in mutual consent and clarity to protect rights and duties.',
    hint: 'It belongs to Ijarah contracts and requires mutual consent and no Gharar (ambiguity).',
    slideRef: 'Unit 3 · p. 34',
  },
  'pe-u3-q6': {
    topic: 'Prophetic Hadiths — Contract Stipulations',
    question:
      'The Prophet (peace be upon him) said: "Whoever stipulates a condition not in the Book of Allah, it is invalid even if there are a hundred conditions." What does this mean for employment contracts?',
    highlightPhrase: 'condition not in the Book of Allah, it is invalid',
    options: [
      'Any clause opposing Quran and Sunnah is void however often repeated',
      'Islam imposes one rigid written template barring extra lawful clauses',
      'Commercial and job contracts never need formal writing or witnesses',
      'Workers may not stipulate an exact wage amount at contract signing',
    ],
    explanation:
      'Islam gives parties freedom to draft contract terms safeguarding their rights provided they do not violate Shariah (such as permitting the forbidden or involving usury); violating stipulations are void.',
    hint: 'Contractual terms are valid unless they contradict Shariah.',
    slideRef: 'Unit 3 · pp. 34–35',
  },
  'pe-u3-q7': {
    topic: 'Four Essential Elements of a Work Contract',
    question:
      'The text identifies four key elements an employment contract should include. Which option accurately lists all four?',
    highlightPhrase: 'four key elements an employment contract should include',
    options: [
      'Work type and scope, agreed duration, worker life/health safety, and wage',
      'Annual company profits, full client lists, vehicle type, and home address',
      'University degree and graduation year alone without duration, pay, or safety',
      'Job title only while leaving pay and duration to the employer’s later choice',
    ],
    explanation:
      'A sound work contract specifies: (a) type and volume of work to prevent Gharar, (b) agreed duration, (c) that the work does not endanger the worker’s life or health, and (d) the agreed wage.',
    hint: 'Nature/scope, duration, worker safety, and wage.',
    slideRef: 'Unit 3 · p. 36',
  },
  'pe-u3-q8': {
    topic: 'Hadith Qudsi — Speaker & Meaning',
    question:
      'Abu Hurairah narrated that the Prophet (peace be upon him) said: "Allah says: There are three whose adversary I will be on the Day of Resurrection: a man who swore by Me then betrayed, a man who sold a free person and consumed his price, and a man who hired a worker, received full work from him, and did not pay his wage." What type of text is this and what does it establish?',
    highlightPhrase: 'hired a worker, received full work from him, and did not pay his wage',
    options: [
      'Hadith Qudsi strictly forbidding withholding or delaying an earned wage',
      'Statement by Imam Al-Ghazali addressing real-estate lease records only',
      'Statement by Ibn Taymiyyah banning deferred trade and installment sales',
      'Prophetic hadith allowing employers to delay wages until full year-end',
    ],
    explanation:
      'This Hadith Qudsi emphasizes the grave sin of withholding or delaying a worker’s wage after he completes his agreed duties.',
    hint: 'Notice the opening: "Allah says: There are three whose adversary I will be..."',
    slideRef: 'Unit 3 · p. 37',
  },
  'pe-u3-q9': {
    topic: 'Fourth Condition — Not Leading to Forbidden Acts',
    question:
      'Under Condition 4 ("Work must not lead to a forbidden act"), which juristic rule and practical example are cited in the text?',
    highlightPhrase: 'Work must not lead to a forbidden act',
    options: [
      '"Means take ends’ ruling"; e.g., selling grapes for wine or arms to foes',
      '"The end justifies the means"; e.g., lying to close major business deals',
      '"Worship is unrestricted"; e.g., entering any profitable field regardless',
      '"No harm in finance"; e.g., trading goods and services without contracts',
    ],
    explanation:
      'Work that is lawful in itself becomes forbidden if it serves as a direct means to a forbidden end ("Means take the ruling of their ends"), such as selling grapes for wine-making or arms to aggressors.',
    hint: 'Lawful means become unlawful when they directly serve a forbidden end.',
    slideRef: 'Unit 3 · p. 37',
  },
  'pe-u3-q10': {
    topic: 'Fifth Condition — Respecting the Worker',
    question:
      'Anas ibn Malik said: "I served the Prophet (peace be upon him) for ten years, and he never once said ‘Uff’ to me, nor ‘Why did you do that?’ nor ‘Why did you not do that?’" What does this hadith establish in Condition 5?',
    highlightPhrase: 'never once said ‘Uff’ to me',
    options: [
      'Respecting workers, preserving dignity, kindness, and avoiding mockery',
      'Exempting workers from following lawful employer rules and procedures',
      'Relying on polite words alone without specifying a fair contract wage',
      'Preventing employers from guiding employees or checking daily quality',
    ],
    explanation:
      'Anas’s narration provides the prophetic model for Condition 5 (respecting workers and treating them properly), warning employers against ridicule, contempt, or spying.',
    hint: 'It reflects the Prophet’s exemplary dignity and kindness toward those who worked for him.',
    slideRef: 'Unit 3 · pp. 39–40',
  },

  // Unit 4
  'pe-u4-q1': {
    topic: 'Definition of Professional Ethics',
    question:
      'What is the established definition of "Professional Ethics" at the beginning of Unit 4?',
    highlightPhrase: 'Professional Ethics',
    options: [
      'Praiseworthy traits and virtuous behaviors employees uphold at work',
      'Financial payroll bylaws governing annual leave and promotions only',
      'A vocational activity adopted by a person to earn via lawful means',
      'Purely technical field knowledge and skills devoid of moral values',
    ],
    explanation:
      'Professional ethics refers to the praiseworthy traits and virtuous behaviors that employees are required to uphold when fulfilling their job responsibilities.',
    hint: 'Recall "praiseworthy traits and virtuous behaviors while performing job duties."',
    slideRef: 'Unit 4 · p. 45',
  },
  'pe-u4-q2': {
    topic: 'Importance of Professional Ethics for Four Stakeholders',
    question:
      'Studying professional ethics addresses four stakeholders: the Worker, the Employer, the Beneficiary, and Society. Which matching is accurate according to the text?',
    highlightPhrase: 'four stakeholders',
    options: [
      'Worker: mercy & care — Employer: moral staff — Beneficiary: mastery & advice — Society: teamwork & trust',
      'Worker: mastery only — Employer: mercy only — Beneficiary: cooperation only — Society: solo initiative',
      'Worker: automation — Employer: wage cuts — Beneficiary: product variety — Society: higher foreign imports',
      'Worker: teamwork — Employer: courtesy & advice — Beneficiary: mercy & care — Society: proactive staff',
    ],
    explanation:
      'The worker needs mercy, kindness, and care; the employer needs an honest, trustworthy, proactive worker of good character; the beneficiary needs excellence, sincere advice, and courtesy; and society needs cooperation, knowledge, and good reputation.',
    hint: 'Beneficiary = excellence & courtesy; Society = cooperation & reputation; Worker = mercy; Employer = employee of good character.',
    slideRef: 'Unit 4 · pp. 45–46',
  },
  'pe-u4-q3': {
    topic: 'Definition of Sincerity (Ikhlas)',
    question:
      'What are the linguistic and technical definitions of "Sincerity" (Ikhlas) in Unit 4?',
    highlightPhrase: 'definitions of "Sincerity" (Ikhlas)',
    options: [
      'Linguistically: purity from showing off; technically: singling out Allah in intent',
      'Linguistically: strength in speech; technically: words matching truth without error',
      'Linguistically: avoiding the base; technically: abstaining from sin and begging',
      'Linguistically: leveling things; technically: placing everything in its right spot',
    ],
    explanation:
      'Linguistically, Ikhlas denotes purity, clarity, and freedom from impurities and ostentation; technically, it is singling out Allah alone in intention when performing obedience.',
    hint: 'Purity and freedom from impurities linguistically; singling out Allah in intention technically.',
    slideRef: 'Unit 4 · pp. 47–48',
  },
  'pe-u4-q4': {
    topic: 'Quranic Exegesis — Two Conditions of Acceptance',
    question:
      'Who explained Allah’s words "to test which of you is best in deed" by saying: "The most sincere and the most correct; if a deed is sincere but not correct it is not accepted, and if it is correct but not sincere it is not accepted—sincere means for Allah alone, and correct means according to the Sunnah"?',
    highlightPhrase: 'The most sincere and the most correct',
    options: ['Al-Fudayl ibn Iyad', 'Abu Al-Aliyah Al-Riyahi', 'Imam Al-Munawi', 'Imam Ibn Al-Qayyim'],
    explanation:
      'Al-Fudayl ibn Iyad explained the two twin conditions for any deed to be accepted: sincerity (for Allah alone) and correctness (in accordance with the Sunnah).',
    hint: 'The devout scholar who defined "best in deed" as "most sincere and most correct."',
    slideRef: 'Unit 4 · p. 48',
  },
  'pe-u4-q5': {
    topic: 'Quranic Exegesis — Who Said It?',
    question:
      'Commenting on Allah’s words: "Legislation is not but for Allah; He has commanded that you worship not except Him," who said: "The religion is founded upon sincerity to Allah alone without partner"?',
    highlightPhrase: 'religion is founded upon sincerity to Allah alone',
    options: ['Abu Al-Aliyah', 'Al-Fudayl ibn Iyad', 'Al-Raghib Al-Isfahani', 'Imam Ibn Faris'],
    explanation:
      'Abu Al-Aliyah (may Allah have mercy on him) stated this to highlight that sincerity is the very foundation of religion and deeds.',
    hint: 'Quoted first under "Status of Sincerity," right before Al-Fudayl ibn Iyad.',
    slideRef: 'Unit 4 · p. 48',
  },
  'pe-u4-q6': {
    topic: 'Status of Sincerity — Who Said It?',
    question:
      'Who said: "The outward is the mirror of the inward, and whoever’s inner heart is pure, his outward state becomes pure; when action is paired with heartfelt sincerity—the condition of acceptance—radiance shines upon the outward limbs"?',
    highlightPhrase: 'The outward is the mirror of the inward',
    options: ['Imam Al-Munawi', 'Imam Ibn Taymiyyah', 'Imam Al-Mawardi', 'Imam Ibn Hajar'],
    explanation:
      'Al-Munawi stated this, cited right after Ibn Al-Qayyim’s statement that intention is the head, pillar, and foundation of every deed.',
    hint: 'He explained that heartfelt sincerity illuminates the outward limbs while showing off casts darkness.',
    slideRef: 'Unit 4 · p. 49',
  },
  'pe-u4-q7': {
    topic: 'Definition of Truthfulness (Sidq)',
    question:
      'How is "Truthfulness" (Sidq) defined linguistically (per Ibn Faris) and technically in Unit 4?',
    highlightPhrase: 'Truthfulness" (Sidq)',
    options: [
      'Linguistically: strength in speech; technically: stating reality without change',
      'Linguistically: heart calm & trust; technically: all duties given to a person',
      'Linguistically: purity from flaws; technically: singling out Allah in intent',
      'Linguistically: fullness & haste; technically: proposing good ideas proactively',
    ],
    explanation:
      'According to Ibn Faris, Sidq linguistically denotes strength in speech or otherwise (the opposite of lying); technically, it is reporting what corresponds to reality without addition or omission, via speech, action, or gesture.',
    hint: 'Strength in speech linguistically; matching reality without addition or omission technically.',
    slideRef: 'Unit 4 · p. 52',
  },
  'pe-u4-q8': {
    topic: 'Status of Truthfulness — Who Said It?',
    question:
      'Who said: "Truthfulness is one of the pillars sustaining the world... it is the root of all praiseworthy qualities, the cornerstone of prophethood, and the fruit of piety; without it, the rulings of revealed laws would collapse"?',
    highlightPhrase: 'one of the pillars sustaining the world',
    options: ['Al-Raghib Al-Isfahani', 'Imam Ibn Al-Qayyim', 'Imam Ibn Taymiyyah', 'Imam Al-Qurtubi'],
    explanation:
      'Al-Raghib Al-Isfahani emphasized the foundational status of truthfulness in upholding divine laws and preserving human society.',
    hint: 'The scholar who called truthfulness "the root of all praiseworthy qualities and cornerstone of prophethood."',
    slideRef: 'Unit 4 · p. 53',
  },
  'pe-u4-q9': {
    topic: 'Types of Truthfulness — Hadith & Application',
    question:
      'The Prophet (peace be upon him) said: "The buyer and seller have the option until they part; if they are truthful and clarify, their sale is blessed, and if they conceal and lie, the blessing of their sale is erased." Under which of the five types of truthfulness is this hadith cited?',
    highlightPhrase: 'if they are truthful and clarify, their sale is blessed',
    options: [
      'Truthfulness in dealings like trade, job duties, and client honesty',
      'Truthfulness in quoting scholarly views without any distortion',
      'Truthfulness in court testimony and shunning false statements',
      'Truthfulness strictly in personal promises and daily schedules',
    ],
    explanation:
      'Narrated by Hakim ibn Hizam, this hadith supports the fifth type: truthfulness in dealings, encompassing trade, job performance, and honesty with clients and colleagues.',
    hint: 'Buying and selling are prime examples of human dealings (Mu’amalah).',
    slideRef: 'Unit 4 · p. 54',
  },
  'pe-u4-q10': {
    topic: 'Attaining Truthfulness — Ibn Al-Qayyim’s Three Levels',
    question:
      'Ibn Al-Qayyim divided truthfulness into three levels (in speech, in actions, and in states). Which explanation accurately matches his words?',
    highlightPhrase: 'in speech, in actions, and in states',
    options: [
      'Speech: upright tongue — Actions: aligned deeds — States: sincere heart & effort',
      'Speech: frequent talk — Actions: fast output — States: emotional calm & silence',
      'Speech: sincere heart — Actions: upright tongue — States: keeping promises only',
      'Speech: avoiding court — Actions: leaving trade — States: total social isolation',
    ],
    explanation:
      'Ibn Al-Qayyim described truthfulness in speech as the tongue’s uprightness (like a stalk of grain), in actions as aligning deeds with command and following (like the head on the body), and in states as aligning heart and limbs on sincerity and full effort.',
    hint: 'Speech = tongue; Actions = command & following; States = heart & limbs on sincerity.',
    slideRef: 'Unit 4 · p. 55',
  },

  // Unit 5
  'pe-u5-q1': {
    topic: 'Definition of Trustworthiness (Amanah)',
    question:
      'How is "Trustworthiness" (Amanah) defined linguistically (per Ibn Faris) and technically in Unit 5?',
    highlightPhrase: 'Trustworthiness" (Amanah)',
    options: [
      'Linguistically: heart calm & trust; technically: keeping all entrusted duties',
      'Linguistically: mastery & quality; technically: integrated professional work',
      'Linguistically: backing & help; technically: practicing every commanded good',
      'Linguistically: leveling & parity; technically: placing things in right order',
    ],
    explanation:
      'Per Ibn Faris, Amanah linguistically stems from heart tranquility (opposite of betrayal) and affirmation; technically, it is the opposite of betrayal and covers every Shariah or worldly duty entrusted to a person.',
    hint: 'Tranquility of the heart and affirmation linguistically; all entrusted duties technically.',
    slideRef: 'Unit 5 · p. 59',
  },
  'pe-u5-q2': {
    topic: 'Three Quranic Facets of Amanah — Ibn Al-Jawzi',
    question:
      'Ibn Al-Jawzi noted that "Amanah" appears in the Quran with three meanings. Which pairing of meaning and verse is completely accurate?',
    highlightPhrase: 'Ibn Al-Jawzi noted that "Amanah" appears in the Quran with three meanings',
    options: [
      'Obligations: Al-Anfal (betray not) — Deposits: Al-Nisa (render trusts) — Integrity: Al-Qasas (strong, trustworthy)',
      'Obligations: Al-Qasas (strong, trustworthy) — Deposits: Al-Anfal (betray not) — Integrity: Al-Nisa (render trusts)',
      'Obligations: Al-Nisa (render trusts) — Deposits: Al-Qasas (strong, trustworthy) — Integrity: Al-Anfal (betray not)',
      'Obligations: Al-Mulk (walk earth) — Commerce: Al-Muzzammil — Farming: Hud, omitting deposits and personal integrity',
    ],
    explanation:
      'Ibn Al-Jawzi listed three Quranic meanings of Amanah: (1) religious obligations (Al-Anfal: 27), (2) deposits/entrusted items (Al-Nisa: 58), and (3) integrity/chastity (Al-Qasas: 26).',
    hint: 'Al-Anfal = Obligations; Al-Nisa = Deposits; Al-Qasas = Integrity.',
    slideRef: 'Unit 5 · p. 59',
  },
  'pe-u5-q3': {
    topic: 'Trustworthiness in Performing a Profession',
    question:
      'Trustworthiness in professional practice encompasses three dimensions: the essence of the profession, conduct within the profession, and the means to it. What is meant by "the essence of the profession"?',
    highlightPhrase: 'the essence of the profession',
    options: [
      'Preserving party confidentiality without breaking oaths or secrets',
      'Avoiding wasteful spending and safeguarding company public funds',
      'Ensuring lawful job entry without lying, cheating, or favoritism',
      'Working unpaid daily overtime hours without financial compensation',
    ],
    explanation:
      'Essence of the profession concerns preserving confidentiality and keeping secrets; conduct concerns protecting genuine professional interests and public property; means concerns lawful entry and practice without fraud or nepotism.',
    hint: 'Essence of the profession focuses on confidentiality and keeping secrets.',
    slideRef: 'Unit 5 · p. 61',
  },
  'pe-u5-q4': {
    topic: 'Manifestations of Professional Trustworthiness',
    question:
      'Which option lists the four manifestations of upholding trustworthiness in a profession?',
    highlightPhrase: 'four manifestations of upholding trustworthiness',
    options: [
      'Keeping work hours, obeying lawful orders, keeping secrets, honoring contracts',
      'Accepting gifts and gratuities from stakeholders as incentives to ease tasks',
      'Keeping unused employer-owned materials by claiming personal office savings',
      'Obeying employer directives even when conflicting with Shariah or labor laws',
    ],
    explanation:
      'The four manifestations are: respecting working hours, following employer instructions that do not conflict with Shariah or regulations, safeguarding professional secrets, and fulfilling contract terms.',
    hint: 'Work hours, lawful instructions, confidentiality, and fulfilling contract terms.',
    slideRef: 'Unit 5 · p. 62',
  },
  'pe-u5-q5': {
    topic: 'Definition of Integrity / Restraint (Afaf)',
    question:
      'How is "Integrity / Restraint" (Afaf / Ta’affuf) defined linguistically (per Ibn Faris) and technically?',
    highlightPhrase: 'Integrity / Restraint" (Afaf / Ta’affuf)',
    options: [
      'Linguistically: shunning the base; technically: avoiding haram and begging',
      'Linguistically: purity from flaws; technically: singling out Allah in intent',
      'Linguistically: skill in service; technically: lawful means of earning pay',
      'Linguistically: fullness & haste; technically: proposing ideas proactively',
    ],
    explanation:
      'Linguistically per Ibn Faris, Afaf signifies refraining from what is base and scarcity; technically, it is abstaining from the unlawful and from asking of people.',
    hint: 'Refraining from the ugly linguistically; abstaining from the unlawful and asking of people technically.',
    slideRef: 'Unit 5 · p. 63',
  },
  'pe-u5-q6': {
    topic: 'Types of Integrity — Al-Mawardi',
    question:
      'Al-Mawardi divided integrity (Iffah) into two main types—restraint from forbidden acts (Maharim) and restraint from sins/offenses (Ma’athim)—each with two branches. What are the two branches of "restraint from sins/offenses (Ma’athim)"?',
    highlightPhrase: 'restraint from sins/offenses (Ma’athim)',
    options: [
      'Refraining from open injustice, and checking secret betrayal',
      'Guarding chastity from sin, and curbing the tongue on honor',
      'Avoiding deferred sales, and avoiding travel to earn a living',
      'Keeping working hours, and sharing information with colleagues',
    ],
    explanation:
      'Al-Mawardi classified Iffah from Maharim as guarding chastity and restraining the tongue from honor, and Iffah from Ma’athim as refraining from open injustice and checking oneself from secret betrayal.',
    hint: 'Chastity and tongue belong to Maharim; open injustice and secret betrayal belong to Ma’athim.',
    slideRef: 'Unit 5 · p. 63',
  },
  'pe-u5-q7': {
    topic: 'Hadith "Gifts to Officials Are Embezzlement" — Who Explained It?',
    question:
      'Explaining the hadith "Gifts given to officials are Ghulul (embezzlement/misappropriation)," who said: "Anyone who betrays secretly has committed Ghulul; it is called Ghulul because hands are shackled from it—a shackle being the iron ring binding a captive’s hand to his neck"?',
    highlightPhrase: 'called Ghulul because hands are shackled from it',
    options: ['Ibn Al-Athir', 'Ibn Hajar', 'Ibn Al-Jawzi', 'Al-Mawardi'],
    explanation:
      'Ibn Al-Athir explained the meaning of Ghulul in Abu Humayd Al-Sa’idi’s hadith prohibiting bribery disguised as gifts or gratuities to employees.',
    hint: 'The linguist and hadith scholar who connected "Ghulul" to the iron shackle.',
    slideRef: 'Unit 5 · p. 65',
  },
  'pe-u5-q8': {
    topic: 'Four Means of Enforcing Employee Integrity',
    question:
      'Unit 5 lists four means to ensure employees uphold integrity (Ta’affuf). Which option includes all four?',
    highlightPhrase: 'four means to ensure employees uphold integrity',
    options: [
      'Religious awareness, deterrent rules, financial reports, and field audits',
      'Encouraging gifts, cutting financial reports, banning visits, verbal trust',
      'Firing staff without inquiry, cutting hours, banning loans, halting training',
      'Relying strictly on verbal awareness talks without rules, reports, or audits',
    ],
    explanation:
      'The four means are: (1) religious awareness, (2) systems, regulations, and deterrent penalties governing public funds, (3) periodic financial reports, and (4) oversight of employee performance including field visits.',
    hint: 'Awareness, regulations/penalties, periodic financial reports, and oversight/field visits.',
    slideRef: 'Unit 5 · pp. 65–66',
  },
  'pe-u5-q9': {
    topic: 'Definition and Status of Justice',
    question:
      'How is "Justice" (Adl) defined linguistically and technically, and what glad tidings did the Prophet give the just in the hadith of Abdullah ibn Umar?',
    highlightPhrase: 'Justice" (Adl)',
    options: [
      'Linguistically: leveling; technically: proper placement; reward: pulpits of light',
      'Linguistically: mastery; technically: identical pay regardless of effort or skill',
      'Linguistically: avoiding vice; technically: overlooking all administrative errors',
      'Linguistically: purity; technically: fairness solely toward relatives and friends',
    ],
    explanation:
      'Linguistically, Adl means equalizing/leveling; technically, placing everything in its proper place without excess or shortfall. The Prophet gave glad tidings that the just will be on pulpits of light at the right hand of the Most Merciful.',
    hint: 'Leveling linguistically; placing everything in its proper place technically; pulpits of light in the hadith.',
    slideRef: 'Unit 5 · pp. 67–68',
  },
  'pe-u5-q10': {
    topic: 'Justice in the Workplace — Speaker & Four Dimensions',
    question:
      'Who linked truthfulness and justice by saying: "Through truthfulness in all reports and justice in all statements and actions, all affairs are set right," and what are the four dimensions of workplace justice?',
    highlightPhrase: 'truthfulness in all reports and justice in all statements and actions',
    options: [
      'Ibn Taymiyyah; four sides: boss-staff, staff-boss, peer-peer, and staff-clients',
      'Ibn Al-Qayyim; four sides: monthly salary, annual leave, retirement, and training',
      'Al-Mawardi; four sides: courtroom rulings alone without daily office relations',
      'Al-Raghib Al-Isfahani; four sides: financial fairness solely among rival firms',
    ],
    explanation:
      'Ibn Taymiyyah linked truthfulness and justice as the twin pillars of sound affairs, and Unit 5 outlines four workplace justice dimensions: manager-to-staff, staff-to-manager, staff-to-staff, and staff-to-beneficiaries.',
    hint: 'Ibn Taymiyyah made the quote, and workplace justice spans all four relationship pairs.',
    slideRef: 'Unit 5 · pp. 68–69',
  },

  // Unit 6
  'pe-u6-q1': {
    topic: 'Definition of Good Conduct',
    question: 'What is the definition of "Good Conduct" (Husn Al-Ta’amul) in Unit 6?',
    highlightPhrase: 'Good Conduct',
    options: [
      'A steady, sincere good stance with others ensuring gentleness in dealings',
      'Temporary flattery shown only to visitors seeking praise without constancy',
      'Performing every commanded virtue and abstaining from every forbidden vice',
      'Proposing acceptable ideas and acting proactively to finish before others',
    ],
    explanation:
      'Good conduct is defined as the consistently good, sincere stance a believer adopts when dealing with others across all interactions in a way that guarantees gentleness.',
    hint: 'Look for "consistently good, sincere stance" combined with "gentleness."',
    slideRef: 'Unit 6 · p. 73',
  },
  'pe-u6-q2': {
    topic: 'Prophetic Hadiths — Status of Good Conduct',
    question:
      'The Prophet (peace be upon him) said: "You cannot encompass people with your wealth, so let cheerful countenance and good character encompass them," and "Gentleness is not in anything except that it adorns it, nor removed except that it mars it." What do these two hadiths emphasize?',
    highlightPhrase: 'cheerful countenance and good character',
    options: [
      'Status of good conduct and gentleness for Allah’s pleasure at all times',
      'Obligation to distribute cash to all visitors instead of polite courtesy',
      'Restricting gentleness and cheerfulness strictly to those pleased with us',
      'Prohibiting managers from holding negligent staff accountable for errors',
    ],
    explanation:
      'Both hadiths highlight the value of a cheerful face, good character, and gentleness, aiming for Allah’s pleasure regardless of people’s reactions, which guarantees enduring commitment.',
    hint: 'Connect cheerful countenance and gentleness with consistent good conduct.',
    slideRef: 'Unit 6 · p. 73',
  },
  'pe-u6-q3': {
    topic: 'Forms of Good Conduct — The Golden Principle',
    question:
      'What overarching principle encompasses all forms of good conduct, supported by the hadith: "...and let him treat people the way he loves to be treated"?',
    highlightPhrase: 'treat people the way he loves to be treated',
    options: [
      'Treating others just as one loves to be treated by them',
      'Restricting oneself to paperwork without listening well',
      'Avoiding interaction with peers to prevent disagreement',
      'Giving priority to relatives and friends in every task',
    ],
    explanation:
      'The unifying principle of all forms of good conduct is treating others as one wishes to be treated, alongside caring for others’ needs (as in Prophet Musa’s service) and avoiding embarrassing or insulting them.',
    hint: 'Read the concluding clause of the hadith directly.',
    slideRef: 'Unit 6 · pp. 74–75',
  },
  'pe-u6-q4': {
    topic: 'Good Conduct with Four Workplace Groups',
    question:
      'In describing how an employee deals with managers, colleagues, subordinates, and beneficiaries/visitors, how did Unit 6 characterize "beneficiaries/visitors" and "colleagues"?',
    highlightPhrase: 'beneficiaries/visitors" and "colleagues',
    options: [
      'Beneficiaries are the "measure of success"; colleagues are "partners & advisors"',
      'Beneficiaries are usually most experienced; colleagues alone measure success',
      'Without beneficiaries managers cannot work; colleagues are office competitors',
      'Civil service courtesy rules never apply to visiting beneficiaries or peers',
    ],
    explanation:
      'Managers generally possess greater experience; colleagues are partners in interest and sincere advisors; subordinates enable the manager to accomplish tasks; and beneficiaries are the measure of the organization’s success.',
    hint: 'Colleagues = partners in interest; Beneficiaries = measure of organizational success.',
    slideRef: 'Unit 6 · p. 75',
  },
  'pe-u6-q5': {
    topic: 'Definition of Cooperation (Ta’awun)',
    question:
      'What are the linguistic and technical definitions of "Cooperation" (Ta’awun) in Unit 6?',
    highlightPhrase: 'definitions of "Cooperation" (Ta’awun)',
    options: [
      'Linguistically: helper/backing; technically: doing good and shunning evil',
      'Linguistically: equality/parity; technically: field knowledge and skills',
      'Linguistically: shunning vice; technically: avoiding sin and asking others',
      'Linguistically: innate nature; technically: a rooted trait easing actions',
    ],
    explanation:
      'Linguistically, Awn is the supporter and Mi’wan is one frequent in helping others; technically, cooperation is performing every commanded good and abstaining from every forbidden evil in speech and action.',
    hint: 'Supporter/helper linguistically; performing commanded good and abstaining from evil technically.',
    slideRef: 'Unit 6 · pp. 76–77',
  },
  'pe-u6-q6': {
    topic: 'Quranic Exegesis — Who Said It?',
    question:
      'Regarding Allah’s command: "And cooperate in righteousness and piety," who explained: "Allah encouraged cooperation and paired it with piety because in piety lies Allah’s pleasure and in righteousness lies people’s goodwill; whoever combines both attains complete happiness and abundant blessing"?',
    highlightPhrase: 'in piety lies Allah’s pleasure and in righteousness lies people’s goodwill',
    options: ['Al-Mawardi', 'Ibn Taymiyyah', 'Ibn Al-Qayyim', 'Al-Qurtubi'],
    explanation:
      'Al-Mawardi stated this explanation (noting cooperation is mentioned 11 times in the Quran), followed by Ibn Taymiyyah’s statement that human welfare in this life and the hereafter is only achieved through unity, cooperation, and mutual support.',
    hint: 'The same scholar who classified integrity (Iffah) into two main types.',
    slideRef: 'Unit 6 · p. 77',
  },
  'pe-u6-q7': {
    topic: 'Prophetic Hadiths — Virtue of Cooperation',
    question:
      'The Prophet (peace be upon him) said: "The most beloved people to Allah are those most beneficial to people... and walking with a brother to fulfill a need is dearer to me than observing spiritual retreat (I’tikaf) in this mosque of Madinah for a month." What value does this establish?',
    highlightPhrase: 'most beloved people to Allah are those most beneficial to people',
    options: [
      'Merit of cooperation, serving needs, and rejecting selfishness',
      'Preferring solitary retreat over serving people and easing pain',
      'Mandating commerce exclusively over all other lawful vocations',
      'Prohibiting organized teamwork inside firms and public offices',
    ],
    explanation:
      'This hadith gives glad tidings to those who assist others, showing that serving people ranks among the most beloved deeds to Allah and rejecting selfishness and individualism.',
    hint: 'Notice how walking to fulfill a brother’s need surpasses a month of I’tikaf.',
    slideRef: 'Unit 6 · p. 78',
  },
  'pe-u6-q8': {
    topic: 'Workplace Benefits of Cooperation',
    question:
      'Unit 6 enumerates three main benefits of cooperation in the workplace. Which option accurately lists all three?',
    highlightPhrase: 'three main benefits of cooperation in the workplace',
    options: [
      'Spreading love and harmony, cutting conflict, and sharing expertise',
      'Ending performance reviews, raising rivalry, and hoarding knowledge',
      'Cutting staff headcount, banning teamwork, and raising admin costs',
      'Working strictly solo, hiding field expertise, and delaying delivery',
    ],
    explanation:
      'The three workplace benefits of cooperation are: (1) happiness, love, and harmony, (2) reducing unproductive rivalry and conflict, and (3) exchanging information and expertise for integration.',
    hint: 'Happiness & harmony, less unproductive conflict, and information exchange.',
    slideRef: 'Unit 6 · p. 79',
  },
  'pe-u6-q9': {
    topic: 'Definition and Status of Initiative (Mubadarah)',
    question:
      'How is "Initiative" (Mubadarah) defined linguistically (per Ibn Faris) and technically, and how did Al-Sa’di explain "Those race in good deeds and are foremost in them"?',
    highlightPhrase: 'Initiative" (Mubadarah)',
    options: [
      'Linguistically: fullness & haste; technically: acting on ideas; Al-Sa’di: racing in good',
      'Linguistically: parity & match; technically: awaiting boss orders before any suggestion',
      'Linguistically: shunning vice; technically: abstaining from all workplace decisions',
      'Linguistically: job mastery; technically: repeating daily routine tasks without growth',
    ],
    explanation:
      'Linguistically per Ibn Faris, Mubadarah denotes completeness and hastening toward something; technically, proposing sound ideas and acting on them proactively, reflecting the ability to make and execute the right decision confidently.',
    hint: 'Hastening toward something linguistically; proposing and acting on sound ideas proactively.',
    slideRef: 'Unit 6 · pp. 79–80',
  },
  'pe-u6-q10': {
    topic: 'Employee Initiative & Japanese Experience',
    question:
      'Forms of employee initiative include refined conduct, seeking innovative solutions, and participating in decision-making. What percentage of affected individuals did Professor William Ouchi report participate in major decisions in Japanese organizations?',
    highlightPhrase: 'Professor William Ouchi',
    options: [
      'Between 60% and 80% of individuals affected by the decision',
      'Between 5% and 10% of senior executive managers exclusively',
      '100% of external customers outside the firm without staff',
      'Between 20% and 25% of newly hired employees exclusively',
    ],
    explanation:
      'Professor William Ouchi highlighted that in Japanese organizations, 60% to 80% of individuals affected by a major decision participate in making it, fostering full support and commitment once adopted.',
    hint: 'A broad majority ranging from 60% to 80%.',
    slideRef: 'Unit 6 · pp. 82–83',
  },

  // Unit 7
  'pe-u7-q1': {
    topic: 'Definition of Competence (Kafa’ah)',
    question:
      'What are the linguistic and technical definitions of "Competence" (Kafa’ah) in Unit 7?',
    highlightPhrase: 'definitions of "Competence" (Kafa’ah)',
    options: [
      'Linguistically: parity/equivalence; technically: skills and conduct in field work',
      'Linguistically: mastery/perfection; technically: integrated work by a skilled pro',
      'Linguistically: leveling two items; technically: placing things in proper order',
      'Linguistically: purity from flaws; technically: singling out Allah in obedience',
    ],
    explanation:
      'Linguistically, Kafa’ah means equality and equivalence; technically, it is a set of knowledge, skills, experience, and behaviors practiced in a defined context and observed in field performance.',
    hint: 'Equality/equivalence linguistically; knowledge, skills, experience, and behaviors in field work technically.',
    slideRef: 'Unit 7 · p. 87',
  },
  'pe-u7-q2': {
    topic: 'Three Core Elements of Competence',
    question:
      'Unit 7 specifies three essential elements of competence. Which option lists all three accurately?',
    highlightPhrase: 'three essential elements of competence',
    options: [
      'Knowledge & skills, field activity, and rounded character',
      'High salary, years of seniority alone, and office kinship',
      'Truthfulness in speech, in promises, and in court witness',
      'Keeping secrets, strict punctuality, and refusing gifts',
    ],
    explanation:
      'The three core elements of competence are: (a) skills, knowledge, and experience, (b) practical field activity, and (c) integrated/well-rounded personality.',
    hint: 'Knowledge & skills, practical field activity, and integrated personality.',
    slideRef: 'Unit 7 · p. 87',
  },
  'pe-u7-q3': {
    topic: 'Status of Competence — Prophet Musa’s Criteria',
    question:
      'When Prophet Musa (peace be upon him) asked for a helper in conveying his Lord’s message, what three competence qualities did he specify for this role?',
    highlightPhrase: 'Prophet Musa (peace be upon him) asked for a helper',
    options: [
      'Eloquence, composure, and being trustworthy in his eyes',
      'Great wealth, extensive commerce, and numerous followers',
      'Specialization in industry, farming, and accounting only',
      'Being older in age with administrative seniority alone',
    ],
    explanation:
      'Prophet Musa identified three elements of competence for his helper (Harun): eloquence, broad-mindedness/composure, and being trusted by him.',
    hint: 'Recall the three traits sought in Harun: eloquence, composure, and trust.',
    slideRef: 'Unit 7 · p. 87',
  },
  'pe-u7-q4': {
    topic: 'Status of Competence — Prophetic Appointments',
    question:
      'Demonstrating competence-based appointment, which companion did the Prophet (peace be upon him) appoint to military command from the time he embraced Islam, and whom did he send to Yemen for calling to Allah due to his vast knowledge and endurance?',
    highlightPhrase: 'military command... and whom did he send to Yemen',
    options: [
      'Khalid ibn Al-Walid for war, and Mu’adh ibn Jabal for Yemen',
      'Abu Dharr Al-Ghifari for war, and Khalid as judge in Yemen',
      'Abdullah ibn Mas’ud for war, and Abu Musa solely for armies',
      'Mu’adh ibn Jabal for war, and Hakim ibn Hizam for Yemen',
    ],
    explanation:
      'The Prophet appointed Khalid ibn Al-Walid to warfare for his strategic competence and sent Mu’adh ibn Jabal to Yemen for his deep knowledge and endurance—assigning each role according to its specific competence.',
    hint: 'Khalid for warfare; Mu’adh for knowledge and mission in Yemen.',
    slideRef: 'Unit 7 · p. 88',
  },
  'pe-u7-q5': {
    topic: 'Prophetic Hadiths — Conditions of Leadership',
    question:
      'Despite praising Abu Dharr’s unmatched truthfulness, why did the Prophet (peace be upon him) not appoint him to leadership, telling him: "O Abu Dharr, I see that you are weak, and I love for you what I love for myself; do not take command over two people nor manage an orphan’s wealth"?',
    highlightPhrase: 'not appoint him to leadership',
    options: [
      'He lacked both leadership conditions together: "trust and strength"',
      'He lacked basic truthfulness or trustworthiness in his daily life',
      'Islam forbids the companions from holding administrative offices',
      'Abu Dharr refused to follow the written employment rules then',
    ],
    explanation:
      'Although Abu Dharr was exceptionally truthful and trustworthy, he did not possess the executive strength required alongside trustworthiness to shoulder leadership responsibilities.',
    hint: 'Leadership competence requires combining two conditions: trustworthiness and strength.',
    slideRef: 'Unit 7 · pp. 88–89',
  },
  'pe-u7-q6': {
    topic: 'Quranic Exegesis — Strength and Trustworthiness',
    question:
      'Commenting on Allah’s words: "Indeed, the best one you can hire is the strong and the trustworthy," which exegete explained that the best employee combines strength/capability for the task and trustworthiness without betrayal, and that deficiency occurs only when one or both are missing?',
    highlightPhrase: 'the strong and the trustworthy',
    options: ['Al-Sa’di', 'Al-Qurtubi', 'Ibn Al-Jawzi', 'Al-Dhahabi'],
    explanation:
      'Sheikh Al-Sa’di explained Surah Al-Qasas (26), emphasizing that combining capability and trustworthiness completes the work, while losing either or both causes failure.',
    hint: 'The same exegete quoted on Surah Al-Mulk (15).',
    slideRef: 'Unit 7 · p. 89',
  },
  'pe-u7-q7': {
    topic: 'How to Achieve Competence',
    question:
      'Unit 7 identifies three main pathways to achieving workplace competence. Which option includes all three?',
    highlightPhrase: 'achieving workplace competence',
    options: [
      'Developing skills via training, specialized job mastery, and team flexibility',
      'Relying strictly on an old diploma without ongoing training or job mastery',
      'Working in isolation away from teamwork and avoiding peer communication',
      'Ignoring professional growth and relying solely on total years of service',
    ],
    explanation:
      'Achieving competence relies on: (1) awareness to discover strengths and develop them via training, (2) specialized mastery of work steps and technical procedures, and (3) flexibility and teamwork.',
    hint: 'Self-awareness & training, specialized technical knowledge, and flexibility/teamwork.',
    slideRef: 'Unit 7 · p. 90',
  },
  'pe-u7-q8': {
    topic: 'Definition of Excellence (Itqan)',
    question:
      'What are the linguistic and technical definitions of "Excellence" (Itqan) in Unit 7?',
    highlightPhrase: 'definitions of "Excellence" (Itqan)',
    options: [
      'Linguistically: mastery (Ihkam); technically: integrated professional work',
      'Linguistically: parity/equivalence; technically: field skills & expertise',
      'Linguistically: service skill; technically: lawful means of earning income',
      'Linguistically: leveling things; technically: proper placement of all items',
    ],
    explanation:
      'Linguistically, Itqan means mastery/perfection (Al-Ihkam); technically, it is integrated performance by a skilled professional in any practical field.',
    hint: 'One word linguistically ("Al-Ihkam" / perfection), and "integrated performance by a professional" technically.',
    slideRef: 'Unit 7 · p. 91',
  },
  'pe-u7-q9': {
    topic: 'Prophetic Hadiths — Status of Excellence (Itqan)',
    question:
      'The Prophet (peace be upon him) said: "Indeed, Allah loves that when one of you does a deed, he perfects it," and "Indeed, Allah has prescribed excellence (Ihsan) in everything." What do these two hadiths establish?',
    highlightPhrase: 'when one of you does a deed, he perfects it',
    options: [
      'Excellence earns Allah’s love, and Ihsan is required in every endeavor',
      'Excellence applies strictly to factories, not intellectual or teaching jobs',
      'Ihsan is encouraged solely in private worship and excludes daily jobs',
      'Finishing tasks in minimal time always outweighs accuracy and mastery',
    ],
    explanation:
      'Both hadiths (narrated by Aishah and Shaddad ibn Aws) establish that excellence and quality earn Allah’s love and that Ihsan is mandated across every endeavor.',
    hint: 'The first links perfecting work to Allah’s love; the second mandates excellence in everything.',
    slideRef: 'Unit 7 · pp. 91–92',
  },
  'pe-u7-q10': {
    topic: 'Causes of Weak Excellence & Remedies',
    question:
      'Unit 7 lists four primary causes of weak excellence (Itqan) along with their remedies. Which list accurately captures all four causes?',
    highlightPhrase: 'four primary causes of weak excellence',
    options: [
      'Weak God-consciousness, ignoring supervision, undervaluing work, ignorance',
      'Frequent job training, strong self-monitoring, consulting leads, valuing work',
      'Strict punctuality, shared decisions, information sharing, team flexibility',
      'Written contracts, defined wages, banning monopolies, religious awareness',
    ],
    explanation:
      'The four causes of weak excellence are: (1) weak consciousness of Allah (remedy: strengthening self-monitoring), (2) neglecting supervisory reference (remedy: consulting the direct supervisor), (3) undervaluing work, and (4) ignorance of job requirements (remedy: learning work fundamentals and developing skills).',
    hint: 'Weak mindfulness of Allah, neglecting supervision, undervaluing work, and ignorance of requirements.',
    slideRef: 'Unit 7 · p. 92',
  },
};
