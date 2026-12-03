
import { Component, OnInit, inject, signal, computed, input, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

// PrimeNG Imports
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { MessageModule } from 'primeng/message';
import { SkeletonModule } from 'primeng/skeleton';
import { PaymentMethod, PaymentCurrency, PaymentDto, ReservationMethod, MerchantCashInResponse } from '../payment-models';
import { ArrowLeft } from '@primeicons/angular/arrow-left';
import { Minus } from '@primeicons/angular/minus';
import { Plus } from '@primeicons/angular/plus';
import { EventInterface } from '../../event/event-list/event-model';
import { PaymentService } from '../payment-service';
import { DialogModule } from 'primeng/dialog';


interface CountryOption {
  name: string;
  code: string;
  dialCode: string;
  flag: string;
}

@Component({
  imports: [CommonModule,
    DialogModule,
    ReactiveFormsModule,
    RouterLink,
    InputTextModule,
    ButtonModule,
    SelectModule,
    MessageModule,
    ArrowLeft,
    Minus,
    Plus,
    SkeletonModule],
  selector: 'app-make-payment',
  styleUrl: './make-payment.css',
  templateUrl: './make-payment.html',
})

export class MakePayment implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  // State Signals
  idEvent = signal<string>('');
  loading = signal<boolean>(false);
  submitting = signal<boolean>(false);
  errorMessage = signal<string | null>(null);
  ticketQuantity = signal<number>(1);
  eventDetails=input.required<EventInterface>();

  // Expose Enums to Template
  PaymentMethod = PaymentMethod;
  PaymentCurrency = PaymentCurrency;


  private readonly paymentService = inject(PaymentService);
  private readonly destroyRef = inject(DestroyRef);

  qrData = signal<MerchantCashInResponse | null>(null);
  qrVisible = signal(false);
  secondsLeft = signal(0);
  private timer?: ReturnType<typeof setInterval>;
  // Country phone code options
  countries: CountryOption[] = [
    { name: 'Sénégal', code: 'SN', dialCode: '+221', flag: '🇸🇳' }
  ];

  // Price Calculations
  subtotal = computed(() => this.eventDetails().min_price * this.ticketQuantity());
  serviceFee = computed(() => 0); // Can be adjusted if you charge fees
  totalAmount = computed(() => this.subtotal() + this.serviceFee());

  // Form Setup
  checkoutForm: FormGroup = this.fb.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    email:["",Validators.required],
    country: [this.countries[0], [Validators.required]],
    phone: ['', [Validators.required, Validators.pattern('^[0-9]{8,10}$')]],
    paymentMethod: [PaymentMethod.WAVE, [Validators.required]]
  });

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.idEvent.set(id);
        console.log('Checkout for Event ID:', this.idEvent());
      }
    });
  }

  fetchEventDetails(eventId: string): void {
    // Replace with real HTTP fetch logic:
    // this.eventService.getById(eventId).subscribe(...)
  }

  updateQuantity(delta: number): void {
    const nextQty = this.ticketQuantity() + delta;
    if (nextQty >= 1 && nextQty <= 10) {
      this.ticketQuantity.set(nextQty);
    }
  }

  selectPaymentMethod(method: PaymentMethod): void {
    this.checkoutForm.patchValue({ paymentMethod: method });
  }

  onSubmit(): void {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set(null);

    const formValue = this.checkoutForm.value;
    const selectedCountry = formValue.country as CountryOption;

   const payload: PaymentDto = {
     firstName: formValue.firstName,
     lastName: formValue.lastName,
     email:formValue.email,
     amount: 100, //this.totalAmount()
     numberOfTicket: this.ticketQuantity(),
     countryCode: selectedCountry.dialCode,
     phone: formValue.phone,
     currency: PaymentCurrency.XOF,
     methodPayment: formValue.paymentMethod,
     reservationMethod: ReservationMethod.MOBILE_MONEY,// Default fallback,
     eventId: this.eventDetails().id
     
   };

  console.log('Submitting Payment Payload:', payload);

  this.paymentService.makePayment(payload).subscribe({
    next: (res) => {
      this.submitting.set(false);

      if (this.isMobileDevice()) {
        // Opens the Orange Money / Max it app
        window.location.href = res.deepLinks?.OM ?? res.deepLink;
      } else {
        this.qrData.set(res);
        this.startCountdown(res.validity);
        this.qrVisible.set(true);
      }
    },
    error: (err) => {
      this.submitting.set(false);
      this.errorMessage.set(err?.error?.message ?? 'Payment initiation failed. Please try again.');
    },
  });
}


readonly qrSrc = computed(() =>
  this.qrData() ? `data:image/png;base64,${this.qrData()!.qrCode}` : ''
);
readonly countdown = computed(() => {
  const s = this.secondsLeft();
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
});

private isMobileDevice(): boolean {
  const uaMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  const touchOnly = window.matchMedia('(pointer: coarse)').matches
                    && !window.matchMedia('(hover: hover)').matches;
  return uaMobile || touchOnly;
}

private startCountdown(seconds: number) {
  clearInterval(this.timer);
  this.secondsLeft.set(seconds);
  this.timer = setInterval(() => {
    const next = this.secondsLeft() - 1;
    this.secondsLeft.set(Math.max(next, 0));
    if (next <= 0) clearInterval(this.timer);
  }, 1000);
}

closeQr() {
  this.qrVisible.set(false);
  clearInterval(this.timer);
}

constructor() {
  this.destroyRef.onDestroy(() => clearInterval(this.timer));
}
}
