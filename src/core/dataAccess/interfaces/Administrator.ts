import { Document } from 'mongoose';

export interface IAdministratorModel extends Document {
    id?: string | any;
    email: string;
    password: string;
}