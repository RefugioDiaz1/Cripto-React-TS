import {z} from 'zod'
import {CryptoProceSchema, CrytoCurrencyResponseSchemas, CurrencySchema,PairSchema} from '../schema/crypto-schema'


export type Currency = z.infer<typeof CurrencySchema>
export type Cryptocurrency = z.infer<typeof CrytoCurrencyResponseSchemas>
export type Pair = z.infer<typeof PairSchema>
export type CryptoPrice = z.infer<typeof CryptoProceSchema>