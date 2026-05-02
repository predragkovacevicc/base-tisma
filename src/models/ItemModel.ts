import mongoose from 'mongoose';
import { generateSchema } from '@af/shared';
import { ItemSchema } from '@af/schemas';
import { IItemModel } from '@af/interfaces';

const Item = generateSchema(ItemSchema.schema, {}, [])

export default mongoose.model<IItemModel>("Items", Item);