export function transform(_doc: any, ret: any){
    delete ret.__v;
    ret.id = ret._id;
    delete ret._id;
}