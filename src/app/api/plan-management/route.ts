import { NextApiRequest, NextApiResponse } from 'next';
import { savingsPlans } from '@/lib/data';

export async function GET(req: NextApiRequest, res: NextApiResponse) {
  return res.status(200).json(savingsPlans);
}

export async function POST(req: NextApiRequest, res: NextApiResponse) {
  const { planName, planType, minContribution, maxContribution, description } = req.body;
  const newPlan = {
    id: `plan-${Date.now()}`,
    planName,
    planType,
    minContribution,
    maxContribution,
    description,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  savingsPlans.push(newPlan);
  return res.status(201).json(newPlan);
}