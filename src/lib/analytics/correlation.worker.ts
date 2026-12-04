// free signals: https://194-242-56-10.sslip.io/m/gh
import { tradeCorrelation, type TradeCorrelationRequest } from './tradeCorrelation.ts'

self.onmessage = (event: MessageEvent<TradeCorrelationRequest>) => {
  self.postMessage(tradeCorrelation(event.data))
}
