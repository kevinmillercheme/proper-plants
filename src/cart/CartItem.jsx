export default function CartItem({item, addToCart, removeFromCart}) {
    return(
        <>
        <div>{item.image}</div>
        <p>{item.name}</p>
        <p>{item.qnty}</p>
        <button onClick={() => addToCart(item)}>+</button>
        <button onClick={() => removeFromCart(item)}>-</button>
        </>
    )
}