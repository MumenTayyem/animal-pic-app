export class HttpError extends Error {
	constructor(
		public readonly status: number,
		public readonly publicMessage: string,
		internalMessage?: string,
	) {
		super(internalMessage ?? publicMessage);
	}
}
