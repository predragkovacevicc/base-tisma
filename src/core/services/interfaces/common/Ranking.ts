import { IPlayerModel } from '@af/interfaces';
import { GAME_RESULT_TYPE } from '@af/enums';

export interface IRanking {
    getExpectedScore: (playerA: IPlayerModel, playerB: IPlayerModel) => any;
    updateRanking: (expectedScore: number, gameResult: GAME_RESULT_TYPE, player: IPlayerModel) => void;
}