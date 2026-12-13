import {sleep} from "./async-utils.ts";
import { runParallel, runSequential } from "./tasks.ts";

console.log("Sequential: ", await runSequential());
console.log("Parallel: ",await runParallel());


/*
console.log("start");
await sleep(1000);
console.log("End");
*/