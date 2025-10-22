import { TickerStriga } from '@/models/striga/enums'
import { IRateStriga } from '@/models/striga/rate.striga.interface'


export type ExchangeRatesStriga = Record<TickerStriga, IRateStriga>;
