export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  path: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  benefits: string[];
  description: string;
  path: string;
}

export interface MembershipTier {
  id: string;
  name: string;
  price: string;
  features: string[];
  color: string;
}

export interface Experience {
  id: string;
  title: string;
  location: string;
  image: string;
  price: string;
}
