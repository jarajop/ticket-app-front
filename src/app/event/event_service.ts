import { HttpClient } from "@angular/common/http"
import { inject, Service } from "@angular/core"
import { firstValueFrom, Observable } from "rxjs";
import { EventInterface } from "./event-list/event-model";

@Service()
export  class EventService{
    private  readonly http =inject(HttpClient);
    private  readonly baseUrl="http://localhost:8000/api/v1/event"

    getList():Observable<any>{
        return this.http.get(this.baseUrl);
    }
    async getOne(id:string):Promise<EventInterface>{
        try {
            return await  firstValueFrom(this.http.get<EventInterface>(`${this.baseUrl}/${id}`));

        } catch (error) {
            console.log('error lors de la recuperation de event',error);
            throw error;
        }
    }

    
}