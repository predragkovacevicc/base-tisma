import express from 'express';
import { PlayerController } from '@af/controllers'; 
import { isAdmin, authenticated } from '@af/middleware';

const router = express.Router();

class PlayerRoutes {
    private _playerController: PlayerController;

    constructor(){
        this._playerController = new PlayerController();
    }

    get routes(){
        const controller = this._playerController;
        router.get('/', isAdmin, controller.findAll);
        router.get('/:id', authenticated, controller.findById); 
        router.post('/', controller.create);
        router.put('/:id', authenticated, controller.findByIdAndUpdate);
        router.put('/useItem/:id', authenticated, controller.removeFromInventory);
        router.delete('/:id', isAdmin, controller.delete);

        return router;
    }
}

Object.seal(PlayerRoutes);
export = PlayerRoutes;