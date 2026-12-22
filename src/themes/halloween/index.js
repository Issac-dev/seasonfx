import { mountScene } from "../shared-scenes";
export const all=["moon","bats","embers","web","mist"]; export const supportedEffects=all;
export const season={start:{month:10,day:1},end:{month:10,day:31}};
export function mount(args){mountScene("halloween",{...args,effects:args.effects||all});}