import { ILeagueModel } from '@af/interfaces';

class LeagueModel{
    private _leagueModel: ILeagueModel;

    constructor(leagueModel: ILeagueModel){
        this._leagueModel = leagueModel;
    }

    get id(): string {
        return this._leagueModel.id;
    }

    get name(): string {
        return this._leagueModel.name;
    }

    get image(): string {
        return this._leagueModel.image;
    }

    get playerPerccentage(): number {
        return this._leagueModel.playerPercentage;
    }

    get oreder(): number {
        return this._leagueModel.order;
    }
}

Object.seal(LeagueModel);
export = LeagueModel;