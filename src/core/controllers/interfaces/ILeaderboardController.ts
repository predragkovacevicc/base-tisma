import { ILeaderboard } from './common/Leaderboard';
import { ILeaderboardService } from '../../services/interfaces/ILeaderboardService';

export interface ILeaderboardController <T extends ILeaderboardService> extends ILeaderboard{

}
