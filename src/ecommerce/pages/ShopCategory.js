// import { useContext } from 'react'

// import '../pages/css/ShopCategory.css'
// import { ShopContext } from '../context/ShopContext'
// import dropdown_icon from '../components/Assets/dropdown_icon.png'
// import { Items } from '../components/Items/Items'

// const ShopCategory = (props) => {
//   const {all_product}=useContext(ShopContext);
//   const filteredProducts =all_product.filter(
//            (item)=> props.category.toLowerCase() === item.category.toLowerCase()
//           );

  
//   return (
//     <div className='shop-category'>
//       <img className='shopcategory-banner' src={props.banner} alt=''/>
//       <div className='shopcategory-indexShort'>
//         <p>
//           <span>Showing 1-12</span> out of 36 products
//         </p>
//         <div className='shopcategory-sort'>
//           Sort by <img src={dropdown_icon} alt=''/>
//         </div>
//       </div>
//       <div className='shopcategory-products'>
//         {filteredProducts.map((item,i)=>(
//            <Items key={i} id={item.id} name={item.name} image={item.image}  new_price={item.new_price} old_price={item.old_price}/>
//        ))}
       
//       </div>
//       <div className='shopcategory-loadmore'>
//         Explore More</div>

//     </div>
//   )
// }
// export default ShopCategory;
import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import dropdown_icon from '../components/Assets/dropdown_icon.png';
import { Items } from '../components/Items/Items';
import 'bootstrap/dist/css/bootstrap.min.css';

const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);
  const filteredProducts = all_product.filter(
    (item) => props.category.toLowerCase() === item.category.toLowerCase()
  );

  return (
    <div className="container py-4">
      {/* Banner */}
      <div className="mb-4">
        <img src={props.banner} alt="Category Banner" className="img-fluid w-100 rounded" />
      </div>

      {/* Header Row */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
        <p className="mb-2 mb-md-0">
          <span className="fw-semibold">Showing 1-12</span> out of 36 products
        </p>
        <div className="d-flex align-items-center">
          <span className="me-2">Sort by</span>
          <img src={dropdown_icon} alt="Sort Icon" width={16} height={16} />
        </div>
      </div>

      {/* Product Grid */}
      <div className="row g-4">
        {filteredProducts.map((item, i) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={i}>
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

      {/* Load More */}
      <div className="text-center mt-5">
        <button className="btn btn-outline-secondary px-4 py-2">Explore More</button>
      </div>
    </div>
  );
};

export default ShopCategory;
