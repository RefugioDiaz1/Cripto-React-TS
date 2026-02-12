import axios from "axios";
import { CryptoProceSchema, CrytoCurrenciesResponseSchemas } from "../schema/crypto-schema";
import type { Pair } from "../types";

export async function getCrystos() {
  try {
    const url =`https://min-api.cryptocompare.com/data/top/mktcapfull?limit=20&tsym=USD`;
    const {data: { Data },} = await axios(url);

    const result = CrytoCurrenciesResponseSchemas.safeParse(Data);

    if (result.success) {
      return result.data;
    }
  } catch (error) {
    console.log(error);
  }
}


export async function fetchCurrentCryptoPrice(pair:Pair) {
 try {
    const url =`https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${pair.criptocurrency}&tsyms=${pair.currency}`;
    const {data: { DISPLAY },} = await axios(url);


    const result = CryptoProceSchema.safeParse(DISPLAY[pair.criptocurrency][pair.currency])

    if (result.success) {
        return result.data
    }else{

        console.log('Cadena mal Formada')
    }

    // const result = CrytoCurrenciesResponseSchemas.safeParse(DISPLAY);

    // if (result.success) {
    //   return result.data;
    // }
  } catch (error) {
    console.log(error);
  }
}
