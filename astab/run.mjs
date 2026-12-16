import path from "node:path";
import {fileURLToPath} from "node:url";
import {writeStudy} from "../experiments/convergence.mjs";

writeStudy(["complete","star"], path.dirname(fileURLToPath(import.meta.url)));
