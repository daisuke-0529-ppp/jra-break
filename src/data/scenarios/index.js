import {mission03Intro} from './mission03-intro.js?v=0.0.29';
import { mission01After } from './mission01-after.js?v=0.0.29';
import { prologue } from './prologue.js?v=0.0.29';
const scenarios = new Map([[prologue.id, prologue], [mission01After.id, mission01After], [mission03Intro.id, mission03Intro]]);
export const getScenario = id => scenarios.get(id);
