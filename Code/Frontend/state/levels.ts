export const LAST_LEVEL=3;
export function nextLevel(level:number,missing:number){return missing===0 && level<LAST_LEVEL ? level+1 : level}
