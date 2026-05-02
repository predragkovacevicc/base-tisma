import { Document } from 'mongoose';

export interface ILeagueModel extends Document{
    id?: string | any;
    name: string;
    image: string;
    playerPercentage: number;
    order: number;
}