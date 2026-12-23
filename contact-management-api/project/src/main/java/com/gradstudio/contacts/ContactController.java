package com.gradstudio.contacts;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/contacts")
public class ContactController {

    private final Map<String, Contact> contacts = new HashMap<>();

    @GetMapping
    public synchronized List<Contact> list() {
        return List.copyOf(contacts.values());
    }

    @GetMapping("/{phone}")
    public synchronized Contact get(@PathVariable("phone") String phone) {
        Contact contact = contacts.get(phone);
        if (contact == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Contact not found");
        }
        return contact;
    }

    private void validateName(String name) {
        if (name == null || name.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Name is required");
        }
    }

    private void validatePhone(String phone) {
        if (phone == null || !phone.matches("[0-9]{7,15}")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Use 7 to 15 digits");
        }
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public synchronized Contact create(@RequestBody Contact input) {
        validatePhone(input.phone());
        validateName(input.name());
        if (contacts.containsKey(input.phone())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Phone already exists");
        }
        Contact contact = new Contact(input.phone(), input.name().strip());
        contacts.put(contact.phone(), contact);
        return contact;
    }

    @PatchMapping("/{phone}")
    public synchronized Contact rename(@PathVariable("phone") String phone, @RequestParam("name") String name) {
        Contact existing = get(phone);
        validateName(name);
        Contact updated = new Contact(existing.phone(), name.strip());
        contacts.put(phone, updated);
        return updated;
    }

    @DeleteMapping("/{phone}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public synchronized void delete(@PathVariable("phone") String phone) {
        get(phone);
        contacts.remove(phone);
    }
}
