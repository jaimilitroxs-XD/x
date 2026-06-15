import { useState } from "react";

const App = () => {
  
  const [pesoActual, setPesoActual] = useState("");
  const [altura, setAltura] = useState("");
  const [edad, setEdad] = useState("");
  const [factorAct, setFactorAct] = useState("");
  
  
  const [mensaje, setMensaje] = useState("");

  const calculo = () => {
    
    const peso = parseFloat(pesoActual) || 0;
    const altu = parseFloat(altura) || 0;
    const años = parseInt(edad) || 0;
    const factor = parseFloat(factorAct) || 0;

  
    const calorias = (10 * peso) + (6.25 * altu) - (5 * años) + (500 * factor);

   
    let nuevoMensaje = "";
    if (calorias > 2500) {
      nuevoMensaje = "🔴 Consumo calórico elevado 🔴";
    } else if (calorias >= 2000 && calorias <= 2500) {
      nuevoMensaje = "🟡 Ingesta moderada 🟡";
    } else {
      nuevoMensaje = "🔘 Ingesta baja o controlada 🔘";
    }

   
    setMensaje(nuevoMensaje);
  };
      
  return (
    <div style={{ textAlign: "center", padding: "30px", fontFamily: "Arial", maxWidth: "450px", margin: "auto" }}>
      <h3>Calculadora de Calorías Diarias</h3> 
      
      <div style={{ marginBottom: "15px" }}>
        <label>Peso (kg)</label>
        <input
          type="number"
          step="0.1"
          placeholder="Ej: 58.9"
          value={pesoActual}
          onChange={(e) => setPesoActual(e.target.value)}
          style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid gray", boxSizing: "border-box" }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Altura (cm)</label>
        <input
          type="number"
          placeholder="Ej: 180"
          value={altura}
          onChange={(e) => setAltura(e.target.value)}
          style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid gray", boxSizing: "border-box" }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Edad:</label>
        <input
          type="number"
          placeholder="Ej: 18"
          value={edad}
          onChange={(e) => setEdad(e.target.value)}
          style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid gray", boxSizing: "border-box" }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Factor de Actividad</label>
        <input
          type="number"
          step="0.1"
          placeholder="Ej: 1.6"
          value={factorAct}
          onChange={(e) => setFactorAct(e.target.value)}
          style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid gray", boxSizing: "border-box" }}
        />
      </div>

      <div style={{ marginTop: "20px", padding: "15px", border: "2px dashed #000", borderRadius: "8px" }}>
        
        <h2>{mensaje || "Ingresa tus datos y calcula"}</h2>
        <button type="button" onClick={calculo} style={{ padding: "10px 20px", cursor: "pointer" }}>
          Calcular
        </button>
      </div>
    </div>
  );
};

export default App;