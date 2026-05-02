import { PURCHASE_TYPE } from '@af/enums'

export interface IItem {
    purchase: (itemId: string, playerId: string, purchaseType: PURCHASE_TYPE, amount: number) => void;
}