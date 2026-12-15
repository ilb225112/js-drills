import { Item } from "./types.ts";

export class ValidationError extends Error{
    constructor(message:string){
        super(message);
        this.name="ValidationError"
    }
}

export function validateItem(item:Item):true{
    if(!item || typeof item.name!=="string" || item.name.trim()===""){
        throw new ValidationError("Product Name cannot be empty");
    }

    if(!Number.isInteger(item.qty) || item.qty<=0){
        throw new ValidationError("Quantity must be greater than 0");
    }

    if(!Number.isInteger(item.priceInPaise) || item.priceInPaise<0){
        throw new ValidationError("Price must be a valid non-negative integer in paise");
    }
    return true;
}
