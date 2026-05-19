import { environment } from '../environments/environment';

export const API_BASE = environment.apiBase;

export type ImageType = 'CAT' | 'DOG' | 'BEAR';

export const IMAGE_TYPES: ImageType[] = ['CAT', 'DOG', 'BEAR'];
