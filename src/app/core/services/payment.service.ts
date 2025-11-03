import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { PaymentRequest, PaymentResponse } from '../models/payment.model';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  // Remplacez par l'URL de votre API de paiement centralisée
  private apiUrl = 'https://votre-api-paiement.com/api';


constructor(private http: HttpClient) { }



/**
   * Initie un paiement via l'API centralisée
   */
  initiatePayment(paymentData: PaymentRequest): Observable<PaymentResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer YOUR_API_KEY' // À configurer avec votre clé API
    });

    return this.http.post<PaymentResponse>(
      `${this.apiUrl}/payment/initiate`,
      paymentData,
      { headers }
    ).pipe(
      map(response => {
        return {
          ...response,
          success: true
        };
      }),
      catchError(error => {
        console.error('Erreur paiement:', error);
        return of({
          success: false,
          transactionId: '',
          message: 'Erreur lors du traitement du paiement'
        });
      })
    );
  }

  /**
   * Vérifie le statut d'un paiement
   */
  checkPaymentStatus(transactionId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/payment/status/${transactionId}`);
  }

  /**
   * Génère un QR Code pour le paiement
   */
  generateQRCode(paymentData: PaymentRequest): Observable<string> {
    return this.http.post<{qrCode: string}>(
      `${this.apiUrl}/payment/qr-code`,
      paymentData
    ).pipe(
      map(response => response.qrCode)
    );
  }
}
