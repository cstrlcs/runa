import type { Adapter } from "../index.ts";
import { readFile, writeFile } from "node:fs/promises";

import { mergeJson } from "./utils.ts";

export function localAdapter(path: string): Adapter {
  return {
    async save(data) {
      let current: Record<string, unknown> = {};

      try {
        current = JSON.parse(await readFile(path, "utf8"));
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
          throw error;
        }
      }

      await writeFile(path, mergeJson(current, data));
    },
  };
}
