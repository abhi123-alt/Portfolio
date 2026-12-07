package com.portfolio.portfolio.lexer;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class LexerTest {

    @Test
    void tokenizesKeywordsOperatorsLiteralsAndDelimitersWithCoordinates() {
        String source = """
                int score = 95;
                // comment skipped
                if (score >= 90) { return "Pass"; }
                """;
        List<Token> tokens = new Lexer(source).tokenize();

        assertEquals(TokenType.KEYWORD, tokens.get(0).type());
        assertEquals("int", tokens.get(0).lexeme());
        assertEquals(1, tokens.get(0).line());
        assertEquals(1, tokens.get(0).column());

        assertTrue(tokens.stream().anyMatch(t -> t.type() == TokenType.OPERATOR && t.lexeme().equals(">=")));
        assertTrue(tokens.stream().anyMatch(t -> t.type() == TokenType.STRING_LITERAL && t.lexeme().equals("\"Pass\"")));
        assertEquals(TokenType.EOF, tokens.getLast().type());
    }

    @Test
    void throwsLexerExceptionOnUnterminatedStringAndUnexpectedCharacter() {
        LexerException stringEx = assertThrows(LexerException.class,
                () -> new Lexer("return \"unterminated").tokenize());
        assertTrue(stringEx.getMessage().contains("Unterminated string"));
        assertEquals(1, stringEx.getLine());

        LexerException charEx = assertThrows(LexerException.class,
                () -> new Lexer("int x = 5 @ 2;").tokenize());
        assertTrue(charEx.getMessage().contains("Unexpected character '@'"));
        assertEquals(1, charEx.getLine());
        assertEquals(11, charEx.getColumn());
    }
}
