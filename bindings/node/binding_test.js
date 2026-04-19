const assert = require("node:assert");
const { test } = require("node:test");

const Parser = require("tree-sitter");

const parser = new Parser();
parser.setLanguage(require("."));

test("can load grammar", () => {
  assert.doesNotThrow(() => parser.setLanguage(require(".")));
});

test("parses an interface block", () => {
  const tree = parser.parse(`
    interface eth0 {
        AdvSendAdvert on;
        prefix 2001:db8::/64 {
            AdvValidLifetime infinity;
        };
    };
  `);

  assert.strictEqual(tree.rootNode.type, "source_file");
  assert.ok(!tree.rootNode.hasError);

  const iface = tree.rootNode.firstChild;
  assert.strictEqual(iface.type, "interface");
  assert.strictEqual(iface.childForFieldName("name").text, "eth0");
});

test("reports a bad value as an error", () => {
  const tree = parser.parse("interface eth0 { AdvSendAdvert maybe; };");
  assert.ok(tree.rootNode.hasError);
});
