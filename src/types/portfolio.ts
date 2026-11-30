export type OwnershipScope = 'personal' | 'team' | 'proposed';

export interface SkillItem {
  name: string;
  scope: OwnershipScope;
  evidenceSummary: string;
  evidenceLabel: string;
  evidenceUrl: string;
  isExternal: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export type SaiCategory =
  | 'Subtree & Sparse'
  | 'Search & History'
  | 'Branching & Remotes'
  | 'Stashing';

export interface SaiTask {
  number: number;
  taskId: string;
  prNumber: number;
  prUrl: string;
  title: string;
  category: SaiCategory;
  commandOrArtifact: string;
  changes: string[];
  rationale: string;
  verification: string;
}

export type ProjectStatus = 'Implemented Contribution' | 'Proposed Concept' | 'Ongoing Hackathon Proposal';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  badgeText: string;
  teamName?: string;
  contextMeta?: string;
  myRole: string;
  roleBoundaryNote: string;
  problemStatement: string;
  solutionOverview: string;
  architectureOrWorkflow: string[];
  technicalHighlights: string[];
  proposedFeatures?: string[];
  implementedContributions?: string[];
  teamContributions?: string[];
  techStack: {
    name: string;
    scope: OwnershipScope;
  }[];
  datasetsOrSources?: string[];
  repoUrl?: string;
  commitUrl?: string;
  commitHash?: string;
  commitDate?: string;
  commitMessage?: string;
  docsUrl?: string;
  docsLabel?: string;
  liveDemoNote: string;
  sourceMaterialNote?: string;
}

export interface EducationItem {
  degree: string;
  specialization: string;
  institution: string;
  collaboration: string;
  currentYear: string;
  expectedGraduation: string;
  academicFocus: string[];
}

export interface CertificateAsset {
  title: string;
  subtitle: string;
  imageSrc: string;
}

export interface AchievementItem {
  id: string;
  name: string;
  dateLabel: string;
  issuer?: string;
  description: string;
  verificationStatus: 'verified' | 'pending';
  verificationNote: string;
  certificates?: CertificateAsset[];
}

export interface ContactLinks {
  email: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinLabel: string;
}
