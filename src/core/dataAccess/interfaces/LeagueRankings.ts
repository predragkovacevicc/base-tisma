import { IPlayerModel, ILeagueModel } from 'src/core/dataAccess/interfaces';

export interface ILeagueRankings {
    league: ILeagueModel;
    playerCount: number;
    playerList: IPlayerModel['id'][];

}