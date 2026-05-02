import { ILeagueService } from './interfaces/ILeagueService';
import { LeagueRepository } from '@af/repositories';
import { ILeagueModel } from '@af/interfaces';
import { ExtError } from '@af/shared';

class LeagueService implements ILeagueService {
    
    private _leagueRepository: LeagueRepository;

    constructor(){
        this._leagueRepository = new LeagueRepository();
    }

    async findAll(){
        const leagues = await this._leagueRepository.findAll();
        if(!leagues) throw new ExtError(404, 'There are no Leagues');
        return leagues;
    }

    async findById(id: string){
        const league = await this._leagueRepository.findById(id);
        if(!league) throw new ExtError(404, 'League with the given ID was not found');
        return league;
    }

    async create(data: ILeagueModel){
        const league = await this._leagueRepository.create(data);
        return league;
    }

    async findByIdAndUpdate(id: string, data: ILeagueModel){
        const league = await this._leagueRepository.findByIdAndUpdate(id, data);
        if(!league) throw new ExtError(404, 'League with the given ID was not found!');
        return league;
    }

    async delete(id: string){
        const league = await this._leagueRepository.delete(id);
        return league;
    }

    async findAllSorted(){
        const leagues: ILeagueModel[] | null = await this._leagueRepository.findAllSorted();
        return leagues;
    }
}

Object.seal(LeagueService);
export = LeagueService;