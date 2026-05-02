import express from 'express';
import { SpinWheelController } from '@af/controllers';
import { isAdmin, authenticated } from '@af/middleware';

const router = express.Router();

class SpinWheelRoutes{
    
    private _spinWheelController: SpinWheelController;

    constructor() {
        this._spinWheelController = new SpinWheelController();
    }

    get routes(){
        const controller = this._spinWheelController;
        
        router.get('/', authenticated, controller.findAll);
        router.get('/:id', authenticated, controller.findById);
        router.post('/', isAdmin, controller.create);
        router.put('/:id', isAdmin, controller.findByIdAndUpdate);
        router.put('/spin/:id', authenticated, controller.spin);
        router.delete('/:id', isAdmin, controller.delete); 

        return router;
    }
}

Object.seal(SpinWheelRoutes);
export = SpinWheelRoutes;