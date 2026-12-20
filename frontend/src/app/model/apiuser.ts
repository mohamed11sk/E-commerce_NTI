import { Iuser } from './iuser';

export type UserModel = Omit<
  Iuser,
  'isdeleted' | 'isconfirm'
>;

export interface ApiresponseAllUSER {
  success: boolean;
  userLength: number;
  result: number;
  data: UserModel[];
}

export interface ApiresponseUSER {
  success: boolean;
  data: UserModel;
}
