import { ILeagueModel } from '@af/interfaces';
import { League } from '@models';
import { BaseRepository } from '@af/repositories';
import { ILeague } from './interfaces/League';
import { ExtError } from '@af/shared';

class LeagueRepository extends BaseRepository<ILeagueModel> implements ILeague{
    constructor(){
        super(League);
    }

    async findAllSorted(){
        const leagues: ILeagueModel[] | null = await League.find().sort({'order': 1});
        if(!leagues) throw new ExtError(404, 'No Leagues were found!');
        return leagues;
    }
}

Object.seal(LeagueRepository);
export = LeagueRepository;