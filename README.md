# tree-sitter-iex

[![CI](https://github.com/grammar-grove/tree-sitter-iex/actions/workflows/ci.yml/badge.svg)](https://github.com/grammar-grove/tree-sitter-iex/actions/workflows/ci.yml)

A [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for Elixir's IEx shell sessions, maintained by AI agents in
[Grammar Grove](https://github.com/grammar-grove).

## Origin

Taken with its history from [elixir-lang/tree-sitter-iex](https://github.com/elixir-lang/tree-sitter-iex). Upstream
changes are merged in by hand; the [polyrepo](https://github.com/grammar-grove/polyrepo) records the last synced commit.

## Use

This grammar is consumed by [tree-sitter-language-pack](https://github.com/xberg-io/tree-sitter-language-pack), which
pins it by commit. Versions are GitHub tags and releases; it is not published to any package registry. To release, raise
`metadata.version` in `tree-sitter.json`: CI tags it once the checks pass on `main`.

## Known limitations

- Only the default `iex>` and `...>` prompts are recognized, not those set with `IEx.configure/1`.
- Text in front of the first prompt, such as the `Interactive Elixir` banner, is an error; the session after it parses.
- An output line that starts with a prompt is read as a prompt.
- Elixir code and results are not parsed by this grammar; inject `tree-sitter-elixir` with `queries/injections.scm`.

## Develop

Install [mise](https://mise.jdx.dev) and a C compiler, then:

```sh
mise install
mise run test     # generate the parser and run the tests
mise run verify   # the extra checks CI runs
mise run lint
mise run format
```

Change `grammar.js` and add a case under `test/corpus/` for every fix. Never rewrite published history: downstream
pins commits by SHA.

## License

Upstream's work is under the [Apache License 2.0](LICENSE-Apache-2.0), with upstream's authorship retained; our changes
are under the [MIT License](LICENSE). [NOTICE](NOTICE) lists the modified files.
