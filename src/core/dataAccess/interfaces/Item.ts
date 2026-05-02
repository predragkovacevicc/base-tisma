import { ITEM_TYPE } from '@af/enums';
import { IItemPrice } from 'src/core/dataAccess/interfaces';
import { Document } from 'mongoose';

export interface IItemModel extends Document {
    id?: string | any;
    name: string;
    image: string;
    type: ITEM_TYPE;
    price: IItemPrice;
}