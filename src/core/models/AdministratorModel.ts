import { IAdministratorModel } from '@af/interfaces';

class AdministratorModel {
    private _administratorModel: IAdministratorModel;

    constructor(administratorModel: IAdministratorModel){
        this._administratorModel = administratorModel;
    }

    get id(): string {
        return this._administratorModel.id;
    }

    get email(): string {
        return this._administratorModel.email;
    }

    get password(): string {
        return this._administratorModel.password;
    }
}

Object.seal(AdministratorModel);
export = AdministratorModel;