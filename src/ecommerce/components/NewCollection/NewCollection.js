// import React from 'react';
import new_collection from '../Assets/new_collections';
import { Items } from '../Items/Items';

export const NewCollection = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">NEW COLLECTIONS</h2>
      <hr className="mb-4" />
      <div className="row">
        {new_collection.map((item, i) => (
          <Items
            key={i}
            id={item.id}
            name={item.name}
            image={item.image}
            old_price={item.old_price}
            new_price={item.new_price}
          />
        ))}
      </div>
    </div>
  );
};
