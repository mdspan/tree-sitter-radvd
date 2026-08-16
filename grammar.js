/**
 * @file radvd.conf grammar for tree-sitter
 * @author mdspan <256296755+mdspan@users.noreply.github.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

const HEX = "[0-9a-fA-F]{1,4}";

const IPV6 = "(?:" + [
  `${HEX}:(?:${HEX}:)*(?::${HEX})+`,
  `${HEX}(?::${HEX})*::`,
  `(?:${HEX}:){7}${HEX}`,
  "::",
].join("|") + ")";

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

    _interface_item: $ => choice(
      $.interface_option,
      $.clients,
      $.ra_src_address,
      $.auto_ignore_prefixes,
      $.nat64_prefix,
      $.prefix,
      $.route,
      $.rdnss,
      $.dnssl,
      $.dnr,
      $.lowpanco,
      $.abro,
    ),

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
      setting("AdvSNACRouterFlag", $.boolean),
      setting("RemoveAdvOnExit", $.boolean),
      setting("UnicastOnly", $.boolean),
      setting("UnrestrictedUnicast", $.boolean),
      setting("AdvRASolicitedUnicast", $.boolean),
      setting("AdvCaptivePortalAPI", $.string),
    ), ";"),

    clients: $ => seq(
      "clients",
      "{",
      repeat1(seq(
        field("address", choice($.ipv6_address, $.negated_ipv6_address)),
        ";",
      )),
      "}",
      ";",
    ),

    ra_src_address: $ => seq(
      "AdvRASrcAddress",
      "{",
      repeat1(seq(field("address", $.ipv6_address), ";")),
      "}",
      ";",
    ),

    auto_ignore_prefixes: $ => seq(
      "autoignoreprefixes",
      "{",
      repeat1(seq(field("prefix", $.ipv6_prefix), ";")),
      "}",
      ";",
    ),

    nat64_prefix: $ => seq(
      "nat64prefix",
      field("prefix", $.ipv6_prefix),
      optional(seq("{", repeat($.nat64_prefix_option), "}")),
      ";",
    ),

    nat64_prefix_option: $ => seq(
      setting("AdvValidLifetime", $.number),
      ";",
    ),

    prefix: $ => seq(
      "prefix",
      field("prefix", $.ipv6_prefix),
      optional(seq("{", repeat($.prefix_option), "}")),
      ";",
    ),

    prefix_option: $ => seq(choice(
      setting("AdvOnLink", $.boolean),
      setting("AdvAutonomous", $.boolean),
      setting("AdvRouterAddr", $.boolean),
      setting("AdvDHCPv6PDPreferred", $.boolean),
      setting("DeprecatePrefix", $.boolean),
      setting("DecrementLifetimes", $.boolean),
      setting("AdvValidLifetime", $._lifetime),
      setting("AdvPreferredLifetime", $._lifetime),
      setting("Base6Interface", $.string),
      setting("Base6to4Interface", $.string),
    ), ";"),

    route: $ => seq(
      "route",
      field("prefix", $.ipv6_prefix),
      "{",
      repeat($.route_option),
      "}",
      ";",
    ),

    route_option: $ => seq(choice(
      setting("AdvRoutePreference", $._preference),
      setting("AdvRouteLifetime", $._lifetime),
      setting("RemoveRoute", $.boolean),
    ), ";"),

    rdnss: $ => seq(
      "RDNSS",
      repeat1(field("server", $.ipv6_address)),
      "{",
      repeat($.rdnss_option),
      "}",
      ";",
    ),

    rdnss_option: $ => seq(choice(
      setting("AdvRDNSSPreference", $.number),
      setting("AdvRDNSSOpen", $.boolean),
      setting("AdvRDNSSLifetime", $._lifetime),
      setting("FlushRDNSS", $.boolean),
    ), ";"),

    dnssl: $ => seq(
      "DNSSL",
      repeat1(field("suffix", $.string)),
      "{",
      repeat($.dnssl_option),
      "}",
      ";",
    ),

    dnssl_option: $ => seq(choice(
      setting("AdvDNSSLLifetime", $._lifetime),
      setting("FlushDNSSL", $.boolean),
    ), ";"),

    dnr: $ => seq(
      "DNR",
      field("name", $.string),
      "{",
      repeat($.dnr_option),
      "}",
      ";",
    ),

    dnr_option: $ => seq(choice(
      setting("AdvDNRPriority", $.number),
      setting("AdvDNRLifetime", $._lifetime),
      setting("AdvDNRAddr", $.ipv6_address),
      setting("AdvDNRSvcPort", $.number),
      setting("AdvDNRSvcAlpn", $.string),
      setting("AdvDNRSvcDohpath", $.string),
      setting("FlushDNR", $.boolean),
    ), ";"),

    lowpanco: $ => seq(
      "lowpanco",
      "{",
      repeat($.lowpanco_option),
      "}",
      ";",
    ),

    lowpanco_option: $ => seq(choice(
      setting("AdvContextLength", $.number),
      setting("AdvContextID", $.number),
      setting("AdvLifeTime", $.number),
      setting("AdvContextCompressionFlag", $.boolean),
    ), ";"),

    abro: $ => seq(
      "abro",
      field("address", choice($.ipv6_prefix, $.ipv6_address)),
      "{",
      repeat($.abro_option),
      "}",
      ";",
    ),

    abro_option: $ => seq(choice(
      setting("AdvVersionLow", $.number),
      setting("AdvVersionHigh", $.number),
      setting("AdvValidLifetime", $.number),
    ), ";"),

    _interval: $ => choice($.number, $.decimal),

    _lifetime: $ => choice($.number, $.infinity),

    // radvd itself only lexes `low`, `medium`, `high` and negative numbers here;
    // a plain `1` is a syntax error there, which is too surprising to reproduce
    _preference: $ => choice($.signed_number, $.preference),

    ipv6_address: _ => new RegExp(IPV6),

    negated_ipv6_address: _ => token(seq("!", new RegExp(IPV6))),

    ipv6_prefix: $ => seq(
      field("address", $.ipv6_address),
      "/",
      field("length", $.number),
    ),

    string: _ => token(choice(UNQUOTED_STRING, QUOTED_STRING)),

    number: _ => /\d+/,

    signed_number: _ => /-?\d+/,

    decimal: _ => /\d+\.\d+/,

    boolean: _ => choice("on", "off"),

    preference: _ => choice("low", "medium", "high"),

    infinity: _ => "infinity",

    comment: _ => token(/#.*/),
  },
});
