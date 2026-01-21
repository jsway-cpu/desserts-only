export type Bakery = {
  id: string;
  name: string;
  city: string;
  instagram?: string;
  phone?: string;
  address?: string;
  website?: string;
};

export type Dessert = {
  id: string;
  title: string;
  mediaType: "image" | "video";
  mediaUrl: string;
  price?: string;
  tags: string[];
  bakery: Bakery;
};
