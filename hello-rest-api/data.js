globalThis.MINI_PROJECT ={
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
      "title": "Create pom.xml",
      "phase": "Project foundations",
      "path": "pom.xml",
      "snapshot": "<project>\n</project>\n",
      "highlight": [
        [
          1,
          2
        ]
      ],
      "goal": "Meet the project configuration file.",
      "mentor": [
        "We start with one file, pom.xml. Maven uses it as a recipe for building a Java project. The opening and closing project tags mark where the recipe begins and ends.",
        "This is XML, a text format for structured settings. It is not Java code yet. The recipe is incomplete, so we cannot run it. For now, notice the matching tags."
      ],
      "check": "Which tag closes the project?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 2,
      "title": "Declare the XML format",
      "phase": "Project foundations",
      "path": "pom.xml",
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n</project>\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Tell Maven the kind of project file it is reading.",
      "mentor": [
        "We add standard XML and Maven format information above the closing project tag. These lines identify the file format, its namespaces and the Maven model version.",
        "Think of them as the printed format on an application form. You do not need to memorize the long URLs. We will use a generated Maven template in real projects."
      ],
      "check": "Are these lines Java instructions or configuration?",
      "links": [
        1
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 3,
      "title": "Name the project",
      "phase": "Project foundations",
      "path": "pom.xml",
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>hello-rest-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n</project>\n",
      "highlight": [
        [
          7,
          9
        ]
      ],
      "goal": "Give our project an identity.",
      "mentor": [
        "groupId is a group name, artifactId is the name of this project, and version identifies this build. We choose hello-rest-api because that is what we are making.",
        "Maven uses these values when it builds or shares the application. A SNAPSHOT means a version still being developed. None of these settings creates a web endpoint."
      ],
      "check": "What is our application artifact name?",
      "links": [
        2
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 4,
      "title": "Choose Spring Boot",
      "phase": "Project foundations",
      "path": "pom.xml",
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>hello-rest-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n</project>\n",
      "highlight": [
        [
          7,
          12
        ]
      ],
      "goal": "Select a Spring Boot parent version.",
      "mentor": [
        "We tell Maven to use Spring Boot’s starter parent. It supplies a set of compatible library versions and build defaults. The version is pinned so our sample builds consistently.",
        "A parent is shared configuration: rather than typing every library version ourselves, we inherit a tested set. We have chosen version 3.5.0 for this lesson, not necessarily the latest."
      ],
      "check": "Why is a parent useful?",
      "links": [
        3
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 5,
      "title": "Set Java version",
      "phase": "Project foundations",
      "path": "pom.xml",
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>hello-rest-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n</project>\n",
      "highlight": [
        [
          17,
          19
        ]
      ],
      "goal": "Choose which Java version to target.",
      "mentor": [
        "Java 17 is the language/runtime target for this project. The java.version property communicates that choice to the Maven build.",
        "A property is a named setting. A matching local Java installation is needed to run the app, but you do not need to install anything to follow this browser replay."
      ],
      "check": "Which number is the Java target?",
      "links": [
        4
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 6,
      "title": "Add the web starter",
      "phase": "Project foundations",
      "path": "pom.xml",
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>hello-rest-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n    <dependencies>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-web</artifactId>\n        </dependency>\n    </dependencies>\n\n</project>\n",
      "highlight": [
        [
          21,
          26
        ]
      ],
      "goal": "Bring in web-server support.",
      "mentor": [
        "A dependency is reusable code we can include. spring-boot-starter-web brings in Spring MVC and an embedded web server, so our Java program can receive HTTP requests.",
        "We are not writing the entire server ourselves. Maven downloads the required libraries when we build. Next we prepare a way to test and run the app."
      ],
      "check": "What does the web starter add?",
      "links": [
        4,
        5
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 7,
      "title": "Add the test starter",
      "phase": "Project foundations",
      "path": "pom.xml",
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>hello-rest-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n    <dependencies>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-web</artifactId>\n        </dependency>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-test</artifactId>\n            <scope>test</scope>\n        </dependency>\n    </dependencies>\n\n</project>\n",
      "highlight": [
        [
          26,
          30
        ]
      ],
      "goal": "Prepare automated tests.",
      "mentor": [
        "The test starter supplies tools for checking our code later. The scope test means these libraries are used for tests, not normal application runtime.",
        "A test compares what our program does with what we expect. We will write two small tests after learning the endpoint."
      ],
      "check": "What is the purpose of test scope?",
      "links": [
        6
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 8,
      "title": "Add the Spring Boot build plugin",
      "phase": "Project foundations",
      "path": "pom.xml",
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>hello-rest-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n    <dependencies>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-web</artifactId>\n        </dependency>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-test</artifactId>\n            <scope>test</scope>\n        </dependency>\n    </dependencies>\n\n    <build>\n        <plugins>\n            <plugin>\n                <groupId>org.springframework.boot</groupId>\n                <artifactId>spring-boot-maven-plugin</artifactId>\n            </plugin>\n        </plugins>\n    </build>\n</project>\n",
      "highlight": [
        [
          33,
          40
        ]
      ],
      "goal": "Enable Maven to run and package the app.",
      "mentor": [
        "A plugin is a task Maven can perform. The Spring Boot Maven plugin lets us use the command mvn spring-boot:run and package the application as a runnable file.",
        "We have completed the recipe. There is still no Java program to run. In the next stage we will start creating the actual Java class."
      ],
      "check": "Does this plugin contain our greeting logic?",
      "links": [
        7
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 9,
      "title": "Create the application file",
      "phase": "Start the application",
      "path": "src/main/java/com/gradstudio/hello/HelloApplication.java",
      "snapshot": "package com.gradstudio.hello;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Understand packages before writing a class.",
      "mentor": [
        "We create HelloApplication.java in src/main/java/com/gradstudio/hello. The package statement tells Java which group this file belongs to.",
        "Packages organize classes and prevent naming confusion. The folder names match the package. We have created a file but not yet declared a class."
      ],
      "check": "Why does the folder include com/gradstudio/hello?",
      "links": [
        8
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 10,
      "title": "Declare the application class",
      "phase": "Start the application",
      "path": "src/main/java/com/gradstudio/hello/HelloApplication.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\n\n@SpringBootApplication\npublic class HelloApplication {\n}\n",
      "highlight": [
        [
          3,
          7
        ]
      ],
      "goal": "Introduce the class and first annotation.",
      "mentor": [
        "A class is a named container for Java code. HelloApplication is our application class. @SpringBootApplication is an annotation—a marker Spring Boot reads. import lets us use its short name.",
        "This marker enables Spring Boot setup and component discovery, but the class has no entry point yet. The braces enclose the class body."
      ],
      "check": "What does the @ symbol indicate?",
      "links": [
        9,
        6
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 11,
      "title": "Create the main method",
      "phase": "Start the application",
      "path": "src/main/java/com/gradstudio/hello/HelloApplication.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\n\n@SpringBootApplication\npublic class HelloApplication {\n\n    public static void main(String[] args) {\n    }\n}\n",
      "highlight": [
        [
          8,
          9
        ]
      ],
      "goal": "Find the entry point Java recognizes.",
      "mentor": [
        "main is where Java starts execution. static means it can be called without creating an object; void means it returns no value. String[] args holds command-line arguments.",
        "This empty method gives Java a starting point. It does nothing yet, so no web server will launch until we tell Spring Boot to start."
      ],
      "check": "Which method does Java start with?",
      "links": [
        10
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 12,
      "title": "Start Spring Boot",
      "phase": "Start the application",
      "path": "src/main/java/com/gradstudio/hello/HelloApplication.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.springframework.boot.SpringApplication;\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\n\n@SpringBootApplication\npublic class HelloApplication {\n\n    public static void main(String[] args) {\n        SpringApplication.run(HelloApplication.class, args);\n    }\n}\n",
      "highlight": [
        [
          3,
          3
        ],
        [
          10,
          10
        ]
      ],
      "goal": "Tell the framework to launch.",
      "mentor": [
        "We import SpringApplication and call SpringApplication.run inside main. HelloApplication.class tells Spring which application configuration to use. args passes along startup arguments.",
        "Spring Boot starts its web server because we included the web starter. We have not created a URL yet, so the server has nothing custom to say."
      ],
      "check": "Which line starts Spring Boot?",
      "links": [
        11,
        6
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 13,
      "title": "Create the controller file",
      "phase": "Create the first endpoint",
      "path": "src/main/java/com/gradstudio/hello/HelloController.java",
      "snapshot": "package com.gradstudio.hello;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Give the web request handler its own file.",
      "mentor": [
        "We create HelloController.java in the same package. A controller is the part of a backend that receives web requests and supplies a response.",
        "Keeping it next to HelloApplication lets Spring discover it automatically. We use a separate class so the startup code and request logic have distinct jobs."
      ],
      "check": "Which class starts the app and which will receive requests?",
      "links": [
        12
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 14,
      "title": "Mark it as a REST controller",
      "phase": "Create the first endpoint",
      "path": "src/main/java/com/gradstudio/hello/HelloController.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class HelloController {\n}\n",
      "highlight": [
        [
          3,
          7
        ]
      ],
      "goal": "Register a web-facing Java class.",
      "mentor": [
        "@RestController marks the class for Spring MVC. Spring can then discover and manage the controller. The import names the annotation so Java can find it.",
        "It means the return value of mapped methods becomes response data. We have no mapped method yet. Next we will write a normal Java method that returns a greeting."
      ],
      "check": "Does an empty controller have an endpoint?",
      "links": [
        13
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 15,
      "title": "Return a greeting",
      "phase": "Create the first endpoint",
      "path": "src/main/java/com/gradstudio/hello/HelloController.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class HelloController {\n\n    public String hello() {\n        return \"Hello, World!\";\n    }\n}\n",
      "highlight": [
        [
          8,
          10
        ]
      ],
      "goal": "Write a simple Java method first.",
      "mentor": [
        "This method is called hello and returns a String, which is text. The empty parentheses mean it takes no input. return sends the value back to the caller.",
        "The text inside quotes is a string literal. At the moment this is just a method in a controller; it has no HTTP address until we attach a mapping."
      ],
      "check": "What is the returned text?",
      "links": [
        14
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 16,
      "title": "Give the method a URL",
      "phase": "Create the first endpoint",
      "path": "src/main/java/com/gradstudio/hello/HelloController.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class HelloController {\n\n    @GetMapping(\"/hello\")\n    public String hello() {\n        return \"Hello, World!\";\n    }\n}\n",
      "highlight": [
        [
          3,
          3
        ],
        [
          9,
          9
        ]
      ],
      "goal": "Map an HTTP GET request to the method.",
      "mentor": [
        "@GetMapping(\"/hello\") tells Spring that a GET request to the /hello path should call this method. GET is an HTTP method used to retrieve information.",
        "A browser or curl can send GET /hello. Spring routes the request to hello and writes the returned greeting into the response. The method name is not the URL—the annotation sets the path."
      ],
      "check": "Which part sets the URL?",
      "links": [
        15
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 17,
      "title": "Accept a name as input",
      "phase": "Create the first endpoint",
      "path": "src/main/java/com/gradstudio/hello/HelloController.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class HelloController {\n\n    @GetMapping(\"/hello\")\n    public String hello(\n            @RequestParam(name = \"name\", defaultValue = \"World\") String name) {\n        return \"Hello, World!\";\n    }\n}\n",
      "highlight": [
        [
          4,
          4
        ],
        [
          11,
          12
        ]
      ],
      "goal": "Understand query parameters.",
      "mentor": [
        "A query parameter is input included after ? in a URL. For /hello?name=Sam, the name parameter has the value Sam. @RequestParam connects it to our Java String parameter.",
        "defaultValue = \"World\" supplies World when no name is provided. We now receive the input, but the return statement still says Hello, World!. We will use the value next."
      ],
      "check": "What value reaches the method for ?name=Sam?",
      "links": [
        16
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 18,
      "title": "Use the name in the response",
      "phase": "Create the first endpoint",
      "path": "src/main/java/com/gradstudio/hello/HelloController.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class HelloController {\n\n    @GetMapping(\"/hello\")\n    public String hello(\n            @RequestParam(name = \"name\", defaultValue = \"World\") String name) {\n        return \"Hello, \" + name + \"!\";\n    }\n}\n",
      "highlight": [
        [
          13,
          13
        ]
      ],
      "goal": "Combine text with the client input.",
      "mentor": [
        "The + operator joins strings. If name is Sam, \"Hello, \" + name + \"!\" becomes Hello, Sam!. No name defaults to World, so the earlier greeting still works.",
        "We now have one method that handles different names. It does not save information in a database or call a cloud service."
      ],
      "check": "Predict the result for ?name=Alex.",
      "links": [
        17
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 19,
      "title": "Name the running application",
      "phase": "Configure and run",
      "path": "src/main/resources/application.properties",
      "snapshot": "spring.application.name=hello-rest-api\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Separate settings from Java code.",
      "mentor": [
        "application.properties is a settings file under src/main/resources. Spring Boot reads it when the app starts. A property has a name, an equals sign and a value.",
        "spring.application.name identifies this running app. It does not change the URL or rename our Java class."
      ],
      "check": "Is this Java code or a setting?",
      "links": [
        12
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 20,
      "title": "Choose port 8080",
      "phase": "Configure and run",
      "path": "src/main/resources/application.properties",
      "snapshot": "spring.application.name=hello-rest-api\nserver.port=8080\n",
      "highlight": [
        [
          2,
          2
        ]
      ],
      "goal": "Learn what a server port is.",
      "mentor": [
        "server.port=8080 tells the web server where to listen. Think of a port as a numbered door on your computer. localhost means this computer.",
        "The complete URL is http://localhost:8080/hello. The port finds the server; the path finds our greeting method. If 8080 is busy, we can choose a different port."
      ],
      "check": "Which number is the port?",
      "links": [
        19,
        16
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 21,
      "title": "Run the server",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/hello/HelloApplication.java",
      "snapshot": null,
      "highlight": [
        [
          10,
          10
        ]
      ],
      "goal": "Start the backend in a terminal.",
      "mentor": [
        "In a real terminal, open the folder containing pom.xml and run mvn spring-boot:run. Maven builds Java and asks Spring Boot to start.",
        "The server keeps running so it can receive requests. Use another terminal for requests; stop the server with Ctrl+C. This preview shows expected terminal behavior, not live execution."
      ],
      "check": "Why do we need a second terminal?",
      "links": [
        12,
        18,
        20
      ],
      "command": "mvn spring-boot:run",
      "output": "Expected: Spring Boot starts HelloApplication.\nEmbedded Tomcat listens on port 8080.\nServer stays running.",
      "focus": 12
    },
    {
      "id": 22,
      "title": "Send a GET request",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/hello/HelloController.java",
      "snapshot": null,
      "highlight": [
        [
          10,
          13
        ]
      ],
      "goal": "Read the default response.",
      "mentor": [
        "curl is a command-line client for sending requests. We send a GET request to localhost on port 8080 at /hello. We did not send a name.",
        "Spring uses World, runs our method, and sends the expected body Hello, World! plus status 200 (success). The body is the content; the status tells us the outcome."
      ],
      "check": "What does status 200 mean?",
      "links": [
        21,
        18
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' http://localhost:8080/hello",
      "output": "Hello, World!\nHTTP 200",
      "focus": 18
    },
    {
      "id": 23,
      "title": "Send a name in the request",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/hello/HelloController.java",
      "snapshot": null,
      "highlight": [
        [
          12,
          13
        ]
      ],
      "goal": "Observe the personalized response.",
      "mentor": [
        "This URL adds ?name=Sam, so the parameter name contains Sam. Spring still selects the very same hello method.",
        "Our method uses that input to return Hello, Sam!. We did not need a separate URL mapping or Java method for every name. That is why parameters are useful."
      ],
      "check": "What response would name=Jordan produce?",
      "links": [
        22
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' 'http://localhost:8080/hello?name=Sam'",
      "output": "Hello, Sam!\nHTTP 200",
      "focus": 18
    },
    {
      "id": 24,
      "title": "Create a test file",
      "phase": "Test the endpoint",
      "path": "src/test/java/com/gradstudio/hello/HelloControllerTest.java",
      "snapshot": "package com.gradstudio.hello;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Introduce automated testing.",
      "mentor": [
        "Tests live under src/test/java instead of src/main/java. We create HelloControllerTest.java in the same package.",
        "A test is a small program that automatically checks our application. We will reproduce the two requests from the terminal and check their results for mistakes."
      ],
      "check": "Why keep tests separate from main code?",
      "links": [
        7,
        23
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 25,
      "title": "Load Spring for testing",
      "phase": "Test the endpoint",
      "path": "src/test/java/com/gradstudio/hello/HelloControllerTest.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.springframework.boot.test.context.SpringBootTest;\n\n@SpringBootTest\nclass HelloControllerTest {\n}\n",
      "highlight": [
        [
          3,
          7
        ]
      ],
      "goal": "Prepare the framework test environment.",
      "mentor": [
        "@SpringBootTest asks Spring Boot to load our application configuration during a test. The class name tells us that this file tests the hello controller.",
        "This lets us check the controller as Spring uses it, rather than testing an unrelated string expression. The class is empty for now."
      ],
      "check": "What does @SpringBootTest prepare?",
      "links": [
        24,
        10
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 26,
      "title": "Add MockMvc",
      "phase": "Test the endpoint",
      "path": "src/test/java/com/gradstudio/hello/HelloControllerTest.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass HelloControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n}\n",
      "highlight": [
        [
          3,
          4
        ],
        [
          6,
          6
        ],
        [
          9,
          9
        ],
        [
          12,
          13
        ]
      ],
      "goal": "Prepare a test client that needs no live server.",
      "mentor": [
        "MockMvc lets a test simulate HTTP requests through Spring MVC. @AutoConfigureMockMvc prepares it. @Autowired asks Spring to supply the test client in the mvc field.",
        "We can use mvc to check the real controller without starting a separate server on port 8080. This makes automated checks easier to run."
      ],
      "check": "What is MockMvc used for?",
      "links": [
        25
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 27,
      "title": "Import assertion tools",
      "phase": "Test the endpoint",
      "path": "src/test/java/com/gradstudio/hello/HelloControllerTest.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass HelloControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n\n}\n",
      "highlight": [
        [
          3,
          3
        ],
        [
          9,
          11
        ]
      ],
      "goal": "Get the tools to write a test.",
      "mentor": [
        "JUnit supplies @Test, which marks a method to run as a test. The static imports let us use get(), status() and content() directly.",
        "These methods help construct a request and check the response. Next we will place those tools together into a tiny test method."
      ],
      "check": "Which annotation tells JUnit a test should run?",
      "links": [
        26
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 28,
      "title": "Test the default greeting",
      "phase": "Test the endpoint",
      "path": "src/test/java/com/gradstudio/hello/HelloControllerTest.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass HelloControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n\n    @Test\n    void greetsWorldByDefault() throws Exception {\n        mvc.perform(get(\"/hello\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"Hello, World!\"));\n    }\n\n}\n",
      "highlight": [
        [
          20,
          25
        ]
      ],
      "goal": "Assert status and response body.",
      "mentor": [
        "mvc.perform(get(\"/hello\")) simulates a GET request. andExpect(status().isOk()) checks for status 200. The next andExpect checks the exact text Hello, World!.",
        "A test fails if the request does not work or the greeting is different. This protects the default behavior when we change code later."
      ],
      "check": "Why check both status and content?",
      "links": [
        27,
        22,
        18
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 29,
      "title": "Test the name parameter",
      "phase": "Test the endpoint",
      "path": "src/test/java/com/gradstudio/hello/HelloControllerTest.java",
      "snapshot": "package com.gradstudio.hello;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass HelloControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n\n    @Test\n    void greetsWorldByDefault() throws Exception {\n        mvc.perform(get(\"/hello\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"Hello, World!\"));\n    }\n\n    @Test\n    void greetsProvidedName() throws Exception {\n        mvc.perform(get(\"/hello\").param(\"name\", \"Sam\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"Hello, Sam!\"));\n    }\n}\n",
      "highlight": [
        [
          27,
          32
        ]
      ],
      "goal": "Protect the personalized greeting.",
      "mentor": [
        "This test uses .param(\"name\", \"Sam\") to include a name. It still checks for 200, but now expects Hello, Sam!.",
        "If we accidentally change our controller to always return Hello, World!, the first test may pass but this second test fails. Together the tests cover both intended cases."
      ],
      "check": "Which test fails if the controller ignores name?",
      "links": [
        28,
        23
      ],
      "command": null,
      "output": null,
      "focus": null
    },
    {
      "id": 30,
      "title": "Run both tests",
      "phase": "Test the endpoint",
      "path": "src/test/java/com/gradstudio/hello/HelloControllerTest.java",
      "snapshot": null,
      "highlight": [
        [
          27,
          32
        ]
      ],
      "goal": "Finish by verifying the backend.",
      "mentor": [
        "mvn test asks Maven to compile the code and run the JUnit tests. Both should pass if the controller returns the intended greetings. The repository workflow verifies them separately.",
        "You have completed a real request-response backend: project configuration, server startup, endpoint, input, response and tests. The browser terminal shows expected output; the actual Java program runs locally or in CI."
      ],
      "check": "Explain the request journey in one sentence.",
      "links": [
        29
      ],
      "command": "mvn test",
      "output": "Expected: Tests run: 2, Failures: 0, Errors: 0\nBUILD SUCCESS",
      "focus": 29
    }
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — let's build our first backend",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Understand the application, its purpose and the request-response journey before creating any files.",
    "mentor": [
      "Imagine a website wants to greet a visitor. A frontend sends a request to a backend, the program that handles it. We will write a small backend that returns a greeting. No database or cloud account is needed.",
      "An API is how programs communicate. Our first API receives GET /hello and sends back Hello, World! When the client sends a name, it responds with that name. We will learn Java, Spring Boot and Maven a little at a time."
    ],
    "check": "Before continuing, explain in your own words: what sends the request, what receives it, and what information travels back?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "kicker": "YOUR FIRST BACKEND PROJECT",
      "headline": "Build an API that says hello.",
      "description": "Imagine a website wants to greet a visitor. We will build a tiny backend that receives a request and sends back a greeting. This is the smallest useful API.",
      "flow": [
        {
          "label": "Client",
          "detail": "Browser / curl"
        },
        {
          "label": "HTTP request",
          "detail": "GET /hello"
        },
        {
          "label": "Java backend",
          "detail": "Spring Boot"
        },
        {
          "label": "Response",
          "detail": "200 · Hello, World!"
        }
      ],
      "examples": [
        {
          "request": "GET /hello",
          "status": "200 OK",
          "body": "Hello, World!"
        },
        {
          "request": "GET /hello?name=Sam",
          "status": "200 OK",
          "body": "Hello, Sam!"
        }
      ],
      "concepts": [
        {
          "name": "Backend",
          "description": "The server-side program that handles input and returns a result."
        },
        {
          "name": "API & HTTP",
          "description": "An agreed interface for requests and responses. GET asks for information."
        },
        {
          "name": "Java & Spring Boot",
          "description": "Java writes the logic; Spring Boot provides the web server and request routing."
        },
        {
          "name": "Maven & JUnit",
          "description": "Maven builds the project; JUnit helps us test the behavior."
        }
      ],
      "roadmap": [
        "Create the Maven project and Java entry point",
        "Connect a URL to a method and accept input",
        "Start the local server and inspect responses",
        "Write tests that protect the expected behavior"
      ],
      "prerequisites": "No Spring Boot experience needed. Follow the replay directly. Run the actual project locally with Java 17+ and Maven if you want to practice.",
      "metadata": [
        [
          "Difficulty",
          "Absolute beginner",
          "No Spring Boot or HTTP experience required."
        ],
        [
          "Programming language",
          "Java 17",
          "Write the backend logic."
        ],
        [
          "Framework",
          "Spring Boot 3.5.0",
          "Start a local web server and handle requests."
        ],
        [
          "Build tool",
          "Maven",
          "Download libraries and build the project."
        ],
        [
          "API",
          "REST / HTTP",
          "Send a request and receive a response."
        ],
        [
          "Testing",
          "JUnit 5 + MockMvc",
          "Check that the API works correctly."
        ],
        [
          "Tools",
          "Browser / curl",
          "Try the API locally."
        ],
        [
          "Infrastructure",
          "Local only",
          "No database, AWS or paid API needed."
        ]
      ]
    }
  },
  "review": {
    "id": 32,
    "title": "Learning and confidence checklist",
    "description": "Reflect on what you can explain or do without help. Check only the skills you feel confident about, and revisit any unchecked topics.",
    "items": [
      {
        "id": "client-api",
        "label": "I can explain what a backend API does and how a client sends a request.",
        "step": 0
      },
      {
        "id": "maven",
        "label": "I can explain why a Java project uses Maven and pom.xml.",
        "step": 1
      },
      {
        "id": "dependencies",
        "label": "I can describe how Spring Boot dependencies add web and testing support.",
        "step": 6
      },
      {
        "id": "java-structure",
        "label": "I can identify a Java package, class and main method.",
        "step": 9
      },
      {
        "id": "spring-start",
        "label": "I can explain how SpringApplication.run starts a Spring Boot application.",
        "step": 12
      },
      {
        "id": "rest-controller",
        "label": "I can create a REST controller and map a GET request to a URL.",
        "step": 14
      },
      {
        "id": "parameters",
        "label": "I can accept a query parameter and return a personalized greeting.",
        "step": 17
      },
      {
        "id": "configuration",
        "label": "I can configure the application name and local server port.",
        "step": 19
      },
      {
        "id": "server",
        "label": "I can start the application with Maven and send a GET request using curl.",
        "step": 21
      },
      {
        "id": "response",
        "label": "I can identify an HTTP response body and explain status 200.",
        "step": 22
      },
      {
        "id": "automated-tests",
        "label": "I can explain how JUnit and MockMvc test an API without a separate web server.",
        "step": 26
      },
      {
        "id": "test-run",
        "label": "I can read API test assertions and run the automated tests with Maven.",
        "step": 28
      }
    ]
  },
  "result": {
    "id": 31,
    "title": "Your finished backend in action",
    "description": "You built a Java backend that receives an HTTP request and returns a greeting. Here is what the client sees when it calls your finished API.",
    "examples": [
      {
        "title": "Default greeting",
        "url": "http://localhost:8080/hello",
        "method": "GET",
        "status": "200 OK",
        "body": "Hello, World!",
        "step": 22
      },
      {
        "title": "Personalized greeting",
        "url": "http://localhost:8080/hello?name=Sam",
        "method": "GET",
        "status": "200 OK",
        "body": "Hello, Sam!",
        "step": 23
      }
    ],
    "tests": {
      "command": "mvn test",
      "total": 2,
      "failures": 0,
      "errors": 0,
      "result": "BUILD SUCCESS",
      "step": 30
    },
    "note": "These are the expected responses and test output demonstrated in the replay. To reproduce them, run the actual Java project locally."
  }
};
