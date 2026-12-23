# Hello REST API
Java 17+, Maven 3.6.3+ and Spring Boot 3.5.0 (pinned for reproducibility, not a claim of latest).
No credentials or cloud services. From this directory:
```sh
mvn spring-boot:run
```
Keep it running. From a separate terminal:
```sh
curl -sS -w '\nHTTP %{http_code}\n' http://localhost:8080/hello
curl -sS -w '\nHTTP %{http_code}\n' 'http://localhost:8080/hello?name=Sam'
```
Expected body/status: Hello, World! / 200 and Hello, Sam! / 200.
Stop with Ctrl+C. Run `mvn test` to verify both cases using MockMvc (no server process or API account required).
The browser replay shows the source and expected demonstrations; it does not run JVM code.
Do not expose this beginner sample as a public service without learning deployment/security.
