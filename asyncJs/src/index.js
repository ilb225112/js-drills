import {sleep} from "./async-utils.js";
import { runParallel, runSequential } from "./tasks.js";

console.log("Sequential: ", await runSequential());
console.log("Parallel: ",await runParallel());


/*
console.log("start");
await sleep(1000);
console.log("End");
*/