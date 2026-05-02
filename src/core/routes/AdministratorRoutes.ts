import express from 'express';
import { AdministratorController } from '@af/controllers';
import { isAdmin } from '@af/middleware';

const router = express.Router();

class AdministratorRoutes{
    private _administratorController: AdministratorController;

    constructor(){
        this._administratorController = new AdministratorController();
    }

    get routes(){
        const controller = this._administratorController;
        router.get('/', isAdmin, controller.findAll); 
        router.get('/:id', isAdmin, controller.findById); 
        router.post('/', controller.create);
        router.put('/:id', isAdmin, controller.findByIdAndUpdate);
        router.delete('/:id', isAdmin, controller.delete);

        return router;
    }
}

Object.seal(AdministratorRoutes);
export = AdministratorRoutes;