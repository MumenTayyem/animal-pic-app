import Joi from 'joi';
import { IMAGE_TYPES } from '../../constants/imageTypes';

export const saveSchema = Joi.object({
	type: Joi.string()
		.valid(...Object.keys(IMAGE_TYPES))
		.required(),
	quantity: Joi.number().integer().min(1).required(),
});
