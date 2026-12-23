package com.gradstudio.tasks;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.http.MediaType;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;

class TaskControllerTest {
    private MockMvc mvc;

    @BeforeEach
    void setUp() {
        mvc = MockMvcBuilders.standaloneSetup(new TaskController()).build();
    }

    private void createTask() throws Exception {
        mvc.perform(post("/tasks").contentType(MediaType.APPLICATION_JSON)
                .content("{\"title\":\"Learn Spring\"}"))
                .andExpect(status().isCreated());
    }

    @Test
    void emptyList() throws Exception {
        mvc.perform(get("/tasks"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(0));
    }

    @Test
    void createsTask() throws Exception {
        mvc.perform(post("/tasks").contentType(MediaType.APPLICATION_JSON)
                .content("{\"title\":\"Learn Spring\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.completed").value(false));
    }

    @Test
    void readsStoredTask() throws Exception {
        createTask();
        mvc.perform(get("/tasks/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Learn Spring"));
    }

    @Test
    void listsCreatedTask() throws Exception {
        createTask();
        mvc.perform(get("/tasks"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("Learn Spring"));
    }

    @Test
    void completesTask() throws Exception {
        createTask();
        mvc.perform(patch("/tasks/1/complete"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.completed").value(true));
    }

    @Test
    void deletesTask() throws Exception {
        createTask();
        mvc.perform(delete("/tasks/1")).andExpect(status().isNoContent());
        mvc.perform(get("/tasks/1")).andExpect(status().isNotFound());
    }

    @Test
    void rejectsUnknownLookup() throws Exception {
        mvc.perform(get("/tasks/99"))
                .andExpect(status().isNotFound());
    }

    @Test
    void rejectsUnknownCompletion() throws Exception {
        mvc.perform(patch("/tasks/99/complete"))
                .andExpect(status().isNotFound());
    }

    @Test
    void rejectsUnknownDeletion() throws Exception {
        mvc.perform(delete("/tasks/99"))
                .andExpect(status().isNotFound());
    }

    @Test
    void rejectsBlankTitle() throws Exception {
        mvc.perform(post("/tasks").contentType(MediaType.APPLICATION_JSON)
                .content("{\"title\":\"   \"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void rejectsMissingTitle() throws Exception {
        mvc.perform(post("/tasks").contentType(MediaType.APPLICATION_JSON)
                .content("{}"))
                .andExpect(status().isBadRequest());
    }
}
