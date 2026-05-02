export interface IRead<T> {
    findAll: ()=> void;
    findById: (id: string) => void;
}