import test from "node:test"
import assert from "node:assert/strict"

// function imports
import { sumBy, groupBy, countBy,uniqueBy, invoiceTotal, topNItems, averageBy,
        minBy, maxBy, partition, chunk, flatten, sortBy, pick, omit, findItem } from "../src/utils.ts"

import type { Item } from "../src/types.ts";
//===============================================
//sumBy
const dummy1=[
  { name: "Rice", price: 60, quantity:5},
  { name: "Milk", price: 30, quantity:7},
  { name: "Oil", price: 150, quantity:8}
];


test("Sum of a prices",()=>{
    assert.equal(sumBy(dummy1,"price"),240);
})


test("Sum of a quantities",()=>{
    assert.equal(sumBy(dummy1,"quantity"),20);
})


//===============================================
//groupBy
const dummy2 = [
  { name: "Apple", category: "Fruit" },
  { name: "Carrot", category: "Vegetable" },
  { name: "Banana", category: "Fruit" },
  { name: "Potato", category: "Vegetable" }
];
let op2={
  Fruit: [
    { name: "Apple", category: "Fruit" },
    { name: "Banana", category: "Fruit" }
  ],
  Vegetable: [
    { name: "Carrot", category: "Vegetable" },
    { name: "Potato", category: "Vegetable" }
  ]
}

test("Group by category",()=>{
    assert.deepEqual(groupBy(dummy2,(item)=>item.category),op2);
});



//===============================================
let op3={
  Fruit: 2,
  Vegetable: 2
};
test("Count by category",()=>{
    assert.deepEqual(countBy(dummy2,"category"),op3)
})


//===============================================
let dummy4=[
  { id: 1, name: "Rice" },
  { id: 2, name: "Milk" },
  { id: 1, name: "Rice Duplicate" },
  { id: 3, name: "Oil" },
  { id: 2, name: "Milk Duplicate" }
];
let op4=[{ id: 1, name: "Rice" }, { id: 2, name: "Milk" },{ id: 3, name: "Oil" }];

test("remove duplicates",()=>{
    assert.deepEqual(uniqueBy(dummy4,"id"),op4)
})


//===============================================
const dummy5 = [
  { name: "Rice", price: 6000, quantity: 2 },
  { name: "Milk", price: 3000, quantity: 3 },
  { name: "Oil", price: 15000, quantity: 1 }
];

test("total invoice: ",()=>{
  assert.equal(invoiceTotal(dummy5),36000);
})

//===============================================
let dummy6=[
  { name: "Rice", sales: 100 },
  { name: "Milk", sales: 250 },
  { name: "Oil", sales: 400 },
  { name: "Sugar", sales: 150 }
];

test("return top n items: ", ()=>{
  assert.deepEqual(topNItems(dummy6,2,"sales"),[{ name: "Oil", sales: 400 },{ name: "Milk", sales: 250 }])
})


//===============================================
let dummy7=[
  { name: "Rice", price: 60 },
  { name: "Milk", price: 30 },
  { name: "Oil", price: 150 }
];
test("average by key: ",()=>{
  assert.equal(averageBy(dummy7,"price"),80)
});



//===============================================
let dummy8=[
  { name: "Rice", price: 60 },
  { name: "Milk", price: 30 },
  { name: "Oil", price: 150 }
];
test("min of: ",()=>{
  assert.deepEqual(minBy(dummy8,"price"),{ name: "Milk", price: 30 })
})


//===============================================
let dummy9=[
  { name: "Rice", price: 60 },
  { name: "Milk", price: 30 },
  { name: "Oil", price: 150 }
];
test("max of: ",()=>{
  assert.deepEqual(maxBy(dummy9,"price"),{ name: "Oil", price: 150 })
})


//===============================================
let dummy10=[10, 15, 20, 25, 30, 35];
test("split arrays: ",()=>{
  assert.deepEqual(partition(dummy10, n=>n%2===0),[[10, 20, 30],[15, 25, 35]])
})



//===============================================
let dummy11=[1, 2, 3, 4, 5, 6, 7];
test("divide to chunks: ", ()=>{
  assert.deepEqual(chunk(dummy11,3),[ [1, 2, 3], [4, 5, 6], [7]])
})


//===============================================
let dummy12=[1, [2, 3], [4, [5, 6]], 7];
test("Flatten array: ",()=>{
  assert.deepEqual(flatten(dummy12),[1, 2, 3, 4, 5, 6, 7]);
})


//===============================================
let dummy13=[
  { name: "Rice", price: 60 },
  { name: "Milk", price: 30 },
  { name: "Oil", price: 150 }
];

