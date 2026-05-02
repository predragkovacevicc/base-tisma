import { SpinWheelRepository } from '@af/repositories';
import { ISpinWheelModel } from '@af/interfaces';
import { ISpinWheelService } from './interfaces/ISpinWheelService';
import { ExtError } from '@af/shared';

class SpinWheelService implements ISpinWheelService{
    
    private _spinWheelRepository: SpinWheelRepository;

    constructor(){
        this._spinWheelRepository = new SpinWheelRepository();
    }

    async findAll(){
        const spinWheels = await this._spinWheelRepository.findAll();
        if(!spinWheels) throw new ExtError(404, 'There are no Items!');
        return spinWheels;
    }

    async findById(id: string){
        const spinWheel = await this._spinWheelRepository.findById(id);
        if(!spinWheel) throw new ExtError(404, 'Wheel with the given ID was not found.');
        return spinWheel;
    }
    
    async create(data: ISpinWheelModel){
        const spinWheel = await this._spinWheelRepository.create(data);
        return spinWheel;
    }

    async findByIdAndUpdate(id: string, data: ISpinWheelModel){
        const spinWheel = await this._spinWheelRepository.findByIdAndUpdate(id, data);
        if(!spinWheel) throw new ExtError(404, 'Wheel with the given ID was not found.');
        return spinWheel;
    }

    async delete(id: string){
        const spinWheel = await this._spinWheelRepository.delete(id);
        return spinWheel;
    }

    async spin(spinWheelId: string, playerId: string){
        const spinWheel = await this._spinWheelRepository.spin(spinWheelId, playerId)
        return spinWheel;
    }
}

Object.seal(SpinWheelService);
export = SpinWheelService;