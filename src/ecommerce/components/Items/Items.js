import { Link } from 'react-router-dom';

export const Items = (props) => {
  return (
    <div className="card h-100 shadow-sm rounded overflow-hidden">
      <Link to={`/product/${props.id}`} onClick={() => window.scrollTo(0, 0)}>
        <img
          src={props.image}
          className="card-img-top product-image"
          alt={props.name}
        />
      </Link>
      <div className="card-body text-center d-flex flex-column justify-content-between">
        <p className="card-title fw-bold mb-2 text-truncate">{props.name}</p>
        <div className="d-flex justify-content-center gap-2 align-items-center">
          <span className="text-success fw-semibold">${props.new_price}</span>
          <span className="text-muted text-decoration-line-through">${props.old_price}</span>
        </div>
      </div>
    </div>
  );
};
