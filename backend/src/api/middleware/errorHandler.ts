import { ErrorRequestHandler } from 'express';
import { HttpError } from '../errors/httpError';
import { ExternalServiceError } from '../../errors/externalServiceError';

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
	console.error(err);

	if (err instanceof ExternalServiceError) {
		res.status(502).json({ error: 'Bad gateway' });
		return;
	}

	if (err instanceof HttpError) {
		res.status(err.status).json({ error: err.publicMessage });
		return;
	}

	res.status(500).json({ error: 'Internal server error' });
};

export default errorHandler;
