export interface PaymentRequest {
    service: string;
    amount: number;
    phone: string;
    name: string;
    email?: string;
    method: 'momo' | 'orange';
}
export interface PaymentResponse {
    success: boolean;
    transactionId: string;
    qrCode?: string;
    message: string;
    paymentUrl?: string;
}
export interface Service {
    id:string;
    name:string;
    description:string;
    icon:string;
    price:number;
}
