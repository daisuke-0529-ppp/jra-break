import { mission01After } from './mission01-after.js';
import { prologue } from './prologue.js';
const scenarios = new Map([[prologue.id, prologue], [mission01After.id, mission01After]]);
export const getScenario = id => scenarios.get(id);
