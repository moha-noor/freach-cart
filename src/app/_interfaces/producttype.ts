export  type ProductType = {
  id: string;
  title: string;
  price: number;
  imageCover: string;
    description: string;
    category: CategoryType;
    brand: brandtype;
    ratingsAverage: number;
};

export type CategoryType = {
    _id: string;
    name: string;
    slug: string;
    image: string;
};
export type brandtype = {
    _id: string;
    name: string;
    slug: string;
    image: string;
};



export type ProductDetailstype = {
  params: {
    id: string;
  };
};

export type itemtype = {
   count: number ,
   _id: string ,
   price: number ,
   product : ProductType
}
export type cartrestype = {numOfCartItems :number, products : itemtype[],totalCartPrice : number , cartId: string}

export type  shippingAddresstype  =
{
       details: string,
        phone: string,
       city: string,
}