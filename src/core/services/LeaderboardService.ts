import { RedisService } from '.';
import { ILeaderboard, IPlayerModel, ILeagueModel, ILeagueRankings } from '@af/interfaces';
import config from '@af/config';
import { PlayerService, LeagueService } from '@af/services';
import { percentageToMultiplier } from '@af/shared';
import  { ILeaderboardService }  from './interfaces/ILeaderboardService';


class LeaderboardService implements ILeaderboardService {
    
    private playerService: PlayerService;
    private leagueService: LeagueService;
    private redisService: RedisService;

    constructor(){
        this.playerService = new PlayerService();
        this.leagueService = new LeagueService();
        this.redisService = new RedisService();
    }
    async get(): Promise<ILeaderboard> {
        const cachedLeaderboard: ILeaderboard = JSON.parse(this.redisService.get('leaderboard') || null);

        if(!cachedLeaderboard || this.hasCacheElapsed(cachedLeaderboard))
            return await this.calculateLeaderboard();
        
        return cachedLeaderboard;
    }

    async calculateLeaderboard(): Promise<ILeaderboard> {
        const leaderboard : ILeaderboard = {
            cacheDateTime: new Date(),
            rankings: []
        }

        const players : IPlayerModel[] = await this.playerService.findAllSorted();
        const leagues: ILeagueModel[] = await this.leagueService.findAllSorted();

        let previousLeagueRankings: ILeagueRankings | null = null;
        leagues.forEach(league => {
            const playerPercentMultiplier: number = percentageToMultiplier(league.playerPercentage);
            const playersInLeague: number = Math.round(players.length * playerPercentMultiplier);
            const playersInLeagueList: IPlayerModel[] = players.splice(previousLeagueRankings ? previousLeagueRankings.playerCount - 1 : 0, playersInLeague);

            const leagueRankings: ILeagueRankings = {
                league,
                playerCount: playersInLeague,
                playerList: playersInLeagueList
            }

            previousLeagueRankings = leagueRankings;

            leaderboard.rankings.push(leagueRankings);
        });

        
        this.redisService.set('leaderboard', JSON.stringify(leaderboard));

        return leaderboard;
    }

    hasCacheElapsed(leaderboard: ILeaderboard): boolean {
        if(!leaderboard || !leaderboard.cacheDateTime) return true;

        return new Date().getTime() - leaderboard.cacheDateTime.getTime() > config.leaderboard.cacheMaxMSTime;
    }
}

Object.seal(LeaderboardService);
export = LeaderboardService;