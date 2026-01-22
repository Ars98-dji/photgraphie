
export interface UniverseItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  link: string;
  tag: string;
}

export interface Instrument {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  badge?: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  price: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  aspect: string;
}
