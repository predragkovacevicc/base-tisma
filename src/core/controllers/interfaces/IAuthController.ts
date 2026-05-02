import { IAuth } from './common/AuthController';
import { IAuthService } from '../../services/interfaces/IAuthService';


export interface IAuthController <T extends IAuthService> extends IAuth{

}