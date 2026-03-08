import "./CartCard.css";

export const CartCard = ({productVariablePassed}) => {

  const {name, image, price} = productVariablePassed;

  return (
    <div className="cartCard">
      <img src={image} alt={name} />
      <p className="productName">Name: {name}</p>
      <p className="ProductPrice">Price: ${price}</p>

    <button>Remove</button>

    </div>
  )
}
