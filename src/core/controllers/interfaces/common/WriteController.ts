import { RequestHandler } from 'express';

export interface IWriteController{
    create: RequestHandler;
    findByIdAndUpdate: RequestHandler;
    delete: RequestHandler;
}