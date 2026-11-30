import type { Adapter } from "./base";
import { stateA } from "./stateA";
import { stateB } from "./stateB";
import { stateC } from "./stateC";

export const ADAPTERS: Record<string, Adapter> = { A: stateA, B: stateB, C: stateC };
export type { Adapter };
