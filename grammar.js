/**
 * @file radvd.conf grammar for tree-sitter
 * @author mdspan <256296755+mdspan@users.noreply.github.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "radvd",

  extras: $ => [/\s/, $.comment],

  rules: {
    source_file: $ => repeat($.comment),

    comment: _ => token(/#.*/),
  },
});
