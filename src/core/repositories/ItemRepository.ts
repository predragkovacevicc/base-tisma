import { IItemModel, IPlayerModel } from '@af/interfaces';
import { Item } from '@models';
import { BaseRepository } from '@af/repositories';
import  {PlayerService, ItemService}  from '@af/services';
import { IItem } from './interfaces/Item';
import { PURCHASE_TYPE } from '@af/enums';
import { ExtError } from '@af/shared';

class ItemRepository extends BaseRepository<IItemModel> implements IItem {
    
    constructor(){
        super(Item);
    }

    async purchase(itemId: string, playerId: string, purchaseType: PURCHASE_TYPE, amount: number) {
        if(isNaN(amount)) throw new ExtError(400, 'Amount must be a number')
        if(amount <= 0) throw new ExtError(400, 'Amount must be greater than 0')
        
        const itemService =  new ItemService();
        const item: IItemModel | null = await itemService.findById(itemId);

        const playerService = new PlayerService();
        let player: IPlayerModel | null = await playerService.findById(playerId);

        switch(purchaseType) {
            case PURCHASE_TYPE.HARD_PRICE:
                if(item.price.hardPrice*amount > player.wallet.hardCurrency)
                    throw new ExtError(422, 'Not enough hard currency.');
                
                player.wallet.hardCurrency -= item.price.hardPrice*amount;
                break;
            case PURCHASE_TYPE.SOFT_PRICE:
                if(item.price.softPrice*amount > player.wallet.softCurrency)
                    throw new ExtError(422, 'Not enough soft currency.')
                
                player.wallet.softCurrency -= item.price.softPrice*amount;
                break;
            default:
                throw new ExtError(400, 'Invalid purchase type.');
        }

        player.save();

        player = await playerService.addToInventory(player.id, itemId, amount);
        return player;
    }
}

Object.seal(ItemRepository);
export = ItemRepository;