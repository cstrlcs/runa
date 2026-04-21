import { activateFields } from "@/dom.ts";
import { injectStyles, injectToolbar } from "@/ui.ts";

(() => {
  injectStyles();
  injectToolbar();
  activateFields();
})();
