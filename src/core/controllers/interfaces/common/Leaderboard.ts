import { RequestHandler } from 'express';

export interface ILeaderboard {
    get: RequestHandler;
}