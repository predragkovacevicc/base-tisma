import { IPlayerModel, IPlayerInventoryItem, IPlayerWallet, IPlayerRanking } from '@af/interfaces';

class PlayerModel{
    private _playerModel: IPlayerModel;

    constructor(playerModel: IPlayerModel){
        this._playerModel = playerModel;
    }

    get id(): string {
        return this._playerModel.id;
    }

    get googleId(): string {
        return this._playerModel.googleId;
    }

    get appleId(): string {
        return this._playerModel.appleId;
    }

    get username(): string {
        return this._playerModel.username;
    }

    get email(): string {
        return this._playerModel.email;
    }

    get inventory(): IPlayerInventoryItem[] {
        return this._playerModel.inventory;
    }

    get wallet(): IPlayerWallet {
        return this._playerModel.wallet;
    }

    get ranking(): IPlayerRanking {
        return this._playerModel.ranking;
    }
}

Object.seal(PlayerModel);
export = PlayerModel;