import { Request, Response, NextFunction, RequestHandler } from 'express';
import Joi from 'joi';

export default function bodyValidator(schema: Joi.ObjectSchema): RequestHandler {
	return (req: Request, res: Response, next: NextFunction) => {
		const { error } = schema.validate(req.body, { abortEarly: false });

		if (error) {
			const message = error.details.map((d) => d.message).join('\n');

			res.status(400).json({ error: message });
			return;
		}
		next();
	};
}
