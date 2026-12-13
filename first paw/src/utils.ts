import type {Item, Result} from "./types.ts"

export function findItem(items: Item[],id:number):Result<Item>{
    const item=items.find((entry)=>entry.id===id);

    if(!item){
        return{
            success: false,
            error: `Item ${id} not found`,
        };
    }

    return{
        success:true,
        data: item,
    }
}

export function sumBy<K extends PropertyKey>(
    items: Record<K, number>[],
    property: K
): number{
    return items.reduce((total,item)=>total+item[property],0)
}

export function groupBy<T, K extends PropertyKey>(
    items: T[], getKey: (item: T)=>K
): Record<K,T[]>{
    const result={} as Record<K,T[]>;
    for(const item of items){
        const key=getKey(item);
        if(!result[key]) result[key]=[];
        result[key].push(item);
    }
    return result;
}

export function countBy<T,K extends keyof T>(
    items:T[],
    property:K
): Record<PropertyKey, number>{
    const count:Record<PropertyKey,number>={};
    for(const item of items){
        const key=item[property] as PropertyKey;
        if(!count[key]) count[key]=0;
        count[key]+=1;
    }
    return count;
}

export function uniqueBy<T, K extends keyof T>(
    items:T[],
    property:K
):T[]{
    const seen=new Set<T[K]>();
    const result:T[]=[];
    for(const item of items){
        const key=item[property];
        if(!seen.has(key)) {
            seen.add(key);
            result.push(item);
        }
    }
    return result;
}

export function invoiceTotal(
    items:Array<{quantity:number;price:number}>
): number{
    return items.reduce((total,item)=> total+item.quantity*item.price,0);
}

export function topNItems<T, K extends keyof T> (
    items:T[],
    n:number,
    key: K
):T[]{
    if(n<=0) return [];
    return [...items].sort((a,b)=>Number(b[key])-Number(a[key])).slice(0,n);
}

export function averageBy<T extends Record<K,number>,K extends keyof T>(
    items:T[], 
    key:K
):number{
    if(items.length===0) return 0;
    return sumBy(items,key)/items.length;
}

export function minBy<T ,K extends keyof T>(
    items:T[], 
    key:K
):T|undefined{
    if(items.length===0) return undefined;
    let obj=items[0];
    for (let index = 1; index < items.length; index++) {
        if(obj[key]>items[index][key]) obj=items[index];
    }
    return obj;
}


export function maxBy<T ,K extends keyof T>(
    items:T[], 
    key:K
):T|undefined{
    if(items.length===0) return undefined;
    let obj=items[0];
    for (let index = 1; index < items.length; index++) {
        if(obj[key]<items[index][key]) obj=items[index];
    }
    return obj;
}

export function partition<T>(
    items:T[], 
    predicate: (item:T) => boolean
):[T[],T[]]{
    const pass=[];
    const fail=[];

    for(const item of items){
        if(predicate(item)) pass.push(item);
        else fail.push(item);
    }
    return [pass,fail];
}

export function chunk<T>(
    items:T[], 
    size:number
):T[][]{
    if(size<=0) return [];
    const chunks=[];
    const n=items.length;
    let idx=0;

    while(idx< n){
        chunks.push(items.slice(idx,idx+size));
        idx+=size;
    }
    return chunks;
}

//or in one line items.flat(Infinity);
export function flatten<T>(items:unknown[]):T[]{
    const result:T[]=[];
    for(const item of items){
        if(Array.isArray(item)){
            result.push(...flatten<T>(item));
        }else{
            result.push(item as T);
        }
    }
    return result;
}

export function sortBy<T,K extends keyof T>(
    items: T[], 
    key: K
): T[]{
    return [...items].sort((a,b)=>Number(a[key])-Number(b[key]));
}

export function pick<T extends object, K extends keyof T>(
    object:T, 
    keys:K[]
):Pick<T,K>{
    let obj={} as Pick<T,K>;
    for(const key of keys) 
        if(Object.hasOwn(object,key))
            obj[key]=object[key];
    return obj;
}

export function omit<T extends object, K extends keyof T>(
    object:T, 
    keys:K[]
):Omit<T,K>{
    let obj={} as Omit<T,K>;
    for(const [key,value] of Object.entries(object)){
        if(keys.includes(key as K)) continue;
        (obj as Record<string,unknown>)[key]=value;
    }
    return obj;
}