import { NextApiRequest, NextApiResponse } from 'next';
import { employeeEnrollments } from '@/lib/data';

export async function GET(req: NextApiRequest, res: NextApiResponse) {
  return res.status(200).json(employeeEnrollments);
}

export async function POST(req: NextApiRequest, res: NextApiResponse) {
  const { employeeId, employeeName, employeeEmail, enrolledPlanId, monthlyContribution } = req.body;
  const newEnrollment = {
    id: `emp-${Date.now()}`,
    employeeId,
    employeeName,
    employeeEmail,
    enrolledPlanId,
    enrolledPlanName: 'Public Provident Fund',
    enrollmentDate: new Date().toISOString(),
    monthlyContribution,
    status: 'on-track',
    aiNudgesEnabled: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  employeeEnrollments.push(newEnrollment);
  return res.status(201).json(newEnrollment);
}