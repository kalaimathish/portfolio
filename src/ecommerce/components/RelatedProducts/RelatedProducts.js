import React from 'react';
import data_product from '../Assets/data';
import { Items } from '../Items/Items';

const RelatedProducts = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">NEW COLLECTIONS</h2>
      <hr />
      <div className="row">
        {data_product.map((item, i) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4" key={i}>
            <Items
              id={item.id}
              name={item.name}
              image={item.image}
              old_price={item.old_price}
              new_price={item.new_price}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
