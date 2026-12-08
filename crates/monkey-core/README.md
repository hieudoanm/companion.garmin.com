# monkey-core

Shared foundation for the Monkey C/Jungle toolchain: `Span`, `SourceMap`,
`Diagnostic`, and terminal/JSON/SARIF renderers. No lexer/parser/linter
deps — every other `monkey-*` crate builds on this.

## Purpose

Bottom of the Monkey C toolchain stack — provides shared types and
diagnostic rendering for all sibling `monkey-*` crates.

## Conventions

- Keep it dependency-light (path deps only); this crate is the bottom of
  the stack — nothing here may depend on sibling crates.
- Diagnostics carry `Span` + severity; renderers must stay byte-stable for
  identical input (SARIF/JSON consumed by editors and CI).

## Commands

```bash
cargo test -p monkey-core
cargo clippy -p monkey-core --all-targets -- -D warnings
cargo fmt -p monkey-core -- --check
```

## Validation

`cargo test -p monkey-core`; workspace clippy `-D warnings` + fmt clean.

See [`AGENTS.md`](AGENTS.md) for the full implementation contract.
