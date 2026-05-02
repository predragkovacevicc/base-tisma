import { IReadController } from '../common/ReadController'
import { IWriteController } from '../common/WriteController';
import { IBaseService } from '../../../services/interfaces/base/BaseService';

export interface IBaseController <T extends IBaseService<any>> extends IReadController, IWriteController{

}