import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { PaymentService } from '../../core/services/payment.service';
import { PaymentRequest, PaymentResponse } from '../../core/models/payment.model';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: `./payment.component.html`,
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {
  paymentForm!: FormGroup;
  selectedMethod: 'momo' | 'orange' = 'momo';
  loading = false;
  paymentResponse: PaymentResponse | null = null;

  constructor(
    private fb: FormBuilder,
    private paymentService: PaymentService
  ) {}

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.paymentForm = this.fb.group({
      service: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(100)]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9\s+]{9,}$/)]],
      name: ['', Validators.required],
      email: ['', Validators.email]
    });
  }

  selectMethod(method: 'momo' | 'orange') {
    this.selectedMethod = method;
  }

  getMethodName(): string {
    return this.selectedMethod === 'momo' ? 'MTN Mobile Money' : 'Orange Money';
  }

  onSubmit() {
    if (this.paymentForm.valid) {
      this.loading = true;
      this.paymentResponse = null;

      const paymentData: PaymentRequest = {
        ...this.paymentForm.value,
        method: this.selectedMethod
      };

      this.paymentService.initiatePayment(paymentData).subscribe({
        next: (response) => {
          this.loading = false;
          this.paymentResponse = response;
          
          if (response.success) {
            // Optionnel: Vérifier le statut du paiement après un délai
            setTimeout(() => {
              this.checkPaymentStatus(response.transactionId);
            }, 5000);
          }
        },
        error: (error) => {
          this.loading = false;
          this.paymentResponse = {
            success: false,
            transactionId: '',
            message: 'Une erreur est survenue lors du traitement du paiement'
          };
          console.error('Payment error:', error);
        }
      });
    } else {
      Object.keys(this.paymentForm.controls).forEach(key => {
        this.paymentForm.get(key)?.markAsTouched();
      });
    }
  }

  checkPaymentStatus(transactionId: string) {
    this.paymentService.checkPaymentStatus(transactionId).subscribe({
      next: (status) => {
        console.log('Payment status:', status);
        // Mettre à jour l'interface selon le statut
      },
      error: (error) => {
        console.error('Status check error:', error);
      }
    });
  }
}
