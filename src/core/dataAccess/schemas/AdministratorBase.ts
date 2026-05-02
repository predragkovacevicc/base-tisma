import Joi from 'joi';
import { transform, generateUUID } from '@af/shared';
import { IBaseSchema } from '@af/schemas';

export class AdministratorSchema {
    static get schema(){
        const administratorSchema: IBaseSchema = {
            joiSchema: {
                _id: Joi.string().guid().meta({default: generateUUID}),
                email: Joi.string().email().required(),
                password: Joi.string().min(6).required()
            },
            schemaOptions: {
                toJson: {
                    transform
                }
            },
            indexes: {}
        }

        return administratorSchema;
    }
}