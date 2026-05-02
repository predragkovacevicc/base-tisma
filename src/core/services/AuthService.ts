import { IAuthService }  from './interfaces/IAuthService';
import { IPlayerModel, IAdministratorModel } from '@af/interfaces';
import { PlayerService, AdministratorService } from '@af/services';
import { ExtError } from '@af/shared';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

require('dotenv').config()

class AuthService implements IAuthService {
    
    createJwt(data: IPlayerModel | IAdministratorModel){
        const secret = process.env.SECRET;
        if(!secret) throw new ExtError(500, 'Server misconfigured. Missing secret.');

        return jwt.sign({data}, secret);
    }

    async authenticate(socialAccessCode: string){
        const playerService = new PlayerService()
        const player = await playerService.findByCode(socialAccessCode)

        return this.createJwt(player);
    }

    async login(username: string){
        const playerService = new PlayerService();
        const player: IPlayerModel | null = await playerService.findByUsername(username);

        return this.createJwt(player);
    }

    async adminLogin(data: IAdministratorModel){
        const adminService = new AdministratorService();
        const admin: IAdministratorModel | null = await adminService.findByEmail(data.email)
        if(!admin) throw new ExtError(404, 'Administrator with the given email was not found.');

        await bcrypt.compare(data.password, admin.password).then((res)=>{
                if(res === false){
                    throw new ExtError(400, 'Wrong password!')
                }
            })
        
        return this.createJwt(admin);
    }
}

Object.seal(AuthService);
export = AuthService;