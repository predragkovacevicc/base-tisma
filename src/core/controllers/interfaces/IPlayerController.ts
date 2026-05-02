import { IPlayer } from './common/PlayerController';
import  { IPlayerService }  from '../../services/interfaces/IPlayerService'
import  { IBaseController }  from './base/BaseController';

export interface IPlayerController extends IBaseController<IPlayerService>, IPlayer {
    
}