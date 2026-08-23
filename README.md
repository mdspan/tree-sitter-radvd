# tree-sitter-radvd

[![CI](https://github.com/mdspan/tree-sitter-radvd/actions/workflows/ci.yml/badge.svg)](https://github.com/mdspan/tree-sitter-radvd/actions/workflows/ci.yml)

A [tree-sitter](https://tree-sitter.github.io) grammar for
[`radvd.conf`](https://www.mankier.com/5/radvd.conf) files.

The directives and their value types are directly based on radvd's own
[`gram.y`][gram] and [`scanner.l`][scanner]. The token patterns for IPv6
addresses and strings are transcribed from `scanner.l` as they stand.

## Differences from upstream parser

This grammar accepts a superset of what radvd does. The differences are:

- **Preference values.** In radvd, `AdvDefaultPreference` and
  `AdvRoutePreference` accept `low`, `medium`, `high` or a negative number,
  but not a bare `0` or `1`: radvd's lexer matches an unsigned integer before
  it attempts a signed one, so `AdvDefaultPreference 1;` is a syntax error
  there. This grammar additionally accepts bare unsigned numbers, because
  marking them as errors in an editor reads like a bug in the grammar rather
  than a quirk of radvd.

- **IPv6 addresses.** radvd runs everything that looks like an address
  through `inet_pton(3)` and rejects it on failure. This grammar stops at
  the lexical shape, so something like `1:2:3:4:5:6:7:8:9::`, which isn't real IPv6,
  still parses as an `ipv6_address`.
  Reproducing it here would mean either an external scanner written in C or a
  complex regex.

- **Semantic checks.** radvd validates values after parsing (e.g.
  `AdvDNRPriority` must be a 16-bit number, and `AdvPreferredLifetime` must
  not exceed `AdvValidLifetime`).

## Development

Install the tree-sitter CLI and run

```sh
tree-sitter generate
tree-sitter test
```

## References

- [`radvd.conf(5)`](https://www.mankier.com/5/radvd.conf)
- [radvd](https://github.com/radvd-project/radvd)

[gram]: https://github.com/radvd-project/radvd/blob/master/gram.y
[scanner]: https://github.com/radvd-project/radvd/blob/master/scanner.l
