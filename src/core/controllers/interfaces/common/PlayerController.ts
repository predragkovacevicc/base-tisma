import { RequestHandler } from 'express';

export interface IPlayer {
    removeFromInventory: RequestHandler;
}