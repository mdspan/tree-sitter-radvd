import XCTest
import SwiftTreeSitter
import TreeSitterRadvd

final class TreeSitterRadvdTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_radvd())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Radvd grammar")
    }
}
