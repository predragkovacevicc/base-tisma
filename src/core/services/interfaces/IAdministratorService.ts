import { IBaseService } from './base/BaseService';
import { IAdministratorModel } from '@af/interfaces';
import { IAdministrator } from './common/Administrator';

export interface IAdministratorService extends IBaseService<IAdministratorModel>, IAdministrator{
    
}