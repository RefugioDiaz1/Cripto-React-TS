import { useState } from "react";
import { currencies } from "../data";
import { useCryptoStore } from "../store/store";
import type { Pair } from "../types";
import ErrorMessage from "./ErrorMessage";

export default function CriptoSearchForm() {
  const { cryptocurriencies,fetchData } = useCryptoStore();
  const [pair, setPair] = useState<Pair>({
    currency: "",
    criptocurrency: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    
    
    setPair({
      ...pair,
      [e.target.name]: e.target.value,
    });
  };

  const [error, setError] = useState("");

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (Object.values(pair).includes("")) {
      setError("Todos los campos son obligatorios");
      return;
    }

    setError("");
    //Consultar la api
    fetchData(pair)

  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <div className="field">
        <label htmlFor="currency">Moneda:</label>
        <select
          id="currency"
          name="currency"
          onChange={handleChange}
          value={pair.currency}
        >
          <option value="">--- Seleccione ---</option>
          {currencies.map((item) => (
            <option value={item.code} key={item.code}>
              {item.name}
            </option>
          ))}
        </select>
      </div>
      <br></br>
      <div className="field">
        <label htmlFor="criptocurrency">Criptomoneda:</label>
        <select
          id="criptocurrency"
          name="criptocurrency"
          onChange={handleChange}
          value={pair.criptocurrency}
        >
          <option value="">--- Seleccione ---</option>
          {cryptocurriencies.map((item) => (
            <option key={item.CoinInfo.FullName} value={item.CoinInfo.Name}>
              {item.CoinInfo.FullName}
            </option>
          ))}
        </select>
      </div>
      <input value="Cotizar" type="submit" />
    </form>
  );
}
