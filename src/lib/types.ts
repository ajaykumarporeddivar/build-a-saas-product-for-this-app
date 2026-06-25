export interface SavingsPlan {
  id: string;
  planName: string;
  planType: 'PPF' | 'NPS' | 'ELSS' | 'Other';
  minContribution: number;
  maxContribution: number;
  description: string;
  status: 'active' | 'inactive' | 'pending-review';
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeEnrollment {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeEmail: string;
  enrolledPlanId: string; // Reference to SavingsPlan.id
  enrolledPlanName: string;
  enrollmentDate: string;
  monthlyContribution: number;
  status: 'on-track' | 'below-target' | 'not-enrolled' | 'awaiting-approval' | 'opted-out';
  aiNudgesEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AiNudge {
  id: string;
  employeeId: string;
  message: string;
  nudgeType: 'savings-reminder' | 'target-achieved' | 'portfolio-suggestion' | 'tax-tip';
  status: 'sent' | 'read' | 'dismissed';
  createdAt: string;
}

export interface Metric {
  id: string;
  name: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  period: 'daily' | 'weekly' | 'monthly';
  icon: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  action: string;
  timestamp: string;
  details: string;
  category: 'plan' | 'enrollment' | 'nudge' | 'system';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'employee';
}

export interface Record {
  id: string;
  title: string;
  description: string;
  status: 'queued' | 'in_review' | 'approved' | 'blocked';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
}