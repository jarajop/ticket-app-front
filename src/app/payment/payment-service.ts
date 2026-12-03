import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Observable } from "rxjs";
import { MerchantCashInResponse, PaymentDto } from "./payment-models";

@Service()
export  class PaymentService{
    private readonly  http = inject(HttpClient);
    base_url="http://localhost:8000/api/v1/reservation";

    makePayment(paymentDto:PaymentDto):Observable<any>{
            return this.http.post<MerchantCashInResponse>(this.base_url, paymentDto);

    }


}