import {
  mockBuilds,
  mockFlakyTests,
  mockSuites,
  BuildStatus,
} from './mocks/qaData';

function formatDuration(seconds: number) {
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs}s`;
}

function statusBadge(status: BuildStatus) {
  const map: Record<BuildStatus, string> = {
    success: 'badge-success',
    failed: 'badge-danger',
    running: 'badge-warning',
  };
  return map[status];
}

export default function App() {
  const latestBuild = mockBuilds[0];
  const totalBuilds = mockBuilds.length;
  const failedBuilds = mockBuilds.filter((b) => b.status === 'failed').length;
  const failureRate =
    totalBuilds === 0 ? 0 : Math.round((failedBuilds / totalBuilds) * 100);

  const totalTests = mockSuites.reduce((acc, s) => acc + s.totalTests, 0);
  const failedTests = mockSuites.reduce((acc, s) => acc + s.failed, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 text-text">
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight bg-gradient-to-r from-primary to-emerald-400 bg-clip-text text-transparent">
              QA-Pulse
            </h1>
            <p className="mt-1 text-text-soft text-sm sm:text-base">
              Dashboard to monitor builds, test suites, and flaky tests
              powered by GitHub Actions + Supabase.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="badge-muted">
              GitHub Actions · main · CI
            </span>
            <span
              className={`badge ${
                latestBuild.status === 'failed'
                  ? 'badge-danger'
                  : latestBuild.status === 'success'
                  ? 'badge-success'
                  : 'badge-warning'
              }`}
            >
              Latest build: {latestBuild.status.toUpperCase()}
            </span>
          </div>
        </header>

        <main className="grid gap-6 xl:grid-cols-[2fr,1fr]">
          <section className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="glass-panel p-4">
                <p className="text-xs text-text-soft mb-1">Failure rate (builds)</p>
                <p className="text-2xl font-semibold">{failureRate}%</p>
                <p className="text-xs text-text-soft mt-1">
                  {failedBuilds} of {totalBuilds} builds failed
                </p>
              </div>
              <div className="glass-panel p-4">
                <p className="text-xs text-text-soft mb-1">Total tests (latest builds)</p>
                <p className="text-2xl font-semibold">{totalTests}</p>
                <p className="text-xs text-text-soft mt-1">
                  {failedTests > 0
                    ? `${failedTests} failed tests`
                    : 'All green ✨'}
                </p>
              </div>
              <div className="glass-panel p-4">
                <p className="text-xs text-text-soft mb-1">Tracked flaky tests</p>
                <p className="text-2xl font-semibold">{mockFlakyTests.length}</p>
                <p className="text-xs text-text-soft mt-1">
                  Top {mockFlakyTests.length} by instability
                </p>
              </div>
            </div>

            <div className="glass-panel p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-medium text-text-soft uppercase tracking-wide">
                  Latest builds
                </h2>
                <span className="text-xs text-text-soft">
                  Source: GitHub Actions (mock)
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="text-xs text-text-soft border-b border-slate-800">
                    <tr>
                      <th className="py-2 pr-4 text-left font-medium">Workflow</th>
                      <th className="py-2 pr-4 text-left font-medium">Branch</th>
                      <th className="py-2 pr-4 text-left font-medium">Commit</th>
                      <th className="py-2 pr-4 text-left font-medium">Status</th>
                      <th className="py-2 pr-4 text-left font-medium">Duration</th>
                      <th className="py-2 text-left font-medium">Started</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockBuilds.map((build) => (
                      <tr
                        key={build.id}
                        className="border-b border-slate-900/80 last:border-0"
                      >
                        <td className="py-3 pr-4">
                          <div className="flex flex-col">
                            <span className="font-medium text-sm">
                              {build.workflowName}
                            </span>
                            <span className="text-xs text-text-soft">
                              {build.id}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 pr-4">
                          <span className="badge-muted">{build.branch}</span>
                        </td>
                        <td className="py-3 pr-4">
                          <code className="text-xs bg-slate-900/80 px-2 py-1 rounded-md">
                            {build.commitSha}
                          </code>
                        </td>
                        <td className="py-3 pr-4">
                          <span className={statusBadge(build.status)}>
                            {build.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-3 pr-4">
                          {formatDuration(build.durationSeconds)}
                        </td>
                        <td className="py-3">
                          <span className="text-xs text-text-soft">
                            {new Date(build.startedAt).toLocaleString()}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="glass-panel p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-medium text-text-soft uppercase tracking-wide">
                  Test suites
                </h2>
                <span className="text-xs text-text-soft">
                  Types: Smoke · Sanity · Regression
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="text-xs text-text-soft border-b border-slate-800">
                    <tr>
                      <th className="py-2 pr-4 text-left font-medium">Suite</th>
                      <th className="py-2 pr-4 text-left font-medium">Type</th>
                      <th className="py-2 pr-4 text-left font-medium">Build</th>
                      <th className="py-2 pr-4 text-left font-medium">
                        Passed / Total
                      </th>
                      <th className="py-2 text-left font-medium">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockSuites.map((suite) => {
                      const failed = suite.failed;
                      const passRate =
                        suite.totalTests === 0
                          ? 0
                          : Math.round((suite.passed / suite.totalTests) * 100);
                      return (
                        <tr
                          key={suite.id}
                          className="border-b border-slate-900/80 last:border-0"
                        >
                          <td className="py-3 pr-4">
                            <div className="flex flex-col">
                              <span className="font-medium text-sm">
                                {suite.name}
                              </span>
                              <span className="text-xs text-text-soft">
                                {suite.id}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 pr-4">
                            <span className="badge-muted uppercase">
                              {suite.type}
                            </span>
                          </td>
                          <td className="py-3 pr-4">
                            <code className="text-xs bg-slate-900/80 px-2 py-1 rounded-md">
                              {suite.buildId}
                            </code>
                          </td>
                          <td className="py-3 pr-4">
                            <span
                              className={
                                failed > 0 ? 'badge-danger' : 'badge-success'
                              }
                            >
                              {suite.passed}/{suite.totalTests} · {passRate}%
                            </span>
                          </td>
                          <td className="py-3">
                            {formatDuration(suite.durationSeconds)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <aside className="space-y-6">
            <div className="glass-panel p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-medium text-text-soft uppercase tracking-wide">
                  Top flaky tests
                </h2>
                <span className="text-xs text-text-soft">
                  Based on latest runs
                </span>
              </div>
              <div className="space-y-3">
                {mockFlakyTests.map((test) => (
                  <div
                    key={test.id}
                    className="rounded-xl bg-slate-900/70 border border-slate-800 p-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium">{test.name}</p>
                        <p className="mt-1 text-xs text-text-soft">{test.file}</p>
                      </div>
                      <span className="badge-warning">
                        {Math.round(test.flakinessRate * 100)}% flaky
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-text-soft">
                      <span className="badge-muted uppercase">
                        {test.suiteType}
                      </span>
                      <span>
                        Unstable since:{' '}
                        {new Date(test.unstableSince).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
                {mockFlakyTests.length === 0 && (
                  <p className="text-xs text-text-soft">
                    No flaky tests detected in the latest runs.
                  </p>
                )}
              </div>
            </div>

            <div className="glass-panel p-4 sm:p-5 text-xs text-text-soft space-y-2">
              <h2 className="text-sm font-semibold text-text">Technical integration</h2>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Receive webhooks from GitHub Actions (workflow runs + test reports).
                </li>
                <li>
                  Store builds, suites, and results in Supabase tables
                  (`builds`, `test_suites`, `test_cases`, `flaky_stats`).
                </li>
                <li>
                  Read from Supabase in this SPA (React + Vite) using{' '}
                  <code>@supabase/supabase-js</code>.
                </li>
              </ul>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}

