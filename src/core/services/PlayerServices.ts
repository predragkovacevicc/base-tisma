import { PlayerRepository } from '@af/repositories';
import { IPlayerModel } from '@af/interfaces';
import { IPlayerService } from './interfaces/IPlayerService';
import { ExtError } from '@af/shared';

class PlayerService implements IPlayerService{
    
    private _playerRepository: PlayerRepository;

    constructor(){
        this._playerRepository = new PlayerRepository();
    }

    async findAll(){
        const players: IPlayerModel[] | null = await this._playerRepository.findAll();
        if(!players) throw new ExtError(404, 'There are no Players!');
        return players;
    }

    async findById(id: string){
        const player: IPlayerModel | null = await this._playerRepository.findById(id);
        if(!player) throw new ExtError(404, 'Player with the given ID was not found!');
        return player;
    }

    async create(data: IPlayerModel){
        const player: IPlayerModel | null = await this._playerRepository.create(data);
        return player;
    }

    async findByIdAndUpdate(id: string, data: IPlayerModel){
        const player: IPlayerModel | null = await this._playerRepository.findByIdAndUpdate(id, data);
        if(!player) throw new ExtError(404, 'Player with the given ID was not found!');
        return player;
    }

    async delete(id: string){
        const player: IPlayerModel | null = await this._playerRepository.delete(id);
        return player;
    }

    async addToInventory(playerId: string, itemId: string, amount: number){
        const player : IPlayerModel | null = await this._playerRepository.addToInventory(playerId, itemId, amount);
        return player;
    }

    async removeFromInventory(playerId: string, itemId: string, amount: number){
        const player: IPlayerModel | null = await this._playerRepository.removeFromInventory(playerId, itemId, amount);
        return player; 
    }

    async findAllSorted(){
        const players: IPlayerModel[] | null = await this._playerRepository.findAllSorted();
        return players;
    }

    async findByCode(socialAccessCode: string){
        const player: IPlayerModel | null = await this._playerRepository.findByCode(socialAccessCode);
        return player;
    }

    async findByUsername(username: string){
        const player: IPlayerModel | null = await this._playerRepository.findByUsername(username);
        return player;
    }
}

Object.seal(PlayerService);
export = PlayerService;
