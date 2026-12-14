import React, { useState, useEffect } from 'react';
import {
  Users,
  Search,
  Video,
  Activity,
  Briefcase,
  Wrench,
  Loader2,
  Send,
  Star,
  MessageSquare
} from 'lucide-react';

const inr = (n) => '₹' + (n || 0).toLocaleString('en-IN');
const shortDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

const CONFIRMED_CLIENTS = [
  { name: 'MaxxJoy Tours', org: 'MaxxJoy Tours', project: 'Travel website development & deployment', value: 10000, status: 'Draft — Client Approval Required', source: 'Suggested Draft', badgeColor: '#F59E0B' },
  { name: 'RetroStylings', org: 'RetroStylings', project: 'E-commerce website development', value: 20000, status: 'Draft — Client Approval Required', source: 'Suggested Draft', badgeColor: '#F59E0B' },
  { name: 'Psychologist', org: 'Private Practice', project: 'Psychology website development', value: 15000, status: 'Pending Publication Approval', source: 'Client-Provided', badgeColor: '#8B5CF6' },
  { name: 'Peeyem Traders', org: 'South Ukkadam, Coimbatore', project: 'Website, Domain, Hosting & Maintenance', value: 22000, status: 'Draft — Client Approval Required', source: 'Suggested Draft', badgeColor: '#F59E0B', amc: 'AMC Review Sept 2027' },
  { name: 'Dr. R. Murugadoss', org: 'V.S.B. College of Engineering (Prof. & HoD)', project: 'Website redesign & server/domain renewal', value: 15000, status: 'Draft — Client Approval Required', source: 'Suggested Draft', badgeColor: '#F59E0B' },
];

// ── Building blocks ──────────────────────────────────────────────────────────
const Badge = ({ label, type = 'default' }) => (
  <span className={`avd-badge avd-badge-${type}`}>{label}</span>
);

const Stack = ({ main, sub, subClass = '', plain }) => (
  <div>
    <div className={plain ? '' : 'avd-strong'}>{main}</div>
    {sub && <div className={`avd-sub ${subClass}`}>{sub}</div>}
  </div>
);

const Meter = ({ value, color }) => (
  <div className="avd-meter"><i style={{ width: `${value}%`, background: color }} /></div>
);

const Kpis = ({ items }) => (
  <div className="avd-kpis" data-count={items.length}>
    {items.map(k => (
      <div key={k.label}>
        <span>{k.label}</span>
        <strong className={k.tone}>{k.value}</strong>
        <small>{k.sub}</small>
      </div>
    ))}
  </div>
);

const Panel = ({ title, note, action, flush, children }) => (
  <section className={`avd-panel${flush ? ' avd-flush' : ''}`}>
    <div className="avd-panel-head">
      <div>
        {typeof title === 'string' ? <h2>{title}</h2> : title}
        {note && <p className="avd-sub">{note}</p>}
      </div>
      {action}
    </div>
    <div className="avd-panel-body">{children}</div>
  </section>
);

const Segmented = ({ options, value, onChange }) => (
  <div className="avd-seg">
    {options.map(o => (
      <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onChange(o.id)}>{o.label}</button>
    ))}
  </div>
);

// Vertical bars in plain CSS, so labels stay sharp at any width.
const Columns = ({ values, labels, max, format, compact }) => (
  <div className={`avd-columns${compact ? ' avd-columns-compact' : ''}`}>
    {values.map((v, i) => (
      <div key={i} title={`${labels[i]}: ${format(v)}`}>
        {!compact && <span className="avd-value">{format(v)}</span>}
        <div className="avd-track"><i style={{ height: `${(v / max) * 100}%` }} /></div>
        <span>{labels[i]}</span>
      </div>
    ))}
  </div>
);

