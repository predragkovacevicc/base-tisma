import express from 'express';
import { LeaderboardController } from '@af/controllers';
import { isAdmin, authenticated } from '@af/middleware';

const router = express.Router();

class LeaderboardRoutes {
    private _leaderboardController: LeaderboardController;

    constructor(){
        this._leaderboardController = new LeaderboardController();
    }

    get routes(){
        const controller = this._leaderboardController;
        router.get('/', authenticated, controller.get);

        return router;
    }
}

Object.seal(LeaderboardRoutes)
export = LeaderboardRoutes;