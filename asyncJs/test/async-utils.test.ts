import test from "node:test";
import assert from "node:assert/strict";
import { sleep, retry } from "../src/async-utils.js";
import { loadDashboardData, generateInvoice, handlePayment } from "../src/tasks.js";
import { validateItem, ValidationError } from "../src/errors.js";

test("sleep waits at least the requested duration", async ()=>{
    const start=Date.now();
    await sleep(100);
    const elapsed=Date.now()-start;
    assert.ok(elapsed>=90, `got ${elapsed}ms`);
})

test("retry succeeds if fn return before max attempts", async()=>{
    let calls=0;
    const flaky=async()=>{
        calls++;
        if(calls<3) throw new Error(`Fail ${calls}`);
        return "Success";
    };

    const result=await retry(flaky,3);
    assert.equal(result,"Success");
    assert.equal(calls,3);
});

test("retry throws last error after all attempts fail", async()=>{
    let calls=0;
    const alwaysFails=async()=>{
        calls++;
        throw new Error(`Attempt ${calls} failed`);
    };

    await assert.rejects(()=>retry(alwaysFails,3),{
        message: "Attempt 3 failed",
    });
    assert.equal(calls,3);
});

test("Promise.all preserves order", async()=>{
    const ok=await Promise.all([
        Promise.resolve("A"),
        Promise.resolve("B"),
        Promise.resolve("C"),
    ]);
    assert.deepEqual(ok, ["A","B","C"]);

    await assert.rejects(
        ()=>
            Promise.all([
                Promise.resolve("A"),
                Promise.reject(new Error("B broke")),
                Promise.resolve("C"),
            ]),
            {message: "B broke"}
    );
});

test("Promise.allSettled return partial success along with erros", async()=>{
    const summary=await loadDashboardData();
    assert.deepEqual(summary,{
        loaded:["Profile loaded","Invoice loaded"],
        errors: ["Stock unavailable"],
    });
});

test("validateitem accepts valid items & throws ValidationError on invalid input",()=>{
    assert.equal(validateItem({name:"Rice",qty:2,priceInPaise:5500}),true);

    assert.throws(
        ()=>validateItem({name:" ",qty:1,priceInPaise:1000}),
        (err)=>err instanceof ValidationError && err.name==="ValidationError"
    );
    assert.throws(
        () => validateItem({ name: "Milk", qty: 0, priceInPaise: 3000 }),
        ValidationError
    );
    assert.throws(
        () => validateItem({ name: "Oil", qty: 1, priceInPaise: 99.5 }),
        ValidationError
    );    
}
)

test ("generateInvoice completes full workflow on valid data", async ()=>{
    const res=await generateInvoice("Cust-101");
    assert.deepEqual(res,{
        ok:true,
        customer:"Anya Traders",
        itemCount: 2,
        totalPaise:37500,
    });
});

test("generateInvoce catches errors from any step in one central catch", async()=>{
    const missingCustomer=await generateInvoice("");
    assert.equal(missingCustomer.ok,false);
    assert.equal(missingCustomer.message,"Customer ID required");

    const badProduct = await generateInvoice("Cust-101",[{
        name:"Soap",
        qty:-1,
        priceInPaise:2500,
    }]);
    assert.deepEqual(badProduct,{
        ok:false,
        errorType:"ValidationError",
        message: "Quantity must be greater than 0",
    });
});

test("quick conversion test:",()=>{
    assert.equal(handlePayment({status: "SUCCESS", transactionId: "TXN_99"}),"Transaction: TXN_99");
    assert.equal(handlePayment({status:"FAILED", reason:"Insufficient funds"}),"Payment failed: Insufficient funds");
});