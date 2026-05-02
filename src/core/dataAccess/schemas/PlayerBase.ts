
import Joi from 'joi';
import { transform, generateUUID, destructure } from '@af/shared';
import { IBaseSchema } from '@af/schemas';
import { ITEM_TYPE } from '@af/enums';

export class PlayerSchema{

    static get schema(){
        const playerBaseSchema: IBaseSchema = {
            joiSchema: {
                _id: Joi.string().guid().meta({ default: generateUUID }),
                googleId: Joi.string(),
                appleId: Joi.string(),
                username: Joi.string(),
                email: Joi.string().email(),
                inventory: Joi.array().items(Joi.object({
                    _id: Joi.string().guid().meta({ type: 'String', ref: 'Item' }),
                    image: Joi.string().meta({type: 'String', ref: 'Item'}),
                    type: Joi.string().valid(destructure(ITEM_TYPE)).meta({type: 'String', ref: 'Item'}),
                    count: Joi.number().integer()
                })),
                wallet: Joi.object({
                    softCurrency: Joi.number().integer(),
                    hardCurrency: Joi.number().integer()
                }),
                ranking: {
                    points: Joi.number().integer(),
                    league: Joi.string().guid().meta({ type: 'String', ref: 'League' })
                }
            },
            schemaOptions: {
                toJSON: {
                    transform
                }
            },
            indexes: {
                'ranking.points': 1
            }
        }
        return playerBaseSchema;
    }
}