// A table that turns into stacked rows when the content area is narrow.
const DataTable = ({ columns, rows, empty }) => {
  if (!rows.length) return <p className="avd-empty">{empty}</p>;
  return (
    <div className="avd-table">
      <table>
        <thead>
          <tr>{columns.map(c => <th key={c.head}>{c.head}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row._id || i}>
              {columns.map(c => <td key={c.head} data-label={c.head}><div>{c.cell(row)}</div></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// ── Styles ───────────────────────────────────────────────────────────────────
// Container queries: the layout follows the width left over beside the sidebar.
const CSS = `
.avd { container-type: inline-size; min-height: 100vh; width: 100%; box-sizing: border-box; padding: 24px; background: #F6F8FA; color: #071827; font-family: 'Inter', system-ui, sans-serif; font-size: 13px; line-height: 1.5; }
.avd *, .avd *::before, .avd *::after { box-sizing: border-box; }
.avd h1, .avd h2, .avd p, .avd ul { margin: 0; padding: 0; color: inherit; }
.avd h1 { font-size: 22px; font-weight: 700; letter-spacing: -0.02em; line-height: 1.3; }
.avd h2 { font-size: 13.5px; font-weight: 600; }
.avd a { color: #1D4ED8; font-weight: 600; font-size: 12px; text-decoration: none; }
.avd button, .avd input, .avd select { font-family: inherit; }
.avd a:focus-visible, .avd button:focus-visible, .avd select:focus-visible, .avd label:focus-within { outline: 2px solid #2563EB; outline-offset: 2px; }

.avd-loading { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; color: #64748B; }
.avd-spin { animation: avd-spin 1s linear infinite; }
@keyframes avd-spin { to { transform: rotate(360deg); } }

.avd-head { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; margin-bottom: 20px; }
.avd .avd-head p, .avd .avd-toolbar p { color: #64748B; }
.avd-shortcuts { display: flex; gap: 8px; flex-wrap: wrap; }

.avd .avd-btn { display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 36px; padding: 7px 12px; border-radius: 8px; border: 1px solid #DCE3EA; background: #fff; color: #071827; font-size: 12px; font-weight: 600; cursor: pointer; }
.avd .avd-btn:hover { border-color: #071827; }
.avd .avd-btn:disabled { opacity: 0.6; cursor: not-allowed; }
.avd .avd-btn-dark { background: #071827; border-color: #071827; color: #fff; }
.avd .avd-btn-sm { min-height: 28px; padding: 3px 10px; font-size: 11.5px; }

.avd-tabs { display: flex; gap: 22px; overflow-x: auto; overflow-y: hidden; border-bottom: 1px solid #DCE3EA; margin-bottom: 20px; }
.avd-tabs button { display: flex; align-items: center; gap: 7px; white-space: nowrap; background: none; border: 0; border-bottom: 2px solid transparent; margin-bottom: -1px; padding: 8px 0 10px; font-size: 13px; font-weight: 600; color: #64748B; cursor: pointer; }
.avd-tabs button[aria-selected="true"] { color: #071827; border-bottom-color: #071827; }
.avd-count { background: #DC2626; color: #fff; border-radius: 99px; font-size: 10.5px; line-height: 1; padding: 3px 6px; }

.avd-kpis { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; background: #DCE3EA; border: 1px solid #DCE3EA; border-radius: 12px; overflow: hidden; margin-bottom: 20px; }
.avd-kpis > div { background: #fff; padding: 14px 16px; display: flex; flex-direction: column; min-width: 0; }
.avd-kpis > div:last-child:nth-child(odd) { grid-column: 1 / -1; }
.avd-kpis span { font-size: 12px; color: #64748B; }
.avd-kpis strong { font-size: 22px; font-weight: 700; letter-spacing: -0.02em; margin: 2px 0; overflow-wrap: anywhere; }
.avd-kpis small { font-size: 11px; color: #64748B; }

.avd-cols { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; align-items: start; }
.avd-col { display: flex; flex-direction: column; gap: 20px; min-width: 0; }
.avd .avd-col > .avd-panel { margin-bottom: 0; }

.avd-panel { background: #fff; border: 1px solid #DCE3EA; border-radius: 12px; margin-bottom: 20px; min-width: 0; }
.avd-panel-head { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; padding: 14px 16px 0; }
.avd-panel-body { padding: 12px 16px 16px; }
.avd-flush .avd-panel-head { padding-bottom: 12px; border-bottom: 1px solid #DCE3EA; }
.avd-flush .avd-panel-body { padding: 0; }

.avd-seg { display: flex; gap: 2px; flex-wrap: wrap; background: #F1F4F7; border-radius: 8px; padding: 3px; }
.avd-seg button { border: 0; background: transparent; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 600; color: #64748B; cursor: pointer; }
.avd-seg button[aria-pressed="true"] { background: #fff; color: #071827; box-shadow: 0 1px 2px rgba(7, 24, 39, 0.12); }

.avd-columns { display: flex; gap: 8px; height: 170px; }
.avd-columns > div { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 5px; font-size: 11px; color: #64748B; }
.avd-columns-compact { height: 100px; }
.avd-value { font-size: 10.5px; font-weight: 600; color: #071827; white-space: nowrap; }
.avd-track { flex: 1; width: 100%; max-width: 40px; display: flex; align-items: flex-end; border-bottom: 1px solid #DCE3EA; }
.avd-track i { display: block; width: 100%; background: #071827; border-radius: 4px 4px 0 0; }

.avd-quad { display: grid; grid-template-columns: repeat(4, 1fr); text-align: center; gap: 8px; }
.avd-quad strong { display: block; font-size: 20px; }
.avd-quad span { font-size: 11px; color: #64748B; }

.avd-money { margin-bottom: 10px; }
.avd-money > div:first-child { display: flex; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
.avd-meter { height: 5px; background: #EEF1F5; border-radius: 99px; overflow: hidden; }
.avd-meter i { display: block; height: 100%; background: #071827; border-radius: 99px; }
.avd-progress { display: flex; align-items: center; gap: 8px; min-width: 90px; }
.avd-progress .avd-meter { flex: 1; }

.avd-forecast { display: grid; grid-template-columns: minmax(0, 1fr); gap: 4px 24px; }

.avd-list { list-style: none; }
.avd-list li { display: flex; align-items: center; gap: 8px; padding: 9px 0; border-top: 1px solid #EEF1F5; }
.avd-list li:first-child { border-top: 0; }
.avd .avd-list-tight { border-top: 1px solid #EEF1F5; }
.avd-grow { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.avd-wrap { white-space: normal; overflow-wrap: anywhere; }
.avd-icon { color: #64748B; flex-shrink: 0; }

.avd-strong { font-weight: 600; }
.avd .avd-sub { font-size: 11px; color: #64748B; }
.avd-link { color: #1D4ED8; }
.avd .avd-good { color: #047857; font-weight: 600; }
.avd .avd-bad { color: #B91C1C; }
.avd .avd-warn { color: #B45309; }
.avd .avd-empty { padding: 20px 16px; text-align: center; color: #64748B; }

.avd-badge { display: inline-block; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 600; }
.avd-badge-success { background: #ECFDF5; color: #047857; }
.avd-badge-warning { background: #FFFBEB; color: #B45309; }
.avd-badge-danger { background: #FEF2F2; color: #B91C1C; }
.avd-badge-primary { background: #EFF6FF; color: #1D4ED8; }
.avd-badge-default { background: #F1F4F7; color: #475569; }

.avd-toolbar { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 14px; }
.avd-toolbar > div { display: flex; gap: 8px; flex-wrap: wrap; }
.avd-notice { padding: 10px 14px; border-radius: 8px; background: #EFF6FF; border: 1px solid #BFDBFE; color: #1E40AF; font-weight: 600; margin-bottom: 14px; }

.avd-filters { display: flex; gap: 8px; flex-wrap: wrap; padding: 12px 16px; border-bottom: 1px solid #EEF1F5; }
.avd .avd-search { display: flex; align-items: center; gap: 6px; flex: 1 1 180px; border: 1px solid #DCE3EA; border-radius: 8px; padding: 0 10px; color: #64748B; margin: 0; }
.avd .avd-search input { border: 0; outline: 0; background: transparent; width: 100%; min-height: 34px; font-size: 12.5px; color: #071827; }
.avd-filters select { flex: 1 1 140px; max-width: 220px; min-height: 36px; border: 1px solid #DCE3EA; border-radius: 8px; background: #fff; padding: 0 8px; font-size: 12px; color: #071827; }

.avd-table { overflow-x: auto; }
.avd-table table { width: 100%; border-collapse: collapse; text-align: left; font-size: 12.5px; }
.avd-table th { padding: 9px 14px; font-size: 11px; font-weight: 600; color: #64748B; text-align: left; white-space: nowrap; border-bottom: 1px solid #EEF1F5; }
.avd-table td { padding: 11px 14px; vertical-align: top; border-bottom: 1px solid #EEF1F5; }
.avd-table tbody tr:last-child td { border-bottom: 0; }

@container (max-width: 699px) {
  .avd-table thead { display: none; }
  .avd-table table, .avd-table tbody, .avd-table tr, .avd-table td { display: block; width: 100%; }
  .avd-table tr { padding: 10px 0; border-bottom: 1px solid #DCE3EA; }
  .avd-table tr:last-child { border-bottom: 0; }
  .avd-table td { display: grid; grid-template-columns: 110px minmax(0, 1fr); gap: 10px; padding: 4px 14px; border: 0; overflow-wrap: anywhere; }
  .avd-table td::before { content: attr(data-label); font-size: 11px; color: #64748B; }
  .avd-shortcuts { display: grid; grid-template-columns: 1fr 1fr; width: 100%; }
  .avd-value { font-size: 9.5px; }
}
@container (min-width: 700px) {
  .avd-kpis { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .avd-kpis[data-count="5"] { grid-template-columns: repeat(5, minmax(0, 1fr)); }
  .avd-kpis > div:last-child:nth-child(odd) { grid-column: auto; }
  .avd-forecast { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@container (min-width: 960px) {
  .avd-cols { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }
}
@media (max-width: 576px) {
  .avd { padding: 16px 12px; }
}
`;

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('overview'); // 'overview' | 'renewals' | 'clients'
  const [projectTab, setProjectTab] = useState('portfolio');

  // Renewal & Upsell Module States
  const [renewalSearch, setRenewalSearch] = useState('');
  const [renewalStatusFilter, setRenewalStatusFilter] = useState('All');
  const [renewalTypeFilter, setRenewalTypeFilter] = useState('All');
  const [renewalTab, setRenewalTab] = useState('active'); // 'active' | 'history' | 'upsells'
  const [isManualCheckingReminders, setIsManualCheckingReminders] = useState(false);
  const [reminderStatusMsg, setReminderStatusMsg] = useState(null);

  const fetchStats = () => {
    fetch('/api/admin/dashboard-stats')
      .then(r => r.json())
      .then(json => setData(json))
      .catch(err => console.error('Dashboard error:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleTriggerReminderCheck = async () => {
    setIsManualCheckingReminders(true);
    setReminderStatusMsg('Dispatching automated email reminder checks...');
    try {
      const res = await fetch('/api/admin/renewals/check-reminders', { method: 'POST' });
      const json = await res.json();
      if (json.success) {
        setReminderStatusMsg(`✓ Checked ${json.report.evaluatedCount} services. Dispatched ${json.report.adminEmailsSent} admin alert(s) & ${json.report.clientEmailsSent} client notification(s).`);
        fetchStats();
      } else {
        setReminderStatusMsg('Failed to run reminder checks.');
      }
    } catch (err) {
      setReminderStatusMsg('Error executing reminder check.');
    } finally {
      setIsManualCheckingReminders(false);
      setTimeout(() => setReminderStatusMsg(null), 6000);
    }
  };

  const handleConvertUpsellOnDashboard = async (upsell) => {
    if (!confirm(`Convert opportunity "${upsell.title}" into an active Project for ${upsell.clientName}?`)) return;
    try {
      const res = await fetch(`/api/admin/upsells/${upsell._id}/convert-to-project`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectName: upsell.title })
      });
      const resData = await res.json();
      if (resData.success) {
        alert(`✓ Opportunity converted to Project "${resData.project.name}"! Status updated to Won.`);
        fetchStats();
      } else {
        alert(resData.error || 'Failed to convert');
      }
    } catch (err) {
      console.error(err);
      alert('Error converting opportunity');
    }
  };

  if (loading) return (
    <div className="avd avd-loading">
      <style>{CSS}</style>
      <Loader2 size={28} className="avd-spin" />
      <p>Loading dashboard...</p>
    </div>
  );

  const stats = data?.stats || {};
  const projects = data?.projects || [];
  const portfolioProjects = data?.portfolioProjects || [];
  const tasks = data?.tasks || [];
  const finance = data?.finance || [];
  const activities = data?.activities || [];
  const meetings = data?.meetings || [];

  // Services, Renewals & Upsells Data
  const services = data?.services || [];
  const renewalHistory = data?.renewalHistory || [];
  const upsellOpportunities = data?.upsellOpportunities || [];
  const renewalStats = stats?.renewalStats || {
    upcomingRenewalsCount: 0,
    overdueServicesCount: 0,
    expectedRenewalRevenue: 0,
    openUpsellsCount: 0,
    openUpsellsValue: 0,
    revenueForecast: { next30Days: 0, next60Days: 0, next90Days: 0, total90Days: 0 }
  };
  const revenueForecast = renewalStats.revenueForecast || { next30Days: 0, next60Days: 0, next90Days: 0, total90Days: 0 };

  const clientSummary = stats?.clientSummary || {
    totalConfirmedClients: 5,
    totalProjectValue: 82000,
    totalRecordedPayments: 82000,
    recordedOutstandingBalance: 0,
    totalTestimonials: 5,
    testimonialsAwaitingApproval: 5,
    publishedTestimonials: 0,
    upcomingRenewalReviews: 1,
    pendingMaintenanceFollowups: 1,
    clientsList: [],
    projectsList: [],
    testimonialsList: []
  };

  const revenueData = data?.monthlyRevenue?.data || [0, 0, 0, 0, 0, 0];
  const revLabels = data?.monthlyRevenue?.labels || ['', '', '', '', '', ''];
  const attendData = [95, 96, 92, 94, 95, 82, 48];
  const attendLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  const totalRev = stats.monthlyRevenue || 0;
  const totalExp = finance.filter(f => f.type === 'Expense').reduce((sum, f) => sum + (f.amount || 0), 0) || 35000;

  // Filtered Services
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const filteredServices = services.filter(s => {
    if (renewalSearch) {
      const q = renewalSearch.toLowerCase();
      const matchName = s.serviceName?.toLowerCase().includes(q);
      const matchClient = s.clientName?.toLowerCase().includes(q);
      const matchProject = s.projectName?.toLowerCase().includes(q);
      const matchType = s.serviceType?.toLowerCase().includes(q);
      if (!matchName && !matchClient && !matchProject && !matchType) return false;
    }
    if (renewalTypeFilter !== 'All' && s.serviceType !== renewalTypeFilter) return false;
    if (renewalStatusFilter === 'overdue') {
      const exp = s.expiryDate ? new Date(s.expiryDate) : null;
      return exp && exp < today && s.status !== 'Renewed';
    }
    if (renewalStatusFilter === '7days') {
      const exp = s.expiryDate ? new Date(s.expiryDate) : null;
      if (!exp) return false;
      const days = (exp - today) / 86400000;
      return days >= 0 && days <= 7;
    }
    if (renewalStatusFilter === '30days') {
      const exp = s.expiryDate ? new Date(s.expiryDate) : null;
      if (!exp) return false;
      const days = (exp - today) / 86400000;
      return days >= 0 && days <= 30;
    }
    if (renewalStatusFilter === 'active') {
      return s.status === 'Active' || s.status === 'Pending Renewal';
    }
    return true;
  });

  const tMetrics = stats.ticketMetrics || { total: 0, open: 0, closed: 0, urgent: 0, pending: 0 };

  const overdue = renewalStats.overdueServicesCount || 0;
  const maxRevenue = Math.max(...revenueData) || 1;
  const maxMoney = Math.max(totalRev, totalExp) || 1;

  const kpis = [
    { label: 'Active employees', value: stats.totalEmployees || 0, sub: 'Registered staff' },
    { label: 'Active interns', value: stats.totalInterns || 0, sub: 'Assigned interns' },
    { label: 'Active projects', value: (stats.totalPortfolioProjects || 0) + (stats.activeProjects || 0), sub: `${stats.totalPortfolioProjects || 0} showcase · ${stats.activeProjects || 0} operations` },
    { label: 'Pending tasks', value: stats.pendingTasks || 0, sub: 'Awaiting completion' },
    { label: 'Monthly revenue', value: inr(stats.monthlyRevenue), sub: 'This month' },
    { label: 'Pending invoices', value: inr(stats.pendingPayments), sub: 'Unbilled payouts' },
    { label: 'Attendance rate', value: (stats.attendanceRate || 0) + '%', sub: "Today's check-ins" },
    { label: 'CRM leads', value: stats.totalLeads || 0, sub: 'Total accounts' },
  ];

  const shortcuts = [
    { label: 'Live chat', url: '/admin/pages/admin-chat', Icon: MessageSquare },
    { label: 'Assign projects', url: '/admin/pages/project-assignment', Icon: Briefcase },
    { label: 'Track employees', url: '/admin/pages/employee-tracking', Icon: Activity },
    { label: 'System tools', url: '/admin/resources/Tool', Icon: Wrench },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'renewals', label: 'Renewals', alert: overdue },
    { id: 'clients', label: 'Clients' },
  ];

  const projectColumns = projectTab === 'portfolio'
    ? [
        { head: 'Project', cell: p => <Stack main={p.title} sub={p.subtitle} /> },
        { head: 'Category', cell: p => p.category || 'Web App' },
        { head: 'Client', cell: p => p.clientName || 'Internal' },
        { head: 'Technologies', cell: p => (Array.isArray(p.technologies) && p.technologies.length > 0 ? p.technologies.slice(0, 3).join(', ') : 'Custom Stack') },
        { head: 'Status', cell: p => <Badge label={p.isActive ? 'Active' : 'Hidden'} type={p.isActive ? 'success' : 'default'} /> },
      ]
    : [
        { head: 'Project', cell: p => <Stack main={p.name} /> },
        { head: 'Client', cell: p => p.client || 'Internal' },
        { head: 'Deadline', cell: p => (p.deadline ? shortDate(p.deadline) : 'Ongoing') },
        { head: 'Progress', cell: p => (
          <div className="avd-progress">
            <Meter value={p.progress || 0} color={p.status === 'Completed' ? '#059669' : undefined} />
            <span>{p.progress || 0}%</span>
          </div>
        ) },
        { head: 'Status', cell: p => <Badge label={p.status || 'Pending'} type={p.status === 'Completed' ? 'success' : p.status === 'In Progress' ? 'primary' : 'warning'} /> },
      ];

  const serviceColumns = [
    { head: 'Service', cell: s => <Stack main={s.serviceName} sub={s.serviceType} /> },
    { head: 'Client / project', cell: s => <Stack main={s.clientName} sub={s.projectName} /> },
    { head: 'Expiry', cell: s => {
      const exp = s.expiryDate ? new Date(s.expiryDate) : null;
      const isExpired = exp && exp < today;
      const daysLeft = exp ? Math.ceil((exp - today) / 86400000) : 0;
      const tone = isExpired ? 'avd-bad' : daysLeft <= 15 ? 'avd-warn' : '';
      return <Stack main={exp ? shortDate(exp) : 'N/A'} sub={isExpired ? `${Math.abs(daysLeft)}d overdue` : `${daysLeft}d remaining`} subClass={tone} />;
    } },
    { head: 'Amount', cell: s => <Stack main={inr(s.renewalAmount)} sub={s.billingFrequency} /> },
    { head: 'Status', cell: s => <Badge label={s.status} type={s.status === 'Active' ? 'success' : s.status === 'Overdue' ? 'danger' : 'warning'} /> },
    { head: 'Follow-up', cell: s => (s.nextFollowupDate ? new Date(s.nextFollowupDate).toLocaleDateString('en-IN') : 'None') },
    { head: 'Action', cell: s => <a href={`/admin/resources/ServiceRenewal/records/${s._id}/show`}>Manage ↗</a> },
  ];

  const historyColumns = [
    { head: 'Service', cell: h => <Stack main={h.serviceName} /> },
    { head: 'Client', cell: h => h.clientName },
    { head: 'Previous expiry', cell: h => (h.previousExpiryDate ? new Date(h.previousExpiryDate).toLocaleDateString('en-IN') : 'N/A') },
    { head: 'New expiry', cell: h => (h.newExpiryDate ? new Date(h.newExpiryDate).toLocaleDateString('en-IN') : 'N/A') },
    { head: 'Price', cell: h => inr(h.renewalPrice) },
    { head: 'Invoice ref', cell: h => h.invoiceReference || 'None' },
    { head: 'Payment', cell: h => <Badge label={h.paymentStatus} type={h.paymentStatus === 'Paid' ? 'success' : 'warning'} /> },
    { head: 'Renewed', cell: h => new Date(h.renewedAt).toLocaleDateString('en-IN') },
  ];

  const upsellColumns = [
    { head: 'Opportunity', cell: u => <Stack main={u.title} sub={u.description} /> },
    { head: 'Client', cell: u => u.clientName },
    { head: 'Estimated value', cell: u => inr(u.estimatedValue) },
    { head: 'Status', cell: u => <Badge label={u.status} type={u.status === 'Won' ? 'success' : u.status === 'Lost' ? 'danger' : 'primary'} /> },
    { head: 'Next follow-up', cell: u => (u.nextFollowupDate ? new Date(u.nextFollowupDate).toLocaleDateString('en-IN') : 'None') },
    { head: 'Quotation', cell: u => (u.quotationLink ? <a href={u.quotationLink} target="_blank" rel="noopener noreferrer">Quote ↗</a> : '—') },
    { head: 'Action', cell: u => (u.convertedToProject
      ? <span className="avd-good">✓ Converted</span>
      : <button type="button" className="avd-btn avd-btn-sm" onClick={() => handleConvertUpsellOnDashboard(u)}>Convert to project</button>) },
  ];

  const clientColumns = [
    { head: 'Client', cell: r => <Stack main={r.name} sub={r.org} /> },
    { head: 'Project scope', cell: r => <Stack main={r.project} sub={r.amc} plain /> },
    { head: 'Package value', cell: r => inr(r.value) },
    { head: 'Payment', cell: () => <Badge label="Fully paid (₹0 due)" type="success" /> },
    { head: 'Testimonial', cell: r => (
      <div>
        <Badge label={r.status} type={r.source === 'Client-Provided' ? 'primary' : 'warning'} />
        <div className="avd-sub">{r.source}</div>
      </div>
    ) },
    { head: 'Action', cell: () => <a className="avd-btn avd-btn-sm" href="/admin/resources/ClientFeedback">Manage</a> },
  ];

  return (
    <div className="avd">
      <style>{CSS}</style>

      <header className="avd-head">
        <div>
          <h1>Dashboard</h1>
          <p>{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <nav className="avd-shortcuts" aria-label="Shortcuts">
          {shortcuts.map(({ label, url, Icon }) => (
            <a key={url} className="avd-btn" href={url}><Icon size={15} />{label}</a>
          ))}
        </nav>
      </header>

      <div className="avd-tabs" role="tablist">
        {tabs.map(t => (
          <button key={t.id} type="button" role="tab" aria-selected={view === t.id} onClick={() => setView(t.id)}>
            {t.label}
            {t.alert > 0 && <span className="avd-count" title={`${t.alert} overdue`}>{t.alert}</span>}
          </button>
        ))}
      </div>

      {view === 'overview' && (
        <>
          <Kpis items={kpis} />

          <div className="avd-cols">
            <div className="avd-col">
              <Panel title="Revenue, last 6 months">
                <Columns values={revenueData} labels={revLabels} max={maxRevenue} format={inr} />
              </Panel>

              <Panel
                flush
                title={(
                  <Segmented
                    value={projectTab}
                    onChange={setProjectTab}
                    options={[
                      { id: 'portfolio', label: `Website showcase (${portfolioProjects.length})` },
                      { id: 'operations', label: `Operations (${projects.length})` },
                    ]}
                  />
                )}
                action={<a href={projectTab === 'portfolio' ? '/admin/resources/PortfolioProject' : '/admin/resources/Project'}>{projectTab === 'portfolio' ? 'Manage showcase' : 'Manage operations'}</a>}
              >
                <DataTable
                  columns={projectColumns}
                  rows={projectTab === 'portfolio' ? portfolioProjects : projects}
                  empty={projectTab === 'portfolio' ? 'No showcase projects found' : 'No operations projects found'}
                />
              </Panel>

              <Panel title="Pending tasks" action={<a href="/admin/resources/Task">New task</a>}>
                {tasks.length === 0 && <p className="avd-empty">No pending tasks assigned</p>}
                <ul className="avd-list">
                  {tasks.map((t, i) => (
                    <li key={t._id || i}>
                      <span className="avd-grow">{t.title}</span>
                      <Badge label={t.priority} type={t.priority === 'Urgent' ? 'danger' : t.priority === 'High' ? 'warning' : 'default'} />
                      <Badge label={t.status} type={t.status === 'In Progress' ? 'primary' : 'default'} />
                    </li>
                  ))}
                </ul>
              </Panel>
            </div>

            <div className="avd-col">
              <Panel title="Complaint tickets" action={<a href="/admin/resources/Ticket">View tickets</a>}>
                <div className="avd-quad">
                  <div><strong>{tMetrics.total}</strong><span>Total</span></div>
                  <div><strong>{tMetrics.pending}</strong><span>In progress</span></div>
                  <div><strong>{tMetrics.closed}</strong><span>Closed</span></div>
                  <div><strong className={tMetrics.urgent > 0 ? 'avd-bad' : ''}>{tMetrics.urgent}</strong><span>Urgent</span></div>
                </div>
              </Panel>

              <Panel title="Revenue and expenses">
                {[
                  { label: 'Revenue', value: totalRev, color: '#059669' },
                  { label: 'Expenses', value: totalExp, color: '#DC2626' },
                ].map(m => (
                  <div key={m.label} className="avd-money">
                    <div><span>{m.label}</span><strong>{inr(m.value)}</strong></div>
                    <Meter value={(m.value / maxMoney) * 100} color={m.color} />
                  </div>
                ))}
                <ul className="avd-list avd-list-tight">
                  {finance.slice(0, 3).map((f, i) => (
                    <li key={i}>
                      <span className="avd-grow">{f.category}</span>
                      <strong className={f.type === 'Revenue' ? 'avd-good' : 'avd-bad'}>{f.type === 'Revenue' ? '+' : '-'}{inr(f.amount)}</strong>
                    </li>
                  ))}
                </ul>
              </Panel>

              <Panel title="Attendance this week" note="Sample figures, not live data">
                <Columns values={attendData} labels={attendLabels} max={100} format={v => `${v}%`} compact />
              </Panel>

              <Panel title="Meetings" action={<a href="/admin/resources/Meeting">Schedule</a>}>
                {meetings.length === 0 && <p className="avd-empty">No active meetings</p>}
                <ul className="avd-list">
                  {meetings.map((m, i) => (
                    <li key={m._id || i}>
                      <Video size={15} className="avd-icon" />
                      <div className="avd-grow avd-wrap"><Stack main={m.title} sub={`${m.time} · ${m.participants?.length || 0} people`} /></div>
                    </li>
                  ))}
                </ul>
              </Panel>

              <Panel title="Recent activity">
                {activities.length === 0 && <p className="avd-empty">No recent events</p>}
                <ul className="avd-list">
                  {activities.slice(0, 4).map((act, i) => (
                    <li key={act._id || i}>
                      <div className="avd-grow avd-wrap">
                        <div><strong>{act.user}</strong> {act.action} <span className="avd-link">{act.target}</span></div>
                        <div className="avd-sub">{new Date(act.time).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </Panel>
            </div>
          </div>
        </>
      )}

      {view === 'renewals' && (
        <>
          <div className="avd-toolbar">
            <p>Domain, hosting/VPS, AMC maintenance and client enhancement requests</p>
            <div>
              <button type="button" className="avd-btn" onClick={handleTriggerReminderCheck} disabled={isManualCheckingReminders}>
                <Send size={14} />{isManualCheckingReminders ? 'Checking reminders...' : 'Run reminder checks'}
              </button>
              <a className="avd-btn avd-btn-dark" href="/admin/resources/ServiceRenewal">Manage services</a>
            </div>
          </div>

          {reminderStatusMsg && <div className="avd-notice" role="status">{reminderStatusMsg}</div>}

          <Kpis items={[
            { label: 'Upcoming renewals', value: renewalStats.upcomingRenewalsCount || 0, sub: 'Expiring in next 30 days' },
            { label: 'Overdue services', value: overdue, sub: overdue > 0 ? 'Follow-up required' : 'All services current', tone: overdue > 0 ? 'avd-bad' : '' },
            { label: 'Expected renewal revenue', value: inr(renewalStats.expectedRenewalRevenue), sub: 'Next 90 days projected' },
            { label: 'Open upsell opportunities', value: renewalStats.openUpsellsCount || 0, sub: `${inr(renewalStats.openUpsellsValue)} pipeline` },
          ]} />

          <Panel title="Revenue forecast" action={<strong>90 days: {inr(revenueForecast.total90Days)}</strong>}>
            <div className="avd-forecast">
              {[
                { label: 'Next 30 days', value: revenueForecast.next30Days },
                { label: '31 – 60 days', value: revenueForecast.next60Days },
                { label: '61 – 90 days', value: revenueForecast.next90Days },
              ].map(f => (
                <div key={f.label} className="avd-money">
                  <div><span>{f.label}</span><strong>{inr(f.value)}</strong></div>
                  <Meter value={revenueForecast.total90Days ? Math.min(100, (f.value / revenueForecast.total90Days) * 100) : 0} />
                </div>
              ))}
            </div>
          </Panel>

          <Panel
            flush
            title={(
              <Segmented
                value={renewalTab}
                onChange={setRenewalTab}
                options={[
                  { id: 'active', label: `Services (${filteredServices.length})` },
                  { id: 'history', label: `History (${renewalHistory.length})` },
                  { id: 'upsells', label: `Upsells (${upsellOpportunities.length})` },
                ]}
              />
            )}
          >
            {renewalTab === 'active' && (
              <>
                <div className="avd-filters">
                  <label className="avd-search">
                    <Search size={14} />
                    <input aria-label="Search renewals" placeholder="Search renewals..." value={renewalSearch} onChange={e => setRenewalSearch(e.target.value)} />
                  </label>
                  <select aria-label="Deadline filter" value={renewalStatusFilter} onChange={e => setRenewalStatusFilter(e.target.value)}>
                    <option value="All">All deadlines</option>
                    <option value="7days">Expiring ≤ 7 days</option>
                    <option value="30days">Expiring ≤ 30 days</option>
                    <option value="overdue">Overdue</option>
                    <option value="active">Active status</option>
                  </select>
                  <select aria-label="Service type filter" value={renewalTypeFilter} onChange={e => setRenewalTypeFilter(e.target.value)}>
                    <option value="All">All types</option>
                    <option value="Domain renewal">Domain</option>
                    <option value="Hosting / VPS renewal">Hosting / VPS</option>
                    <option value="AMC / Maintenance renewal">AMC maintenance</option>
                    <option value="Extra development and additional feature requests">Extra features</option>
                  </select>
                </div>
                <DataTable columns={serviceColumns} rows={filteredServices} empty="No matching services found" />
              </>
            )}
            {renewalTab === 'history' && <DataTable columns={historyColumns} rows={renewalHistory} empty="No renewal history recorded yet" />}
            {renewalTab === 'upsells' && <DataTable columns={upsellColumns} rows={upsellOpportunities} empty="No open upsell opportunities found" />}
          </Panel>
        </>
      )}

      {view === 'clients' && (
        <>
          <div className="avd-toolbar">
            <p>Client contracts, recorded project payments and testimonial approvals</p>
            <div>
              <a className="avd-btn" href="/admin/resources/Client"><Users size={14} />View all clients</a>
              <a className="avd-btn avd-btn-dark" href="/admin/resources/ClientFeedback"><Star size={14} />Testimonial manager</a>
            </div>
          </div>

          <Kpis items={[
            { label: 'Confirmed clients', value: clientSummary.totalConfirmedClients || 5, sub: 'Verified accounts' },
            { label: 'Total project value', value: inr(clientSummary.totalProjectValue || 82000), sub: '5 client contracts' },
            { label: 'Recorded payments', value: inr(clientSummary.totalRecordedPayments || 82000), sub: 'Fully paid · ₹0 outstanding' },
            { label: 'Testimonials stored', value: clientSummary.totalTestimonials || 5, sub: `${clientSummary.testimonialsAwaitingApproval || 5} awaiting approval/consent` },
            { label: 'Website published', value: clientSummary.publishedTestimonials || 0, sub: 'Consent verified only' },
          ]} />

          <Panel flush title="Contracts and testimonial status" note="Maintenance follow-up: Aug 19, 2027 · Review: Sept 2027">
            <DataTable columns={clientColumns} rows={CONFIRMED_CLIENTS} empty="No confirmed clients" />
          </Panel>
        </>
      )}
    </div>
  );
};

export default Dashboard;
