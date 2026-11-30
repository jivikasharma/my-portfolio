import type {
  AchievementItem,
  ContactLinks,
  EducationItem,
  ProjectItem,
  SaiTask,
  SkillCategory,
} from '../types/portfolio';

export const PERSONAL_PROFILE = {
  name: 'Jivika Sharma',
  headline: 'AI & Software Engineering Undergraduate',
  tagline:
    'Building reliable software, verifiable open-source tooling, and research-driven AI applications.',
  degree: 'BTech in Computer Science and Engineering (Artificial Intelligence)',
  institution:
    'Ajeenkya D Y Patil University, Pune, in collaboration with Newton School of Technology',
  academicStatus: 'First-year undergraduate student · Class of 2030',
  aboutParagraph:
    'I am Jivika Sharma, a first-year BTech Computer Science and Engineering (Artificial Intelligence) student at Ajeenkya D Y Patil University, Pune, in collaboration with Newton School of Technology (Class of 2030). My work spans Python, software development, AI-powered applications, ten verified S&AI Git pull requests, Silent SOS (Romajimu), and product research for Tilth AI and SecureIKE AI. I aim to deepen my AI and software engineering foundations through internships, open-source contributions, and practical problem-solving.',
  interests: [
    'Artificial Intelligence & Machine Learning',
    'Python Programming',
    'Software Development',
    'AI-Powered Applications',
    'Open-Source Software Development',
    'Research & Feature Planning',
    'Practical Real-World Problem Solving',
    'Hackathons & Collaborative Engineering',
  ],
  objectives: [
    'Strengthen core software engineering and AI engineering skills',
    'Gain practical industry experience through engineering internships',
    'Contribute consistently to open-source repositories with verifiable quality',
    'Build dependable, user-centered AI-powered applications',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description:
      'Languages written directly in committed application code, verification scripts, and this portfolio.',
    items: [
      {
        name: 'JavaScript (ES6+)',
        scope: 'personal',
        evidenceSummary:
          'Authored 3,283 lines across 17 files in Romajimu (Silent SOS) covering hooks, validation, retry utilities, AI service, and screens.',
        evidenceLabel: 'Romajimu commit 02f74fa',
        evidenceUrl: 'https://github.com/r0hit2007/Romajimu/commit/02f74fa',
        isExternal: true,
      },
      {
        name: 'Python',
        scope: 'personal',
        evidenceSummary:
          'Wrote check.py verification scripts validating Git states, branches, files, and error cases across all 10 S&AI pull requests; proposed core backend/ML language in SecureIKE AI.',
        evidenceLabel: 'S&AI PR #61 (check.py)',
        evidenceUrl: 'https://github.com/S-AI-Projects/tips/pull/61',
        isExternal: true,
      },
      {
        name: 'TypeScript',
        scope: 'personal',
        evidenceSummary:
          'Used strict TypeScript across all components and data schemas in this portfolio; also proposed for the SecureIKE AI dashboard.',
        evidenceLabel: 'Portfolio & SecureIKE AI',
        evidenceUrl: '#projects',
        isExternal: false,
      },
    ],
  },
  {
    id: 'web-mobile',
    title: 'Web & Mobile Development',
    description:
      'UI frameworks and mobile patterns applied in Silent SOS and this responsive web application.',
    items: [
      {
        name: 'React Native & Expo',
        scope: 'personal',
        evidenceSummary:
          'Overhauled ContactsScreen.js, SupportScreen.js, UIElements.js (SkeletonCard, EmptyState), KeyboardAvoidingView modals, and expo-constants integration.',
        evidenceLabel: 'Romajimu commit 02f74fa',
        evidenceUrl: 'https://github.com/r0hit2007/Romajimu/commit/02f74fa',
        isExternal: true,
      },
      {
        name: 'React',
        scope: 'personal',
        evidenceSummary:
          'Built reusable typed React components in this portfolio; proposed as the frontend framework for Tilth AI and SecureIKE AI.',
        evidenceLabel: 'GitHub profile & Projects',
        evidenceUrl: 'https://github.com/jivikasharma',
        isExternal: true,
      },
      {
        name: 'Tailwind CSS',
        scope: 'personal',
        evidenceSummary:
          'Implemented responsive layout, accessible contrast, and custom theme tokens for this portfolio; proposed for SecureIKE AI.',
        evidenceLabel: 'Projects architecture',
        evidenceUrl: '#projects',
        isExternal: false,
      },
      {
        name: 'HTML & CSS',
        scope: 'personal',
        evidenceSummary:
          'Structured semantic HTML, smooth scrolling, CSS transitions, and responsive breakpoints in this portfolio.',
        evidenceLabel: 'Portfolio source',
        evidenceUrl: '#about',
        isExternal: false,
      },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI and Machine Learning',
    description:
      'Implemented LLM integration and prompt engineering alongside proposed ML architectures.',
    items: [
      {
        name: 'Covert Prompt Engineering & Sanitization',
        scope: 'personal',
        evidenceSummary:
          'Designed 5 scenario presets, enforced a 160-character SMS ceiling, banned distress trigger words, and built output sanitization in aiService.js.',
        evidenceLabel: 'Romajimu aiService.js',
        evidenceUrl: 'https://github.com/r0hit2007/Romajimu/commit/02f74fa',
        isExternal: true,
      },
      {
        name: 'Gemma 4 31B (HuggingFace Router)',
        scope: 'personal',
        evidenceSummary:
          'Integrated google/gemma-4-31B-it:novita via router.huggingface.co/v1 with 9s timeout, retry backoff, and offline template fallback.',
        evidenceLabel: 'Romajimu commit 02f74fa',
        evidenceUrl: 'https://github.com/r0hit2007/Romajimu/commit/02f74fa',
        isExternal: true,
      },
      {
        name: 'scikit-learn, XGBoost & LLM Explanation Layer',
        scope: 'proposed',
        evidenceSummary:
          'Proposed encrypted-traffic ML classifier and LLM explanation layer in SecureIKE AI (SIH26160); contributed research and feature planning.',
        evidenceLabel: 'BIGINT / SecureIKE AI',
        evidenceUrl: '#project-bigint',
        isExternal: false,
      },
      {
        name: 'AI Vision (PlantVillage Dataset)',
        scope: 'proposed',
        evidenceSummary:
          'Proposed crop disease and soil image analysis using the PlantVillage dataset (>54,000 images) in Tilth AI; contributed research & strategy.',
        evidenceLabel: 'Tilth AI proposal',
        evidenceUrl: '#project-tilth-ai',
        isExternal: false,
      },
    ],
  },
  {
    id: 'dev-tools',
    title: 'Developer Tools',
    description:
      'Version control workflows, build tooling, and proposed cybersecurity/network utilities.',
    items: [
      {
        name: 'Git (Subtree, Rebase, Range-Diff, Grep, Stash, Sparse Checkout)',
        scope: 'personal',
        evidenceSummary:
          'Authored 10 reproducible Git examples and verification guides in S-AI-Projects/tips (PRs #61–#65, #76–#77, #110–#112).',
        evidenceLabel: 'S&AI Contributions',
        evidenceUrl: '#sai-contributions',
        isExternal: false,
      },
      {
        name: 'GitHub & Pull Request Collaboration',
        scope: 'personal',
        evidenceSummary:
          'Delivered 10 reviewed pull requests to S-AI-Projects/tips and multi-module commit 02f74fa to r0hit2007/Romajimu.',
        evidenceLabel: 'S-AI-Projects/tips PR #112',
        evidenceUrl: 'https://github.com/S-AI-Projects/tips/pull/112',
        isExternal: true,
      },
      {
        name: 'Vite',
        scope: 'personal',
        evidenceSummary:
          'Configured Vite build pipeline and static Vercel deployment setup for this portfolio.',
        evidenceLabel: 'Portfolio build setup',
        evidenceUrl: '#contact',
        isExternal: false,
      },
      {
        name: 'Wireshark, tshark, Scapy, PyShark, Zeek, StrongSwan, Libreswan & Docker',
        scope: 'proposed',
        evidenceSummary:
          'Proposed packet parsing, VPN lab capture validation, and containerized deployment stack in SecureIKE AI.',
        evidenceLabel: 'BIGINT / SecureIKE AI',
        evidenceUrl: '#project-bigint',
        isExternal: false,
      },
    ],
  },
  {
    id: 'backend-db',
    title: 'Backend and Databases',
    description:
      'Clear separation between client-side caching I built, backend services built by teammates, and planned databases.',
    items: [
      {
        name: 'AsyncStorage & Multi-Tier TTL Caching',
        scope: 'personal',
        evidenceSummary:
          'Built storageService.js with write-through in-memory caching, 48-hour AsyncStorage TTL support, and fault-tolerant JSON parsing.',
        evidenceLabel: 'Romajimu storageService.js',
        evidenceUrl: 'https://github.com/r0hit2007/Romajimu/commit/02f74fa',
        isExternal: true,
      },
      {
        name: 'Node.js, Express, PostgreSQL & Prisma',
        scope: 'team',
        evidenceSummary:
          'Implemented by teammates in Romajimu backend/ (commit dee0c86); documented here strictly as team work, not personal code.',
        evidenceLabel: 'Romajimu backend/',
        evidenceUrl: 'https://github.com/r0hit2007/Romajimu/tree/master/backend',
        isExternal: true,
      },
      {
        name: 'FastAPI, SQLAlchemy, Pydantic & PostgreSQL',
        scope: 'proposed',
        evidenceSummary:
          'Proposed API and relational persistence layer in the SecureIKE AI technical architecture.',
        evidenceLabel: 'BIGINT / SecureIKE AI',
        evidenceUrl: '#project-bigint',
        isExternal: false,
      },
      {
        name: 'MySQL, Firebase Firestore & Offline DB',
        scope: 'proposed',
        evidenceSummary:
          'Proposed hybrid online/offline database stack in Team ECHO’s Tilth AI presentation.',
        evidenceLabel: 'Tilth AI proposal',
        evidenceUrl: '#project-tilth-ai',
        isExternal: false,
      },
    ],
  },
  {
    id: 'software-eng',
    title: 'Software Engineering',
    description:
      'Modular architecture, fault tolerance, validation, technical writing, and product research.',
    items: [
      {
        name: 'Reusable Custom Hooks & State Separation',
        scope: 'personal',
        evidenceSummary:
          'Extracted useContacts, useSupportResources, useAIDraft, and useDebounce in Romajimu commit 02f74fa.',
        evidenceLabel: 'Romajimu commit 02f74fa',
        evidenceUrl: 'https://github.com/r0hit2007/Romajimu/commit/02f74fa',
        isExternal: true,
      },
      {
        name: 'Input Validation, Retry & Error Taxonomy',
        scope: 'personal',
        evidenceSummary:
          'Implemented E.164 phone sanitization, duplicate detection, exponential backoff with jitter (retry.js), and typed AIServiceError states.',
        evidenceLabel: 'Romajimu commit 02f74fa',
        evidenceUrl: 'https://github.com/r0hit2007/Romajimu/commit/02f74fa',
        isExternal: true,
      },
      {
        name: 'Architecture Docs & Automated Checkers',
        scope: 'personal',
        evidenceSummary:
          'Authored silent-sos/docs/MODULES_IMPROVEMENT.md and 10 check.py verification harnesses with tips.json README regeneration.',
        evidenceLabel: 'MODULES_IMPROVEMENT.md',
        evidenceUrl:
          'https://github.com/r0hit2007/Romajimu/blob/02f74fa/silent-sos/docs/MODULES_IMPROVEMENT.md',
        isExternal: true,
      },
      {
        name: 'Research, Problem Analysis & Feature Planning',
        scope: 'personal',
        evidenceSummary:
          'Led research, user problem framing, and marketing/feature planning for Tilth AI and SecureIKE AI.',
        evidenceLabel: 'Projects section',
        evidenceUrl: '#projects',
        isExternal: false,
      },
    ],
  },
];

export const SAI_REPO_URL = 'https://github.com/S-AI-Projects/tips';

export const SAI_TASKS: SaiTask[] = [
  {
    number: 1,
    taskId: 'R11-T051',
    prNumber: 61,
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/61',
    title: 'Reproducible Git subtree example',
    category: 'Subtree & Sparse',
    commandOrArtifact: 'vendor/project · work/R11-T051/check.py · tips.json',
    changes: [
      'Expanded the original Git subtree tip into a complete reproducible example using local source and host repositories.',
      'Configured the example to add the source project under vendor/project.',
      'Added a checker at work/R11-T051/check.py to verify commits, branches, files, and the final working-tree state, and regenerated the README from tips.json.',
    ],
    rationale:
      'The original tip did not provide enough steps for someone to reproduce the operation.',
    verification:
      'The checker passed in two temporary setups, confirming expected commits, branches, files, and final working-tree state after README regeneration.',
  },
  {
    number: 2,
    taskId: 'R11-T052',
    prNumber: 62,
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/62',
    title: 'Git pickaxe search with -S',
    category: 'Search & History',
    commandOrArtifact: "git log -S'beta' -- notes.txt",
    changes: [
      "Explained how to find a commit where the number of occurrences of a word changes using git log -S'beta' -- notes.txt.",
      'Structured the example repository history so the search locates commit B, where beta was added.',
    ],
    rationale:
      'Demonstrates how to locate historical changes to a specific string without modifying repository state.',
    verification:
      'The checker confirmed the expected result (commit B) and verified that HEAD, branches, the index, and working files remained unchanged.',
  },
  {
    number: 3,
    taskId: 'R11-T053',
    prNumber: 63,
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/63',
    title: 'Recovering files hidden by sparse checkout',
    category: 'Subtree & Sparse',
    commandOrArtifact: 'git sparse-checkout set --no-cone',
    changes: [
      'Demonstrated a sparse-checkout mistake that hides todo.txt from the working tree even though the file remains in commit C.',
      'Added recovery instructions using git sparse-checkout set --no-cone.',
      'Clarified that sparse checkout cannot recover uncommitted edits that were removed.',
    ],
    rationale:
      'Explains how to recover committed files excluded from the sparse working tree.',
    verification:
      'The checker verified the recovered files and resulting Git state.',
  },
  {
    number: 4,
    taskId: 'R11-T054',
    prNumber: 64,
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/64',
    title: 'Comparing rebased commits with git range-diff',
    category: 'Branching & Remotes',
    commandOrArtifact: 'git range-diff',
    changes: [
      'Created an example that rebases local topic onto origin/main, then uses git range-diff to compare the original and rewritten commits.',
      'Documented that the rebase moves topic while main and origin/main remain unchanged.',
    ],
    rationale:
      'Demonstrates how to review changes introduced by a rebase while understanding which references move.',
    verification:
      'The checker verified which reference moved (topic) and confirmed that the range-diff comparison itself did not change repository state.',
  },
  {
    number: 5,
    taskId: 'R11-T055',
    prNumber: 65,
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/65',
    title: 'Searching quoted paths and excluding an author',
    category: 'Search & History',
    commandOrArtifact: '"sample data/release notes.txt" · --',
    changes: [
      'Created an example involving a directory and filename containing spaces: sample data/release notes.txt.',
      'Showed why paths need quotes and why -- separates paths from revisions and options.',
      'Contrasted a normal search (which finds a commit) with excluding the author Course Student (which returns no commits).',
    ],
    rationale:
      'Clarifies correct Git path handling and explains that an empty search result is not a command error.',
    verification:
      'The checker verified the quoted path handling and both command outputs.',
  },
  {
    number: 6,
    taskId: 'R11-T056',
    prNumber: 76,
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/76',
    title: 'Clearing Git stashes',
    category: 'Stashing',
    commandOrArtifact: 'git stash clear vs. git stash drop',
    changes: [
      'Compared git stash clear with dropping stashes one at a time, starting both examples with three stashes.',
      'Showed git stash clear removing all three stashes at once while repeated drop commands shrink the stash list to zero.',
    ],
    rationale:
      'Explains the difference between clearing all stashes and removing them individually.',
    verification:
      'The checker verified the stash lists across steps and confirmed HEAD, branches, the index, and working files stayed unchanged.',
  },
  {
    number: 7,
    taskId: 'R11-T057',
    prNumber: 77,
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/77',
    title: 'Troubleshooting git stash push',
    category: 'Stashing',
    commandOrArtifact: 'git stash push -m "save point"',
    changes: [
      'Demonstrated the failure produced when running git stash push -m "save point" outside a Git repository.',
      'Documented the correction: enter the repository and run the command when there are changes to save.',
    ],
    rationale:
      'Explains why Git cannot save a stash outside a repository and how to correct the execution context.',
    verification:
      'The checker verified the initial failure outside the repository, then verified that the corrected command saved the edit and left the working tree clean.',
  },
  {
    number: 8,
    taskId: 'R11-T058',
    prNumber: 110,
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/110',
    title: 'Searching tracked files with git grep',
    category: 'Search & History',
    commandOrArtifact: "git grep --heading --line-number 'beta'",
    changes: [
      "Demonstrated git grep --heading --line-number 'beta', grouping matches under notes.txt and showing beta on line 2.",
      'Demonstrated that a matching untracked file is excluded from the default search.',
    ],
    rationale:
      'Clarifies how git grep searches tracked content and presents results with filenames and line numbers.',
    verification:
      'The checker verified the output, confirmed HEAD, branches, index, and working-tree contents did not change, and confirmed that the checker fails if the required search command is omitted.',
  },
  {
    number: 9,
    taskId: 'R11-T059',
    prNumber: 111,
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/111',
    title: 'Preparing and verifying a Git push',
    category: 'Branching & Remotes',
    commandOrArtifact: 'Pre-push checklist · staged vs. committed',
    changes: [
      'Expanded the push tip into a pre-push checklist verifying the repository directory, named branch, and origin remote.',
      'Explained that staged changes are not pushed and changes must be committed before sending.',
    ],
    rationale:
      'Clarifies the difference between staged changes, committed changes, and pushed changes.',
    verification:
      'The checker pushed topic to a local bare remote, verified that the staged draft stayed local, and demonstrated that upstream tracking is not required for this command.',
  },
  {
    number: 10,
    taskId: 'R11-T060',
    prNumber: 112,
    prUrl: 'https://github.com/S-AI-Projects/tips/pull/112',
    title: 'Deleting a remote Git tag',
    category: 'Branching & Remotes',
    commandOrArtifact: 'git push origin :refs/tags/demo-v1',
    changes: [
      'Explained that git push origin :refs/tags/demo-v1 deletes only the remote tag reference refs/tags/demo-v1.',
      'Showed that the local tag remains at commit B and B stays reachable from the remote topic branch.',
    ],
    rationale:
      'Clarifies the difference between deleting a remote tag and modifying local references or remote branches.',
    verification:
      'The checker verified that local HEAD, branches, the index, and working files stayed the same, and that remote branches were unchanged.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'romajimu',
    title: 'Romajimu (Silent SOS)',
    subtitle: 'Discreet Personal Safety Mobile Application with Covert AI Assistance',
    status: 'Implemented Contribution',
    badgeText: 'Implemented · Open Source',
    contextMeta: 'React Native (Expo) + Gemma 4 31B · Commit 02f74fa (Oct 25, 2026)',
    myRole:
      'Independent Module Owner — Contacts, AI Safety Engine, Support Resources, Reusable Hooks & Storage Layer (commit 02f74fa)',
    roleBoundaryNote:
      'Commit 02f74fa (+3,283 / -463 lines across 17 files) was entirely my own work. Teammates (muditkumawat21-hue, mannat239anand, Rohit Chahar) built the initial Expo setup, SOS hold-to-activate / 3-shake hardware trigger, Calculator Decoy, Auth/Onboarding UI, and the Node.js/Express/PostgreSQL/Prisma backend.',
    problemStatement:
      'Individuals experiencing domestic abuse often cannot safely use overt emergency applications if an abuser checks their device, and emergency dispatch or crisis lookup must continue working reliably even when cellular data or internet connectivity drops.',
    solutionOverview:
      'Silent SOS (hosted in the Romajimu repository) disguises itself behind a working calculator decoy while providing an 800ms hold-to-activate SOS engine (with GPS, SMS, and audio recording), trusted contact management, Gemma AI-powered covert distress message drafting, and region-aware crisis support resources.',
    architectureOrWorkflow: [
      'Contacts CRUD → E.164 sanitization (7–15 digits) & duplicate detection → Primary contact & SOS broadcast selection',
      'AI Distress Drafting → Covert scenario preset → Gemma 4 31B (9s timeout + exponential backoff w/ jitter) → 160-char sanitization or Offline SOS Template Library',
      'Support Lookup → In-Memory Cache → AsyncStorage (48h TTL) → Gemma AI Regional Discovery → Verified Static Crisis Directory + 911/999/112/000 Emergency Bar',
    ],
    technicalHighlights: [
      'Reliability & Service Resilience: Implemented withRetry exponential backoff with jitter, 9-second request timeouts, typed AIServiceError classification (7 error types), and a zero-failure offline template fallback library.',
      'Covert Safety Engineering: Enforced a strict 160-character SMS ceiling (140-char prompt target for GPS link buffer) and banned overt distress trigger words (help, danger, emergency, police, SOS, abuse, threat) across 5 scenario presets.',
      'Multi-Tier Caching: Built storageService.js combining write-through in-memory caching with fault-tolerant 48-hour AsyncStorage TTL persistence.',
      'Usability & Maintainability: Extracted 4 reusable hooks (useContacts, useSupportResources, useAIDraft, useDebounce), added KeyboardAvoidingView forms with field-level errors, SkeletonCard shimmers, EmptyState UI, and a 1-tap Disguise Calculator escape hatch.',
    ],
    implementedContributions: [
      'Refactored Contacts CRUD with E.164 phone sanitization, dummy-number rejection, duplicate detection, real-time debounced search, relationship category filtering, and primary contact designation.',
      'Overhauled the Contacts modal with KeyboardAvoidingView, per-field validation errors, category selection, and empty-SOS broadcast warnings.',
      'Upgraded AI prompt engineering (google/gemma-4-31B-it:novita via HuggingFace Router) with scenario presets (casual check-in, pick me up, grocery errand, work excuse, codeword) and output sanitization.',
      'Built a curated offline SOS emergency template library (OFFLINE_SOS_TEMPLATES) and structured AIServiceError + exponential backoff retry utilities (retry.js).',
      'Upgraded SupportScreen with an immediate-danger dial bar (911/999/112/000), quick disguise escape hatch, and multi-action Call / Crisis SMS / Web dispatch cards.',
      'Extracted reusable hooks (useContacts, useSupportResources, useAIDraft, useDebounce), added storageService.js, SkeletonCard/EmptyState components, and authored docs/MODULES_IMPROVEMENT.md.',
    ],
    teamContributions: [
      'Initial Expo scaffold, HelpScreen SOS hold-to-activate & 3-shake hardware trigger, GPS/audio service, and Calculator decoy (Rohit Chahar & muditkumawat21-hue).',
      'Authentication and 8-step Onboarding UI redesign (mannat239anand, commit dc773c8).',
      'Production Node.js/Express + PostgreSQL + Prisma backend and automated emergency workflow (muditkumawat21-hue, commit dee0c86).',
    ],
    techStack: [
      { name: 'JavaScript (ES6+)', scope: 'personal' },
      { name: 'React Native (Expo)', scope: 'personal' },
      { name: 'AsyncStorage TTL', scope: 'personal' },
      { name: 'Gemma 4 31B (HF Router)', scope: 'personal' },
      { name: 'Custom React Hooks', scope: 'personal' },
      { name: 'Node.js / Express', scope: 'team' },
      { name: 'PostgreSQL / Prisma', scope: 'team' },
    ],
    repoUrl: 'https://github.com/r0hit2007/Romajimu',
    commitUrl: 'https://github.com/r0hit2007/Romajimu/commit/02f74fa',
    commitHash: '02f74fa',
    commitDate: 'October 25, 2026',
    commitMessage: 'feat: major improvement of Contacts, AI Safety Engine, and Support modules',
    docsUrl: 'https://github.com/r0hit2007/Romajimu/blob/02f74fa/silent-sos/docs/MODULES_IMPROVEMENT.md',
    docsLabel: 'MODULES_IMPROVEMENT.md',
    liveDemoNote:
      'Mobile React Native (Expo Go) application — no hosted web demo; full source and commit diff inspectable on GitHub.',
  },
  {
    id: 'tilth-ai',
    title: 'Tilth AI',
    subtitle: 'Empowering Farmers with AI-Driven Crop and Soil Intelligence',
    status: 'Proposed Concept',
    badgeText: 'Proposed Concept · Team ECHO',
    teamName: 'Team ECHO — NST ADYPU',
    contextMeta: 'Source: PPT_Team_Echo.pptx',
    myRole: 'Research Strategist and Marketing',
    roleBoundaryNote:
      'All software features, AI vision models, and databases below are proposed architecture from Team ECHO’s presentation—not implemented production software. My contribution focused on research, problem analysis, user understanding, solution planning, and presentation/marketing strategy.',
    problemStatement:
      'Many farmers—especially beginners—struggle to select suitable crops because they lack accessible guidance on soil suitability, crop requirements, and cultivation practices, leading to poor yields, wasted resources, and financial losses.',
    solutionOverview:
      'Tilth AI is a proposed farmer-focused AI platform designed to combine image-based soil analysis, crop disease detection, soil health monitoring, crop suitability recommendations, and accessible step-by-step growing guides.',
    architectureOrWorkflow: [
      'Farmer Field Input → Image capture for soil condition & crop leaf inspection',
      'Proposed AI Vision & Research Layer → PlantVillage-trained disease model (>54,000 images) + agricultural research databases + weather APIs',
      'Guidance & Persistence Layer → React.js frontend backed by MySQL, Firebase Firestore, and an offline database for low-connectivity regions',
    ],
    technicalHighlights: [
      'Grounded proposal in the PlantVillage dataset (>54,000 images) for crop disease detection modeling.',
      'Designed around hybrid online/offline access (MySQL, Firebase Firestore, and an offline database) to account for rural connectivity constraints.',
      'Structured beginner-friendly cultivation workflows covering more than 150 crops.',
    ],
    proposedFeatures: [
      'AI-assisted soil analysis using images (proposed)',
      'Crop disease detection using image analysis (proposed)',
      'Soil health monitoring and crop suitability recommendations (proposed)',
      'Step-by-step growing guides for more than 150 crops (proposed)',
      'Beginner-focused farming guidance and potential future fertilizer guidance (proposed)',
    ],
    implementedContributions: [
      'Conducted domain research into beginner farmer pain points, yield-loss drivers, and user accessibility needs.',
      'Analyzed the problem statement and helped structure the proposed feature set and value proposition.',
      'Planned solution messaging, impact framing, feasibility/viability synthesis, and marketing strategy in PPT_Team_Echo.pptx.',
    ],
    techStack: [
      { name: 'AI Vision (PlantVillage >54k imgs)', scope: 'proposed' },
      { name: 'React.js', scope: 'proposed' },
      { name: 'MySQL', scope: 'proposed' },
      { name: 'Firebase Firestore', scope: 'proposed' },
      { name: 'Offline Database', scope: 'proposed' },
      { name: 'Weather & Agri APIs', scope: 'proposed' },
    ],
    datasetsOrSources: ['PlantVillage Dataset (>54,000 images)', 'Agricultural research databases & weather APIs'],
    liveDemoNote:
      'Concept and research presentation project (PPT_Team_Echo.pptx) — no public repository or live demo deployed.',
    sourceMaterialNote: 'Primary source: PPT_Team_Echo.pptx (Team ECHO — NST ADYPU)',
  },
  {
    id: 'bigint',
    title: 'BIGINT — SecureIKE AI',
    subtitle: 'Evidence-First VPN Security Auditing (SIH26160)',
    status: 'Ongoing Hackathon Proposal',
    badgeText: 'Ongoing · Smart India Hackathon',
    teamName: 'Team BIGINT',
    contextMeta: 'Problem ID: SIH26160 · Theme: Blockchain & Cybersecurity',
    myRole: 'Research and Feature Planning',
    roleBoundaryNote:
      'SecureIKE AI is an ongoing Smart India Hackathon proposal; the pipeline and stack below describe our proposed architecture rather than a completed implementation. My confirmed role is researching the problem statement, exploring technical approaches, and planning features.',
    problemStatement:
      'Manually auditing IPsec/IKEv2 VPN deployments is time-consuming and error-prone. Weak cryptographic configurations, disabled Perfect Forward Secrecy (PFS), weak Diffie-Hellman groups, and anomalous encrypted traffic patterns expose organizations to serious security risks.',
    solutionOverview:
      'SecureIKE AI is a proposed AI-assisted framework for evidence-driven security assessment of IPsec/IKEv2 VPNs—auditing protocol, cryptographic, and configuration weaknesses without decrypting VPN payloads.',
    architectureOrWorkflow: [
      'PCAP / Logs Ingestion → tshark / Scapy / PyShark / Zeek parser',
      'Analysis Layer → Deterministic NIST/RFC rule engine + ML encrypted-traffic classifier (scikit-learn / XGBoost)',
      'Scoring & Explanation → Deterministic Risk Engine (Risk = Severity × Exposure × Confidence × Asset Importance) + LLM explanation layer',
      'Delivery → FastAPI + SQLAlchemy/PostgreSQL backend → React + TypeScript + Tailwind CSS + Recharts dashboard',
    ],
    technicalHighlights: [
      'Evidence-first taxonomy: Findings classified strictly as DIRECT, INFERRED, or UNKNOWN.',
      'Deterministic risk decoupled from confidence: Severity is computed deterministically via Risk = Severity × Exposure × Confidence × Asset Importance rather than letting an LLM assign severity.',
      'Privacy-preserving auditing: Assesses security without decrypting VPN payloads.',
      'Lab validation design: Planned validation using controlled StrongSwan and Libreswan captures alongside ISCX VPN-nonVPN2016 and FlowPic datasets.',
    ],
    proposedFeatures: [
      'Automated IPsec/IKEv2 cryptographic and PFS weakness detection against NIST/RFC rules (proposed)',
      'Encrypted traffic anomaly classification without payload decryption (proposed)',
      'Evidence-tagged audit findings (DIRECT / INFERRED / UNKNOWN) with separate confidence and risk scoring (proposed)',
      'LLM-assisted human-readable remediation explanations layered over deterministic risk scores (proposed)',
    ],
    implementedContributions: [
      'Researched IPsec/IKEv2 auditing challenges and the SIH26160 problem statement requirements.',
      'Explored candidate packet-inspection, ML traffic classification, and evidence-first scoring approaches.',
      'Contributed feature planning and solution framing for Team BIGINT’s SIHPresentation_TeamBigINT.pdf.',
    ],
    techStack: [
      { name: 'Python', scope: 'proposed' },
      { name: 'Wireshark / tshark / Scapy / PyShark / Zeek', scope: 'proposed' },
      { name: 'FastAPI / Pydantic / SQLAlchemy / PostgreSQL', scope: 'proposed' },
      { name: 'scikit-learn / XGBoost', scope: 'proposed' },
      { name: 'React / TypeScript / Tailwind CSS / Recharts', scope: 'proposed' },
      { name: 'StrongSwan / Libreswan / Docker', scope: 'proposed' },
    ],
    datasetsOrSources: [
      'ISCX VPN-nonVPN2016',
      'FlowPic',
      'Controlled StrongSwan & Libreswan lab captures',
    ],
    liveDemoNote:
      'Ongoing Smart India Hackathon proposal (SIHPresentation_TeamBigINT.pdf) — no public repository or live demo published yet.',
    sourceMaterialNote: 'Primary source: SIHPresentation_TeamBigINT.pdf (Team BIGINT · SIH26160)',
  },
];

export const EDUCATION: EducationItem = {
  degree: 'BTech in Computer Science and Engineering',
  specialization: 'Artificial Intelligence',
  institution: 'Ajeenkya D Y Patil University, Pune',
  collaboration: 'In collaboration with Newton School of Technology',
  currentYear: 'First-year undergraduate student',
  expectedGraduation: '2030',
  academicFocus: [
    'Artificial Intelligence & Machine Learning foundations',
    'Python programming & software engineering workflows',
    'Open-source Git & collaborative engineering (S&AI)',
    'Hackathon prototyping & technical problem research',
  ],
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'worldquant',
    name: 'WorldQuant Challenge® — Bronze, Silver & Gold Levels',
    dateLabel: 'Date not printed on certificates',
    issuer: 'WorldQuant BRAIN · Authorized by Nitish Maini (Chief Strategy Officer of WorldQuant)',
    description:
      'Completed three progression tiers—Bronze Level, Silver Level, and Gold Level—in the WorldQuant Challenge®, earning a Certificate of Accomplishment for each tier.',
    verificationStatus: 'verified',
    verificationNote:
      'Verified by three uploaded WorldQuant BRAIN Certificates of Accomplishment (Bronze, Silver, and Gold Levels).',
    certificates: [
      {
        title: 'WorldQuant Challenge® — Bronze Level',
        subtitle: 'Certificate of Accomplishment · Nitish Maini, CSO',
        imageSrc: '/certificates/worldquant-bronze.jpg',
      },
      {
        title: 'WorldQuant Challenge® — Silver Level',
        subtitle: 'Certificate of Accomplishment · Nitish Maini, CSO',
        imageSrc: '/certificates/worldquant-silver.jpg',
      },
      {
        title: 'WorldQuant Challenge® — Gold Level',
        subtitle: 'Certificate of Accomplishment · Nitish Maini, CSO',
        imageSrc: '/certificates/worldquant-gold.jpg',
      },
    ],
  },
  {
    id: 'google-build-night',
    name: 'Google Student Ambassador Program 2026 — Fund My Crazy: Build Night',
    dateLabel: 'August 30, 2026 (30/08/2026)',
    issuer: 'Google Student Ambassador Program 2026 at Newton School of Technology · Authorized by Tanushri A Banerjee',
    description:
      'Actively participated in "Fund My Crazy: Build Night" under the Product Understanding initiative conducted by the Google Student Ambassador Program 2026 at Newton School of Technology.',
    verificationStatus: 'verified',
    verificationNote:
      'Verified by the uploaded Certificate of Participation dated 30/08/2026 (Initiative: Product Understanding).',
    certificates: [
      {
        title: 'Fund My Crazy: Build Night (Product Understanding)',
        subtitle: 'Google Student Ambassador Program 2026 · 30/08/2026',
        imageSrc: '/certificates/google-fund-my-crazy.jpg',
      },
    ],
  },
  {
    id: 'hacktoberfest',
    name: 'Hacktoberfest 26 — Final Presentation Round',
    dateLabel: 'October 24–25, 2026',
    issuer:
      'Newton School of Technology × Ajeenkya D Y Patil University (MLH + DEV) · Signed by Mr. Himalay Reddy & Mr. Gaurav Gehlot',
    description:
      'Participated in Hacktoberfest 26 (Oct 24–25, 2026), where our collaborative project team advanced to the final presentation round.',
    verificationStatus: 'verified',
    verificationNote:
      'Verified by the uploaded Hacktoberfest 26 Certificate of Achievement (Participant) dated Oct 24–25, 2026.',
    certificates: [
      {
        title: 'Hacktoberfest 26 — Certificate of Achievement',
        subtitle: 'Participant · Oct 24–25, 2026 · NST × ADYPU',
        imageSrc: '/certificates/hacktoberfest-26.jpg',
      },
    ],
  },
];

export const CONTACT_LINKS: ContactLinks = {
  email: 'mail-jivikadpr@gmail.com',
  githubUrl: 'https://github.com/jivikasharma',
  githubHandle: 'github.com/jivikasharma',
  linkedinUrl: 'https://www.linkedin.com/in/jivika-sharma-06764b321',
  linkedinLabel: 'linkedin.com/in/jivika-sharma-06764b321',
};
