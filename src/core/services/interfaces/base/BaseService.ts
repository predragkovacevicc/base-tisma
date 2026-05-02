import { IRead } from '../common/Read';
import { IWrite } from '../common/Write';

export interface IBaseService<T> extends IRead<T>, IWrite<T> {
    
} 
