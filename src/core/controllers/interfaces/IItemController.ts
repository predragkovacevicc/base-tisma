import { IItem } from './common/ItemController';
import { IItemService } from '../../services/interfaces/IItemService';
import { IBaseController } from './base/BaseController';

export interface IItemController extends IBaseController<IItemService>, IItem {
    
}