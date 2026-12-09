// 金額は万円。実際の競馬制度ではなく架空の経営モデル。
export const LIMIT=6;
export const RATES=[70,75,80,85,90,95];
export const DEFAULT_POLICY=Object.freeze({rate:75,admission:false,stream:false,fund:false,maintenance:true});
export const TARGET=Object.freeze({quarter:3,rate:85,support:80,benefits:2,streak:2,cash:3000,condition:60});
export const ACTIONS=[{id:'returns-close',name:'還元政策を実行・四半期決算'},{id:'returns-complete',name:'ファン還元制度を確立'}];
