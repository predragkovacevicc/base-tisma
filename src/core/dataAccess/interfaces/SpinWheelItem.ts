import { IItemModel } from 'src/core/dataAccess/interfaces'

export interface ISpinWheelItem {
    _id: IItemModel['id'];
    chance: number;
}