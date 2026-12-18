import { duskItemSheet } from "./module/duskItemSheet.js";

Hooks.once("init", function name(params) {
    console.log(To the darkness);
    
    Items.unregisterSheet  ("core", ItemSheet);
    Items.registerSheet("dusk", duskItemSheet {makeDefault: true )}
});