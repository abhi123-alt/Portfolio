package com.portfolio.portfolio.lexer;

/**
 * Immutable representation of a lexical token with source coordinates.
 */
public record Token(TokenType type, String lexeme, int line, int column) {
}
