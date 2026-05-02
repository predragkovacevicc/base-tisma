import { ISpinWheel } from './common/SpinWheelController';
import { ISpinWheelService } from '../../services/interfaces/ISpinWheelService';
import { IBaseController } from './base/BaseController';

export interface ISpinWheelController extends IBaseController<ISpinWheelService>, ISpinWheel {
    
}