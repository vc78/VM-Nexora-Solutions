import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  CheckCircle2,
  Clock,
  FolderGit2,
  Layers,
  LayoutDashboard,
  Menu,
  RefreshCw,
  Shield,
  X,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageTransition } from '../components/animations/MotionPrimitives';
import { cn } from '../lib/utils';

type PortalTab = 'overview' | 'milestones' | 'deliverables' | 'activity';

const SAMPLE_MILESTONES = [
  { id: 'm1', title: 'Discovery & Architecture Sign-Off', progress: 100, status: 'Completed' },
  { id: 'm2', title: 'Frontend UI & Responsive Components', progress: 100, status: 'Completed' },
  { id: 'm3', title: 'API Integration & Database Layer', progress: 78, status: 'In Progress' },
  { id: 'm4', title: 'Documentation, QA & Deployment Handover', progress: 45, status: 'Scheduled' },
];

const SAMPLE_VELOCITY = [
  { label: 'Stage 1', value: 40 },
  { label: 'Stage 2', value: 65 },
  { label: 'Stage 3', value: 82 },
  { label: 'Stage 4', value: 94 },
  { label: 'Stage 5', value: 100 },
];

const SAMPLE_DELIVERABLES = [
  { item: 'GitHub Repository & Branch Structure', owner: 'Engineering', state: 'Ready' },
  { item: 'Responsive Web Build & SSL Preview', owner: 'Deployment', state: 'Verified' },
  { item: 'Architecture & Schema Specification', owner: 'Documentation', state: 'In Review' },
  { item: 'Walkthrough & Handover Checklist', owner: 'Support', state: 'Pending' },
];

const SIDEBAR_ITEMS: Array<{ id: PortalTab; label: string; icon: typeof LayoutDashboard }> = [
  { id: 'overview', label: 'Workspace Overview', icon: LayoutDashboard },
  { id: 'milestones', label: 'Project Milestones', icon: Activity },
  { id: 'deliverables', label: 'Deliverables Table', icon: Layers },
  { id: 'activity', label: 'GitHub & Deployment', icon: FolderGit2 },
];

