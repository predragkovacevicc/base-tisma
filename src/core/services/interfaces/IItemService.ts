import { IBaseService } from './base/BaseService';
import { IItemModel } from '@af/interfaces';
import { IItem } from './common/Item';

export interface IItemService extends IBaseService<IItemModel>, IItem{

}
