
const KEY='ddc_v1';
export function readStore(){try{return JSON.parse(localStorage.getItem(KEY))||{designs:[],presets:[],favorites:[],recent:[]}}catch{return {designs:[],presets:[],favorites:[],recent:[]}}}
export function writeStore(data){try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch(e){console.warn('Storage quota',e);return false}}
export function saveDesign(design){const s=readStore();const item={...design,id:design.id||crypto.randomUUID?.()||String(Date.now()),updatedAt:Date.now(),createdAt:design.createdAt||Date.now()};const i=s.designs.findIndex(x=>x.id===item.id);if(i>=0)s.designs[i]=item;else s.designs.unshift(item);return writeStore(s)?item:null}
export function deleteDesign(id){const s=readStore();s.designs=s.designs.filter(x=>x.id!==id);return writeStore(s)}
export function savePreset(preset){const s=readStore();const p={...preset,id:preset.id||crypto.randomUUID?.()||String(Date.now()),createdAt:Date.now()};s.presets=s.presets.filter(x=>x.id!==p.id);s.presets.unshift(p);writeStore(s);return p}
export function removePreset(id){const s=readStore();s.presets=s.presets.filter(x=>x.id!==id);writeStore(s)}
export function clearStore(){localStorage.removeItem(KEY)}