export function PortalPage() {
  useDocumentMeta({
    title: 'Client Delivery Portal Preview | VM Nexora Solutions',
    description:
      'Interactive preview of the VM Nexora Solutions client delivery workspace featuring milestones, deliverables, and responsive dashboard controls.',
    canonicalPath: '/portal',
    robots: 'noindex, nofollow',
  });

  const [activeTab, setActiveTab] = useState<PortalTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(false);

  const triggerSkeletonPreview = () => {
    setShowSkeleton(true);
    window.setTimeout(() => setShowSkeleton(false), 900);
  };

  return (
    <PageTransition>
      <section className="border-b border-[#DCE8F7] bg-[#F1F7FF]/55 py-6 sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8F7] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0759D1]">
                <Shield className="h-3.5 w-3.5" />
                <span>Interactive Client Portal Preview (Non-Indexed)</span>
              </span>
              <h1 className="mt-2.5 text-2xl font-extrabold text-[#092B59] sm:text-3xl">
                Client &amp; Project Delivery Workspace
              </h1>
              <p className="mt-1 text-xs text-[#60738D] sm:text-sm">
                Demonstrates milestone tracking, animated progress charts, skeleton loading, and responsive dashboard controls.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={triggerSkeletonPreview}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#DCE8F7] bg-white px-4 py-2 text-xs font-semibold text-[#092B59] shadow-xs transition-colors hover:border-[#0759D1] hover:text-[#0759D1] cursor-pointer"
              >
                <RefreshCw className={cn('h-4 w-4', showSkeleton ? 'animate-spin text-[#0759D1]' : '')} />
                <span>Preview Skeleton Loader</span>
              </button>

              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0759D1] px-4 py-2 text-xs font-semibold text-white lg:hidden cursor-pointer"
                aria-label="Open portal sidebar"
              >
                <Menu className="h-4 w-4" />
                <span>Portal Menu</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row">
            {/* Persistent Desktop Sidebar */}
            <aside className="hidden w-64 shrink-0 lg:block">
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                className="sticky top-24 rounded-3xl border border-[#DCE8F7] bg-white p-4 shadow-card"
              >
                <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-[#60738D]">
                  Portal Navigation
                </p>
                <nav className="space-y-1">
                  {SIDEBAR_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveTab(item.id)}
                        className={cn(
                          'relative flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors cursor-pointer',
                          active ? 'text-[#0759D1]' : 'text-[#102A50] hover:bg-[#F1F7FF]/60'
                        )}
                      >
                        {active ? (
                          <motion.span
                            layoutId="portal-sidebar-active"
                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                            className="absolute inset-0 rounded-xl bg-[#F1F7FF] ring-1 ring-[#DCE8F7]"
                            aria-hidden="true"
                          />
                        ) : null}
                        <Icon className="relative z-10 h-4 w-4 shrink-0" />
                        <span className="relative z-10">{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </motion.div>
            </aside>

            {/* Mobile Drawer Sidebar */}
            <AnimatePresence>
              {sidebarOpen ? (
                <div className="fixed inset-0 z-50 lg:hidden">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 bg-[#092B59]/45 backdrop-blur-xs"
                  />
                  <motion.aside
                    initial={{ x: '-100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '-100%' }}
                    transition={{ duration: 0.25 }}
                    className="fixed inset-y-0 left-0 w-72 bg-white p-5 shadow-2xl"
                  >
                    <div className="flex items-center justify-between border-b border-[#DCE8F7] pb-4">
                      <p className="text-sm font-bold text-[#092B59]">Portal Menu</p>
                      <button
                        type="button"
                        onClick={() => setSidebarOpen(false)}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCE8F7] text-[#092B59] cursor-pointer"
                        aria-label="Close portal sidebar"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <nav className="mt-4 space-y-1">
                      {SIDEBAR_ITEMS.map((item) => {
                        const Icon = item.icon;
                        const active = activeTab === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setActiveTab(item.id);
                              setSidebarOpen(false);
                            }}
                            className={cn(
                              'flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold cursor-pointer',
                              active
                                ? 'bg-[#F1F7FF] text-[#0759D1] ring-1 ring-[#DCE8F7]'
                                : 'text-[#102A50]'
                            )}
                          >
                            <Icon className="h-4 w-4" />
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </nav>
                  </motion.aside>
                </div>
              ) : null}
            </AnimatePresence>

            {/* Main Dashboard Content */}
            <div className="min-w-0 flex-1 space-y-6">
              {showSkeleton ? (
                <div className="space-y-6" aria-label="Loading dashboard skeleton">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {[1, 2, 3].map((n) => (
                      <div
                        key={n}
                        className="h-28 animate-pulse rounded-2xl border border-[#DCE8F7] bg-[#F1F7FF]"
                      />
                    ))}
                  </div>
                  <div className="h-64 animate-pulse rounded-3xl border border-[#DCE8F7] bg-[#F1F7FF]" />
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24 }}
                    className="space-y-6"
                  >
                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {[
                        { label: 'Active Stage', value: 'Stage 03 • Integration', icon: Activity },
                        { label: 'Completed Milestones', value: '2 of 4 Verified', icon: CheckCircle2 },
                        { label: 'Target Handover', value: 'On Schedule', icon: Clock },
                      ].map((card) => {
                        const Icon = card.icon;
                        return (
                          <motion.div
                            key={card.label}
                            whileHover={{ y: -3 }}
                            className="rounded-2xl border border-[#DCE8F7] bg-white p-5 shadow-card"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-[#60738D]">
                                {card.label}
                              </span>
                              <Icon className="h-4 w-4 text-[#0759D1]" />
                            </div>
                            <p className="mt-2 text-lg font-bold text-[#092B59]">{card.value}</p>
                          </motion.div>
                        );
                      })}
                    </div>

                    {/* Animated Progress Chart + Milestones */}
                    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
                      <div className="rounded-3xl border border-[#DCE8F7] bg-white p-6 shadow-card xl:col-span-5">
                        <h2 className="text-base font-bold text-[#092B59]">
                          Stage Completion Chart
                        </h2>
                        <p className="mt-1 text-xs text-[#60738D]">
                          Sample stage-by-stage completion curve
                        </p>
                        <div className="mt-6 flex h-44 items-end justify-between gap-3 border-b border-[#DCE8F7] pb-3">
                          {SAMPLE_VELOCITY.map((bar, idx) => (
                            <div key={bar.label} className="flex flex-1 flex-col items-center gap-2">
                              <div className="relative flex h-32 w-full items-end justify-center rounded-t-xl bg-[#F1F7FF] p-1">
                                <motion.div
                                  initial={{ height: 0 }}
                                  animate={{ height: `${bar.value}%` }}
                                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                                  className="w-full rounded-lg bg-gradient-to-t from-[#0759D1] to-[#2684FF]"
                                />
                              </div>
                              <span className="text-[10px] font-semibold text-[#60738D]">
                                {bar.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-3xl border border-[#DCE8F7] bg-white p-6 shadow-card xl:col-span-7">
                        <h2 className="text-base font-bold text-[#092B59]">
                          Project Milestone Progress
                        </h2>
                        <div className="mt-4 space-y-4">
                          {SAMPLE_MILESTONES.map((m, idx) => (
                            <div key={m.id}>
                              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                                <span className="text-[#092B59]">{m.title}</span>
                                <span className="text-[#0759D1]">
                                  {m.status} ({m.progress}%)
                                </span>
                              </div>
                              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#F1F7FF]">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${m.progress}%` }}
                                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                                  className="h-full rounded-full bg-gradient-to-r from-[#0759D1] to-[#2684FF]"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Horizontally Scrollable Table on Mobile */}
                    <div className="rounded-3xl border border-[#DCE8F7] bg-white p-6 shadow-card">
                      <h2 className="text-base font-bold text-[#092B59]">
                        Deliverables Checklist
                      </h2>
                      <div className="mt-4 overflow-x-auto">
                        <table className="w-full min-w-[480px] text-left text-sm">
                          <thead>
                            <tr className="border-b border-[#DCE8F7] text-xs font-bold uppercase text-[#60738D]">
                              <th className="py-3 pr-4">Deliverable</th>
                              <th className="py-3 px-4">Track</th>
                              <th className="py-3 pl-4">State</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#DCE8F7]/60 text-xs sm:text-sm">
                            {SAMPLE_DELIVERABLES.map((row) => (
                              <tr key={row.item}>
                                <td className="py-3 pr-4 font-semibold text-[#092B59]">{row.item}</td>
                                <td className="py-3 px-4 text-[#60738D]">{row.owner}</td>
                                <td className="py-3 pl-4">
                                  <span className="rounded-full bg-[#F1F7FF] px-2.5 py-0.5 text-xs font-semibold text-[#0759D1]">
                                    {row.state}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
