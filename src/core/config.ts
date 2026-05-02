import { ELORankingService } from '@af/services';

export default {
    ranking: {
        rankingService: ELORankingService,
        elo: {
            kFactor: 32
        },
        startingPoints: 1500,
        startingLeagueName: 'standard'
    },
    leaderboard: {
        cacheMaxMSTime: 3600000 // 1 hour
    }
}