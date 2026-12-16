import path from "node:path";
import {fileURLToPath} from "node:url";
import {writeStudy} from "../experiments/convergence.mjs";

writeStudy(["barbell","weak_bridge"], path.dirname(fileURLToPath(import.meta.url)));
