import { ISpinWheelItem } from 'src/core/dataAccess/interfaces';
import { Document } from 'mongoose';

export interface ISpinWheelModel extends Document {
    id?: string | any;
    name: string;
    items: ISpinWheelItem[];
}