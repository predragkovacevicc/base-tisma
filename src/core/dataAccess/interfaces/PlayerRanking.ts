import { ILeagueModel } from 'src/core/dataAccess/interfaces';

export interface IPlayerRanking {
    points: number;
    league: ILeagueModel['id'];
}