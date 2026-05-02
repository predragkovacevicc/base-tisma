export interface IPlayer {
    removeFromInventory: (playerId: string, itemId: string, amount: number) => void;
    addToInventory: (playerId: string, itemId: string, amount: number) => void;
    findAllSorted: () => void;
    findByUsername: (username: string) => void;
    findByCode: (socialAccessCode: string) => void;
}