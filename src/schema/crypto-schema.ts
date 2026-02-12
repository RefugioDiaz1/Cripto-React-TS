import {string, z} from 'zod'

export const CurrencySchema = z.object({
    code: z.string(),
    name: z.string()
})

export const CrytoCurrencyResponseSchemas = z.object({
    CoinInfo: z.object({
        FullName: z.string(),
        Name: z.string()
    })
})


export const CrytoCurrenciesResponseSchemas = z.array(CrytoCurrencyResponseSchemas)

export const PairSchema = z.object({
    currency:string(),
    criptocurrency:string()
})

export const CryptoProceSchema = z.object({
    IMAGEURL: z.string(),
    PRICE: z.string(),
    HIGHDAY: z.string(),
    LOWDAY: z.string(),
    CHANGEPCT24HOUR:z.string(),
    LASTUPDATE:z.string()
})