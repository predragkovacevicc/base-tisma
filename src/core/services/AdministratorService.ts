import { AdministratorRepository } from '@af/repositories';
import { IAdministratorModel } from '@af/interfaces';
import { IAdministratorService } from './interfaces/IAdministratorService';
import { ExtError, Hash } from '@af/shared';

class AdministratorService implements IAdministratorService {
    private _administratorRepository: AdministratorRepository;

    constructor(){
        this._administratorRepository = new AdministratorRepository();
    }

    async findAll(){
        const admins: IAdministratorModel[] | null = await this._administratorRepository.findAll();
        if(!admins) throw new ExtError(404, 'There are no Administrators');
        return admins;
    }

    async findById(id: string){
        const admin: IAdministratorModel | null = await this._administratorRepository.findById(id);
        if(!admin) throw new ExtError(404, 'Administrator with the given id was not found!');
        return admin;
    }

    async create(data: IAdministratorModel) {
        await Hash.hashingPassword(data)
        const admin: IAdministratorModel | null = await this._administratorRepository.create(data);
        return admin;
    }

    async findByIdAndUpdate(id: string, data: IAdministratorModel){
        const admin : IAdministratorModel | null = await this._administratorRepository.findByIdAndUpdate(id, data);
        if(!admin) throw new ExtError(404, 'Administrator with the given ID was not found!');
        return admin;
    }

    async delete(id: string){
        const admin = await this._administratorRepository.delete(id);
        return admin;
    }

    async findByEmail(email: string){
        const admin = await this._administratorRepository.findByEmail(email);
        return admin;
    }
}

Object.seal(AdministratorService);
export = AdministratorService;