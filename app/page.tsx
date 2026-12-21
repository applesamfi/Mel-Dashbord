'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  indicatorDetails,
  performanceData,
  recentActivities,
  sectorData,
  summaryMetrics,
} from './mel-data';

export default function Page() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [indicatorSearch, setIndicatorSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [profileName, setProfileName] = useState('Mark Mbanda');
  const [profileEmail, setProfileEmail] = useState('mark.mbanda@example.com');
  const [compactView, setCompactView] = useState(false);
  const [selectedIndicatorId, setSelectedIndicatorId] = useState<string | null>(null);
  const [selectedReportId, setSelectedReportId] = useState<number | null>(null);
  const [refreshRate, setRefreshRate] = useState('15 minutes');
  const [exportFormat, setExportFormat] = useState('PDF');
  const [exportRange, setExportRange] = useState('Last 30 days');
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [selectedAnalytics, setSelectedAnalytics] = useState<
    | { type: 'sector'; name: string }
    | { type: 'month'; name: string }
    | null
  >(null);

  const reports = [
    {
      id: 1,
      title: 'Q2 Regional Health Indicator Update',
      date: '2026-06-30',
      status: 'Completed',
      linkedIndicators: ['IND-01', 'IND-02', 'IND-04'],
      history: [
        { date: '2026-06-20', action: 'Submitted by Mark Mbanda', status: 'Submitted' },
        { date: '2026-06-24', action: 'Technical review completed', status: 'Reviewed' },
        { date: '2026-06-30', action: 'Approved for distribution', status: 'Completed' },
      ],
    },
    {
      id: 2,
      title: 'District North Field Survey Summary',
      date: '2026-07-12',
      status: 'In Review',
      linkedIndicators: ['IND-03', 'IND-04'],
      history: [
        { date: '2026-07-08', action: 'Survey data imported', status: 'Submitted' },
        { date: '2026-07-10', action: 'Quality review assigned', status: 'In Review' },
        { date: '2026-07-12', action: 'Awaiting final reviewer approval', status: 'In Review' },
      ],
    },
    {
      id: 3,
      title: 'Baseline WASH Assessment',
      date: '2026-07-18',
      status: 'Draft',
      linkedIndicators: ['IND-04'],
      history: [
        { date: '2026-07-15', action: 'Draft created', status: 'Draft' },
        { date: '2026-07-18', action: 'Baseline evidence attachments added', status: 'Draft' },
      ],
    },
  ];

  const filteredIndicators = indicatorDetails.filter((indicator) => {
    const matchesSearch =
      indicator.name.toLowerCase().includes(indicatorSearch.toLowerCase()) ||
      indicator.id.toLowerCase().includes(indicatorSearch.toLowerCase());
    const matchesStatus = statusFilter === 'All' || indicator.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const selectedIndicator = indicatorDetails.find(
    (indicator) => indicator.id === selectedIndicatorId,
  );
  const selectedReport = reports.find((report) => report.id === selectedReportId);

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <aside className="hidden w-64 flex-col bg-slate-900 text-slate-300 md:flex">
        <div className="flex items-center space-x-3 border-b border-slate-800 p-6">
          <div className="rounded-xl bg-blue-600 p-2 text-xl font-bold text-white">MEL</div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white">MEL Dashboard</h1>
            <p className="text-xs text-slate-400">Monitoring &amp; Evaluation</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 px-4 py-6">
          {['Overview', 'Indicators', 'Reports', 'Analytics', 'Settings'].map((item) => {
            const tab = item.toLowerCase();
            return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`flex rounded-xl px-4 py-3 font-medium transition-colors ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                  : 'hover:bg-slate-800'
              }`}
            >
              {item}
            </button>
            );
          })}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
          <div className="w-96 max-w-full">
            <input
              type="text"
              placeholder="Search indicators, reports, beneficiaries..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="w-full rounded-xl border-none bg-slate-100 px-4 py-2 text-sm focus:bg-white focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="ml-4 flex items-center space-x-3 border-l border-slate-200 pl-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 font-bold text-white">
              MM
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">Mark Mbanda</p>
              <p className="text-xs text-slate-500">MEL Lead</p>
            </div>
            <button
              type="button"
              onClick={async () => {
                await fetch('/api/logout', { method: 'POST' });
                router.replace('/login');
              }}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Sign out
            </button>
          </div>
        </header>

        <main className="flex-1 space-y-8 overflow-y-auto bg-slate-50 p-8">
          {activeTab === 'overview' && (
            <>
              <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white shadow-xl">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold">Welcome back, Mark 👋</h2>
              <p className="max-w-xl text-sm leading-relaxed text-blue-100">
                Here is your real-time Monitoring, Evaluation, and Learning (MEL) performance overview for Q4.
              </p>
            </div>
            <button className="hidden rounded-xl bg-white px-6 py-3 font-semibold text-blue-600 shadow-lg hover:bg-blue-50 lg:block">
              Export Report
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {summaryMetrics.map((metric) => (
              <div
                key={metric.title}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{metric.title}</p>
                  <p className="mt-1 text-2xl font-bold text-slate-800">{metric.value}</p>
                  <p className={`mt-1 text-xs font-medium ${metric.isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {metric.change} vs last month
                  </p>
                </div>
                <div className={`h-12 w-12 rounded-2xl ${metric.color}`} aria-hidden="true" />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
              <div>
                <h3 className="text-lg font-bold text-slate-800">Target vs Actual Performance</h3>
                <p className="text-xs text-slate-500">Monthly progression across active project indicators</p>
              </div>
              <div className="space-y-4">
                {performanceData.map((item) => (
                  <div key={item.month} className="grid grid-cols-[40px_1fr] items-center gap-3">
                    <span className="text-xs font-medium text-slate-500">{item.month}</span>
                    <div className="space-y-1">
                      <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-slate-300" style={{ width: `${item.target / 70}%` }} />
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-blue-500" style={{ width: `${item.actual / 70}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <h3 className="text-lg font-bold text-slate-800">Sector Allocation</h3>
                <p className="text-xs text-slate-500">Beneficiary distribution by sector</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {sectorData.map((sector) => (
                  <div key={sector.name} className="rounded-xl border border-slate-100 p-3">
                    <div className="mb-2 h-2 rounded-full" style={{ backgroundColor: sector.color }} />
                    <p className="text-xs font-semibold text-slate-700">{sector.name}</p>
                    <p className="text-sm font-bold text-slate-900">{sector.value}%</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Recent MEL Activities &amp; Updates</h3>
              <p className="text-xs text-slate-500">Track latest reports, synchronizations, and review alerts</p>
            </div>
            <div className="divide-y divide-slate-100">
              {recentActivities.map((item) => (
                <div key={item.id} className="flex items-center justify-between px-4 py-4">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800">{item.title}</h4>
                    <p className="text-xs text-slate-400">Type: {item.type} • {item.time}</p>
                  </div>
                  <span className={`text-xs font-semibold ${item.statusColor}`}>{item.status}</span>
                </div>
              ))}
            </div>
          </div>
            </>
          )}

          {activeTab === 'indicators' && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <h2 className="text-xl font-bold text-slate-800">Indicators</h2>
                <p className="text-xs text-slate-500">Current indicator performance</p>
              </div>
              <div className="flex flex-col gap-3 rounded-xl bg-slate-50 p-4 sm:flex-row">
                <label className="flex-1">
                  <span className="sr-only">Search indicators</span>
                  <input
                    type="search"
                    value={indicatorSearch}
                    onChange={(event) => setIndicatorSearch(event.target.value)}
                    placeholder="Search indicator name or ID..."
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </label>
                <label>
                  <span className="sr-only">Filter by status</span>
                  <select
                    value={statusFilter}
                    onChange={(event) => setStatusFilter(event.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-auto"
                  >
                    <option>All</option>
                    <option>On Track</option>
                    <option>Needs Attention</option>
                  </select>
                </label>
              </div>
              <div className="divide-y divide-slate-100">
                {filteredIndicators.map((indicator) => (
                  <button
                    key={indicator.id}
                    type="button"
                    onClick={() => setSelectedIndicatorId(indicator.id)}
                    className={`grid w-full gap-2 rounded-lg px-2 py-4 text-left sm:grid-cols-5 sm:items-center ${
                      selectedIndicatorId === indicator.id
                        ? 'bg-blue-50'
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <p className="text-xs font-semibold text-slate-500">{indicator.id}</p>
                    <p className="font-semibold text-slate-800 sm:col-span-2">{indicator.name}</p>
                    <p className="text-sm text-slate-600">Current: {indicator.current}</p>
                    <p className="text-sm font-semibold text-slate-700">{indicator.status}</p>
                  </button>
                ))}
                {filteredIndicators.length === 0 && (
                  <p className="py-8 text-center text-sm text-slate-500">
                    No indicators match your search and filter.
                  </p>
                )}
              </div>
              {selectedIndicator && (
                <div className="space-y-4 rounded-xl border border-blue-100 bg-blue-50/50 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-blue-600">{selectedIndicator.id}</p>
                      <h3 className="text-lg font-bold text-slate-800">{selectedIndicator.name}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedIndicatorId(null)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Close
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      ['Baseline', selectedIndicator.baseline],
                      ['Target', selectedIndicator.target],
                      ['Current', selectedIndicator.current],
                      ['Status', selectedIndicator.status],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-lg border border-slate-100 bg-white p-3">
                        <p className="text-xs text-slate-500">{label}</p>
                        <p className="mt-1 font-bold text-slate-800">{value}</p>
                      </div>
                    ))}
                  </div>
                  <div>
                    <h4 className="mb-2 text-sm font-bold text-slate-800">Target history</h4>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {selectedIndicator.history.map((entry) => (
                        <div key={entry.period} className="rounded-lg bg-white p-3 text-center">
                          <p className="text-xs text-slate-500">{entry.period}</p>
                          <p className="mt-1 text-sm font-bold text-slate-800">{entry.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <h2 className="text-xl font-bold text-slate-800">Reports</h2>
                <p className="mt-1 text-sm text-slate-500">Submitted reports and review updates.</p>
              </div>
              <div className="divide-y divide-slate-100">
                {reports.map((report) => (
                  <button
                    key={report.id}
                    type="button"
                    onClick={() => setSelectedReportId(report.id)}
                    className={`grid w-full gap-2 rounded-lg px-3 py-4 text-left sm:grid-cols-[1fr_auto_auto] sm:items-center sm:gap-6 ${
                      selectedReportId === report.id ? 'bg-blue-50' : 'hover:bg-slate-50'
                    }`}
                  >
                    <p className="font-semibold text-slate-800">{report.title}</p>
                    <p className="text-sm text-slate-500">{report.date}</p>
                    <span
                      className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                        report.status === 'Completed'
                          ? 'bg-emerald-50 text-emerald-700'
                          : report.status === 'In Review'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {report.status}
                    </span>
                  </button>
                ))}
              </div>
              {selectedReport && (
                <div className="space-y-5 rounded-xl border border-blue-100 bg-blue-50/50 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-blue-600">{selectedReport.date}</p>
                      <h3 className="text-lg font-bold text-slate-800">{selectedReport.title}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedReportId(null)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Close
                    </button>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
                    <div>
                      <h4 className="mb-2 text-sm font-bold text-slate-800">Submission history</h4>
                      <div className="divide-y divide-slate-100 rounded-lg bg-white px-4">
                        {selectedReport.history.map((entry) => (
                          <div key={`${entry.date}-${entry.action}`} className="flex items-start justify-between gap-4 py-3">
                            <div>
                              <p className="text-sm font-semibold text-slate-700">{entry.action}</p>
                              <p className="text-xs text-slate-500">{entry.date}</p>
                            </div>
                            <span className="shrink-0 rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
                              {entry.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="rounded-lg bg-white p-4">
                        <p className="text-xs text-slate-500">Review status</p>
                        <p className="mt-1 font-bold text-slate-800">{selectedReport.status}</p>
                      </div>
                      <div className="rounded-lg bg-white p-4">
                        <p className="mb-2 text-xs text-slate-500">Linked indicators</p>
                        <div className="flex flex-wrap gap-2">
                          {selectedReport.linkedIndicators.map((indicatorId) => (
                            <span
                              key={indicatorId}
                              className="rounded-full border border-blue-100 bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700"
                            >
                              {indicatorId}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-800">Analytics</h2>
              <div className="space-y-4 rounded-xl border border-slate-100 p-4">
                <div>
                  <h3 className="font-bold text-slate-800">Monthly Performance Trends</h3>
                  <p className="text-xs text-slate-500">Target and actual values by month</p>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                  {performanceData.map((item) => (
                    <button
                      key={item.month}
                      type="button"
                      onClick={() => setSelectedAnalytics({ type: 'month', name: item.month })}
                      className={`space-y-2 rounded-lg p-2 text-left transition-colors ${
                        selectedAnalytics?.type === 'month' && selectedAnalytics.name === item.month
                          ? 'bg-blue-50 ring-1 ring-blue-200'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <p className="text-center text-xs font-semibold text-slate-500">{item.month}</p>
                      <div className="flex h-40 items-end justify-center gap-2 rounded-lg bg-slate-50 p-3">
                        <div
                          className="w-4 rounded-t-md bg-slate-300"
                          style={{ height: `${Math.min((item.target / 7000) * 100, 100)}%` }}
                          title={`Target: ${item.target}`}
                        />
                        <div
                          className="w-4 rounded-t-md bg-blue-500"
                          style={{ height: `${Math.min((item.actual / 7000) * 100, 100)}%` }}
                          title={`Actual: ${item.actual}`}
                        />
                      </div>
                      <div className="text-center text-[11px] text-slate-500">
                        <span className="block">{item.target}</span>
                        <span className="block font-semibold text-blue-600">{item.actual}</span>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-sm bg-slate-300" />
                    Target
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-sm bg-blue-500" />
                    Actual
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {sectorData.map((sector) => (
                  <button
                    key={sector.name}
                    type="button"
                    onClick={() => setSelectedAnalytics({ type: 'sector', name: sector.name })}
                    className={`rounded-xl border border-slate-100 p-4 text-left transition-colors ${
                      selectedAnalytics?.type === 'sector' && selectedAnalytics.name === sector.name
                        ? 'ring-2 ring-blue-400'
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <p className="text-sm font-semibold text-slate-700">{sector.name}</p>
                    <p className="text-2xl font-bold text-slate-900">{sector.value}%</p>
                  </button>
                ))}
              </div>

              {selectedAnalytics && (
                <div className="space-y-4 rounded-xl border border-blue-100 bg-blue-50/50 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-blue-600">
                        {selectedAnalytics.type === 'sector' ? 'Sector selection' : 'Monthly selection'}
                      </p>
                      <h3 className="text-lg font-bold text-slate-800">{selectedAnalytics.name}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedAnalytics(null)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Close
                    </button>
                  </div>

                  {selectedAnalytics.type === 'sector' ? (() => {
                    const sector = sectorData.find((item) => item.name === selectedAnalytics.name);
                    return sector ? (
                      <div className="grid gap-3 sm:grid-cols-3">
                        <div className="rounded-lg bg-white p-4">
                          <p className="text-xs text-slate-500">Beneficiary distribution</p>
                          <p className="mt-1 text-2xl font-bold text-slate-800">{sector.value}%</p>
                        </div>
                        <div className="rounded-lg bg-white p-4">
                          <p className="text-xs text-slate-500">Relative allocation</p>
                          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${sector.value}%`, backgroundColor: sector.color }}
                            />
                          </div>
                        </div>
                        <div className="rounded-lg bg-white p-4">
                          <p className="text-xs text-slate-500">Latest performance trend</p>
                          <p className="mt-1 text-sm font-bold text-slate-800">
                            {performanceData.at(-1)?.actual.toLocaleString()} actual
                          </p>
                          <p className="text-xs text-slate-500">
                            of {performanceData.at(-1)?.target.toLocaleString()} target
                          </p>
                        </div>
                      </div>
                    ) : null;
                  })() : (() => {
                    const month = performanceData.find((item) => item.month === selectedAnalytics.name);
                    if (!month) return null;
                    const progress = Math.round((month.actual / month.target) * 100);
                    return (
                      <div className="grid gap-3 sm:grid-cols-3">
                        <div className="rounded-lg bg-white p-4">
                          <p className="text-xs text-slate-500">Target progress</p>
                          <p className="mt-1 text-2xl font-bold text-slate-800">{progress}%</p>
                          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                            <div className="h-full rounded-full bg-blue-500" style={{ width: `${Math.min(progress, 100)}%` }} />
                          </div>
                        </div>
                        <div className="rounded-lg bg-white p-4">
                          <p className="text-xs text-slate-500">Beneficiary distribution</p>
                          <p className="mt-1 text-sm font-bold text-slate-800">
                            {sectorData.reduce((total, sector) => total + sector.value, 0)}% sector coverage
                          </p>
                        </div>
                        <div className="rounded-lg bg-white p-4">
                          <p className="text-xs text-slate-500">Performance trend</p>
                          <p className="mt-1 text-sm font-bold text-slate-800">
                            {month.actual.toLocaleString()} vs {month.target.toLocaleString()}
                          </p>
                          <p className="text-xs text-slate-500">
                            {month.actual >= month.target ? 'Above target' : 'Below target'}
                          </p>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <h2 className="text-xl font-bold text-slate-800">Settings</h2>
                <p className="mt-1 text-sm text-slate-500">Manage profile information and display preferences.</p>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <div className="space-y-4 rounded-xl border border-slate-100 p-4">
                  <h3 className="font-bold text-slate-800">User profile</h3>
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-slate-600">Name</span>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(event) => setProfileName(event.target.value)}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-slate-600">Email</span>
                    <input
                      type="email"
                      value={profileEmail}
                      onChange={(event) => setProfileEmail(event.target.value)}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </label>
                </div>

                <div className="space-y-4 rounded-xl border border-slate-100 p-4">
                  <h3 className="font-bold text-slate-800">Display preferences</h3>
                  <label className="flex cursor-pointer items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-700">Compact view</p>
                      <p className="text-xs text-slate-500">Reduce spacing in dashboard cards.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={compactView}
                      onChange={(event) => setCompactView(event.target.checked)}
                      className="h-4 w-4 accent-blue-600"
                    />
                  </label>
                </div>

                <div className="space-y-4 rounded-xl border border-slate-100 p-4">
                  <h3 className="font-bold text-slate-800">Data refresh</h3>
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-slate-600">Refresh rate</span>
                    <select
                      value={refreshRate}
                      onChange={(event) => {
                        setRefreshRate(event.target.value);
                        setSettingsSaved(false);
                      }}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      <option>5 minutes</option>
                      <option>15 minutes</option>
                      <option>30 minutes</option>
                      <option>Hourly</option>
                      <option>Manual</option>
                    </select>
                  </label>
                </div>

                <div className="space-y-4 rounded-xl border border-slate-100 p-4">
                  <h3 className="font-bold text-slate-800">Export defaults</h3>
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-slate-600">File format</span>
                    <select
                      value={exportFormat}
                      onChange={(event) => {
                        setExportFormat(event.target.value);
                        setSettingsSaved(false);
                      }}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      <option>PDF</option>
                      <option>Excel</option>
                      <option>CSV</option>
                      <option>GeoJSON</option>
                    </select>
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-slate-600">Default date range</span>
                    <select
                      value={exportRange}
                      onChange={(event) => {
                        setExportRange(event.target.value);
                        setSettingsSaved(false);
                      }}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      <option>Last 30 days</option>
                      <option>Last quarter</option>
                      <option>Year to date</option>
                      <option>Custom range</option>
                    </select>
                  </label>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                {settingsSaved && (
                  <p className="text-sm font-semibold text-emerald-600">Settings saved.</p>
                )}
                <div className="ml-auto flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileName('Mark Mbanda');
                      setProfileEmail('mark.mbanda@example.com');
                      setCompactView(false);
                      setRefreshRate('15 minutes');
                      setExportFormat('PDF');
                      setExportRange('Last 30 days');
                      setSettingsSaved(false);
                    }}
                    className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setSettingsSaved(true)}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
                  >
                    Save settings
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
