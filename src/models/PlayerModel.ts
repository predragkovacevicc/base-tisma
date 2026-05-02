import mongoose, { Document } from 'mongoose';
import { generateSchema } from '@af/shared';
import { PlayerSchema } from '@af/schemas';
import { IPlayerModel } from '@af/interfaces';

const Player = generateSchema(PlayerSchema.schema, {}, [])

export default mongoose.model<IPlayerModel>("Players", Player);