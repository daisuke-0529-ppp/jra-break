import { mission01After } from './mission01-after.js?v=0.0.15';
import { prologue } from './prologue.js?v=0.0.15';
const scenarios = new Map([[prologue.id, prologue], [mission01After.id, mission01After]]);
export const getScenario = id => scenarios.get(id);
