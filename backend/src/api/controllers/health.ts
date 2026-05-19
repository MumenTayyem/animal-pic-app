import { Request, Response } from 'express';

export function ready(_req: Request, res: Response): void {
	res.sendStatus(200);
}
