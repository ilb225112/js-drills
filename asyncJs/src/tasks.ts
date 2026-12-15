import { Invoice } from "../../first paw/src/types.ts";
import { sleep } from "./async-utils.ts";
import { validateItem } from "./errors.ts";
import type { PaymentResult,Customer,InvoiceOutcome, Item } from "./types.ts";

export function handlePayment(result:PaymentResult):string{
    if(result.status === "SUCCESS"){
        return `Transaction: ${result.transactionId}`;
    }
    return `Payment failed: ${result.reason}`;
}

export async function task(name:string,duration:number):Promise<string>{
    console.log(`${name},started`);
    await sleep(duration);
    console.log(`${name}, finsihed`);
    return name;
}

export async function runSequential(){
    const start=Date.now();
    const a = await task("A",1000);
    const b = await task("B",1000);
    const c = await task("C",1000);
    return {results: [a,b,c], elapsed: Date.now()-start};
}

export async function runParallel(){
    const start=Date.now();
    const results=await Promise.all([
        task("A",1000),
        task("B",1000),
        task("C",1000),
    ]);
    return {results,elapsed:Date.now()-start};
}

export async function loadDashboardData(){
    const outcomes= await Promise.allSettled([
        Promise.resolve("Profile loaded"),
        Promise.reject(new Error("Stock unavailable")),
        Promise.resolve("Invoice loaded"),
    ]);

    const loaded=outcomes
                        .filter((o)=>o.status==="fulfilled")
                        .map((o)=>o.value);

    const errors=outcomes
                        .filter((o)=>o.status==="rejected")
                        .map((o)=>o.reason.message);

    return {loaded,errors};
}

async function getCustomer(customerId:string):Promise<Customer>{
    await sleep(50);
    if(!customerId) throw new Error("Customer ID required");
    return {id:customerId, name:"Anya Traders"};
}

async function getProducts(customerId:string):Promise<Item[]>{
    await sleep(50);
    return[
        {name:"Notebook",qty:3,priceInPaise:4500},
        {name:"Pen Box",qty:2,priceInPaise:12000},
    ];
}

async function validateInvoice(items:Item[]) :Promise<Item[]>{
    await sleep(20);
    for(const item of items){
        validateItem(item);
    }
    return items;
}

async function calculateTotalPaise(items:Item[]){
    await sleep(20);
    return items.reduce((sum,item)=>sum+item.qty*item.priceInPaise,0);
}

export async function generateInvoice(customerId:string,overrideProducts:Item[] |null=null):Promise<InvoiceOutcome>{
    try{
        const customer=await getCustomer(customerId);
        const products=overrideProducts ?? (await getProducts(customer.id));
        const validItems=await validateInvoice(products);
        const totalPaise=await calculateTotalPaise(validItems);

        return{
            ok:true,
            customer: customer.name,
            itemCount:validItems.length,
            totalPaise,
        };
    }catch(error){
        const err=error instanceof Error? error: new Error(String(error));
        return{
            ok:false,
            errorType: err.name,
            message: err.message,
        };
    }
}
