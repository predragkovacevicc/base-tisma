import { Request, Response } from 'express';
import { AdministratorService } from '@af/services';
import { IAdministratorController } from './interfaces/IAdministratorController';
import { processError } from '@af/shared';
import { IAdministratorModel } from '../dataAccess/interfaces/Administrator';

export class AdministratorController implements IAdministratorController {
    
    constructor(){

    }

    async findAll(req: Request, res: Response){
        try{
            const administratorService = new AdministratorService();
            const result = await administratorService.findAll();
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async findById(req: Request, res: Response){
        try{
            const administratorService = new AdministratorService();
            const result = await administratorService.findById(req.params.id);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async create(req: Request, res: Response){
        try{
            const administratorService = new AdministratorService();
            const admin: IAdministratorModel = <IAdministratorModel>req.body;
            const result = await administratorService.create(admin);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async findByIdAndUpdate(req: Request, res: Response){
        try{
            const administratorService = new AdministratorService();
            const admin: IAdministratorModel = <IAdministratorModel>req.body;
            const result = await administratorService.findByIdAndUpdate(req.params.id, admin);
        } catch (error) {
            processError(error, res);
        }
    }

    async delete(req: Request, res: Response){
        try{
            const administratorService = new AdministratorService();
            const result = await administratorService.delete(req.params.id);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }
}
