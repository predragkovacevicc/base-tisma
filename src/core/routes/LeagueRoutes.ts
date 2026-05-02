import express from 'express';
import { LeagueController } from '@af/controllers';
import { isAdmin, authenticated } from '@af/middleware';

const router = express.Router();

class LeagueRoutes{
    private _leagueController: LeagueController;

    constructor(){
        this._leagueController = new LeagueController();
    }

    get routes(){
        const controller = this._leagueController;
        router.get('/', authenticated, controller.findAll);
        router.get('/:id', authenticated, controller.findById); 
        router.post('/', isAdmin, controller.create);
        router.put('/:id', isAdmin, controller.findByIdAndUpdate); 
        router.delete('/:id', isAdmin, controller.delete); 

        return router;
    }
}

Object.seal(LeagueRoutes);
export = LeagueRoutes;