import { IPlayerModel, IPlayerInventoryItem } from '@af/interfaces';
import { Player } from '@models';
import { BaseRepository } from '@af/repositories';
import { PlayerService, ItemService } from '@af/services'
import { IPlayer } from './interfaces/Player';
import { ExtError, socialCodeMatch } from '@af/shared';

class PlayerRepository extends BaseRepository<IPlayerModel> implements IPlayer{

    constructor(){
        super(Player)
    }

    async addToInventory(playerId: string, itemId: string, amount: number){
        const playerService = new PlayerService();
        const player: IPlayerModel | null = await playerService.findById(playerId);

        const itemService = new ItemService();
        const itemObject = await itemService.findById(itemId);


        const itemInventoryIndex = player.inventory.findIndex(i => i._id === itemId);

        if(itemInventoryIndex !== -1){
            player.inventory[itemInventoryIndex].count += amount;
            player.save();
            return player;
        };

        const item: IPlayerInventoryItem = {
            _id: itemId,
            image: itemObject.image,
            type: itemObject.type,
            count: amount,
        };

        player.inventory.push(item);
        player.save();
        return player;
        
    }

    async removeFromInventory(playerId: string, itemId: string, amount: number){
        const playerService = new PlayerService();
        const player: IPlayerModel | null = await playerService.findById(playerId);

        const itemInventoryIndex = player.inventory.findIndex(i => i._id === itemId);

        if(itemInventoryIndex === -1) throw new ExtError(404, 'You dont have that item in your inventory!');

        if(player.inventory[itemInventoryIndex].count < amount) throw new ExtError(400, 'You dont have that amount of items in your inventory!');

        if(player.inventory[itemInventoryIndex].count === amount) {
            player.inventory.splice(itemInventoryIndex, 1);
        } else{
            player.inventory[itemInventoryIndex].count -= amount;
        }
        
        player.save();
        return player;
    }

    async findAllSorted(){
        const players: IPlayerModel[] | null  = await Player.find().sort({'ranking.point': -1});
        if(!players) throw new ExtError(404, 'There are no players!');
        
        return players;
    }

    async findByCode(socialAccessCode: string){
        const player: IPlayerModel |null = await Player.findOne(socialCodeMatch(socialAccessCode));
        if(!player) throw new ExtError(404, 'Player with the given Social Access Code was not found');
        
        return player;
    }

    async findByUsername(username: string){
        const player: IPlayerModel | null = await Player.findOne({username: username});
        if(!player) throw new ExtError(404, 'Player with the given username was not found!');
        
        return player;
    }
}

Object.seal(PlayerRepository);
export = PlayerRepository;