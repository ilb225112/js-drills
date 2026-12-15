export function sleep(ms:number): Promise<void>{
    if(!Number.isFinite(ms) || ms<0)
        return Promise.reject(new RangeError("It must be a non-negative number"));
    return new Promise((resolve)=>  setTimeout(resolve,ms))
}


export async function retry<T>(fn: ()=>Promise<T>,times:number):Promise<T>{
    if(!Number.isInteger(times) || times<1)
        throw new RangeError("times must be integer greater than or equal to 1");
    
    let lastError:unknown;
    for(let attempt=1;attempt<=times;attempt++){
        try{
            return await fn();
        }catch(error){
            lastError=error;
        }
    }
    throw lastError;
}