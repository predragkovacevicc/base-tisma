import express from 'express';
import { AuthController } from '@af/controllers';

const router = express.Router();

class AuthRoutes {
    private _authController: AuthController;

    constructor(){
        this._authController = new AuthController();
    }

    get routes(){
        const controller = this._authController;
        router.post('/', controller.authenticate);
        router.post('/login', controller.login);
        router.post('/adminLogin', controller.adminLogin);

        return router;
    }
}

Object.seal(AuthRoutes);
export = AuthRoutes;