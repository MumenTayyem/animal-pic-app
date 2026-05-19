import { Request, Response } from 'express';
import { saveImages } from '../../services/image';
import { findLatest } from '../../dal/image';
import { ImageType } from '../../constants/imageTypes';
import { HttpError } from '../errors/httpError';

export async function save(req: Request, res: Response): Promise<void> {
	const { type, quantity } = req.body as { type: ImageType; quantity: number };

	const result = await saveImages(type, quantity);

	res.json(result);
}

export async function getLatest(_req: Request, res: Response): Promise<void> {
	const latest = await findLatest();

	if (!latest) {
		throw new HttpError(404, 'No images found');
	}

	res.json({ url: latest.url });
}
