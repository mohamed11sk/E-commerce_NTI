export interface Iproduct {
  name: string;
  price: number;
  image?: {
    url: string;
    public_id: string;
  };
  category: string;
  describtion: string;
  slug: string;
  isdeleted: boolean;
  deleteAt: string | null;
  updatedAt: string;
  createdAt: string;
  _id: string;
}
export type ProdutModelCreat = Omit<Iproduct, 'createdAt' | 'updatedAt' | 'deleteAt' | '_id'>;
export type DataImage = Omit<ProdutModelCreat, 'image' | '_id'> & { image: File };
