import { Iproduct } from './iproduct';

export type ProdutModel = Omit<Iproduct, 'createdAt' | 'updatedAt' | 'deleteAt' | 'isdeleted'>;

export interface Apiresponse<T = ProdutModel[]> {
  sucuss: boolean;
  data?: T;
}
export interface ApiresponseAllPRODUCT {
  sucuss: boolean;
  productLength: number;
  result: number;
  data: ProdutModel[];
}
