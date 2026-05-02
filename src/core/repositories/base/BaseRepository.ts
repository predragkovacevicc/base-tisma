import { IRead } from '../interfaces/Read';
import { IWrite } from '../interfaces/Write';
import { Document, Model } from 'mongoose';

export class BaseRepository<T extends Document> implements IRead<T>, IWrite<T>{
    private _model : Model<T>

    constructor (schemaModel: Model<T>){
        this._model = schemaModel;
    }

    async findAll(){
        const objects = this._model.find({});
        return objects;
    }

    async findById(id: string){
        const object = this._model.findOne({_id: id});
        return object;
    }

    async create(data: T){
        const object = await this._model.create(data);
        return object;   
    }

    async findByIdAndUpdate(id: string, data: T){
        const object = await this._model.findByIdAndUpdate({_id: id}, data, {new:true});
        return object;
    }

    async delete(id: string){
        const object = await this._model.findByIdAndDelete(id);
        return object;
    }
}