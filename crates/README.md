# crates/ — companion.garmin.com Rust workspace

The Rust workspace behind the Monkey toolchain — parser, syntax tree, linter,
formatter, LSP, MCP and SDK behind every Monkey client.

Members of the root Cargo workspace. Clients (CLI, desktop, extensions, landing)
never reimplement shared logic — they consume these crates.

| Crate                                   | Kind              | Purpose                                                                        |
| --------------------------------------- | ----------------- | ------------------------------------------------------------------------------ |
| [`monkey-cli`](monkey-cli/)             | binary (`monkey`) | monkey — Monkey C toolchain CLI (format, lint, check)                          |
| [`monkey-core`](monkey-core/)           | library           | Shared source spans, positions, and diagnostics for the Monkey toolchain       |
| [`monkey-formatter`](monkey-formatter/) | library           | Monkey C and Jungle source formatter                                           |
| [`monkey-linter`](monkey-linter/)       | library           | Lint rules for Monkey C source                                                 |
| [`monkey-lsp`](monkey-lsp/)             | library           | Minimal Monkey C language server: lint diagnostics over LSP                    |
| [`monkey-mcp`](monkey-mcp/)             | library           | MCP (Model Context Protocol) server exposing Monkey toolchain tools over stdio |
| [`monkey-parser`](monkey-parser/)       | library           | Recursive-descent parser and AST for the Monkey C language                     |
| [`monkey-project`](monkey-project/)     | library           | Connect IQ project discovery: monkey.jungle and manifest.xml parsing           |
| [`monkey-sdk`](monkey-sdk/)             | library           | Garmin Connect IQ SDK and device discovery                                     |
| [`monkey-syntax`](monkey-syntax/)       | library           | Lexer and token model for the Monkey C language                                |

## Layering

```
monkey-cli    ──┐
monkey-linter ──┤
monkey-lsp    ──┤
monkey-mcp    ──┼─▶ monkey-core
monkey-parser ──┤
monkey-syntax ──┘  (plus transitive dependents)
```

`monkey-core` owns the shared logic; consumers stay thin shells over it.

## Commands

```bash
cargo test --workspace
cargo clippy --workspace --all-targets -- -D warnings
cargo fmt --all -- --check
cargo run -p monkey-cli     # run the CLI
```
