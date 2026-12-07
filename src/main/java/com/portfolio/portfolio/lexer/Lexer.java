package com.portfolio.portfolio.lexer;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;

/**
 * Character-by-character Lexical Analyzer built from scratch in Java
 * with one-character lookahead and exact line/column tracking.
 */
public class Lexer {
    private static final Set<String> KEYWORDS = Set.of("int", "if", "else", "while", "return");
    private static final Set<Character> DELIMITERS = Set.of('(', ')', '{', '}', ';', ',');

    private final String source;
    private final List<Token> tokens = new ArrayList<>();
    private int index = 0;
    private int line = 1;
    private int column = 1;

    public Lexer(String source) {
        this.source = source == null ? "" : source;
    }

    public List<Token> tokenize() {
        while (!isAtEnd()) {
            char c = peek();

            if (Character.isWhitespace(c)) {
                advance();
                continue;
            }

            if (c == '/' && peekNext() == '/') {
                skipSingleLineComment();
                continue;
            }

            if (c == '/' && peekNext() == '*') {
                skipMultiLineComment();
                continue;
            }

            int tokenLine = line;
            int tokenCol = column;

            if (c == '"') {
                tokens.add(readStringLiteral(tokenLine, tokenCol));
                continue;
            }

            if (Character.isDigit(c)) {
                tokens.add(readIntLiteral(tokenLine, tokenCol));
                continue;
            }

            if (Character.isLetter(c) || c == '_') {
                tokens.add(readIdentifierOrKeyword(tokenLine, tokenCol));
                continue;
            }

            if (DELIMITERS.contains(c)) {
                advance();
                tokens.add(new Token(TokenType.DELIMITER, String.valueOf(c), tokenLine, tokenCol));
                continue;
            }

            if (isOperatorStart(c)) {
                tokens.add(readOperator(tokenLine, tokenCol));
                continue;
            }

            throw new LexerException("Unexpected character '" + c + "'", tokenLine, tokenCol);
        }

        tokens.add(new Token(TokenType.EOF, "<EOF>", line, column));
        return tokens;
    }

    private boolean isOperatorStart(char c) {
        return c == '+' || c == '-' || c == '*' || c == '/'
                || c == '=' || c == '!' || c == '<' || c == '>';
    }

    private Token readOperator(int tokenLine, int tokenCol) {
        char first = advance();
        if ((first == '=' || first == '!' || first == '<' || first == '>') && peek() == '=') {
            char second = advance();
            return new Token(TokenType.OPERATOR, "" + first + second, tokenLine, tokenCol);
        }
        if (first == '!') {
            throw new LexerException("Unexpected character '!' (expected '!=')", tokenLine, tokenCol);
        }
        return new Token(TokenType.OPERATOR, String.valueOf(first), tokenLine, tokenCol);
    }

    private Token readIdentifierOrKeyword(int tokenLine, int tokenCol) {
        int start = index;
        while (!isAtEnd() && (Character.isLetterOrDigit(peek()) || peek() == '_')) {
            advance();
        }
        String lexeme = source.substring(start, index);
        TokenType type = KEYWORDS.contains(lexeme) ? TokenType.KEYWORD : TokenType.IDENTIFIER;
        return new Token(type, lexeme, tokenLine, tokenCol);
    }

    private Token readIntLiteral(int tokenLine, int tokenCol) {
        int start = index;
        while (!isAtEnd() && Character.isDigit(peek())) {
            advance();
        }
        return new Token(TokenType.INT_LITERAL, source.substring(start, index), tokenLine, tokenCol);
    }

    private Token readStringLiteral(int tokenLine, int tokenCol) {
        StringBuilder sb = new StringBuilder();
        sb.append(advance()); // opening quote
        while (!isAtEnd() && peek() != '"') {
            if (peek() == '\n') {
                throw new LexerException("Unterminated string literal", tokenLine, tokenCol);
            }
            if (peek() == '\\' && peekNext() != '\0') {
                sb.append(advance());
            }
            sb.append(advance());
        }
        if (isAtEnd()) {
            throw new LexerException("Unterminated string literal", tokenLine, tokenCol);
        }
        sb.append(advance()); // closing quote
        return new Token(TokenType.STRING_LITERAL, sb.toString(), tokenLine, tokenCol);
    }

    private void skipSingleLineComment() {
        while (!isAtEnd() && peek() != '\n') {
            advance();
        }
    }

    private void skipMultiLineComment() {
        int startLine = line;
        int startCol = column;
        advance(); // '/'
        advance(); // '*'
        while (!isAtEnd()) {
            if (peek() == '*' && peekNext() == '/') {
                advance();
                advance();
                return;
            }
            advance();
        }
        throw new LexerException("Unterminated multi-line comment", startLine, startCol);
    }

    private boolean isAtEnd() {
        return index >= source.length();
    }

    private char peek() {
        return isAtEnd() ? '\0' : source.charAt(index);
    }

    private char peekNext() {
        return (index + 1 >= source.length()) ? '\0' : source.charAt(index + 1);
    }

    private char advance() {
        char current = source.charAt(index++);
        if (current == '\n') {
            line++;
            column = 1;
        } else {
            column++;
        }
        return current;
    }
}
