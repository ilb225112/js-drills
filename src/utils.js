export function sumBy(items,property){
    return items.reduce((total,item)=>total+item[property],0)
}

export function groupBy(items,property){
    let groupList={};
    for(const item of items){
        const key=item[property];
        if(!groupList[key]) groupList[key]=[];
        groupList[key].push(item);
    }
    return groupList;
}

export function countBy(items,property){
    let count={};
    for(const item of items){
        const key=item[property];
        if(!count[key]) count[key]=0;
        count[key]+=1;
    }
    return count;
}

export function uniqueBy(items,property){
    const seen=new Set();
    const result=[];
    for(const item of items){
        const key=item[property];
        if(!seen.has(key)) {
            seen.add(key);
            result.push(item);
        }
    }
    return result;
}

export function invoiceTotal(items){
    return items.reduce((total,item)=> total+item.quantity*item.price,0);
}

export function topNItems(items, n, key){
    if(n<=0) return [];
    return [...items].sort((a,b)=>b[key]-a[key]).slice(0,n);
}

export function averageBy(items, key){
    if(items.length===0) return 0;
    return sumBy(items,key)/items.length;
}

export function minBy(items, key){
    if(items.length===0) return undefined;
    let obj=items[0];
    for (let index = 1; index < items.length; index++) {
        if(obj[key]>items[index][key]) obj=items[index];
    }
    return obj;
}


export function maxBy(items, key){
    if(items.length===0) return undefined;
    let obj=items[0];
    for (let index = 1; index < items.length; index++) {
        if(obj[key]<items[index][key]) obj=items[index];
    }
    return obj;
}

export function partition(items, predicate){
    const pass=[];
    const fail=[];

    for(const item of items){
        if(predicate(item)) pass.push(item);
        else fail.push(item);
    }
    return [pass,fail];
}

export function chunk(items, size){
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
export function flatten(items){
    const result=[];
    for(const item of items){
        if(Array.isArray(item)){
            result.push(...flatten(item));
        }else{
            result.push(item);
        }
    }
    return result;
}

export function sortBy(items, key){
    return [...items].sort((a,b)=>a[key]-b[key]);
}

export function pick(object, keys){
    let obj={};
    for(const key of keys) 
        if(Object.hasOwn(object,key))
            obj[key]=object[key];
    return obj;
}

export function omit(object, keys){
    let obj={};
    for(const [key,value] of Object.entries(object)){
        if(keys.includes(key)) continue;
        obj[key]=value;
    }
    return obj;
}