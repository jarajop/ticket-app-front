import { Routes } from '@angular/router';
import { EventList } from './event/event-list/event-list';
import { MakePayment } from './payment/make-payment/make-payment';
import {Component, inject, input, resource} from '@angular/core';
import { PaymentService } from './payment/payment-service';
import { EventService } from './event/event_service';


export const routes: Routes = [
    {
        path:"",
        component: EventList
    },
    {
        path:"checkout/:id",
        component: MakePayment,
        resources: (ctx)=>{
            const eventService = inject(EventService);
            return{
                eventDetails: resource({
                    params: () => ctx.params()['id'],
                    loader: ({params: id})=> eventService.getOne(id),
                }),
            };
        },
    }
]
