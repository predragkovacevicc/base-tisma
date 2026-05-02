import { ILeagueRankings } from 'src/core/dataAccess/interfaces';

export interface ILeaderboard {
    rankings: ILeagueRankings[];
    cacheDateTime: Date;
}