import { Response } from 'express';
import { processError, stripBearerFromToken, ExtError } from '@af/shared';
import { AdministratorService } from '@af/services';

import jwt from 'jsonwebtoken';
import { Administrator } from '@models';

export const authenticated = (req: any, res: Response, next: ()=> any)=>{
    try{
        let token = req.headers.authorization || null;

        if(!token) 
            throw new ExtError(403, 'No token provided!');
        
        const secret = process.env.SECRET;

        if(!secret)
            throw new ExtError(500, 'Server misconfigured. Missing secret.');
        
        token = stripBearerFromToken(token);

        jwt.verify(token, secret, (err: any, decoded: any) => {
            if(err)
                throw new ExtError(403, 'Invalid token!');

            req.user = decoded.data;
            next();
        })
    } catch (error) {
        processError(error, res);
    }
}

export const isAdmin = async (req: any, res: Response, next:()=> any) =>{
    try{
        let token = req.headers.authorization || null;

        if(!token) throw new ExtError(403, 'No token provided!');

        const secret = process.env.SECRET;

        if(!secret) throw new ExtError(500, 'Server misconfigured. Missing secret.');

        token = stripBearerFromToken(token);

        const adminService = new AdministratorService();
        const admins = await adminService.findAll();

        jwt.verify(token, secret, (err: any, decoded: any)=>{
            if(err) throw new ExtError(403, 'Invalid token!');

            const isAdmin = admins.findIndex(i => i.email === decoded.data.email);

            if(isAdmin== -1) throw new ExtError(403, 'Forbidden!')

            req.admin = decoded.data;
            next();
        })
    } catch (error) {
        processError(error, res);
    }
}