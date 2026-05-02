import { ItemRepository }  from '@af/repositories';
import { IItemModel } from '@af/interfaces';
import { IItemService } from './interfaces/IItemService';
import { PURCHASE_TYPE } from '@af/enums';
import { ExtError } from '@af/shared';

class ItemService implements IItemService {
    
    private _itemRepository: ItemRepository;

    constructor(){
        this._itemRepository = new ItemRepository();
    }

    async findAll(){
        const items = await this._itemRepository.findAll();
        if(!items) throw new ExtError(404, 'There are no Items!');
        return items;
    }

    async findById(id: string){
        const item = await this._itemRepository.findById(id);
        if(!item) throw new ExtError(404, 'Item with the given ID was not found!');
        return item;
    }

    async create(data: IItemModel){
        const item = await this._itemRepository.create(data);
        return item;
    }

    async findByIdAndUpdate(id: string, data: IItemModel){
        const item = await this._itemRepository.findByIdAndUpdate(id, data);
        if(!item) throw new ExtError(404, 'Item with the given ID was not found!');
        return item;
    }

    async delete(id: string){
        const item = await this._itemRepository.delete(id);
        return item;
    }

    async purchase(itemId: string, playerId: string, purchaseType: PURCHASE_TYPE, amount: number){
        const item = await this._itemRepository.purchase(itemId, playerId, purchaseType, amount);
        return item;
    }
}

Object.seal(ItemService);
export = ItemService;