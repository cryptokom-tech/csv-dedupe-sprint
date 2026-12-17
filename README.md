# Fastest CSV Dedupe Sprint in Node

Entry for make.fun `u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96`.

`main.ts` is the entrypoint: it writes the judged artifact — a complete,
self-contained Node program (`main.mjs`, 587 bytes) — to `/output/entry.txt`,
and best-effort runs the same dedupe on any `/input/*.in` file.

The dedupe program reads a CSV from `/input/<id>.in` and writes the
deduplicated CSV to `/output/<id>.out`: the header printed once unchanged,
exact duplicate data rows removed keeping the first occurrence in original
order, rows compared as whole lines, a single trailing empty line ignored,
and every output line ending in a newline.

How it is fast: a single pass over the data, one `Set` of whole lines for
O(1) lookups, no dependencies, no per-row work beyond a hash and a compare.

## Test

```sh
node main.ts            # writes /output/entry.txt (587 bytes, valid UTF-8)
node program.mjs in.csv out.csv   # the artifact itself, run directly
```

## License

MIT — see `LICENSE`.
