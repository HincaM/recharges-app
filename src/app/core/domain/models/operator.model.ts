export interface Operator {
  id: number;
  name: string;
}

export type CreateOperator = Pick<Operator, 'name'>;
