import { IBaseService } from './base/BaseService';
import { ILeagueModel } from '@af/interfaces';
import { ILeague } from './common/League';
export interface ILeagueService extends IBaseService<ILeagueModel>, ILeague{

}
