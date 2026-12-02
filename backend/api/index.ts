import type { Request, Response } from 'express';
import { createExpressApp } from '../server/app';
import { connectToDatabase } from '../server/config/db';

const app = createExpressApp({ enableRootStatus: true });

export default async function handler(req: Request, res: Response) {
  await connectToDatabase();
  return app(req, res);
}
