globalThis.MINI_PROJECT = {
  "title": "Hello REST API",
  "projectId": "hello-rest-api",
  "stack": [
    "Java 17",
    "Spring Boot",
    "Maven",
    "JUnit"
  ],
  "files": [
    "pom.xml",
    "src/main/java/com/gradstudio/hello/HelloApplication.java",
    "src/main/java/com/gradstudio/hello/HelloController.java",
    "src/main/resources/application.properties",
    "src/test/java/com/gradstudio/hello/HelloControllerTest.java"
  ],
  "steps": [
    {
      "id": 1,
      "title": "Create the Maven project",
      "phase": "Project foundation",
      "path": "pom.xml",
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>hello-rest-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n</project>\n",
      "highlight": [
        [
          1,
          19
        ]
      ],
      "goal": "Understand the project's build configuration.",
      "mentor": [
        "Imagine we have an empty folder named hello-rest-api. Java needs more than a .java file to build a web application: we need to know which libraries to download, which Java version to target, and how to assemble the result. Maven is the build tool that manages those jobs. The pom.xml file is its project recipe; POM stands for Project Object Model. It is configuration, not executable Java.",
        "XML uses paired opening and closing tags. The parent section points to Spring Boot's starter parent. Version 3.5.0 is deliberately pinned so that everyone sees the same project setup; it is not a claim that this is the newest version. The parent provides matching dependency versions and useful build defaults. relativePath is empty so Maven resolves that parent from its configured artifact repository rather than a neighboring local POM.",
        "The groupId is our organization's package-style label, artifactId is this application's name, and the SNAPSHOT version marks an evolving development build. java.version tells the build to target Java 17. We have not started a server or added a web dependency yet. These are project instructions only."
      ],
      "check": "Point to artifactId and explain how it differs from an application URL.",
      "links": [],
      "command": null,
      "output": null
    },
    {
      "id": 2,
      "title": "Add the web starter",
      "phase": "Project foundation",
      "path": "pom.xml",
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>hello-rest-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n    <dependencies>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-web</artifactId>\n        </dependency>\n    </dependencies>\n</project>\n",
      "highlight": [
        [
          20,
          25
        ]
      ],
      "goal": "Bring in the pieces needed to serve HTTP.",
      "mentor": [
        "We now insert a dependencies section inside project, after the properties. A dependency is reusable code that somebody else has written and published. Without dependencies we would have to implement many low-level server and HTTP features ourselves. Spring Boot combines compatible libraries through starters, which are dependency bundles for common use cases.",
        "spring-boot-starter-web supplies Spring MVC and, by default, an embedded servlet web server (Tomcat). Embedded means the server can run as part of our Java application rather than requiring a separate Tomcat installation. Maven follows the dependency's own dependencies as well; these are called transitive dependencies. Notice that no version is specified for the starter. The Spring Boot parent in Step 1 manages that version consistently.",
        "An HTTP request is a message from a client to a server, usually containing a method and a path. For example GET /hello asks the server for information at that address. Adding the starter makes handling this possible, but it does not create the address by itself. That comes later when we write a controller. The first real Maven build may need internet access to download these libraries; the browser replay itself needs no Maven installation."
      ],
      "check": "Why do we use the web starter instead of writing an HTTP server from scratch?",
      "links": [
        1
      ],
      "command": null,
      "output": null
    },
    {
      "id": 3,
      "title": "Add test support and build plugin",
      "phase": "Project foundation",
      "path": "pom.xml",
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>hello-rest-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n    <dependencies>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-web</artifactId>\n        </dependency>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-test</artifactId>\n            <scope>test</scope>\n        </dependency>\n    </dependencies>\n\n    <build>\n        <plugins>\n            <plugin>\n                <groupId>org.springframework.boot</groupId>\n                <artifactId>spring-boot-maven-plugin</artifactId>\n            </plugin>\n        </plugins>\n    </build>\n</project>\n",
      "highlight": [
        [
          26,
          30
        ],
        [
          33,
          40
        ]
      ],
      "goal": "Prepare repeatable builds and future automated checks.",
      "mentor": [
        "Two new pieces finish the initial POM. First, spring-boot-starter-test brings in common testing tools, including JUnit and Spring's test support. A test is a small program that checks whether our application behaves as expected. We won't write those tests until the endpoint works, but we declare the dependency now so Maven can resolve it with the rest of the project.",
        "scope test is important: Maven makes these libraries available for compiling and running tests, rather than treating them as normal production dependencies. The web starter has no explicit scope, so it is available to the main application. This separation keeps testing tools out of the normal runtime classpath.",
        "The build section adds spring-boot-maven-plugin. Dependencies provide classes we can import; a Maven plugin performs build tasks. This plugin supports spring-boot:run and packages the application into an executable JAR when Maven packages it. We can later launch that JAR with java -jar. The POM is now complete, but there is still no Java entry point. We have assembled a set of tools; the next step is telling Java where our program begins."
      ],
      "check": "Identify the difference between a dependency and a build plugin.",
      "links": [
        2
      ],
      "command": null,
      "output": null
    },
    {
      "id": 4,
      "title": "Declare the Spring Boot application",
      "phase": "Application startup",
      "path": "src/main/java/com/gradstudio/hello/HelloApplication.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\n\n@SpringBootApplication\npublic class HelloApplication {\n\n}\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Create the Java class that represents the application.",
      "mentor": [
        "Now we move into src/main/java, the standard Maven directory for application Java code. The folders com/gradstudio/hello match the package declaration. A package is a namespace: it organizes classes and helps Java distinguish classes that might otherwise have the same name. The source file name matches the public class name HelloApplication.",
        "An import lets us refer to a class from another package by its short name. SpringBootApplication is a Spring Boot annotation. An annotation begins with @ and adds metadata that a framework can inspect. Here it marks our primary configuration class and enables Spring Boot's auto-configuration and component scanning. Auto-configuration chooses relevant defaults based on available dependencies; scanning searches the package of this class and its subpackages for Spring components.",
        "The braces after public class form the class body. It is empty for the moment. A class is a definition that can contain fields and methods; public permits access from outside its package. We are not manually instantiating a server or a controller here. We have simply declared the main application configuration. There is no main method yet, so this intermediate snapshot is not a launchable program."
      ],
      "check": "Why should our controller be in this package or a subpackage?",
      "links": [
        2
      ],
      "command": null,
      "output": null
    },
    {
      "id": 5,
      "title": "Write the main method",
      "phase": "Application startup",
      "path": "src/main/java/com/gradstudio/hello/HelloApplication.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.springframework.boot.SpringApplication;\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\n\n@SpringBootApplication\npublic class HelloApplication {\n\n    public static void main(String[] args) {\n        SpringApplication.run(HelloApplication.class, args);\n    }\n}\n",
      "highlight": [
        [
          3,
          3
        ],
        [
          8,
          10
        ]
      ],
      "goal": "Understand how Java starts Spring Boot.",
      "mentor": [
        "Every ordinary Java application needs an entry point. public static void main(String[] args) is the standard method Java looks for when starting this class. public allows the launcher to access it; static means the method belongs to the class rather than needing an object instance; void means it does not return a result. String[] args is an array of command-line arguments supplied by the launcher.",
        "Inside main, SpringApplication.run(HelloApplication.class, args) hands control to Spring Boot. HelloApplication.class is a class literal identifying our configuration class, not a new object. The args array passes along startup options. Spring Boot creates an application context, an environment that manages application components, reads configuration, and starts the embedded server when the web dependencies are present.",
        "Notice how much work this single statement coordinates. Our code does not implement thread handling or network sockets; Spring Boot provides that infrastructure. At this point running the app would start a web server, but we have not registered /hello yet. A server being alive does not mean every URL is supported. In later steps we'll connect a Java method to a specific HTTP request."
      ],
      "check": "Which line is responsible for handing startup to Spring Boot?",
      "links": [
        4,
        2
      ],
      "command": null,
      "output": null
    },
    {
      "id": 6,
      "title": "Create the REST controller",
      "phase": "First endpoint",
      "path": "src/main/java/com/gradstudio/hello/HelloController.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class HelloController {\n}\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Create a component that will handle incoming web requests.",
      "mentor": [
        "We add HelloController.java next to HelloApplication.java. It uses the same package com.gradstudio.hello, which means the component scanning configured by @SpringBootApplication can discover it. This relationship is why placing files in the right package matters: a class outside the scanning scope might not become a managed component automatically.",
        "The annotation @RestController tells Spring MVC that this class is a controller whose methods return response data. A REST controller is a web entry point. It receives incoming requests and hands back information or a result; for this tiny project we need no service layer, repository, database, or separate frontend. In larger applications controllers often delegate business logic, but adding unnecessary layers here would obscure the basic idea.",
        "Spring creates and manages an instance of the controller as a bean, rather than requiring us to call new HelloController() in main. The class is currently empty, so it is recognized as a controller but has no request mapping. Creating the class alone will not make GET /hello work. We will add its first method next. Think of the class as the place where we register handlers for relevant web paths."
      ],
      "check": "What would happen if we wrote a normal Java class without the controller annotation?",
      "links": [
        5
      ],
      "command": null,
      "output": null
    },
    {
      "id": 7,
      "title": "Map GET /hello",
      "phase": "First endpoint",
      "path": "src/main/java/com/gradstudio/hello/HelloController.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class HelloController {\n\n    @GetMapping(\"/hello\")\n    public String hello() {\n        return \"Hello, World!\";\n    }\n}\n",
      "highlight": [
        [
          3,
          3
        ],
        [
          9,
          12
        ]
      ],
      "goal": "Connect an HTTP path to a Java method.",
      "mentor": [
        "We introduce @GetMapping(\"/hello\") directly above the hello method and import GetMapping. This annotation connects an HTTP GET request at the /hello path to this method. GET is normally used to retrieve information. We don't have an HTML page or frontend button; entering the URL in a browser or sending a GET request is sufficient.",
        "public String hello() declares a publicly accessible method named hello that receives no arguments and returns a String. The method name is a Java identifier; the URL path comes from the annotation, so Java method names and URL paths need not match. return \"Hello, World!\" ends this method invocation with a fixed greeting. The quotes delimit a Java string literal and are not part of the text returned.",
        "Because the class has @RestController, Spring writes the returned String as the response body rather than interpreting it as a template name. A message converter handles that conversion. A normal successful request gets HTTP status 200. The method does not run when the class is merely loaded: it runs when Spring dispatches an incoming matching request. We now have our first working endpoint in source, although we haven't run the final application yet."
      ],
      "check": "If we rename the Java method to greet but leave @GetMapping unchanged, what URL should still work?",
      "links": [
        6
      ],
      "command": null,
      "output": null
    },
    {
      "id": 8,
      "title": "Accept a name from the URL",
      "phase": "First endpoint",
      "path": "src/main/java/com/gradstudio/hello/HelloController.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class HelloController {\n\n    @GetMapping(\"/hello\")\n    public String hello(\n            @RequestParam(name = \"name\", defaultValue = \"World\") String name) {\n        return \"Hello, \" + name + \"!\";\n    }\n}\n",
      "highlight": [
        [
          4,
          4
        ],
        [
          10,
          13
        ]
      ],
      "goal": "Make one endpoint respond to different input.",
      "mentor": [
        "Instead of creating a separate endpoint for every possible name, we update the existing hello method. The new annotation @RequestParam tells Spring to bind an HTTP query parameter to a Java method parameter. The Java parameter name is a String; name = \"name\" explicitly names the HTTP parameter. With defaultValue = \"World\", requests with no name (or an empty value) can still produce a useful greeting. We add the RequestParam import so Java recognizes the annotation.",
        "A URL like /hello?name=Sam has a path /hello and a query string name=Sam. The question mark separates the path from query data. Spring still selects the exact same GET mapping, then binds Sam to the argument before invoking the method. The default greeting is unchanged for requests without a name. We have modified the existing method rather than creating an overlapping mapping.",
        "The expression \"Hello, \" + name + \"!\" uses Java string concatenation. The plus operators join text together from left to right. For name Sam, the expression becomes Hello, Sam! and that is the response body. No database stores names and no external API is called. Every input is processed independently. Client values should be treated as untrusted in real applications; this beginner endpoint returns plain text and does not use the value to execute commands or construct HTML."
      ],
      "check": "Predict the response for GET /hello?name=Alex before testing it.",
      "links": [
        7
      ],
      "command": null,
      "output": null
    },
    {
      "id": 9,
      "title": "Configure the application",
      "phase": "Configuration",
      "path": "src/main/resources/application.properties",
      "snapshot": "spring.application.name=hello-rest-api\nserver.port=8080\n",
      "highlight": [
        [
          1,
          2
        ]
      ],
      "goal": "Separate settings from Java source.",
      "mentor": [
        "This file lives under src/main/resources. Maven treats this directory as application resources rather than Java code. Spring Boot automatically reads application.properties from the application classpath during startup. A properties file uses key=value lines, so these are settings rather than Java variables, methods or annotation declarations.",
        "spring.application.name gives our application a recognizable name that can be used in logging and operational contexts. It does not change the HTTP path, the Java package, or Maven artifactId. server.port=8080 tells the embedded server to listen on TCP port 8080. A port is a numbered endpoint that lets a machine distinguish network services. localhost refers to the local computer running the application.",
        "When a request goes to http://localhost:8080/hello, the browser uses HTTP to contact the server on that port and asks for the /hello path. If another program already uses 8080, startup can fail; we may change the property or use a different port at launch, then adjust client URLs accordingly. In a real deployed system, environment-specific configuration can override these settings. No secret keys or credentials belong in this sample file. We are ready to launch our app."
      ],
      "check": "Which file would you edit if you wanted the server to use port 8081?",
      "links": [
        5,
        8
      ],
      "command": null,
      "output": null
    },
    {
      "id": 10,
      "title": "Start the local server",
      "phase": "Run and observe",
      "path": "src/main/java/com/gradstudio/hello/HelloApplication.java",
      "snapshot": null,
      "highlight": [
        [
          8,
          10
        ]
      ],
      "goal": "Run the completed application using Maven.",
      "mentor": [
        "We are moving from writing code to executing it. A real terminal is a text interface that lets us run commands; in this replay, the terminal shows the command and a labeled expected result, not a live JVM. On a computer with Java 17 or newer and Maven installed, open the project directory containing pom.xml and enter mvn spring-boot:run. The mvn command launches Maven and spring-boot:run asks the Spring Boot plugin to run the main application.",
        "Maven resolves the declared dependencies, compiles Java source, then launches Spring Boot. Spring creates its application context, discovers HelloController, registers the GET mapping, reads server.port and starts Tomcat. Look for startup messages identifying the port and indicating that HelloApplication has started. Exact log timestamps, versions and process IDs vary, so the preview intentionally avoids pretending that a particular log was captured.",
        "The server stays running while it listens for requests. Don't wait for the command prompt to return before testing; open a separate terminal or use a browser. If you see an error instead, check your Java version, that you are in the folder with pom.xml, dependency download connectivity and port availability. No AWS account or paid service participates in startup. Use Ctrl+C in the real server terminal to stop it when finished."
      ],
      "check": "Why do we use a second terminal to send requests while the first one is running?",
      "links": [
        3,
        5,
        8,
        9
      ],
      "command": "mvn spring-boot:run",
      "output": "Expected: Maven compiles the project.\nExpected: Spring Boot starts HelloApplication.\nExpected: embedded Tomcat listens on port 8080.\nServer remains running; log details vary."
    },
    {
      "id": 11,
      "title": "Send your first HTTP request",
      "phase": "Run and observe",
      "path": "src/main/java/com/gradstudio/hello/HelloController.java",
      "snapshot": null,
      "highlight": [
        [
          9,
          13
        ]
      ],
      "goal": "Observe the default greeting and HTTP status.",
      "mentor": [
        "Now we act as a client instead of a server developer. In a separate terminal, curl sends an HTTP request to an address. The command uses -sS to hide curl's progress meter while still showing errors. -w supplies a small output format: after printing the response body, curl adds a newline and the HTTP status code. These are curl options, not Java syntax.",
        "The scheme http tells curl what protocol to use; localhost is this machine; 8080 is our server port; and /hello is the path that Spring mapped. We have not supplied a name parameter. Spring therefore uses the defaultValue World, invokes hello with that value and receives the concatenated string. In a successful run the body is Hello, World! and the status is 200 (OK).",
        "Status and body are different pieces of an HTTP response. The status tells a client whether the request succeeded, while the body contains the actual content. Our preview shows expected output for this source and request, not a claim of a live browser request to your own computer. If the server is not running, curl will report a connection error instead of status 200. If you use a wrong path, Spring normally returns 404. You can also open the URL in your browser while the real server is running."
      ],
      "check": "Explain the difference between the HTTP status and the response body.",
      "links": [
        8,
        10
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' http://localhost:8080/hello",
      "output": "Hello, World!\nHTTP 200"
    },
    {
      "id": 12,
      "title": "Send a request with a name",
      "phase": "Run and observe",
      "path": "src/main/java/com/gradstudio/hello/HelloController.java",
      "snapshot": null,
      "highlight": [
        [
          10,
          13
        ]
      ],
      "goal": "Trace a client-supplied value into Java.",
      "mentor": [
        "This time the client appends ?name=Sam to the URL. The path is still /hello, so Spring selects the same method as in Step 11. The difference is the query parameter; it arrives as text in the HTTP request rather than being hard-coded in our Java program. Quoting the URL in the shell is a good habit because query strings can contain special shell characters.",
        "Spring looks at @RequestParam and binds the value Sam to the String name argument. Because a value is present, the default World is not used. The return expression joins Hello, a space, Sam and an exclamation mark. The response body becomes Hello, Sam! while the normal successful status remains 200. This is a complete request-response cycle: client sends input, framework routes and binds it, our method calculates output, and the server sends a response.",
        "Different clients can call the endpoint with other names without modifying or recompiling Java. That is the value of exposing a parameterized API. Try reasoning about ?name=Alex or a missing query parameter before looking at the response. More complex input may require URL encoding; our example uses a simple name. There is still no persistent data: after a request finishes, nothing in this method stores the name for later calls."
      ],
      "check": "Predict the result for ?name=Jordan. Does that require a new controller?",
      "links": [
        8,
        10,
        11
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' 'http://localhost:8080/hello?name=Sam'",
      "output": "Hello, Sam!\nHTTP 200"
    },
    {
      "id": 13,
      "title": "Set up the endpoint test class",
      "phase": "Automated verification",
      "path": "src/test/java/com/gradstudio/hello/HelloControllerTest.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass HelloControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n\n}\n",
      "highlight": [
        [
          1,
          15
        ]
      ],
      "goal": "Prepare a web test without running a separate server.",
      "mentor": [
        "We already checked the intended behavior with HTTP requests. Manual checking is useful, but repeating those checks by hand after every code change becomes error prone. Automated tests encode the expected result so that a computer can check it repeatedly. Maven expects test sources under src/test/java. The test class uses our existing package so Spring can find the application configuration.",
        "@SpringBootTest loads the real Spring application context for testing. With its default mock web environment, this does not require starting Tomcat on port 8080. @AutoConfigureMockMvc configures a MockMvc object, which lets us exercise the Spring MVC request-processing chain without sending network traffic to a separately running server.",
        "@Autowired asks Spring to supply the managed MockMvc instance to the mvc field. private limits direct access to this class; MockMvc is the type and mvc is our field name. Dependency injection means the framework supplies the object instead of our test constructing it manually. We are using a test-specific helper, not writing another REST endpoint. This class currently has no test methods, so just having the annotations does not establish that either greeting works. We'll add concrete assertions in the next step."
      ],
      "check": "What advantage does MockMvc have when no server is already running?",
      "links": [
        3,
        5,
        8
      ],
      "command": null,
      "output": null
    },
    {
      "id": 14,
      "title": "Write two behavior tests",
      "phase": "Automated verification",
      "path": "src/test/java/com/gradstudio/hello/HelloControllerTest.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass HelloControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n\n    @Test\n    void greetsWorldByDefault() throws Exception {\n        mvc.perform(get(\"/hello\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"Hello, World!\"));\n    }\n\n    @Test\n    void greetsProvidedName() throws Exception {\n        mvc.perform(get(\"/hello\").param(\"name\", \"Sam\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"Hello, Sam!\"));\n    }\n}\n",
      "highlight": [
        [
          3,
          3
        ],
        [
          9,
          11
        ],
        [
          20,
          32
        ]
      ],
      "goal": "Verify both default behavior and provided input.",
      "mentor": [
        "Each @Test marks a method for JUnit to run. Both methods return void: the testing framework decides pass or fail from whether the method completes successfully and its assertions hold. throws Exception permits checked exceptions from MockMvc's perform call to propagate to JUnit, which would then mark the test as failed.",
        "The first method calls mvc.perform(get(\"/hello\")). The static import lets us use get directly; it constructs a mock GET request. The chained andExpect calls specify two separate checks: status().isOk() requires status 200; content().string(\"Hello, World!\") compares the response body to the exact expected string. If routing fails, the status check catches it. If the server responds with incorrect content, the content check catches that even when status 200 is returned.",
        "The second test appends .param(\"name\", \"Sam\") to the request builder and expects Hello, Sam!. This checks request parameter binding, the greeting construction, and the framework response. Both tests use the actual controller registered by Spring; we are not merely asserting that a hard-coded string equals itself. These two tests do not prove security, performance, every possible input or network deployment. They cover the two intentional behaviors of this mini-project. If you later change the greeting unexpectedly, the tests should alert you."
      ],
      "check": "What would fail if the endpoint always returned Hello, World! regardless of input?",
      "links": [
        13,
        8
      ],
      "command": null,
      "output": null
    },
    {
      "id": 15,
      "title": "Run tests and finish",
      "phase": "Automated verification",
      "path": "src/test/java/com/gradstudio/hello/HelloControllerTest.java",
      "snapshot": null,
      "highlight": [
        [
          20,
          32
        ]
      ],
      "goal": "Understand what a passing build actually proves.",
      "mentor": [
        "From the directory containing pom.xml, run mvn test. Maven resolves the test dependencies, compiles application and test sources, and invokes its test runner. JUnit discovers our two @Test methods, while Spring initializes the application context and MockMvc for them. These tests don't need a live server on port 8080, though you can stop your separate server with Ctrl+C if you're done manually trying it.",
        "In the intended successful result, both tests run with zero failures or errors and Maven reports BUILD SUCCESS. The visible transcript is an expected output summary; the repository includes an automated workflow to run the actual Java tests and perform real HTTP smoke checks. A compilation problem would fail before our tests can check a response, while a wrong route or wrong greeting would normally fail an assertion. Read the reported error rather than assuming all problems are the same.",
        "Let's connect the pieces one last time: pom.xml declares dependencies and builds; HelloApplication starts the framework; HelloController maps client input to text; application.properties sets the port; HelloControllerTest protects the two expected outcomes. We have built a complete tiny backend, not a production application. The next mini-project can introduce more request parameters, error handling and business logic only after this request-response workflow feels familiar."
      ],
      "check": "Explain the entire journey from curl GET /hello?name=Sam to Hello, Sam! in your own words.",
      "links": [
        3,
        14
      ],
      "command": "mvn test",
      "output": "Expected result (run in your own terminal or see CI):\nTests run: 2, Failures: 0, Errors: 0, Skipped: 0\nBUILD SUCCESS"
    }
  ]
};
