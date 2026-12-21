import { mountScene } from "../shared-scenes";
export const all=["ribbons","confetti","rosette","green-pulse","stars"]; export const supportedEffects=all;
export const season={start:{month:10,day:1},end:{month:10,day:3}};
export function mount(args){mountScene("nigeria-independence",{...args,effects:args.effects||all});}