export interface Product {
  id: number;
  name: string;
  price: number;
  summary: string;
  description: string;
  image_url: string;
  stock: number;
  shipping_fee: number;
  shipping_method: string;
  category: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  created_at: string;
}

export interface Settings {
  site_name?: string;
  primary_color?: string;
  point_color?: string;
  font_family?: string;
  [key: string]: string | undefined;
}
