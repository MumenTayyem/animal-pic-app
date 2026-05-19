export const IMAGE_TYPES = {
	CAT: 'https://api.thecatapi.com/v1/images/search?limit=',
	DOG: 'https://place.dog/',
	BEAR: 'https://placebear.com/',
} as const;

export type ImageType = keyof typeof IMAGE_TYPES;
