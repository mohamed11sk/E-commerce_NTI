export interface Iuser {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  image?: {
    url: string;
    public_id: string;
  };
  slug: string;
  isdeleted: boolean;
  isconfirm: boolean;
  createdAt: string;
  updatedAt: string;
}
