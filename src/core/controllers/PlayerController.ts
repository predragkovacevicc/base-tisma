import { Request, Response } from 'express';
import { PlayerService } from '@af/services';
import { IPlayerModel } from '@af/interfaces';
import { IPlayerController } from './interfaces/IPlayerController';
import { processError } from '@af/shared';

export class PlayerController implements IPlayerController {
    

    async findAll(req: Request, res: Response){
        try{
            const playerService = new PlayerService();
            const result: IPlayerModel[] | null = await playerService.findAll();
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async findById(req: Request, res: Response){
        try{
            const playerService = new PlayerService();
            const result: IPlayerModel | null = await playerService.findById(req.params.id);
            res.status(200).send(result)
        } catch (error) {
            processError(error, res);
        }
    }

    async create(req: Request, res: Response){
        try{
            const player: IPlayerModel = <IPlayerModel>req.body;
            const playerService = new PlayerService();
            const result: IPlayerModel | null = await playerService.create(player);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async findByIdAndUpdate(req: Request, res: Response){
        try{
            const player: IPlayerModel = <IPlayerModel>req.body;
            const playerService = new PlayerService();
            const result: IPlayerModel | null = await playerService.findByIdAndUpdate(req.params.id, player);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async delete(req: Request, res: Response){
        try{
            const playerService = new PlayerService();
            const result: IPlayerModel | null = await playerService.delete(req.params.id);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async removeFromInventory(req: Request, res: Response){
        try{
            const playerService = new PlayerService();
            const result: IPlayerModel | null = await playerService.removeFromInventory(req.params.id, req.body.itemId, req.body.amount);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }
}