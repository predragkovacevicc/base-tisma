import { Request, Response } from 'express';
import { LeaderboardService } from '@af/services';
import { processError } from '@af/shared';
import { ILeaderboardController } from './interfaces/ILeaderboardController' 

export class LeaderboardController implements ILeaderboardController<LeaderboardService>{

    constructor(){

    }
    async get(req: Request, res: Response){
        try{
            const leaderboardService = new LeaderboardService();
            const result = await leaderboardService.get();
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }
}
