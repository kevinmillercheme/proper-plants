import CartItem from "./CartItem.jsx";

export default function Cart({ cart, addToCart, removeFromCart }) {
  return (
    <div>
      {cart.length > 0 ? (
        <>
          <h1>Cart</h1>

          {cart.map(item => (
            <CartItem
              key={item.id}
              item={item}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
            />
          ))}
        </>
      ) : (
        <p>Cart is empty</p>
      )}
    </div>
  );
}