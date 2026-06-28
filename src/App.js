import { useState } from "react";
import "./App.css";
import CarCard from "./components/CarCard";

function App() {
  const [cars, setCars] = useState([
    {
      id: 1,
      model: "X5",
      vendor: "BMW",
      price: 45000,
      imageUrl:
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500",
    },
    {
      id: 2,
      model: "Camaro",
      vendor: "Chevrolet",
      price: 35000,
      imageUrl:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500",
    },
    {
      id: 3,
      model: "A6",
      vendor: "Audi",
      price: 40000,
      imageUrl:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500",
    },
  ]);

  const [form, setForm] = useState({
    model: "",
    vendor: "",
    price: "",
    imageUrl: "",
  });

  const [selectedId, setSelectedId] = useState(null);
  const [priceSort, setPriceSort] = useState(true);
  const [alphaSort, setAlphaSort] = useState(true);

  const changeHandler = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addCar = () => {
    const newCar = {
      id: Date.now(),
      model: form.model,
      vendor: form.vendor,
      price: Number(form.price),
      imageUrl: form.imageUrl,
    };

    setCars([...cars, newCar]);

    setForm({
      model: "",
      vendor: "",
      price: "",
      imageUrl: "",
    });
  };

  const selectCar = (id) => {
    const car = cars.find((x) => x.id === id);

    setSelectedId(id);

    setForm({
      model: car.model,
      vendor: car.vendor,
      price: car.price,
      imageUrl: car.imageUrl,
    });
  };

  const updateCar = () => {
    const arr = cars.map((item) => {
      if (item.id === selectedId) {
        return {
          ...item,
          model: form.model,
          vendor: form.vendor,
          price: Number(form.price),
          imageUrl: form.imageUrl,
        };
      }
      return item;
    });

    setCars(arr);

    setForm({
      model: "",
      vendor: "",
      price: "",
      imageUrl: "",
    });

    setSelectedId(null);
  };

  const sortPrice = () => {
    let arr = [...cars];

    if (priceSort) {
      arr.sort((a, b) => b.price - a.price);
    } else {
      arr.sort((a, b) => a.price - b.price);
    }

    setCars(arr);
    setPriceSort(!priceSort);
  };

  const sortAlpha = () => {
    let arr = [...cars];

    if (alphaSort) {
      arr.sort((a, b) =>
        (a.vendor + a.model).localeCompare(b.vendor + b.model)
      );
    } else {
      arr.sort((a, b) =>
        (b.vendor + b.model).localeCompare(a.vendor + a.model)
      );
    }

    setCars(arr);
    setAlphaSort(!alphaSort);
  };

  return (
    <div className="container">

      <div className="left">

        <div className="buttons">
          <button onClick={sortPrice}>
            {priceSort ? "Higher to Lower" : "Lower to Higher"}
          </button>

          <button onClick={sortAlpha}>
            {alphaSort ? "A-Z" : "Z-A"}
          </button>
        </div>

        {cars.map((item) => (
          <CarCard
            key={item.id}
            car={item}
            selectCar={selectCar}
          />
        ))}

      </div>

      <div className="right">

        <input
          type="text"
          placeholder="Model"
          name="model"
          value={form.model}
          onChange={changeHandler}
        />

        <input
          type="text"
          placeholder="Vendor"
          name="vendor"
          value={form.vendor}
          onChange={changeHandler}
        />

        <input
          type="number"
          placeholder="Price"
          name="price"
          value={form.price}
          onChange={changeHandler}
        />

        <input
          type="text"
          placeholder="Image Url"
          name="imageUrl"
          value={form.imageUrl}
          onChange={changeHandler}
        />

        <button onClick={addCar}>ADD</button>

        <button onClick={updateCar}>UPDATE</button>

      </div>

    </div>
  );
}

export default App;