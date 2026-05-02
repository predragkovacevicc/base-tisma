import { RequestHandler } from 'express';

export interface ISpinWheel {
    spin: RequestHandler;
}