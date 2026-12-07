package com.portfolio.portfolio.lexer;

/**
 * Exception thrown when the lexer encounters invalid syntax such as
 * unterminated string literals, unterminated block comments, or unexpected characters.
 */
public class LexerException extends RuntimeException {
    private final int line;
    private final int column;

    public LexerException(String message, int line, int column) {
        super(message + " (line " + line + ", col " + column + ")");
        this.line = line;
        this.column = column;
    }

    public int getLine() {
        return line;
    }

    public int getColumn() {
        return column;
    }
}
