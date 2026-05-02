import { ISpinWheelModel, IPlayerModel, IItemModel } from '@af/interfaces';
import { SpinWheel } from '@models';
import { BaseRepository } from '@af/repositories';
import { PlayerService, SpinWheelService, ItemService } from '@af/services';
import { ISpinWheel } from './interfaces/SpinWheel';
import { ExtError } from '@af/shared';
import { ITEM_TYPE } from '@af/enums';


const weightedRandom = require('weighted-random');

class SpinWheelRepository extends BaseRepository<ISpinWheelModel> implements ISpinWheel {
    constructor(){
        super(SpinWheel);
    }

    async spin(spinWheelId: string, playerId: string) {
        
        const spinWheelService = new SpinWheelService();
        const spinWheel : ISpinWheelModel | null = await spinWheelService.findById(spinWheelId);
        
        const playerService = new PlayerService();
        const player: IPlayerModel | null = await playerService.findById(playerId);
        
        const playerSpins = player.inventory.find(i => i.type === ITEM_TYPE.SPIN);
        if(!playerSpins)
            throw new ExtError(422, 'You don\'t have enough spins!');
        
        await playerService.removeFromInventory(player.id, playerSpins._id, 1)

        const weights = spinWheel.items.map(item => item.chance);
        const spinResult = spinWheel.items[weightedRandom(weights)];

        const itemService = new ItemService();
        const item : IItemModel | null = await itemService.findById(spinResult._id)

        const result =await playerService.addToInventory(player.id, item.id, 1);
        return result; 
    }
}

Object.seal(SpinWheelRepository);
export = SpinWheelRepository;