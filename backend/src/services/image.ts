import fs from 'node:fs';
import path from 'node:path';
import config from '../config';
import { IMAGE_TYPES, ImageType } from '../constants/imageTypes';
import { ExternalServiceError } from '../errors/externalServiceError';
import { saveImageMetadata } from '../dal/image';

fs.mkdirSync(config.uploadDir, { recursive: true });

async function resolveImageUrls(type: ImageType, quantity: number): Promise<string[]> {
	if (type === 'CAT') {
		const res = await fetch(`${IMAGE_TYPES.CAT}${quantity}`);

		if (!res.ok) {
			throw new ExternalServiceError(`Cat API failed: ${res.status}`);
		}

		const list = (await res.json()) as { url: string }[];

		return list.slice(0, quantity).map((item) => item.url);
	}
	return Array.from({ length: quantity }, () => {
		const size = 400 + Math.floor(Math.random() * 1000);

		return `${IMAGE_TYPES[type]}${size}/${size}`;
	});
}

async function downloadBuffer(url: string): Promise<Buffer> {
	const res = await fetch(url);

	if (!res.ok) {
		throw new ExternalServiceError(`Download failed from ${url}: ${res.status}`);
	}

	return Buffer.from(await res.arrayBuffer());
}

interface SaveImagesResult {
	saved: string[];
	failed: { index: number; reason: string }[];
}

export async function saveImages(type: ImageType, quantity: number): Promise<SaveImagesResult> {
	const urls = await resolveImageUrls(type, quantity);
	const saved: string[] = [];
	const failed: { index: number; reason: string }[] = [];

	for (let i = 0; i < urls.length; i++) {
		try {
			const buffer = await downloadBuffer(urls[i]);
			const filename = `${type.toLowerCase()}-${Date.now()}-${i}.jpg`;

			await fs.promises.writeFile(path.join(config.uploadDir, filename), buffer);

			const url = `/files/${filename}`;

			await saveImageMetadata({ type, url });

			saved.push(url);
		} catch (err) {
			const reason = err instanceof Error ? err.message : String(err);

			failed.push({ index: i, reason });
		}
	}

	return { saved, failed };
}
