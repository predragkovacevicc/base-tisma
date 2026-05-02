import { Schema } from 'mongoose';
import Joi from 'joi';
import { uuid, isUuid } from 'uuidv4';
import { Response } from 'express';
import { logger as InternalLogger } from './Logger';
import { IBaseSchema } from '@af/schemas';
import { ExtError } from '@af/shared';
import { IPlayerModel, IAdministratorModel } from '@af/interfaces'
import jwt from 'jsonwebtoken';

const mongoose = require('mongoose');
const joigoose = require('joigoose')(mongoose);


export const processError = (err: ExtError, res: Response)=>{
    if(err){
        InternalLogger.error(err);
        res.status(err.statusCode || 500).send(err.message);
    }
};

export const generateUUID = ()=> {
    return uuid()
}

export const isUUID = (value: string) => {
    return isUuid(value);
}

export const generateSchema = (base: IBaseSchema, extendedJoiSchema: any, extendedIndexes: any) =>{
    const joiSchema = Joi.object({
        ...base.joiSchema,
        ...extendedJoiSchema
    })
    const schema = new Schema(joigoose.convert(joiSchema), base.schemaOptions);
    schema.index({
        ...base.indexes,
        ...extendedIndexes
    });
    return schema;
}

export const stripBearerFromToken = (token: string) =>{
    return token.replace('Bearer ', '');
}

export const percentageToMultiplier = (percentage: number): number => {
    return percentage / 100;
}

export function destructure(_enum: any): Array<any> {
    return Object.keys(_enum).map(key => _enum[key])
}
