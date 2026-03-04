import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import data_product from '../Assets/data';
import { Items } from '../Items/Items';

export const RelatedProducts = () => {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">POPULAR IN WOMEN</h1>
      <hr />
      <div className="row">
        {data_product.map((item, i) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4" key={i}>
            <Items
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

