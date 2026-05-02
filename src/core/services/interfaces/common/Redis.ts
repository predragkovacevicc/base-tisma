export interface IRedis {
    bootstrap: () => void;
    get: (key: string) => void;
    set: (key: string, value: any) => void;
}