import { mountScene } from "../shared-scenes";
export const all=["cross","eggs","petals","ribbons","spring-sparkle"]; export const supportedEffects=all;
// Easter is movable; select this theme manually for the Easter period.
export function mount(args){mountScene("easter",{...args,effects:args.effects||all});}