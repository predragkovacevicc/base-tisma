import { Request, Response } from 'express';
import { LeagueService } from '@af/services';
import { ILeagueModel } from 'src/core/dataAccess/interfaces';
import { IBaseController } from './interfaces/base/BaseController';
import { processError } from '@af/shared';

export class LeagueController implements IBaseController<LeagueService>{

    async findAll(req: Request, res: Response){
        try{
            const leagueService = new LeagueService();
            const result = await leagueService.findAll();
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async findById(req: Request, res: Response){
        try{
            const leagueService = new LeagueService();
            const result = await leagueService.findById(req.params.id);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async create(req: Request, res: Response){
        try{
            const league: ILeagueModel = <ILeagueModel>req.body;
            const leagueService = new LeagueService();
            const result = await leagueService.create(league);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async findByIdAndUpdate(req: Request, res: Response){
        try{
            const league: ILeagueModel = <ILeagueModel>req.body;
            const leagueService = new LeagueService();
            const result = await leagueService.findByIdAndUpdate(req.params.id, league);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async delete(req: Request, res: Response){
        try{
            const leagueService = new LeagueService();
            const result = await leagueService.delete(req.params.id);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }
}