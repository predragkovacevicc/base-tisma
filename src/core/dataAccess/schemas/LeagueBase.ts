import Joi from 'joi';
import { transform, generateUUID } from '@af/shared';
import { IBaseSchema } from '@af/schemas';


export class LeagueSchema{

    static get schema(){
        const leagueBaseSchema: IBaseSchema = {
            joiSchema: {
                _id: Joi.string().guid().meta({ default: generateUUID }),
                name: Joi.string().min(1),
                image: Joi.string().uri(),
                playerPercentage: Joi.number().min(0).max(100),
                order: Joi.number().integer()
            },
            schemaOptions: {
                toJSON: {
                    transform
                }
            },
            indexes: {
            }
        }
        return leagueBaseSchema;
    }
}

