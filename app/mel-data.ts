// MEL Dashboard Data Module
// Contains beneficiary, indicator, and sector data for the dashboard state.

export interface BeneficiaryMetric {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  color: string;
}

export interface PerformanceRecord {
  month: string;
  target: number;
  actual: number;
}

export interface SectorAllocation {
  name: string;
  value: number;
  color: string;
}

export interface MelActivity {
  id: number;
  title: string;
  type: string;
  time: string;
  status: string;
  statusColor: string;
}

export const summaryMetrics: BeneficiaryMetric[] = [
  { title: 'Total Beneficiaries', value: '24,580', change: '+12.3%', isPositive: true, color: 'bg-blue-500' },
  { title: 'Active Indicators', value: '142', change: '+4.1%', isPositive: true, color: 'bg-indigo-500' },
  { title: 'Reports Submitted', value: '1,284', change: '-2.5%', isPositive: false, color: 'bg-emerald-500' },
  { title: 'Milestones Reached', value: '88%', change: '+8.0%', isPositive: true, color: 'bg-amber-500' },
  { title: 'Women-Led Households', value: '7,350', change: '+6.7%', isPositive: true, color: 'bg-rose-500' },
];

export const performanceData: PerformanceRecord[] = [
  { month: 'Jan', target: 4000, actual: 4200 },
  { month: 'Feb', target: 4500, actual: 4600 },
  { month: 'Mar', target: 5000, actual: 5300 },
  { month: 'Apr', target: 5500, actual: 5400 },
  { month: 'May', target: 6000, actual: 6200 },
  { month: 'Jun', target: 6500, actual: 6800 },
];

export const sectorData: SectorAllocation[] = [
  { name: 'Health & Nutrition', value: 35, color: '#3b82f6' },
  { name: 'Education', value: 25, color: '#6366f1' },
  { name: 'Livelihoods', value: 20, color: '#10b981' },
  { name: 'WASH', value: 20, color: '#f59e0b' },
  { name: 'Climate & Forestry', value: 10, color: '#8b5cf6' },
];

export const recentActivities: MelActivity[] = [
  { id: 1, title: 'Q2 Regional Health Indicator Update', type: 'Report', time: '2 hours ago', status: 'Completed', statusColor: 'text-emerald-500' },
  { id: 2, title: 'Field Survey Data Sync: District North', type: 'Data Sync', time: '4 hours ago', status: 'In Progress', statusColor: 'text-amber-500' },
  { id: 3, title: 'Baseline Assessment Review - WASH Project', type: 'Review', time: '1 day ago', status: 'Pending Alert', statusColor: 'text-rose-500' },
];

export const indicatorDetails = [
  { id: 'IND-01', name: 'Smallholder Farmer Agroforestry Adoption', baseline: '15%', target: '60%', current: '48%', status: 'On Track', history: [{ period: 'Baseline', value: '15%' }, { period: 'Midline', value: '34%' }, { period: 'Current', value: '48%' }, { period: 'Target', value: '60%' }] },
  { id: 'IND-02', name: 'Household Dietary Diversity Score (HDDS)', baseline: '4.2', target: '6.5', current: '5.8', status: 'On Track', history: [{ period: 'Baseline', value: '4.2' }, { period: 'Midline', value: '5.1' }, { period: 'Current', value: '5.8' }, { period: 'Target', value: '6.5' }] },
  { id: 'IND-03', name: 'Active Soil Conservation Plots', baseline: '320', target: '1,200', current: '980', status: 'Needs Attention', history: [{ period: 'Baseline', value: '320' }, { period: 'Midline', value: '620' }, { period: 'Current', value: '980' }, { period: 'Target', value: '1,200' }] },
  { id: 'IND-04', name: 'Community Water Point Functionality Rate', baseline: '70%', target: '95%', current: '91%', status: 'On Track', history: [{ period: 'Baseline', value: '70%' }, { period: 'Midline', value: '82%' }, { period: 'Current', value: '91%' }, { period: 'Target', value: '95%' }] },
  { id: 'IND-05', name: 'Women-Led Household Participation Rate', baseline: '24%', target: '40%', current: '34%', status: 'On Track', history: [{ period: 'Baseline', value: '24%' }, { period: 'Midline', value: '29%' }, { period: 'Current', value: '34%' }, { period: 'Target', value: '40%' }] },
];
