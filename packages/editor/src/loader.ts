let promise: Promise<unknown> | null = null;
globalThis.loadCMS = () => (promise ??= import(new URL("cms.js", import.meta.url).href));
