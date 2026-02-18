import { useState } from "react";
import pizzaImg from "./pizza.jpg";
 

function App() {
  const [name, setName] = useState("");
  const [size, setSize] = useState("medium");
  const [pepperoni, setPepperoni] = useState(false);
  const [glutenFree, setGlutenFree] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [instructions, setInstructions] = useState("");
  const [order, setOrder] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    setOrder({
      name,
      size,
      pepperoni,
      glutenFree,
      quantity,
      instructions
    });
  }

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <p>Refresh here to see your changes</p>

      <img src={pizzaImg} alt="Pizza" width="200" />

      <h1>Build Your Pizza</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <br /><br />

        <label>
          Size:
          <select value={size} onChange={(e) => setSize(e.target.value)}>
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
          </select>
        </label>

        <br /><br />

        <label>
          Pepperoni
          <input
            type="checkbox"
            checked={pepperoni}
            onChange={(e) => setPepperoni(e.target.checked)}
          />
        </label>

        <br />

        <label>
          Gluten Free
          <input
            type="checkbox"
            checked={glutenFree}
            onChange={(e) => setGlutenFree(e.target.checked)}
          />
        </label>

        <br /><br />

        <label>
          Quantity
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
        </label>

        <br /><br />

        <label>
          Additional Instructions
          <br />
          <textarea
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
          />
        </label>

        <br /><br />

        <button type="submit">Submit</button>
      </form>

      {order && (
        <>
          <h2>Most Recent Order:</h2>
          <p>
            Order for {order.quantity} {order.size} pizza(s) that are{" "}
            {order.glutenFree ? "" : "not "}gluten-free and have{" "}
            {order.pepperoni ? "pepperoni" : "no pepperoni"} for{" "}
            {order.name}
          </p>
          <p>Instructions: {order.instructions || "None"}</p>
        </>
      )}
    </div>
  );
}

export default App;
