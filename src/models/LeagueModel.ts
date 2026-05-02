import mongoose from 'mongoose';
import { generateSchema } from '@af/shared';
import { LeagueSchema } from '@af/schemas';
import { ILeagueModel } from '@af/interfaces';

const League = generateSchema(LeagueSchema.schema, {}, [])

export default mongoose.model<ILeagueModel>("Leagues", League);