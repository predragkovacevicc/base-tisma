import mongoose from 'mongoose';
import { generateSchema } from '@af/shared';
import { SpinWheelSchema } from '@af/schemas';
import { ISpinWheelModel } from '@af/interfaces';

const SpinWheel = generateSchema(SpinWheelSchema.schema, {}, [])

export default mongoose.model<ISpinWheelModel>("SpinWheels", SpinWheel);