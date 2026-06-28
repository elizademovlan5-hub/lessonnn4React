import "./CarCard.css";

function CarCard({ car, selectCar }) {
  return (
    <div className="card">

      <div className="image">
        <img src={car.imageUrl} alt={car.model} />
      </div>

      <div className="info">
        <h3>{car.vendor}</h3>

        <p>
          <b>Model:</b> {car.model}
        </p>

        <p>
          <b>Price:</b> ${car.price}
        </p>

        <button onClick={() => selectCar(car.id)}>
          SELECT
        </button>
      </div>

    </div>
  );
}

export default CarCard;