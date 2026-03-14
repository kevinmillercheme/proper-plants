import Plant from "./Plant.jsx";

export default function PlantsList({ plants, addToCart }) {
    return (
        <div className="PlantList">        
        {plants.map(plant => 
            <Plant key = {plant.id} plant = {plant} addToCart = {addToCart}/>
        )}
        </div>
    )
}