import { Request, Response } from 'express';
import { SpinWheelService } from '@af/services';
import { ISpinWheelModel } from 'src/core/dataAccess/interfaces';
import { ISpinWheelController } from './interfaces/ISpinWheelController';
import { processError } from '@af/shared';

export class SpinWheelController implements ISpinWheelController {

    async findAll(req: Request, res: Response){
        try{
            const spinWeelService = new SpinWheelService();
            const result = await spinWeelService.findAll();
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async findById(req: Request, res: Response){
        try{
            const spinWeelService = new SpinWheelService();
            const result = await spinWeelService.findById(req.params.id);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async create(req: Request, res: Response){
        try{
            const spinWheel: ISpinWheelModel = <ISpinWheelModel>req.body;
            const spinWheelService = new SpinWheelService();
            const result = await spinWheelService.create(spinWheel);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async findByIdAndUpdate(req: Request, res: Response){
        try{
            const spinWheel: ISpinWheelModel = <ISpinWheelModel>req.body;
            const spinWheelService = new SpinWheelService();
            const result = await spinWheelService.findByIdAndUpdate(req.params.id, spinWheel);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async delete(req: Request, res: Response){
        try{
            const spinWheelService = new SpinWheelService();
            const result = await spinWheelService.delete(req.params.id);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async spin(req: Request, res: Response){
        try{
            const spinWeelService = new SpinWheelService();
            const result = await spinWeelService.spin(req.params.id, req.body.playerId);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }
}