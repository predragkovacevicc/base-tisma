import { ISpinWheelModel, ISpinWheelItem } from '@af/interfaces';

class SpinWheelModel {
    private _spinWheelModel: ISpinWheelModel;

    constructor(spinWheelModel: ISpinWheelModel){
        this._spinWheelModel = spinWheelModel
    }

    get id(): string {
        return this._spinWheelModel.id;
    }

    get name(): string {
        return this._spinWheelModel.name;
    }

    get items(): ISpinWheelItem[] {
        return this._spinWheelModel.items;
    }
}

Object.seal(SpinWheelModel);
export = SpinWheelModel;