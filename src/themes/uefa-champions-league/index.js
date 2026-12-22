import { mountScene } from "../shared-scenes";
export const all=["orbit","stars","sparkle","comet","halo"]; export const supportedEffects=all;
export const season={start:{month:9,day:1},end:{month:6,day:30}};
export function mount(args){mountScene("uefa-champions-league",{...args,effects:args.effects||all});}