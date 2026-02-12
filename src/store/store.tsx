import { create } from "zustand";
import type { Cryptocurrency, CryptoPrice, Pair } from "../types";
import {devtools} from 'zustand/middleware'
import { getCrystos,fetchCurrentCryptoPrice } from "../services/CryptoService";


type CryptoStore = {

    cryptocurriencies: Cryptocurrency[]
    result: CryptoPrice
    loading: boolean
    fetchCryptos:() => Promise<void>
    fetchData:(pair:Pair) => Promise<void>
};


export const useCryptoStore = create<CryptoStore>()(devtools((set) => ({
  cryptocurriencies: [],
  result: {} as CryptoPrice,
  loading : false,
  fetchCryptos: async () => {
    const cryptocurriencies = await getCrystos()
    set(() => ({
      cryptocurriencies
    }))
  },
  fetchData: async (pair) =>{
    set(()=>({
        loading : true
    }))

    const result = await fetchCurrentCryptoPrice(pair)
    set(()=>({
        result,
        loading : false
    }))
    
  }

})))