test("Sort by key: ", ()=>{
  assert.deepEqual(sortBy(dummy13,"price"),[{ name: "Milk", price: 30},{ name: "Rice", price: 60 },{ name: "Oil", price: 150 }])
})


//===============================================
let dummy14={
  id: 101,
  name: "Rice",
  price: 60,
  quantity: 20,
  category: "Grocery"
};
test("Pick & create an object: ", ()=>{
  assert.deepEqual(pick(dummy14,["name","price"]),{ name: "Rice",  price: 60})
})


//===============================================
let dummy15={
  id: 101,
  name: "Rice",
  price: 60,
  quantity: 20,
  category: "Grocery"
};
test("omit & create an object: ", ()=>{
  assert.deepEqual(omit(dummy15,["id","category"]),{name:"Rice", price: 60,quantity: 20})
})

//---- additional ----
// Empty input tests
const emptyObj: Record<string, unknown> ={};
interface Product {
  name: string;
  category: string;
}
const emptyItems: Product[] = [];
test("handles empty arrays and objects across utilities", () => {
  assert.equal(sumBy([], "price"), 0);
  assert.deepEqual(groupBy(emptyItems, (item)=>item.category), {});
  assert.deepEqual(countBy([], "category"), {});
  assert.deepEqual(uniqueBy([], "id"), []);
  assert.equal(invoiceTotal([]), 0);
  assert.deepEqual(topNItems([], 3, "price"), []);
  assert.equal(averageBy([], "price"), 0);
  assert.equal(minBy([], "price"), undefined);
  assert.equal(maxBy([], "price"), undefined);
  assert.deepEqual(partition([], n => n > 0), [[], []]);
  assert.deepEqual(chunk([], 3), []);
  assert.deepEqual(flatten([]), []);
  assert.deepEqual(sortBy([], "price"), []);
  assert.deepEqual(pick(emptyObj, ["name"]), {});
  assert.deepEqual(omit(emptyObj, ["id"]), {});
});

//===============================================
// Duplicate values & tie-breaking tests
test("minBy, maxBy, and sortBy handle duplicate values consistently", () => {
  const tied = [
    { name: "Milk", price: 30 },
    { name: "Curd", price: 30 },
    { name: "Ghee", price: 150 },
    { name: "Oil", price: 150 }
  ];

  // Keeps the first matching item on ties
  assert.deepEqual(minBy(tied, "price"), { name: "Milk", price: 30 });
  assert.deepEqual(maxBy(tied, "price"), { name: "Ghee", price: 150 });
  assert.equal(sortBy(tied, "price").length, 4);
});

//===============================================
// Boundary & invalid input tests
test("topNItems handles n <= 0 and n larger than array length", () => {
  const items = [{ price: 30 }, { price: 90 }];
  assert.deepEqual(topNItems(items, 0, "price"), []);
  assert.deepEqual(topNItems(items, -2, "price"), []);
  assert.deepEqual(topNItems(items, 5, "price"), [{ price: 90 }, { price: 30 }]);
});

test("chunk handles size larger than array and invalid size <= 0", () => {
  assert.deepEqual(chunk([1, 2], 5), [[1, 2]]);
  assert.deepEqual(chunk([1, 2, 3], 0), []);
  assert.deepEqual(chunk([1, 2, 3], -1), []);
});

test("pick and omit handle non-existent keys and empty key lists", () => {
  const item:{name:string,price:number,discount?:number} = { name: "Rice", price: 60 };
  assert.deepEqual(pick(item, ["name", "discount"]), { name: "Rice" });
  assert.deepEqual(pick(item, []), {});
  assert.deepEqual(omit(item, ["discount"]), { name: "Rice", price: 60 });
  assert.deepEqual(omit(item, []), { name: "Rice", price: 60 });
});

test("sortBy and topNItems do not mutate the original array", () => {
  const original = [{ price: 90 }, { price: 30 }, { price: 60 }];
  sortBy(original, "price");
  topNItems(original, 2, "price");
  assert.deepEqual(original, [{ price: 90 }, { price: 30 }, { price: 60 }]);
});



//=====================================
// ts converted first test
const sampleItems:Item[]=[
  { id: 1, name: "Notebook", priceInPaise: 4500, stock: 12 },
  { id: 2, name: "Pen Box", priceInPaise: 12000, stock: 5 },
]
test("findItem works successfully",()=>{
  assert.deepEqual(findItem(sampleItems,1),{
    success: true,
    data: { id: 1, name: "Notebook", priceInPaise: 4500, stock: 12 },
  });

  assert.deepEqual(findItem(sampleItems,999), {
    success: false,
    error: "Item 999 not found",
  });
});