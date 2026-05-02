import { RequestHandler } from 'express';

export interface IAuth {
    authenticate: RequestHandler;
    login: RequestHandler;
}