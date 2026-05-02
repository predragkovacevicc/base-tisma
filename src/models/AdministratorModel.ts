import mongoose from 'mongoose';
import { generateSchema } from '@af/shared';
import {AdministratorSchema } from '@af/schemas';
import { IAdministratorModel } from '@af/interfaces';

const Administrator = generateSchema(AdministratorSchema.schema, {}, []);

export default mongoose.model<IAdministratorModel>('Administrators', Administrator);