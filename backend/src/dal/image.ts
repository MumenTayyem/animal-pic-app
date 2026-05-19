import mongoose from 'mongoose';
import { IMAGE_TYPES, ImageType } from '../constants/imageTypes';

interface ImageDoc {
	type: ImageType;
	url: string;
	createdAt: Date;
}

const imageSchema = new mongoose.Schema<ImageDoc>({
	type: { type: String, enum: Object.keys(IMAGE_TYPES), required: true },
	url: { type: String, required: true },
	createdAt: { type: Date, default: Date.now, index: -1 },
});

const ImageModel = mongoose.model<ImageDoc>('Image', imageSchema);

export async function saveImageMetadata(data: { type: ImageType; url: string }) {
	return ImageModel.create(data);
}

export async function findLatest() {
	return ImageModel.findOne().sort({ createdAt: -1 });
}
