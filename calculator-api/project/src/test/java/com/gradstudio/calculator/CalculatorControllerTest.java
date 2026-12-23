package com.gradstudio.calculator;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class CalculatorControllerTest {

    @Autowired
    private MockMvc mvc;

    @Test
    void addsNumbers() throws Exception {
        mvc.perform(get("/calculate").param("operation", "add")
                        .param("a", "8").param("b", "2"))
                .andExpect(status().isOk())
                .andExpect(content().string("10.0"));
    }

    @Test
    void subtractsNumbers() throws Exception {
        mvc.perform(get("/calculate").param("operation", "subtract")
                        .param("a", "8").param("b", "2"))
                .andExpect(status().isOk())
                .andExpect(content().string("6.0"));
    }

    @Test
    void multipliesNumbers() throws Exception {
        mvc.perform(get("/calculate").param("operation", "multiply")
                        .param("a", "8").param("b", "2"))
                .andExpect(status().isOk())
                .andExpect(content().string("16.0"));
    }

    @Test
    void dividesNumbers() throws Exception {
        mvc.perform(get("/calculate").param("operation", "divide")
                        .param("a", "7").param("b", "2"))
                .andExpect(status().isOk())
                .andExpect(content().string("3.5"));
    }

    @Test
    void rejectsZeroDivisor() throws Exception {
        mvc.perform(get("/calculate").param("operation", "divide")
                        .param("a", "7").param("b", "0"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void rejectsUnknownOperation() throws Exception {
        mvc.perform(get("/calculate").param("operation", "power")
                        .param("a", "8").param("b", "2"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void rejectsTextInput() throws Exception {
        mvc.perform(get("/calculate").param("operation", "add")
                        .param("a", "abc").param("b", "2"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void rejectsMissingNumber() throws Exception {
        mvc.perform(get("/calculate").param("operation", "add")
                        .param("a", "8"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void rejectsNonfiniteInput() throws Exception {
        mvc.perform(get("/calculate").param("operation", "add")
                        .param("a", "NaN").param("b", "2"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void rejectsOverflow() throws Exception {
        mvc.perform(get("/calculate").param("operation", "multiply")
                        .param("a", "1e308").param("b", "1e308"))
                .andExpect(status().isBadRequest());
    }
}
