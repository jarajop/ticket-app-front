export enum PaymentCurrency {
  XOF = 'XOF',
  XAF = 'XAF',
  USD = 'USD',
  EUR = 'EUR'
}

export enum PaymentMethod {
  ORANGE_MONEY = 'ORANGE_MONEY',
  WAVE = 'WAVE',
}

export enum ReservationMethod {
    MOBILE_MONEY="MOBILE_MONEY",
    CARTE="CARTE",
    SUR_PLACE="SUR_PLACE"
}

export interface PaymentDto {
  firstName:string;
  lastName:string;
  email:string;
  amount: number;
  countryCode: string;
  numberOfTicket:number;
  phone: string;
  currency: PaymentCurrency;
  methodPayment: PaymentMethod;
  reservationMethod: ReservationMethod;
  eventId:number;

  
}

// payment-models.ts
export interface MerchantCashInResponse {
  deepLink: string;
  deepLinks: { OM?: string; MAXIT?: string };
  qrCode: string;        // base64 PNG, no "data:" prefix
  qrId: string;
  validity: number;      // seconds
  validFor: { startDateTime: string; endDateTime: string };
} 