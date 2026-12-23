# Calculator REST API
A local Java 17 / Spring Boot 3.5.0 calculator with one HTTP GET endpoint. Requires Java 17 and Maven; no database or cloud account.

Run:
```bash
mvn spring-boot:run
```
In another terminal:
```bash
curl 'http://localhost:8081/calculate?operation=add&a=8&b=2'
curl 'http://localhost:8081/calculate?operation=divide&a=7&b=2'
curl -o /dev/null -w '%{http_code}\n' 'http://localhost:8081/calculate?operation=divide&a=7&b=0'
```
Expected: 10.0, 3.5, and HTTP 400 respectively. Supported operations: add, subtract, multiply, divide. Missing arguments, nonnumeric or nonfinite numbers, unsupported operations, division by zero, and nonfinite results receive HTTP 400. Java double is floating-point arithmetic, not exact monetary arithmetic.

Run ten automated tests with `mvn test`. The browser simulator shows expected demonstrations; it doesn't run the Maven project.
