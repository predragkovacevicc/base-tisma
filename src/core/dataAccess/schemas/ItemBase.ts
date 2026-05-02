import Joi from 'joi';
import { ITEM_TYPE } from '@af/enums';
import { transform, generateUUID, destructure} from '@af/shared';
import { IBaseSchema } from '@af/schemas';

export class ItemSchema{

    static get schema() {
        const itemBaseSchema: IBaseSchema = {
            joiSchema: {
                _id: Joi.string().guid().meta({ default: generateUUID}),
                name: Joi.string(),
                image: Joi.string(),
                type: Joi.string().valid(destructure(ITEM_TYPE)),
                price: Joi.object({
                    softPrice: Joi.number().integer(),
                    hardPrice: Joi.number().integer(),
                    realPrice: Joi.number()
                })
            },
            schemaOptions:{
                toJson:{
                    transform
                }
            },
            indexes: {}
        }
        return itemBaseSchema;
    }
}

