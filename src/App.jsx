import "/src/App.css";
import { useState } from "react";
import Navbar from "./Components/formulario";
import Formulario from "./Components/navbar";
import Tabla from "./Components/tabla";

function App() {
  const [datos, setDatos] = useState([]);

  const agregarDato = (nuevoDato) => {
    setDatos([...datos, nuevoDato]);
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "1rem" }}>
      <Navbar />
      <Formulario onAgregar={agregarDato} />
      <Tabla datos={datos} />
    </div>
  );
}

export default App;