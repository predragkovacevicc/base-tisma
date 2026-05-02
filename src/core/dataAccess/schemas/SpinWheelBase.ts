import Joi from 'joi';
import { transform, generateUUID } from '@af/shared';
import { IBaseSchema } from '@af/schemas';

export class SpinWheelSchema{
    static get schema(){
        const spinWheelBaseSchema: IBaseSchema = {
            joiSchema: {
                _id: Joi.string().guid().meta({ default: generateUUID }),
                name: Joi.string().min(1),
                items: Joi.array().items(Joi.object({
                    _id: Joi.string().guid().meta({ type: 'String', ref: 'Item' }),
                    chance: Joi.number().integer()
                }))
            },
            schemaOptions: {
                toJSON: {
                    transform
                }
            },
            indexes: {}
        }

        return spinWheelBaseSchema;
    }
}
