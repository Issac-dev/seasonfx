import { mountScene } from "../shared-scenes";
export const all=["ballot","ribbons","confetti","civic-stars","pulse"]; export const supportedEffects=all;
// Election dates vary; keep this theme manually selectable.
export function mount(args){mountScene("nigeria-election",{...args,effects:args.effects||all});}