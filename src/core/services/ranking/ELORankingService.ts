import { IPlayerModel } from '@af/interfaces';
import { IELORankingService } from '../interfaces/ranking/IELORankingService';

import config from '@af/config';
import EloRank from 'elo-rank';
import { GAME_RESULT_TYPE } from '@af/enums';

class ELORankingService implements IELORankingService {
    private elo: EloRank;

    constructor(){
        this.elo = new EloRank(config.ranking.elo.kFactor);
    }

    getExpectedScore(playerA: IPlayerModel, playerB: IPlayerModel) {
        return this.elo.getExpected(playerA.ranking.points, playerB.ranking.points);
    }

    updateRanking(expectedScore: number, gameResult: GAME_RESULT_TYPE, player: IPlayerModel) {
        player.ranking.points = this.elo.updateRating(expectedScore, gameResult, player.ranking.points);
        player.save()
    }
}

export default new ELORankingService();
