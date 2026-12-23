# Task Manager REST API
A Java 17 / Spring Boot 3.5.0 backend using an in-memory map of task records. Requires Java 17 and Maven; no database or cloud services. For learning, the controller owns the collection; data disappears when the server stops. Run in the directory containing pom.xml.

```bash
mvn spring-boot:run
```

Open a second terminal and run these commands in order against a fresh server:

```bash
curl http://localhost:8082/tasks
curl -X POST -H 'Content-Type: application/json' -d '{"title":"Learn Spring"}' http://localhost:8082/tasks
curl http://localhost:8082/tasks
curl http://localhost:8082/tasks/1
curl -X PATCH http://localhost:8082/tasks/1/complete
curl -i -X DELETE http://localhost:8082/tasks/1
curl -i http://localhost:8082/tasks/1
```

| Method | Route | Success |
|---|---|---|
| GET | /tasks | 200 with JSON array |
| POST | /tasks | 201 with new task JSON |
| GET | /tasks/{id} | 200 with task JSON |
| PATCH | /tasks/{id}/complete | 200 with completed task JSON |
| DELETE | /tasks/{id} | 204 (empty response) |

Invalid or missing titles receive 400; unknown task IDs receive 404. Re-run against a fresh server or substitute the actual ID assigned to your task. The tutorial intentionally implements only completion as the partial update, not arbitrary edits or persistent storage.

Run `mvn test` for eleven automated MockMvc tests. The CI workflow also verifies actual HTTP requests against the running JVM. Browser replay displays expected demonstrations.
