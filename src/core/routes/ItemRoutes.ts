import express from 'express';
import { ItemController } from '@af/controllers';
import { isAdmin, authenticated } from '@af/middleware';

const router = express.Router();

class ItemRoutes {
    private _itemController: ItemController;

    constructor(){
        this._itemController = new ItemController();
    }

    get routes(){
        const controller = this._itemController;
        router.get('/', authenticated, controller.findAll); 
        router.get('/:id', authenticated, controller.findById);
        router.post('/', isAdmin, controller.create);
        router.put('/:id', isAdmin, controller.findByIdAndUpdate);
        router.put('/purchase/:id', authenticated, controller.purchase);
        router.delete('/:id', isAdmin, controller.delete); 

        return router;
    }
}

Object.seal(ItemRoutes);
export = ItemRoutes;