import {CartCard} from "../components";
import { useTitle } from "../hooks/useTitle";

export const Cart = ({title}) => {
  useTitle(title);
  
const productArray = [
    {"id": 1, "name": "Sony Wh-Ch510 Bluetooth Wireless", "price": 149, "image": "/assets/images/1001.png"},
    {"id": 2, "name": "boAt Rockerz 450", "price": 49, "image": "/assets/images/1002.png"}
]

  return (
      
    <main>
      <section className="cart">
        <h1> Cart Items</h1>
        {productArray.map((productVariable) => (
          <CartCard key={productVariable.id} productVariablePassed={productVariable} />

        ))}
        


      </section> 
      
    </main>
  )
}
