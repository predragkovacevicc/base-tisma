import { IBaseService } from './base/BaseService';
import { IPlayerModel } from '@af/interfaces';
import { IPlayer } from './common/Player';

export interface IPlayerService extends IBaseService<IPlayerModel>, IPlayer {
    
}