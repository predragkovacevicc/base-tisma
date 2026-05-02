export interface IAuth {
    authenticate: (socialAccessCode: string) => void;
    login: (username: string, password: string) => void;
}