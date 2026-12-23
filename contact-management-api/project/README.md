# Contact Management REST API

Beginner Java 17 / Spring Boot 3.5.0 address book. The controller stores immutable Contact records in a HashMap keyed by phone string. It rejects duplicate keys instead of overwriting existing contacts. Data is temporary; restarting the server clears the collection. This exercise accepts 7–15 ASCII digits as a simplified format, not as proof that a phone number exists or belongs to someone.

## Run locally

Install Java 17, Maven, Bash (Git Bash on Windows) and curl. Use the directory containing pom.xml:

```bash
mvn spring-boot:run
```

Keep this terminal open. Use a second terminal to follow these commands in order on a fresh server. All numbers and names are sample data.

```bash
curl -sS -w '\nHTTP %{http_code}\n' 'http://localhost:8083/contacts'
curl -sS -w '\nHTTP %{http_code}\n' -X POST -H 'Content-Type: application/json' -d '{"phone":"2025550101","name":"Ada"}' 'http://localhost:8083/contacts'
curl -sS -o /dev/null -w 'HTTP %{http_code}\n' -X POST -H 'Content-Type: application/json' -d '{"phone":"2025550101","name":"Grace"}' 'http://localhost:8083/contacts'
curl -sS -w '\nHTTP %{http_code}\n' 'http://localhost:8083/contacts/2025550101'
curl -sS -w '\nHTTP %{http_code}\n' 'http://localhost:8083/contacts'
curl -sS -w '\nHTTP %{http_code}\n' -X PATCH 'http://localhost:8083/contacts/2025550101?name=Ada%20Lovelace'
curl -sS -o /dev/null -w 'HTTP %{http_code}\n' -X POST -H 'Content-Type: application/json' -d '{"phone":"abc","name":"Test"}' 'http://localhost:8083/contacts'
curl -sS -o /dev/null -w 'HTTP %{http_code}\n' -X DELETE 'http://localhost:8083/contacts/2025550101'
curl -sS -o /dev/null -w 'HTTP %{http_code}\n' 'http://localhost:8083/contacts/2025550101'
```

| Method | Route | Result |
|---|---|---|
| GET | /contacts | 200, array (HashMap order unspecified) |
| POST | /contacts | 201, stored contact; 409 if the phone already exists |
| GET | /contacts/{phone} | 200, contact; 404 if absent |
| PATCH | /contacts/{phone}?name=NewName | 200, renamed contact; phone key stays unchanged |
| DELETE | /contacts/{phone} | 204, no body; 404 if absent |

Creation rejects missing or malformed phone strings and missing or blank names with 400; rename rejects missing or blank names. A missing contact returns 404 for the lookup, rename and delete routes. No database, account, credentials, or cloud service is needed. This learning API has no authentication and is intended for local practice, not deployment of personal contact information.

## Verify

Run `mvn test` for twelve isolated MockMvc tests. The repository's verification workflow also runs real HTTP checks against the packaged Java server. Browser terminal demonstrations show expected outputs, not live execution.
