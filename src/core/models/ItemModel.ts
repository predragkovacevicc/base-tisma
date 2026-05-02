import { IItemModel, IItemPrice } from '@af/interfaces';
import { ITEM_TYPE } from '@af/enums';

class ItemModel{
    private _itemModel: IItemModel;

    constructor(itemModel: IItemModel){
        this._itemModel = itemModel
    }

    get id(): string {
        return this._itemModel.id;
    }

    get name(): string {
        return this._itemModel.name;
    }

    get image(): string{
        return this._itemModel.image;
    }

    get type(): ITEM_TYPE{
        return this._itemModel.type;
    }

    get price(): IItemPrice{
        return this._itemModel.price;
    }
}

Object.seal(ItemModel);
export = ItemModel;