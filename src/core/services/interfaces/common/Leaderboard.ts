import { ILeaderboard } from '@af/interfaces';

export interface ILeaderBoard {
    get: () => Promise<ILeaderboard>;
    calculateLeaderboard: () => Promise<ILeaderboard>;
    hasCacheElapsed: (leaderboard: ILeaderboard) => boolean;
}