import type { LectureTranslation, QuestionTranslation } from './ohsCourseEn';

export const CIS_COURSE_META_EN = {
  title: 'Introduction to Computer Information Systems',
  institution: 'Stardom University',
  instructor: 'Dr. Maysoun Subhi',
  description:
    'A comprehensive foundational course covering computer information systems, Windows Control Panel, computer hardware and operating systems, file management, cloud storage, and core-to-advanced Microsoft Word skills.',
  sourceNotice:
    'Slide-referenced interactive questions covering all five lectures of Introduction to Computer Information Systems.',
};

export const CIS_LECTURES_EN: Record<number, LectureTranslation> = {
  1: {
    shortLabel: 'Lecture 1',
    title: 'Introduction to Computer Information Systems & Control Panel',
    summary:
      'International certifications (ICDL, IC³, SCAI), Microsoft Office & 365 apps, folder and Control Panel management, the 5 components of Information Systems, data vs. information, and real-life IS roles.',
    keyTopics: [
      'Certifications & MS Office',
      'Control Panel & System Settings',
      'Five Components of IS',
      'Data vs. Information & IS Roles',
    ],
  },
  2: {
    shortLabel: 'Lecture 2',
    title: 'Computer Fundamentals & Operating Systems',
    summary:
      'Computer hardware, CPU, RAM vs. ROM memory, storage, input and output devices, system vs. application software, popular OS and Windows versions, File Explorer options, user accounts, and web browsers.',
    keyTopics: [
      'Hardware & RAM/ROM Memory',
      'System vs. Application Software',
      'Operating Systems & Windows',
      'File Explorer, Browsers & Peripherals',
    ],
  },
  3: {
    shortLabel: 'Lecture 3',
    title: 'Operating Systems, File Management, Cloud Storage, Paint & Word Basics',
    summary:
      'OS intermediary role, 4 core functions, security and updates, free uShareCloud storage, Paint graphics tool, files, folders, extensions and paths, plus Microsoft Word formatting, shapes, and page orientation.',
    keyTopics: [
      'OS Functions & Security',
      'uShareCloud & Paint',
      'Files, Folders & Paths',
      'Word Formatting, Shapes & Orientation',
    ],
  },
  4: {
    shortLabel: 'Lecture 4',
    title: 'Microsoft Word Interface, Tables, SmartArt, Charts & Advanced Layout',
    summary:
      'Word interface (Ribbon, Quick Access Toolbar, Status Bar, Document Window, Navigation Pane), cloud saving & AutoSave, tables (merge/split/direction), SmartArt & Wrap Text, margins, line spacing, charts, and headers/footers.',
    keyTopics: [
      'Word Interface & Cloud AutoSave',
      'Tables, Merge & Split Cells',
      'SmartArt & Excel-Backed Charts',
      'Margins, Spacing & Headers/Footers',
    ],
  },
  5: {
    shortLabel: 'Lecture 5',
    title: 'Advanced Microsoft Word Skills',
    summary:
      'Mastering advanced Microsoft Word features for professional documents: creating, formatting, resizing, and sorting tables; inserting, resizing, positioning, formatting, and cropping images with text wrapping; and designing headers, footers, and page numbers.',
    keyTopics: [
      'Tables, Formatting & Sorting',
      'Inserting, Cropping & Wrapping Images',
      'Image Positioning & Visual Effects',
      'Headers, Footers & Page Numbers',
    ],
  },
};

