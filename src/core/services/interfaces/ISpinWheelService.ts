import { IBaseService } from './base/BaseService';
import { ISpinWheelModel } from '@af/interfaces';
import { ISpinWheel } from './common/SpinWheel'

export interface ISpinWheelService extends IBaseService<ISpinWheelModel>, ISpinWheel {
    
}