export type BuildStatus = 'success' | 'failed' | 'running';

export interface Build {
  id: string;
  ciProvider: 'github-actions';
  workflowName: string;
  branch: string;
  commitSha: string;
  status: BuildStatus;
  durationSeconds: number;
  startedAt: string;
}

export interface TestSuite {
  id: string;
  type: 'smoke' | 'sanity' | 'regression';
  name: string;
  buildId: string;
  totalTests: number;
  passed: number;
  failed: number;
  durationSeconds: number;
}

export interface FlakyTest {
  id: string;
  name: string;
  file: string;
  suiteType: TestSuite['type'];
  flakinessRate: number;
  lastSeenBuildId: string;
  unstableSince: string;
}

export const mockBuilds: Build[] = [
  {
    id: 'build_1234',
    ciProvider: 'github-actions',
    workflowName: 'CI',
    branch: 'main',
    commitSha: '9fa3c1d',
    status: 'failed',
    durationSeconds: 320,
    startedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
  {
    id: 'build_1233',
    ciProvider: 'github-actions',
    workflowName: 'CI',
    branch: 'develop',
    commitSha: '55ac812',
    status: 'success',
    durationSeconds: 280,
    startedAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'build_1232',
    ciProvider: 'github-actions',
    workflowName: 'Nightly E2E',
    branch: 'main',
    commitSha: 'a7b91e2',
    status: 'success',
    durationSeconds: 900,
    startedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
  },
];

export const mockSuites: TestSuite[] = [
  {
    id: 'suite_1',
    type: 'smoke',
    name: 'Smoke Dashboard + Bug Creation',
    buildId: 'build_1234',
    totalTests: 15,
    passed: 13,
    failed: 2,
    durationSeconds: 80,
  },
  {
    id: 'suite_2',
    type: 'sanity',
    name: 'Bug Status Transitions',
    buildId: 'build_1234',
    totalTests: 20,
    passed: 20,
    failed: 0,
    durationSeconds: 110,
  },
  {
    id: 'suite_3',
    type: 'regression',
    name: 'End-to-End Login → Bug Deletion',
    buildId: 'build_1233',
    totalTests: 45,
    passed: 45,
    failed: 0,
    durationSeconds: 260,
  },
];

export const mockFlakyTests: FlakyTest[] = [
  {
    id: 'flaky_1',
    name: 'should show bug details after creation',
    file: 'tests/e2e/bugs/bug-details.spec.ts',
    suiteType: 'regression',
    flakinessRate: 0.45,
    lastSeenBuildId: 'build_1234',
    unstableSince: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'flaky_2',
    name: 'should persist dashboard filters after reload',
    file: 'tests/e2e/dashboard/filters.spec.ts',
    suiteType: 'smoke',
    flakinessRate: 0.32,
    lastSeenBuildId: 'build_1233',
    unstableSince: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

