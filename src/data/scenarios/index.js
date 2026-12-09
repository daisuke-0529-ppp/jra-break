import { prologue } from './prologue.js';
const scenarios = new Map([[prologue.id, prologue]]);
export const getScenario = id => scenarios.get(id);
