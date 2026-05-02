export interface IWrite<T>{
    create: (item: T ) => void;
    findByIdAndUpdate: (id: string, item: T) => void;
    delete: (id: string )=> void;
}