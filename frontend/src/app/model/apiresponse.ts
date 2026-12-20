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

export interface ProductCategoryStat {
  category: string;
  productcount: number;
  minprice: number;
  maxprice: number;
  avagprice: number;
  mostexpensiceproduct?: ProdutModel;
}

export interface ApiresponseProductStats {
  sucuss: boolean;
  data: ProductCategoryStat[];
}
