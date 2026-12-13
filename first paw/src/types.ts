export interface Item{
    id: number;
    name: string;
    priceInPaise: number;
    stock: number;
}

export interface InvoiceLine{
    itemId: number;
    quantity: number;
    priceInPaise:number;
}

export interface Invoice{
    id: number;
    lines: InvoiceLine[];
    totalInPaise: number;
}

export type PaymentStatus="UNPAID" | "PARTIAL" | "PAID";

export type PaymentResult = 
    {
        status: "SUCCESS";
        transactionId: string;
    }|
    {
        status: "FAILED";
        reason: string;
    };

export type Result<T> =
    {
        success: true;
        data: T;
    }|
    {
        success:false;
        error: string;
    };