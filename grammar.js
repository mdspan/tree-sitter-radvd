/**
 * @file radvd.conf grammar for tree-sitter
 * @author mdspan <256296755+mdspan@users.noreply.github.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

const UNQUOTED_STRING = /[a-zA-Z0-9`~!@#$%^&*()_+=:\[\]<>,.?\\-]+/;
const QUOTED_STRING = /L?"(\\.|[^\\"])*"/;

function setting(keyword, value) {
  return seq(keyword, field("value", value));
}

module.exports = grammar({
  name: "radvd",

  extras: $ => [/\s/, $.comment],

  word: $ => $.string,

  rules: {
    source_file: $ => repeat($.interface),

    interface: $ => seq(
      "interface",
      field("name", $.string),
      "{",
      repeat($._interface_item),
      "}",
      ";",
    ),

    _interface_item: $ => $.interface_option,

    interface_option: $ => seq(choice(
      setting("MinRtrAdvInterval", $._interval),
      setting("MaxRtrAdvInterval", $._interval),
      setting("MinDelayBetweenRAs", $._interval),
      setting("AdvLinkMTU", $.number),
      setting("AdvRAMTU", $.number),
      setting("AdvReachableTime", $.number),
      setting("AdvRetransTimer", $.number),
      setting("AdvCurHopLimit", $.number),
      setting("AdvDefaultLifetime", $.number),
      setting("HomeAgentPreference", $.number),
      setting("HomeAgentLifetime", $.number),
      setting("AdvDefaultPreference", $._preference),
      setting("IgnoreIfMissing", $.boolean),
      setting("AdvSendAdvert", $.boolean),
      setting("AdvManagedFlag", $.boolean),
      setting("AdvOtherConfigFlag", $.boolean),
      setting("AdvSourceLLAddress", $.boolean),
      setting("AdvIntervalOpt", $.boolean),
      setting("AdvHomeAgentInfo", $.boolean),
      setting("AdvHomeAgentFlag", $.boolean),
      setting("AdvMobRtrSupportFlag", $.boolean),
      setting("RemoveAdvOnExit", $.boolean),
      setting("UnicastOnly", $.boolean),
      setting("UnrestrictedUnicast", $.boolean),
      setting("AdvRASolicitedUnicast", $.boolean),
      setting("AdvCaptivePortalAPI", $.string),
    ), ";"),

    _interval: $ => choice($.number, $.decimal),

    // radvd itself only lexes `low`, `medium`, `high` and negative numbers here;
    // a plain `1` is a syntax error there, which is too surprising to reproduce
    _preference: $ => choice($.signed_number, $.preference),

    string: _ => token(choice(UNQUOTED_STRING, QUOTED_STRING)),

    number: _ => /\d+/,

    signed_number: _ => /-?\d+/,

    decimal: _ => /\d+\.\d+/,

    boolean: _ => choice("on", "off"),

    preference: _ => choice("low", "medium", "high"),

    comment: _ => token(/#.*/),
  },
});
