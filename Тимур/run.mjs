import path from "node:path";
import {fileURLToPath} from "node:url";
import {writeStudy} from "../experiments/convergence.mjs";

writeStudy(["cycle","grid"], path.dirname(fileURLToPath(import.meta.url)));
