package com.gradstudio.contacts;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.http.MediaType;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

class ContactControllerTest {
    private MockMvc mvc;

    @BeforeEach
    void setUp() {
        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();
    }

    private void addContact() throws Exception {
        mvc.perform(post("/contacts").contentType(MediaType.APPLICATION_JSON)
                .content("{\"phone\":\"2025550101\",\"name\":\"Ada\"}"))
                .andExpect(status().isCreated());
    }

    @Test
    void emptyList() throws Exception {
        mvc.perform(get("/contacts"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(0));
    }

    @Test
    void createsContact() throws Exception {
        mvc.perform(post("/contacts").contentType(MediaType.APPLICATION_JSON)
                .content("{\"phone\":\"2025550101\",\"name\":\"Ada\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.phone").value("2025550101"))
                .andExpect(jsonPath("$.name").value("Ada"));
    }

    @Test
    void readsContact() throws Exception {
        addContact();
        mvc.perform(get("/contacts/2025550101"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Ada"));
    }

    @Test
    void listsContact() throws Exception {
        addContact();
        mvc.perform(get("/contacts"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].phone").value("2025550101"));
    }

    @Test
    void rejectsDuplicate() throws Exception {
        addContact();
        mvc.perform(post("/contacts").contentType(MediaType.APPLICATION_JSON)
                .content("{\"phone\":\"2025550101\",\"name\":\"Grace\"}"))
                .andExpect(status().isConflict());
        mvc.perform(get("/contacts/2025550101"))
                .andExpect(jsonPath("$.name").value("Ada"));
    }

    @Test
    void rejectsBadPhone() throws Exception {
        mvc.perform(post("/contacts").contentType(MediaType.APPLICATION_JSON)
                .content("{\"phone\":\"abc\",\"name\":\"Ada\"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void rejectsBlankName() throws Exception {
        mvc.perform(post("/contacts").contentType(MediaType.APPLICATION_JSON)
                .content("{\"phone\":\"2025550101\",\"name\":\"   \"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void rejectsMissingName() throws Exception {
        mvc.perform(post("/contacts").contentType(MediaType.APPLICATION_JSON)
                .content("{\"phone\":\"2025550101\"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void renamesContact() throws Exception {
        addContact();
        mvc.perform(patch("/contacts/2025550101").param("name", "Ada Lovelace"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.phone").value("2025550101"))
                .andExpect(jsonPath("$.name").value("Ada Lovelace"));
    }

    @Test
    void rejectsMissingLookup() throws Exception {
        mvc.perform(get("/contacts/2025550101"))
                .andExpect(status().isNotFound());
    }

    @Test
    void deletesContact() throws Exception {
        addContact();
        mvc.perform(delete("/contacts/2025550101"))
                .andExpect(status().isNoContent());
        mvc.perform(get("/contacts/2025550101"))
                .andExpect(status().isNotFound());
    }

    @Test
    void rejectsMissingDelete() throws Exception {
        mvc.perform(delete("/contacts/2025550101"))
                .andExpect(status().isNotFound());
    }
}
