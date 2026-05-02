import { IItemModel } from 'src/core/dataAccess/interfaces'

export interface IPlayerInventoryItem {
    _id: IItemModel['id'];
    image: IItemModel['image'];
    type: IItemModel['type'];
    count: number;
}