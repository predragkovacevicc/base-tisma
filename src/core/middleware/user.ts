import { processError, ExtError } from '@af/shared';
import { Response } from 'express';

export const userMatchesPathId = (req: any, res: Response, next: ()=> any) => {
    try{
        if(!req.user)
            throw new ExtError(500, 'No user.');
        if(req.user.id != req.params.id)
            throw new ExtError(403, 'Authenticated user does not have access to the requested user resource.');
        
        next();
    } catch (error) {
        processError(error, res);
    }
}