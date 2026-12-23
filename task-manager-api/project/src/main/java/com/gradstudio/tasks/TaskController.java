package com.gradstudio.tasks;

import org.springframework.web.bind.annotation.RequestMapping;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/tasks")
public class TaskController {

    private final Map<Integer, Task> tasks = new LinkedHashMap<>();
    private int nextId = 1;

    @GetMapping
    public synchronized List<Task> list() {
        return List.copyOf(tasks.values());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public synchronized Task create(@RequestBody TaskRequest request) {
        if (request.title() == null || request.title().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Title is required");
        }
        Task task = new Task(nextId++, request.title().trim(), false);
        tasks.put(task.id(), task);
        return task;
    }

    @GetMapping("/{id}")
    public synchronized Task get(@PathVariable("id") int id) {
        Task task = tasks.get(id);
        if (task == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found");
        }
        return task;
    }

    @PatchMapping("/{id}/complete")
    public synchronized Task complete(@PathVariable("id") int id) {
        Task previous = get(id);
        Task updated = new Task(previous.id(), previous.title(), true);
        tasks.put(id, updated);
        return updated;
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public synchronized void delete(@PathVariable("id") int id) {
        get(id);
        tasks.remove(id);
    }
}