export const CIS_QUESTIONS_EN: Record<string, QuestionTranslation> = {
  // =========================================================================
  // LECTURE 1 (14 questions)
  // =========================================================================
  'cis-l1-q1': {
    topic: 'Course International Certifications',
    question:
      'Which international certificate under construction issued by Stardom University is listed among the course certifications?',
    highlightPhrase: 'under construction issued by Stardom University',
    options: [
      'SCAI in Artificial Intelligence and Computing',
      'ICDL in International Computer Driving Skills',
      'IC³ in Internet and Computing Core Skills',
      'Microsoft Publisher in Digital Print Design',
    ],
    explanation:
      'Lecture 1 highlights three international certifications: ICDL, IC³, and SCAI — an international certificate under construction issued by Stardom University.',
    hint: 'Its acronym begins with S for Stardom.',
    slideRef: 'Lecture 1 · Slide 3',
  },
  'cis-l1-q2': {
    topic: 'Digital Skills Certifications',
    question: 'What is the accurate description of the IC³ certificate presented in Lecture 1?',
    highlightPhrase: 'IC³ certificate',
    options: [
      'A technical certificate solely in print and ad layout design',
      'An international certificate in core computer and web skills',
      'A complete mobile operating system built for modern phones',
      'A cloud file storage platform bundled within Microsoft 365',
    ],
    explanation:
      'IC³ (Internet and Computing Core Certification) is an internationally accredited certificate covering the core digital skills needed to use computers and the Internet.',
    hint: 'It covers core computer and Internet skills together.',
    slideRef: 'Lecture 1 · Slide 3',
  },
  'cis-l1-q3': {
    topic: 'Microsoft Office Applications',
    question: 'Which Microsoft Office application is used for creating and managing databases?',
    highlightPhrase: 'creating and managing databases',
    options: ['Microsoft Word', 'Microsoft PowerPoint', 'Microsoft Access', 'Microsoft Publisher'],
    explanation:
      'Microsoft Access creates and manages databases, whereas Word handles documents, PowerPoint builds presentations, and Publisher designs print materials.',
    hint: 'The dedicated database application in the Office suite.',
    slideRef: 'Lecture 1 · Slide 6',
  },
  'cis-l1-q4': {
    topic: 'Microsoft 365 Cloud Features',
    question:
      'Which cloud storage service and AI assistant were highlighted among modern Microsoft 365 features?',
    highlightPhrase: 'modern Microsoft 365 features',
    options: [
      'OneDrive for cloud storage, and Copilot for analysis',
      'Paint for digital drawing, and Notepad for text editing',
      'Finder for file management, and Safari for web browsing',
      'Control Panel for settings, and Device Manager for tools',
    ],
    explanation:
      'Modern Microsoft 365 includes OneDrive for online storage and sharing, real-time document collaboration, and AI tools like Copilot.',
    hint: 'Combines Microsoft cloud storage with its AI writing assistant.',
    slideRef: 'Lecture 1 · Slide 6',
  },
  'cis-l1-q5': {
    topic: 'Windows Control Panel',
    question: 'Which keyboard shortcut opens Search to quickly access the Control Panel?',
    highlightPhrase: 'keyboard shortcut opens Search',
    options: ['Windows + P', 'Windows + S', 'Windows + L', 'Windows + D'],
    explanation:
      'You can open the Control Panel using the taskbar Search button or by pressing Windows + S and typing Control Panel.',
    hint: 'The letter S stands for Search.',
    slideRef: 'Lecture 1 · Slide 17',
  },
  'cis-l1-q6': {
    topic: 'Control Panel View Modes',
    question: 'What are the three available view modes in Windows Control Panel?',
    highlightPhrase: 'three available view modes',
    options: [
      'Item list, extended details, and print preview',
      'Category view, Large icons, and Small icons',
      'Portrait view, landscape view, and full screen',
      'Light mode, dark mode, and high contrast mode',
    ],
    explanation:
      'Control Panel supports three view layouts: Category, Large icons, and Small icons.',
    hint: 'They organize items by category or icon size.',
    slideRef: 'Lecture 1 · Slide 18',
  },
  'cis-l1-q7': {
    topic: 'Managing Programs in Control Panel',
    question:
      'Which Control Panel section lets you uninstall programs, check size/installation date, and turn Windows components on or off?',
    highlightPhrase: 'uninstall programs and turn Windows components on or off',
    options: [
      'Devices and Printers section',
      'Clock and Region settings',
      'Programs and Features panel',
      'Windows Fonts management',
    ],
    explanation:
      'Programs and Features manages uninstalling or modifying apps, viewing program size/version/install date, and turning Windows features on or off.',
    hint: 'Its name directly refers to programs and system features.',
    slideRef: 'Lecture 1 · Slide 27',
  },
  'cis-l1-q8': {
    topic: 'Fonts Management in Control Panel',
    question:
      'The Fonts section in Control Panel allows installing new fonts via drag-and-drop in addition to previewing and deleting unused fonts.',
    highlightPhrase: 'installing new fonts via drag-and-drop',
    options: ['True', 'False'],
    explanation:
      'True — the Fonts section previews installed fonts, supports installing new fonts via drag-and-drop or settings, deletes unused fonts, and filters by language or style.',
    hint: 'Recall the capabilities listed under Fonts in Lecture 1.',
    slideRef: 'Lecture 1 · Slide 29',
  },
  'cis-l1-q9': {
    topic: 'Devices and Printers',
    question: 'Which task belongs to the "Devices and Printers" section in Control Panel?',
    highlightPhrase: 'Devices and Printers',
    options: [
      'Adjusting microphone sensitivity and external speaker volume',
      'Setting default printers, adding devices, and fixing faults',
      'Changing the system time zone and updating the date format',
      'Swapping primary mouse buttons and tuning double-click speed',
    ],
    explanation:
      'Devices and Printers displays connected devices, adds or removes hardware, sets the default printer, opens printing properties, and troubleshoots hardware issues.',
    hint: 'It manages printers and connected hardware peripherals.',
    slideRef: 'Lecture 1 · Slide 31',
  },
  'cis-l1-q10': {
    topic: 'Display Settings & Night Light',
    question: 'What does the "Night light" feature in Display settings do?',
    highlightPhrase: 'Night light',
    options: [
      'Sorts desktop icons automatically by size or date',
      'Changes the desktop wallpaper to a selected photo',
      'Applies warmer colors to help block blue light',
      'Increases mouse pointer movement speed at night',
    ],
    explanation:
      'Night light shifts screen display output to warmer colors to block blue light and reduce eye strain.',
    hint: 'Reduces eye fatigue using warmer display tones.',
    slideRef: 'Lecture 1 · Slide 35',
  },
  'cis-l1-q11': {
    topic: 'Information System Components',
    question:
      'What are the five main components of an Information System (IS) that work together to collect, process, store, and distribute information?',
    highlightPhrase: 'five main components of an Information System',
    options: [
      'People, processes, hardware, software, and data',
      'Monitor, keyboard, mouse, printer, and speakers',
      'Word, Excel, PowerPoint, Access, and Outlook apps',
      'Encryption, authentication, firewalls, and logs',
    ],
    explanation:
      'An Information System combines five interdependent components: people, processes, hardware, software, and data.',
    hint: 'Remember the equation combining human, technical, procedural, and data elements.',
    slideRef: 'Lecture 1 · Slide 38',
  },
  'cis-l1-q12': {
    topic: 'IS vs. Computer Systems',
    question: 'What is the core difference between Computer Systems (CS) and Information Systems (IS)?',
    highlightPhrase: 'Computer Systems vs. Information Systems',
    options: [
      'Computer Systems omit all software tools, whereas Information Systems rely solely on software',
      'Computer Systems cover hardware and software, while Information Systems add people and processes',
      'Information Systems work without any computers, while Computer Systems require constant Internet',
      'Both concepts are completely identical terms referring to the exact same organizational structure',
    ],
    explanation:
      'Computer Systems (CS) focus on hardware and software, whereas Information Systems (IS) integrate people and processes with technology to meet organizational objectives.',
    hint: 'Information Systems add people, processes, and organizational goals.',
    slideRef: 'Lecture 1 · Slide 40',
  },
  'cis-l1-q13': {
    topic: 'Data vs. Information',
    question:
      'Data consists of raw facts, while Information is processed data that is meaningful and useful for decision-making.',
    highlightPhrase: 'raw facts vs. processed meaningful data',
    options: ['True', 'False'],
    explanation:
      'True — raw data becomes meaningful information once processed, supporting strategic, tactical, and operational decisions.',
    hint: 'Processing transforms raw facts into decision-ready meaning.',
    slideRef: 'Lecture 1 · Slide 42',
  },
  'cis-l1-q14': {
    topic: 'Information Systems Data Security',
    question: 'How do Information Systems ensure data security according to Lecture 1?',
    highlightPhrase: 'ensure data security',
    options: [
      'By hiding desktop icons and changing screen wallpapers',
      'Through encryption, authentication, and access control',
      'By permanently disconnecting networks across the office',
      'By printing all records on paper and erasing backups',
    ],
    explanation:
      'Information Systems protect sensitive data using three pillars: encryption, authentication, and access control.',
    hint: 'Three core security mechanisms protecting data from unauthorized access.',
    slideRef: 'Lecture 1 · Slide 51',
  },

  // =========================================================================
  // LECTURE 2 (14 questions)
  // =========================================================================
  'cis-l2-q1': {
    topic: 'Computer Hardware',
    question: 'What is meant by Hardware in a computer system?',
    highlightPhrase: 'Hardware',
    options: [
      'Intangible software programs and coded instructions inside PCs',
      'Physical tangible parts like the CPU, memory, and peripherals',
      'Websites, Internet browsers, and online cloud accounts solely',
      'Registered user accounts, login credentials, and security keys',
    ],
    explanation:
      'Hardware refers to the physical, tangible components of a computer — including the CPU, memory, storage drives, and peripheral devices.',
    hint: 'The opposite of intangible software.',
    slideRef: 'Lecture 2 · Slide 6',
  },
  'cis-l2-q2': {
    topic: 'Central Processing Unit',
    question:
      'Which component is called the "brain of the computer" and executes instructions, performs calculations, and manages data flow?',
    highlightPhrase: 'brain of the computer',
    options: [
      'Read-Only Memory chip (ROM)',
      'Central Processing Unit (CPU)',
      'External Hard Disk Drive (HDD)',
      'Optical Document Scanner unit',
    ],
    explanation:
      'The Central Processing Unit (CPU) acts as the brain of the computer, executing instructions, running calculations, and coordinating data flow.',
    hint: 'The three-letter acronym for the processor.',
    slideRef: 'Lecture 2 · Slide 6',
  },
  'cis-l2-q3': {
    topic: 'RAM vs. ROM Memory',
    question: 'What is the primary difference between RAM and ROM memory in Lecture 2?',
    highlightPhrase: 'RAM vs. ROM',
    options: [
      'RAM permanently holds core startup instructions, while ROM stores active tasks',
      'RAM temporarily holds active tasks for speed, while ROM stores core instructions',
      'Both RAM and ROM immediately erase all stored contents once powered completely off',
      'RAM functions strictly as an input device, while ROM works as an output device',
    ],
    explanation:
      'RAM provides temporary memory for active processes and directly affects system speed, while ROM permanently stores essential startup instructions.',
    hint: 'RAM = active temporary workspace; ROM = permanent essential instructions.',
    slideRef: 'Lecture 2 · Slide 6',
  },
  'cis-l2-q4': {
    topic: 'Permanent Storage Devices',
    question: 'Which examples represent permanent storage devices that save data and allow later retrieval?',
    highlightPhrase: 'permanent storage devices',
    options: [
      'Keyboards, optical mice, and desktop microphones',
      'Hard drives (HDD), SSDs, and external drives',
      'LCD monitors, stereo speakers, and laser printers',
      'Volatile Random Access Memory (RAM) modules only',
    ],
    explanation:
      'Storage devices such as HDDs, SSDs, and external drives store data permanently and allow retrieval whenever needed.',
    hint: 'They retain files even after the computer shuts down.',
    slideRef: 'Lecture 2 · Slide 7',
  },
  'cis-l2-q5': {
    topic: 'Output Devices',
    question:
      'Output devices such as monitors, printers, and speakers convert digital data into human-readable form.',
    highlightPhrase: 'convert digital data into human-readable form',
    options: ['True', 'False'],
    explanation:
      'True — output devices present processed results to users by turning digital signals into visual, printed, or audio output.',
    hint: 'Output bridges computer data to human senses.',
    slideRef: 'Lecture 2 · Slide 7',
  },
  'cis-l2-q6': {
    topic: 'Software Categories',
    question: 'Which software category includes operating systems and device drivers?',
    highlightPhrase: 'operating systems and device drivers',
    options: [
      'Application Software',
      'Core System Software',
      'Input Hardware Tools',
      'Graphic Design Apps',
    ],
    explanation:
      'System Software manages hardware resources and provides the platform for running applications; key examples are operating systems and drivers.',
    hint: 'The foundational software layer that controls hardware.',
    slideRef: 'Lecture 2 · Slide 8',
  },
  'cis-l2-q7': {
    topic: 'Application Software',
    question: 'Which set contains examples of Application Software that help users perform specific tasks?',
    highlightPhrase: 'Application Software',
    options: [
      'Word processing, spreadsheets, and graphic design',
      'Hardware device drivers and kernel modules only',
      'Read-only memory chips and processor registers',
      'Low-level motherboard firmware and BIOS loaders',
    ],
    explanation:
      'Application software enables users to complete specific tasks like word processing, spreadsheets, and graphic design.',
    hint: 'End-user tools for writing, calculating, or designing.',
    slideRef: 'Lecture 2 · Slide 8',
  },
  'cis-l2-q8': {
    topic: 'Most Popular Operating Systems',
    question: 'Which three operating systems were listed as the most popular in Lecture 2, Slide 12?',
    highlightPhrase: 'three most popular operating systems',
    options: [
      'Microsoft Windows, Apple Macintosh, and Unix',
      'Microsoft Word, Microsoft Excel, and PowerPoint',
      'Google Chrome, Mozilla Firefox, and Opera Mini',
      'ICDL, IC³ Core, and Stardom SCAI certificates',
    ],
    explanation:
      'Lecture 2 lists the three most popular operating systems as: 1. Microsoft Windows, 2. Apple Macintosh, and 3. Unix.',
    hint: 'Major computer OS platforms, not office apps or browsers.',
    slideRef: 'Lecture 2 · Slide 12',
  },
  'cis-l2-q9': {
    topic: 'Windows Versions',
    question:
      'Windows XP, Windows Vista, Windows 7, Windows 10, and Windows 11 are all versions of the Microsoft Windows operating system.',
    highlightPhrase: 'versions of Microsoft Windows',
    options: ['True', 'False'],
    explanation:
      'True — Slide 14 traces Windows versions from Windows 95, 98, 2000, XP, Vista, 7, 8, and 8.1 through Windows 10 and Windows 11.',
    hint: 'Check the Windows version list from Slide 14.',
    slideRef: 'Lecture 2 · Slide 14',
  },
  'cis-l2-q10': {
    topic: 'File Explorer Options',
    question: 'What can you configure inside Windows "File Explorer Options"?',
    highlightPhrase: 'File Explorer Options',
    options: [
      'Showing hidden files and extensions, and folder opening',
      'Adjusting LED monitor color resolution and brightness',
      'Installing a 3D printer driver over wireless Bluetooth',
      'Inserting a pie chart and formatting tables inside Word',
    ],
    explanation:
      'File Explorer Options controls whether folders open in the same or new window, shows/hides hidden items and extensions, manages recent history, and restores defaults.',
    hint: 'Controls folder browsing behavior and hidden file visibility.',
    slideRef: 'Lecture 2 · Slide 19',
  },
  'cis-l2-q11': {
    topic: 'Hiding Folders in Windows',
    question: 'How do you hide a folder on Windows according to Lecture 2?',
    highlightPhrase: 'hide a folder',
    options: [
      'Right-click the folder → Properties → check Hidden',
      'Double-click the folder → press the Delete shortcut',
      'Drag and drop the folder straight into a web browser',
      'Change the desktop wallpaper under Personalize menu',
    ],
    explanation:
      'To hide a folder, right-click it, open Properties (or press Alt+Enter), and check the Hidden attribute.',
    hint: 'The checkbox is inside the folder Properties dialog.',
    slideRef: 'Lecture 2 · Slide 20',
  },
  'cis-l2-q12': {
    topic: 'Login Settings & User Accounts',
    question: 'When should you use "Manage another account / Add a new user" in login settings?',
    highlightPhrase: 'Add a new user',
    options: [
      'When multiple users share one PC and need separate accounts',
      'When changing font style and text sizing in Microsoft Word',
      'When zooming in or out on a webpage inside Microsoft Edge',
      'When connecting a new optical scanner or printer to the PC',
    ],
    explanation:
      'When multiple people share a computer, adding separate user accounts keeps each person’s files and preferences organized and private.',
    hint: 'Designed for multi-user access on one PC.',
    slideRef: 'Lecture 2 · Slide 25',
  },
  'cis-l2-q13': {
    topic: 'Web Browsers & Edge Shortcuts',
    question:
      'In Microsoft Edge shown in Lecture 2, which shortcut opens a new tab and what does Zoom control?',
    highlightPhrase: 'opens a new tab and Zoom',
    options: [
      'Ctrl + P opens a new tab, and Zoom clears browsing history',
      'Ctrl + T opens a new tab, and Zoom resizes the webpage view',
      'Ctrl + H opens a new tab, and Zoom closes the entire browser',
      'Ctrl + J opens a new tab, and Zoom prints the active webpage',
    ],
    explanation:
      'Ctrl + T opens a new tab, while Zoom adjusts page magnification. Ctrl+H opens History, Ctrl+J opens Downloads, and Ctrl+P prints.',
    hint: 'T stands for Tab.',
    slideRef: 'Lecture 2 · Slide 28',
  },
  'cis-l2-q14': {
    topic: 'Monitors & Printers',
    question: 'Which modern monitor technologies and printer types were covered in Lecture 2?',
    highlightPhrase: 'monitor technologies and printer types',
    options: [
      'LCD or LED monitors, and inkjet, laser, and 3D printers',
      'RAM or ROM monitors, and solid-state SSD printers only',
      'Optical sensor monitors, and ergonomic mechanical printers',
      'Unix terminal monitors, and Microsoft Edge browser printers',
    ],
    explanation:
      'Modern monitors use LCD or LED technology for high resolution and clarity, while printers include inkjet, laser, and 3D models.',
    hint: 'Recall LCD/LED displays and three main printer classes.',
    slideRef: 'Lecture 2 · Slide 33',
  },

  // =========================================================================
  // LECTURE 3 (14 questions)
  // =========================================================================
  'cis-l3-q1': {
    topic: 'Role of the Operating System',
    question:
      'An operating system acts as an intermediary between hardware and users, enabling applications to run and managing files and resources smoothly.',
    highlightPhrase: 'intermediary between hardware and users',
    options: ['True', 'False'],
    explanation:
      'True — the OS bridges computer hardware and users so applications, files, and system resources operate reliably.',
    hint: 'Without an OS, users cannot easily interact with hardware.',
    slideRef: 'Lecture 3 · Slide 3',
  },
  'cis-l3-q2': {
    topic: 'uShareCloud Free Storage',
    question: 'How much free cloud storage does uShareCloud provide upon registration in Lecture 3?',
    highlightPhrase: 'free cloud storage in uShareCloud',
    options: ['2 GB free', '5 GB free', '20 GB free', '500 GB free'],
    explanation:
      'uShareCloud provides 20 GB of free cloud storage after registering and confirming your email, supporting file uploads and shareable links.',
    hint: 'Twenty gigabytes of free space.',
    slideRef: 'Lecture 3 · Slide 7',
  },
  'cis-l3-q3': {
    topic: 'Microsoft Paint Graphics Tool',
    question:
      'When creating a handwritten signature in Paint, which tool trims away extra space after selecting the signature with the Rectangle tool?',
    highlightPhrase: 'trims away extra space in Paint',
    options: ['Image Crop tool', 'Thesaurus lookup', 'Format Painter tool', 'Line Spacing tool'],
    explanation:
      'After drawing with Brush/Pen and selecting with Rectangle, click Crop to trim around the signature before saving as PNG, JPEG, BMP, or GIF.',
    hint: 'Cuts the image edges down to the selected box.',
    slideRef: 'Lecture 3 · Slide 16',
  },
  'cis-l3-q4': {
    topic: 'Four Key Functions of an OS',
    question: 'What are the four key functions of an operating system listed in Lecture 3, Slide 19?',
    highlightPhrase: 'four key functions of an operating system',
    options: [
      'Managing processes, memory, hardware devices, and files',
      'Text formatting, spell checking, thesaurus, and printing',
      'Page zooming, smooth scrolling, browsing, and downloads',
      'Inserting images, merging cells, footers, and page margins',
    ],
    explanation:
      'The four core OS functions are process management, memory management, device management, and file management.',
    hint: 'Covers processes, memory, devices, and files.',
    slideRef: 'Lecture 3 · Slide 19',
  },
  'cis-l3-q5': {
    topic: 'OS User Interfaces',
    question: 'How does a Graphical User Interface (GUI) differ from a command-line interface?',
    highlightPhrase: 'GUI vs. command-line interface',
    options: [
      'GUI is visually user-friendly, while CLI offers advanced control',
      'Command-line interfaces use graphical icons without typed commands',
      'Graphical interfaces exist only on phones and never on desktops',
      'Both user interfaces are built solely for editing images in Paint',
    ],
    explanation:
      'A GUI offers an intuitive visual interface for everyday users, while a command-line interface delivers advanced low-level control.',
    hint: 'GUI stands for Graphical User Interface.',
    slideRef: 'Lecture 3 · Slide 19',
  },
  'cis-l3-q6': {
    topic: 'OS Security & Regular Updates',
    question: 'What are core OS security features, and why are regular OS updates important?',
    highlightPhrase: 'OS security features and regular updates',
    options: [
      'Authentication, encryption, and firewalls; updates improve speed and security',
      'System updates only adjust desktop icon colors without any security impact',
      'Firewalls strictly speed up local printers, while updates pause networking',
      'Regular system updates automatically erase user files and reset passwords',
    ],
    explanation:
      'Operating systems safeguard computers through authentication, encryption, and firewalls, while regular updates improve performance, patch bugs, and strengthen security.',
    hint: 'Combines three protection layers with ongoing system patches.',
    slideRef: 'Lecture 3 · Slide 20',
  },
  'cis-l3-q7': {
    topic: 'OS Summary Equation',
    question: 'According to the summary equation on Slide 21, what four elements define an Operating System?',
    highlightPhrase: 'summary equation of an Operating System',
    options: [
      'Control + Interface + Security + File management',
      'LCD Monitor + Optical Mouse + Keyboard + Printer',
      'Raw Data + System Fonts + Colors + Data Tables',
      'Web Browser + Email Client + Cloud + Paint App',
    ],
    explanation:
      'Slide 21 summarizes the operating system as: OS = control + interface + security + file management.',
    hint: 'Four core pillars summarizing everything an OS delivers.',
    slideRef: 'Lecture 3 · Slide 21',
  },
  'cis-l3-q8': {
    topic: 'File Extensions & Paths',
    question: 'What is the purpose of a file extension (like .docx or .jpg) versus a file path?',
    highlightPhrase: 'file extension vs. file path',
    options: [
      'Extension identifies file type, while path shows folder location',
      'Extension sets monitor size, while path measures Internet speed',
      'Both tools exist solely to reset passwords and adjust audio',
      'Extension names an empty folder, while path lists system fonts',
    ],
    explanation:
      'File extensions (.docx, .xlsx, .jpg) identify the file type, while a file path (e.g., C:\\Users\\Documents\\Report.docx) shows where the file lives in the folder hierarchy.',
    hint: 'Extension reveals type; path reveals folder address.',
    slideRef: 'Lecture 3 · Slide 22',
  },
  'cis-l3-q9': {
    topic: 'File Operations & Recycle Bin',
    question:
      'Copying creates a duplicate of a file in another location, whereas deleting removes a file that may still be recoverable from the Recycle Bin.',
    highlightPhrase: 'recoverable from the Recycle Bin',
    options: ['True', 'False'],
    explanation:
      'True — copying duplicates a file without removing the original, and deleted files are typically sent to the Recycle Bin where they can be restored.',
    hint: 'Recall standard file operations and Recycle Bin recovery.',
    slideRef: 'Lecture 3 · Slide 23',
  },
  'cis-l3-q10': {
    topic: 'OS File Managers',
    question: 'What are the built-in file managers for Windows and macOS respectively?',
    highlightPhrase: 'file managers for Windows and macOS',
    options: [
      'File Explorer on Windows, and Finder on macOS',
      'Microsoft Paint on Windows, and Word on macOS',
      'Microsoft Edge on Windows, and Chrome on macOS',
      'Microsoft Outlook on Windows, and Access on macOS',
    ],
    explanation:
      'Windows uses File Explorer and macOS uses Finder to organize, search, and manage files and folders.',
    hint: 'File Explorer for Windows, Finder for macOS.',
    slideRef: 'Lecture 3 · Slide 55',
  },
  'cis-l3-q11': {
    topic: 'Microsoft Office History & Word Features',
    question:
      'In which year was the first version of Microsoft Office released, and which Word feature looks up word alternatives without leaving the program?',
    highlightPhrase: 'first version of Microsoft Office and word alternatives',
    options: [
      '1988, and the Thesaurus feature',
      '2010, and the Paint editor tool',
      '1995, and the Night light feature',
      '2005, and the Recycle Bin feature',
    ],
    explanation:
      'Microsoft Office was first released in 1988, and Word’s built-in Thesaurus lets writers look up synonyms and alternatives directly inside the app.',
    hint: 'Late 1980s + built-in synonym lookup tool.',
    slideRef: 'Lecture 3 · Slide 27',
  },
  'cis-l3-q12': {
    topic: 'Word Page Background Fill Effects',
    question:
      'Under Design → Page Color → Fill Effects in Microsoft Word, what are the four available fill tabs?',
    highlightPhrase: 'four available fill tabs in Fill Effects',
    options: [
      'Gradient, Texture, Pattern, and Picture',
      'Font Style, Size, Underline, and Center',
      'File Name, Size, Item Type, and Date',
      'Data Input, Process, Storage, and Output',
    ],
    explanation:
      'The Fill Effects dialog in Word provides four tabs to style page backgrounds: Gradient, Texture, Pattern, and Picture.',
    hint: 'Four visual background styles starting with Gradient and ending with Picture.',
    slideRef: 'Lecture 3 · Slide 36',
  },
  'cis-l3-q13': {
    topic: 'Format Painter in Word',
    question: 'What does the "Format Painter" tool do in Microsoft Word?',
    highlightPhrase: 'Format Painter',
    options: [
      'Switches the page layout from Portrait to Landscape',
      'Copies styling from selected text onto another text',
      'Draws a handwritten signature and saves it as a PNG',
      'Deletes every table and chart on the current page',
    ],
    explanation:
      'Format Painter copies visual styling (font, color, size, effects) from selected text and applies it quickly to another passage.',
    hint: 'Its paintbrush icon copies styling rather than words.',
    slideRef: 'Lecture 3 · Slide 41',
  },
  'cis-l3-q14': {
    topic: 'Page Orientation in Word',
    question: 'Which tab switches Word page orientation between Portrait and Landscape?',
    highlightPhrase: 'Portrait and Landscape',
    options: [
      'Review tab → Spelling Check',
      'Layout tab → Orientation',
      'File tab → Open Document',
      'Mailings tab → Start Merge',
    ],
    explanation:
      'Navigate to Layout → Orientation to toggle a Word document between vertical Portrait and horizontal Landscape orientation.',
    hint: 'Located on the tab controlling page setup and layout.',
    slideRef: 'Lecture 3 · Slide 53',
  },

  // =========================================================================
  // LECTURE 4 (14 questions)
  // =========================================================================
  'cis-l4-q1': {
    topic: 'Word Ribbon Interface',
    question: 'How does the Ribbon organize commands in the Microsoft Word interface?',
    highlightPhrase: 'Ribbon in Microsoft Word',
    options: [
      'Organizes commands into tabs holding groups of related tools',
      'Displays the word count and page number along the bottom bar',
      'Automatically uploads documents to free uShareCloud storage',
      'Installs new operating systems and updates hardware drivers',
    ],
    explanation:
      'The Ribbon groups commands under tabs (Home for formatting, Insert for images/tables, Design, Layout, Review), making tools quick to locate.',
    hint: 'The top tabbed command bar of Word.',
    slideRef: 'Lecture 4 · Slide 8',
  },
  'cis-l4-q2': {
    topic: 'Quick Access Toolbar',
    question: 'Where is the Quick Access Toolbar located in Word, and which shortcuts does it typically hold?',
    highlightPhrase: 'Quick Access Toolbar',
    options: [
      'At the bottom bar, displaying live word count and document language',
      'At the top bar, holding frequent shortcuts like Save, Undo, and Redo',
      'On the right margin, used exclusively for merging and sizing tables',
      'Inside the Print dialog, used only to choose printers and paper size',
    ],
    explanation:
      'Positioned at the top of the Word window, the Quick Access Toolbar gives one-click access to frequent actions such as Save, Undo, and Redo.',
    hint: 'Top bar for rapid repeated commands.',
    slideRef: 'Lecture 4 · Slide 9',
  },
  'cis-l4-q3': {
    topic: 'Word Status Bar',
    question: 'What details appear on the Status Bar at the bottom of the Word window?',
    highlightPhrase: 'Status Bar',
    options: [
      'Page number, word count, and language',
      'Hard drive capacity and processor speed',
      'Built-in resume and report templates',
      'Chart, SmartArt, and image commands',
    ],
    explanation:
      'The Status Bar sits at the bottom of Word and shows live document details: page number, word count, and language settings.',
    hint: 'Live document indicators along the bottom bar.',
    slideRef: 'Lecture 4 · Slide 9',
  },
  'cis-l4-q4': {
    topic: 'Word Navigation Pane',
    question:
      'The Navigation Pane helps users move quickly through headings, pages, or search results inside a Word document.',
    highlightPhrase: 'Navigation Pane',
    options: ['True', 'False'],
    explanation:
      'True — the Navigation Pane lets you jump directly to headings, pages, or matched search terms in long documents.',
    hint: 'Designed for rapid jumping across sections and pages.',
    slideRef: 'Lecture 4 · Slide 11',
  },
  'cis-l4-q5': {
    topic: 'Templates & File Formats',
    question: 'Which file format is best for editing a Word document versus sharing it?',
    highlightPhrase: 'editing vs. sharing format',
    options: [
      '.docx for editing, and .pdf for sharing',
      '.pdf for editing, and .bmp for sharing',
      '.jpg for editing, and .xlsx for sharing',
      '.mp3 for editing, and .gif for sharing',
    ],
    explanation:
      'Save documents as .docx to keep them fully editable in Word, and export to .pdf when sharing a fixed-layout copy.',
    hint: 'Standard Word document extension for editing, PDF for sharing.',
    slideRef: 'Lecture 4 · Slide 13',
  },
  'cis-l4-q6': {
    topic: 'Cloud Saving & AutoSave',
    question: 'When does AutoSave work in Word, and what is the advantage of saving to OneDrive?',
    highlightPhrase: 'AutoSave and OneDrive',
    options: [
      'AutoSave runs on cloud files, and OneDrive allows access anywhere',
      'AutoSave works only offline, and OneDrive blocks outside devices',
      'OneDrive handles paper printing only, with no cloud syncing tool',
      'AutoSave works only in Paint and is unavailable in Microsoft Word',
    ],
    explanation:
      'Saving to OneDrive lets you access your files from any device, while AutoSave continuously saves your edits on cloud-stored documents.',
    hint: 'AutoSave is powered by cloud-hosted documents.',
    slideRef: 'Lecture 4 · Slide 14',
  },
  'cis-l4-q7': {
    topic: 'Paragraph Formatting & Alignment',
    question: 'What are the four alignment options included under Paragraph Formatting in Word?',
    highlightPhrase: 'four alignment options',
    options: [
      'Left, right, center, and justify',
      'Gradient, texture, pattern, and art',
      'Portrait, landscape, square, and tight',
      'Save, undo, redo, and quick print',
    ],
    explanation:
      'Paragraph formatting covers line spacing, indentation, and four text alignments: left, right, center, and justify.',
    hint: 'Left, right, centered, and full-width justified lines.',
    slideRef: 'Lecture 4 · Slide 15',
  },
  'cis-l4-q8': {
    topic: 'Table Layout Operations',
    question: 'Under Table Layout in Word, what do Merge Cells and Split Cells do?',
    highlightPhrase: 'Merge Cells and Split Cells',
    options: [
      'Merge combines cells into one, while Split divides a cell',
      'Merge deletes the whole table, while Split tints cell fills',
      'Merge adds a new page number, while Split adds a top header',
      'Both commands exclusively rotate text vertically in cells',
    ],
    explanation:
      'Merge Cells combines selected cells into a single cell, Split Cells breaks a cell into smaller rows/columns, and Split Table separates one table into two.',
    hint: 'Merge unites cells; Split divides them.',
    slideRef: 'Lecture 4 · Slide 22',
  },
  'cis-l4-q9': {
    topic: 'Rotating Text in Tables',
    question: 'Which Table Layout tool rotates text vertically inside a table cell?',
    highlightPhrase: 'rotates text vertically inside a table cell',
    options: ['Text Direction', 'Line Spacing', 'Page Margins', 'Change Colors'],
    explanation:
      'The Text Direction command on the Table Layout tab rotates cell text vertically or horizontally and pairs neatly with center alignment.',
    hint: 'The command name literally means the direction of text.',
    slideRef: 'Lecture 4 · Slide 28',
  },
  'cis-l4-q10': {
    topic: 'Inserting an Object for Signatures',
    question: 'Which menu path in Lecture 4 is used to draw a signature directly below a table in Word?',
    highlightPhrase: 'draw a signature directly below a table',
    options: [
      'Insert tab → Object',
      'Layout tab → Margins',
      'Review → Word Count',
      'Design → Page Borders',
    ],
    explanation:
      'Slide 30 demonstrates inserting a drawn signature beneath a table via Insert → Object → Object....',
    hint: 'Inserted as an embedded Object from the Insert tab.',
    slideRef: 'Lecture 4 · Slide 30',
  },
  'cis-l4-q11': {
    topic: 'SmartArt & Wrap Text',
    question: 'After inserting a SmartArt diagram in Word, which setting lets you move it freely around the page?',
    highlightPhrase: 'move SmartArt freely around the page',
    options: [
      'Layout → Wrap Text → Square',
      'File → Save As → Copy File',
      'Home → Format Painter Tool',
      'Insert → Page Number → End',
    ],
    explanation:
      'Setting Layout → Wrap Text → Square lets you reposition SmartArt freely across the page, and SmartArt Design → Change Colors updates its palette.',
    hint: 'Uses the Wrap Text setting under Layout.',
    slideRef: 'Lecture 4 · Slide 35',
  },
  'cis-l4-q12': {
    topic: 'Margins & Line Spacing',
    question: 'What is the standard default margin size in Word, and what does Line Spacing define?',
    highlightPhrase: 'default margin size and Line Spacing',
    options: [
      'One inch per side, and Line Spacing is the gap between lines',
      'Five inches per side, and Line Spacing is the gap between pages',
      'Zero inches always, and Line Spacing sets overall table width',
      'Locked default values that cannot be modified inside MS Word',
    ],
    explanation:
      'Word margins default to 1 inch on top, bottom, left, and right (adjustable via Layout → Margins), and Line Spacing controls the vertical distance between lines inside a paragraph.',
    hint: 'Standard margins are one inch per side.',
    slideRef: 'Lecture 4 · Slide 42',
  },
  'cis-l4-q13': {
    topic: 'Excel-Backed Charts in Word',
    question:
      'When inserting a chart (such as a Line or Pie chart) via Insert → Chart in Word, its data values are edited inside an embedded Excel table.',
    highlightPhrase: 'edited inside an embedded Excel table',
    options: ['True', 'False'],
    explanation:
      'True — Word opens an embedded Excel spreadsheet whenever you insert a Line, Pie, or other chart so you can customize its numbers and categories directly.',
    hint: 'Word integrates with Excel to drive chart numbers.',
    slideRef: 'Lecture 4 · Slide 45',
  },
  'cis-l4-q14': {
    topic: 'Headers, Footers & Page Numbers',
    question: 'Which Microsoft Word tab is used to add a Header, Footer, and Page Number?',
    highlightPhrase: 'add a Header, Footer, and Page Number',
    options: ['Insert tab', 'Review tab', 'View menu', 'Table tab'],
    explanation:
      'Headers, Footers, and Page Numbers are all added from the Insert tab in Microsoft Word.',
    hint: 'Every new element added to a document lives under the Insert tab.',
    slideRef: 'Lecture 4 · Slide 48',
  },

  // =========================================================================
  // LECTURE 5 (14 questions)
  // =========================================================================
  'cis-l5-q1': {
    topic: 'Value of Advanced Word Features',
    question:
      'What do advanced Microsoft Word features (tables, images, and headers/footers) allow users to achieve according to Lecture 5?',
    highlightPhrase: 'advanced Microsoft Word features',
    options: [
      'Organize data, boost visual appeal, and keep consistency',
      'Run operating systems, update firewalls, and scan drives',
      'Delete hidden items and format disks from File Explorer',
      'Create new Windows user accounts and manage system keys',
    ],
    explanation:
      'Slide 3 explains that tables, images, and headers/footers let users organize information, boost visual appeal, and maintain page-to-page consistency for academic reports, business proposals, and professional presentations.',
    hint: 'Combines organization, visual appeal, and consistency across pages.',
    slideRef: 'Lecture 5 · Slide 3',
  },
  'cis-l5-q2': {
    topic: 'Lecture 5 Goals & Outcomes',
    question: 'What are the three core advanced Microsoft Word topics covered in Lecture 5?',
    highlightPhrase: 'three core advanced Microsoft Word topics',
    options: [
      'Tables, Images, and Headers/Footers',
      'Control Panel, Fonts, and Night Light',
      'Web Browsers, Email, and Databases',
      'RAM Memory, ROM Chips, and the CPU',
    ],
    explanation:
      'Lecture 5 aims to build mastery of three advanced Word skills: creating and formatting tables, inserting and editing images, and designing headers and footers.',
    hint: 'Three pillars of professional Word documents.',
    slideRef: 'Lecture 5 · Slide 4',
  },
  'cis-l5-q3': {
    topic: 'Introduction to Tables & Uses',
    question: 'How do tables organize information in Word, and what are they especially useful for on Slide 7?',
    highlightPhrase: 'organize information in tables',
    options: [
      'In rows and columns for easy reading and comparison',
      'In sequential audio tracks for recording live talks',
      'In compressed archive files to save hard disk space',
      'In clickable web hyperlinks for opening online pages',
    ],
    explanation:
      'Tables organize information into rows and columns so data is easier to read and compare — ideal for schedules, statistics, and structured content.',
    hint: 'Rows + columns make comparison effortless.',
    slideRef: 'Lecture 5 · Slide 7',
  },
  'cis-l5-q4': {
    topic: 'Creating a Table in Word',
    question:
      'When creating a table via Insert → Table in Word, you can select the number of rows and columns or draw a custom table.',
    highlightPhrase: 'select rows and columns or draw a custom table',
    options: ['True', 'False'],
    explanation:
      'True — Insert → Table lets you pick exact row/column counts or draw a custom table, and Word provides table styles with colors, borders, shading, alignment, and design themes.',
    hint: 'Check the Creating a Table section on Slide 7.',
    slideRef: 'Lecture 5 · Slide 7',
  },
  'cis-l5-q5': {
    topic: 'Resizing & Sorting Table Data',
    question:
      'How do you resize table rows and columns in Word, and in which two ways can tables sort data?',
    highlightPhrase: 'resize rows and columns and sort data',
    options: [
      'By dragging borders, with alphabetical or numerical sorting',
      'By deleting and rebuilding tables, with no sorting options',
      'By pressing the Escape key, sorting strictly by cell color',
      'By exporting tables to Paint and resizing them with brushes',
    ],
    explanation:
      'Dragging borders resizes rows and columns neatly for readability, while table sorting orders data alphabetically or numerically to simplify analysis.',
    hint: 'Drag borders to resize + sort alphabetically or numerically.',
    slideRef: 'Lecture 5 · Slide 8',
  },
  'cis-l5-q6': {
    topic: 'Purpose of Merging & Splitting Cells',
    question: 'According to Slide 8, what is the specific purpose of merging cells versus splitting cells?',
    highlightPhrase: 'merging cells versus splitting cells',
    options: [
      'Merge cells to create headings, or split for detailed data',
      'Merge cells to delete tables, or split to add page numbers',
      'Merge cells to shrink text, or split to change page colors',
      'Merge cells to crop photos, or split to add image shadows',
    ],
    explanation:
      'Slide 8 states: merge cells to create headings, or split them to display detailed data.',
    hint: 'Merge for headings; split for detailed entries.',
    slideRef: 'Lecture 5 · Slide 8',
  },
  'cis-l5-q7': {
    topic: 'Table Design Tools & Reflection',
    question: 'Which table design tools does Word offer, and how do tables improve plain text?',
    highlightPhrase: 'table design tools',
    options: [
      'Shading, borders, and quick styles; turn plain text into structure',
      'Encryption, firewalls, and logins; make document text less legible',
      'Cropping, reflections, and shadows; hide sensitive text entries',
      'Page zooming and scrolling tools; have no impact on organization',
    ],
    explanation:
      'Word provides shading, borders, and quick styles to enhance table appearance, and tables convert plain text into structured information that improves clarity.',
    hint: 'Three visual design tools + turning plain text into structured clarity.',
    slideRef: 'Lecture 5 · Slide 9',
  },
  'cis-l5-q8': {
    topic: 'Summary of Tables',
    question: 'According to the summary equation on Slide 10, what three elements equal "Tables"?',
    highlightPhrase: 'Summary of Tables equation',
    options: [
      'Structure + Clarity + Organization',
      'Engagement + Clarity + Visual Design',
      'Control + Interface + System Security',
      'Raw Data + Hardware + Work Processes',
    ],
    explanation:
      'Slides 10–11 summarize tables with the equation: Tables = structure + clarity + organization.',
    hint: 'Distinguish the Tables equation from the Images equation.',
    slideRef: 'Lecture 5 · Slide 10',
  },
  'cis-l5-q9': {
    topic: 'Resizing Images & Aspect Ratio',
    question:
      'When dragging an image’s corners to resize it in Word, which key should you hold to maintain the aspect ratio?',
    highlightPhrase: 'maintain the aspect ratio',
    options: ['Shift key', 'Delete key', 'Enter key', 'Escape key'],
    explanation:
      'Slide 12 instructs clicking and dragging image corners to resize while holding the Shift key to maintain the aspect ratio.',
    hint: 'The modifier key that keeps width and height proportional.',
    slideRef: 'Lecture 5 · Slide 12',
  },
  'cis-l5-q10': {
    topic: 'Image Positioning Layout Options',
    question: 'Which four layout options are listed on Slide 12 to control image placement in a Word document?',
    highlightPhrase: 'four layout options to control image placement',
    options: [
      'Inline, square, tight, and behind text',
      'Left, right, center, and full justify',
      'Gradient, texture, pattern, and image',
      'Portrait, landscape, custom, and wide',
    ],
    explanation:
      'Slide 12 specifies four positioning layout options for images: inline, square, tight, and behind text.',
    hint: 'Options defining how an image sits relative to surrounding text.',
    slideRef: 'Lecture 5 · Slide 12',
  },
  'cis-l5-q11': {
    topic: 'Image Visual Formatting Effects',
    question: 'Which visual effects are listed on Slide 12 to enhance images inserted via Insert → Pictures?',
    highlightPhrase: 'visual effects to enhance images',
    options: [
      'Borders, shadows, and reflections',
      'Alphabetical and numerical sorting',
      'Automatic page numbers and dates',
      'Hiding folders and swapping clicks',
    ],
    explanation:
      'After inserting images via Insert → Pictures (from your computer or online sources), Word lets you apply borders, shadows, and reflections.',
    hint: 'Three visual enhancements framing or echoing an image.',
    slideRef: 'Lecture 5 · Slide 12',
  },
  'cis-l5-q12': {
    topic: 'Cropping & Online Picture Sources',
    question:
      'What is the purpose of cropping images, and from which two sources can Word insert online pictures directly?',
    highlightPhrase: 'cropping images and online picture sources',
    options: [
      'Removes unwanted parts; online images come from Bing or stock',
      'Changes page layout; online images come from the Recycle Bin',
      'Merges table cells; online images come from Control Panel',
      'Deletes headers/footers; Word blocks inserting online images',
    ],
    explanation:
      'Cropping removes unwanted edges to focus on key content, wrapping text lets text flow naturally around images, and Word inserts online pictures directly from Bing search or stock images.',
    hint: 'Microsoft’s search engine + built-in stock image library.',
    slideRef: 'Lecture 5 · Slide 13',
  },
  'cis-l5-q13': {
    topic: 'Summary of Images',
    question: 'What is the summary equation for "Images" given on Slide 14 of Lecture 5?',
    highlightPhrase: 'Summary of Images equation',
    options: [
      'Images = Engagement + Clarity + Design',
      'Images = Structure + Clarity + Organization',
      'Images = Control + Interface + Security',
      'Images = Rows + Columns + Numeric Sort',
    ],
    explanation:
      'Slide 14 notes that images make documents more engaging and visually appealing, summarized as: Images = engagement + clarity + design.',
    hint: 'Combines engagement, clarity, and design.',
    slideRef: 'Lecture 5 · Slide 14',
  },
  'cis-l5-q14': {
    topic: 'Headers, Footers & Page Numbers',
    question:
      'Headers appear at the top of pages and footers at the bottom to show consistent details like titles or dates, and page numbers are commonly added in footers for navigation and organization.',
    highlightPhrase: 'page numbers are commonly added in footers',
    options: ['True', 'False'],
    explanation:
      'True — Insert → Header/Footer lets you pick built-in or custom designs for titles, dates, or page numbers, with page numbers commonly placed in footers for easy navigation and organization.',
    hint: 'Review the Headers and Footers overview on Slide 15.',
    slideRef: 'Lecture 5 · Slide 15',
  },
};
