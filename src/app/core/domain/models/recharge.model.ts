export interface Recharge {
  id: number;
  operatorId: number;
  phoneNumber: string;
  amount: number;
  createdAt: Date;
}

export type AddRecharge = Omit<Recharge, 'id' | 'createdAt'>;