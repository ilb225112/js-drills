export interface Item{
    name: string;
    qty: number;
    priceInPaise: number;
}

export interface Customer{
    id:string;
    name:string;
}

export type InvoiceOutcome =
    {ok:true; customer:string; itemCount:number; totalPaise:number} |
    {ok:false; errorType:string;message:string};

export type PaymentStatus="UNPAID" | "PARTIAL" | "PAID";

export type PaymentResult = 
    | {
        status: "SUCCESS";
        transactionId: string;
    }
    | {
        status: "FAILED";
        reason: string;
    };

    