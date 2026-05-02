import { Request, Response } from 'express';
import { AuthService } from '@af/services';
import { IAuthController } from './interfaces/IAuthController';
import { processError } from '@af/shared';

export class AuthController implements IAuthController<AuthService>{

    constructor(){

    }

    async authenticate(req: Request, res: Response){
        try{
            const authService = new AuthService();
            const result = await authService.authenticate(req.body.socialAccessCode);
            res.status(200).send(result)
        } catch (error) {
            processError(error, res);
        }
    }

    async login(req: Request, res: Response){
        try{
            const authService = new AuthService();
            const result = await authService.login(req.body.username);
            res.status(200).send(result);
        } catch (error) {
            processError(error, res);
        }
    }

    async adminLogin(req: Request, res: Response){
        try{
            const authService = new AuthService();
            const result = await authService.adminLogin(req.body);
            res.status(200).send(result)
        } catch (error){
            processError(error, res);
        }
    }
}