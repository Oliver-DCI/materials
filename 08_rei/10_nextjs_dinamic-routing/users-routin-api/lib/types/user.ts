type Geo = {
  lat: string;
  lng: string;
};

type Address = {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo; // geo.lat, geo.lng
};

type Company = {
  name: string;
  catchPhrase: string;
  bs: string;
};

export type UserType = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address; // ## address.street ,...
  phone: string;
  website: string;
  company: Company; // ## company.name, company.catchPhrase
};
