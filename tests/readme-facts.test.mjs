import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

// README 曾停在舊快照的 1,849 筆，資料檔早已是 2,288 筆。
test("README 寫的執法設備筆數與離線快照一致", async () => {
  const { points } = JSON.parse(await read("mobile/assets/enforcement.json"));
  const expected = points.length.toLocaleString("en-US");

  for (const [path, mentions] of [["README.md", 2], ["mobile/README.md", 1]]) {
    const counts = [...(await read(path)).matchAll(/(\d{1,3}(?:,\d{3})+) 筆/g)].map((match) => match[1]);
    assert.equal(counts.length, mentions, `${path} 應該有 ${mentions} 處寫出筆數，找到 ${counts.length} 處`);
    for (const count of counts) assert.equal(count, expected, `${path} 寫 ${count} 筆，快照檔是 ${expected} 筆`);
  }
});
