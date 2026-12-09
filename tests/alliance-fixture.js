import assert from 'node:assert/strict';
import {atNine,memory} from './arc-fixture.js';
import {VENUES} from '../src/data/operations/alliance.js';
import {BUSINESSES} from '../src/data/operations/ecosystem.js';
const path=['alliance-investor','alliance-maintain',...VENUES.slice(0,6).flatMap((v,i)=>['alliance-visit-'+v.id,'alliance-offer-'+v.id,...(i===1||i===3||i===5?['alliance-maintain']:[])] )];
function atTwelve(store=memory()){const s=atNine(store);for(const id of ['arc-sponsor','arc-travel','arc-course','arc-course','arc-rest','arc-rest','arc-review'])assert.ok(s.arcAct(id));assert.ok(s.arcChoose('jockey','local'));assert.ok(s.arcChoose('tactic','late'));assert.ok(s.arcAct('arc-race'));assert.ok(s.enterMission10());for(const id of ['crisis-own','crisis-sponsor','crisis-staff','crisis-own','crisis-council','crisis-maintain','crisis-own','crisis-maintain','crisis-complete'])assert.ok(s.crisisAct(id),id);assert.ok(s.enterMission11());for(const id of ['eco-investor','eco-maintain',...BUSINESSES.map(x=>'eco-build-'+x.id),'eco-maintain','eco-wait','eco-complete'])assert.ok(s.ecosystemAct(id),id);assert.ok(s.enterMission12());return s;}

export {atTwelve,path};
