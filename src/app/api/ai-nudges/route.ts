import { NextApiRequest, NextApiResponse } from 'next';
import { nudgeSettings } from '@/lib/data';

export async function GET(req: NextApiRequest, res: NextApiResponse) {
  return res.status(200).json(nudgeSettings);
}

export async function POST(req: NextApiRequest, res: NextApiResponse) {
  const { name, trigger } = req.body;
  const newNudge = {
    id: `nudge-${Date.now()}`,
    name,
    trigger,
  };
  nudgeSettings.push(newNudge);
  return res.status(201).json(newNudge);
}