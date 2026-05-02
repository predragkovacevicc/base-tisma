import { RequestHandler } from 'express';

export interface IReadController {
    findAll: RequestHandler;
    findById: RequestHandler;
}