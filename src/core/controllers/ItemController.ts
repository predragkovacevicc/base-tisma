import { Request, Response } from 'express';
import { ItemService } from '@af/services';
import { IItemModel } from '@af/interfaces';
import { IItemController } from './interfaces/IItemController'
import { processError } from '@af/shared';

export class ItemController implements IItemController{

    constructor(){

    }

    async findAll(req:Request, res: Response){
        try{
            const itemService = new ItemService();
            const result = await itemService.findAll();
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async findById(req: Request, res: Response){
        try{
            const itemService = new ItemService();
            const result = await itemService.findById(req.params.id);
            res.status(200).send(result);
        } catch (error){
            processError(error, res);
        }
    }
    
    async create(req: Request, res: Response){
        try{
            const itemService = new ItemService();
            const item: IItemModel = <IItemModel>req.body;
            const result = await itemService.create(item);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async findByIdAndUpdate(req: Request, res: Response){
        try{
            const itemService = new ItemService();
            const item: IItemModel = <IItemModel>req.body;
            const result = await itemService.findByIdAndUpdate(req.params.id, item)
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async delete(req: Request, res: Response){
        try{
            const itemService = new ItemService();
            const result = await itemService.delete(req.params.id);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async purchase(req: Request, res: Response){
        try{
            const itemService = new ItemService();
            const result = await itemService.purchase(req.params.id, req.body.playerId, req.body.purchaseType, req.body.amount)
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }
}