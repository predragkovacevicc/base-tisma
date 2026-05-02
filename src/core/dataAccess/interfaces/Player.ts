import {IPlayerWallet, IPlayerInventoryItem, IPlayerRanking} from "src/core/dataAccess/interfaces"
import { Document } from 'mongoose';

export interface IPlayerModel extends Document {
    id?: string | any;
    googleId: string;
    appleId: string; 
    username: string;
    email: string;
    inventory: IPlayerInventoryItem[]; 
    wallet: IPlayerWallet; 
    ranking: IPlayerRanking;
}