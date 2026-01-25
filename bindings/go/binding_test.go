package tree_sitter_radvd_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_radvd "github.com/mdspan/tree-sitter-radvd/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_radvd.Language())
	if language == nil {
		t.Errorf("Error loading Radvd grammar")
	}
}
