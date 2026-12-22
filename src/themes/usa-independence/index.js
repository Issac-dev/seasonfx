import { mountScene } from "../shared-scenes";
export const all=["streamers","stars","sparkle","fireworks","stripes"]; export const supportedEffects=all;
export const season={start:{month:7,day:1},end:{month:7,day:7}};
export function mount(args){mountScene("usa-independence",{...args,effects:args.effects||all});}