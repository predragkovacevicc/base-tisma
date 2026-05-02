import { IAdministratorModel } from '@af/interfaces';
import { IAdministrator } from './interfaces/Administrator'
import { Administrator } from '@models';
import { BaseRepository } from '@af/repositories';
import { ExtError } from '../shared/ExtError';


class AdministratorRepository extends BaseRepository<IAdministratorModel> implements IAdministrator {
    
    constructor(){
        super(Administrator);
    }

    async findByEmail(email: string){
        const admin: IAdministratorModel | null = await Administrator.findOne({email: email});
        if(!admin) throw new ExtError(404, 'Administrator with the given email was not found!');

        return admin;
    }

}

Object.seal(AdministratorRepository);
export = AdministratorRepository;