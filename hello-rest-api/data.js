globalThis.MINI_PROJECT={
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
      "title": "Find your current directory",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Find your current directory",
      "mentor": [
        "Before creating anything, open a terminal in a location where you keep your practice projects. Check the current directory so you know exactly where commands will operate."
      ],
      "check": "What does pwd stand for?",
      "links": [],
      "command": "pwd",
      "output": "Expected: a path to the folder you opened in your terminal.",
      "focus": null,
      "eventId": "terminal:1"
    },
    {
      "id": 2,
      "title": "Create the project directory",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the project directory",
      "mentor": [
        "Now create one folder dedicated to this project. Start in a parent directory where this name does not already exist, so you do not mix different builds."
      ],
      "check": "What does mkdir do?",
      "links": [
        1
      ],
      "command": "mkdir hello-rest-api",
      "output": "Expected: no output on successful creation.",
      "focus": null,
      "eventId": "terminal:2"
    },
    {
      "id": 3,
      "title": "Enter the project directory",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the project directory",
      "mentor": [
        "The project folder now exists, but our terminal is still in its parent folder. Move into the new directory before creating the Maven file or Java folders."
      ],
      "check": "Why must you change directory before creating project files?",
      "links": [
        2
      ],
      "command": "cd hello-rest-api",
      "output": "Expected: no output; the current directory changes.",
      "focus": null,
      "eventId": "terminal:3"
    },
    {
      "id": 4,
      "title": "Confirm you entered the correct folder",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm you entered the correct folder",
      "mentor": [
        "Before continuing, check our location again. This habit helps beginners avoid creating source files in the wrong place and makes the meaning of relative paths easier to understand."
      ],
      "check": "What is a relative file path?",
      "links": [
        3
      ],
      "command": "pwd",
      "output": "Expected: the displayed path ends in /hello-rest-api.",
      "focus": null,
      "eventId": "terminal:4"
    },
    {
      "id": 5,
      "title": "Verify Java is available",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Verify Java is available",
      "mentor": [
        "Our Java application needs a JDK. Check that the java command is available and reports the expected version before any attempt to build or run the project."
      ],
      "check": "Why check your Java version before building?",
      "links": [
        4
      ],
      "command": "java -version",
      "output": "Expected: installed Java version information. Use Java 17 for this tutorial.",
      "focus": null,
      "eventId": "terminal:5"
    },
    {
      "id": 6,
      "title": "Verify Maven is available",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Verify Maven is available",
      "mentor": [
        "Maven will download dependencies and compile our project later. Verify that the mvn command works and that it uses Java 17, instead of discovering configuration problems during a build."
      ],
      "check": "What does mvn -version help you verify?",
      "links": [
        5
      ],
      "command": "mvn -version",
      "output": "Expected: Apache Maven version and its Java runtime details.",
      "focus": null,
      "eventId": "terminal:6"
    },
    {
      "id": 7,
      "title": "Open the working folder in your editor",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Open the working folder in your editor",
      "mentor": [
        "We will write the source inside the project we just entered. If the VS Code command is installed, open this current folder directly; an editor menu works too."
      ],
      "check": "What does the dot mean in code .?",
      "links": [
        6
      ],
      "command": "code .",
      "output": "Expected: VS Code opens this directory if its command-line launcher is installed. Otherwise use File > Open Folder.",
      "focus": null,
      "eventId": "terminal:7"
    },
    {
      "id": 8,
      "title": "Create empty pom.xml",
      "phase": "Project foundations",
      "path": "pom.xml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty pom.xml",
      "mentor": [
        "We have the correct parent directory ready for pom.xml. Create the empty file from the terminal, then save the source in the editor when its code step arrives."
      ],
      "check": "What does touch do for pom.xml?",
      "links": [
        7
      ],
      "command": "touch pom.xml",
      "output": "Expected: an empty pom.xml file is created in the project.",
      "focus": null,
      "eventId": "file:pom.xml"
    },
    {
      "id": 9,
      "title": "List files in the project",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "List files in the project",
      "mentor": [
        "We just created pom.xml but have not written code yet. List the current directory to verify the file is present and learn how to inspect project contents."
      ],
      "check": "What does ls show?",
      "links": [
        8
      ],
      "command": "ls",
      "output": "Expected:\npom.xml",
      "focus": null,
      "eventId": "terminal:9"
    },
    {
      "id": 10,
      "title": "Write the first Maven XML tags",
      "phase": "Project foundations",
      "path": "pom.xml",
      "snapshot": "<project>\n</project>\n",
      "highlight": [
        [
          1,
          2
        ]
      ],
      "goal": "Write the first Maven XML tags",
      "mentor": [
        "The empty pom.xml file exists in our project. Write its first opening and closing project tags so Maven configuration has a definite structure for the next steps."
      ],
      "check": "Which tag closes the project?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 11,
      "title": "Read the saved Maven file",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Read the saved Maven file",
      "mentor": [
        "Once the first XML tags are typed and saved, use the terminal to read the file back. This checks that the editor really saved the expected source."
      ],
      "check": "What does cat do when given a text file?",
      "links": [
        10
      ],
      "command": "cat pom.xml",
      "output": "Expected:\n<project>\n</project>",
      "focus": null,
      "eventId": "terminal:10"
    },
    {
      "id": 12,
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
        10
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 13,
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
        12
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 14,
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
        13
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 15,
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
        14
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 16,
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
        14,
        15
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 17,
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
        16
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 18,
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
        17
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 19,
      "title": "Create Java source folders",
      "phase": "Start the application",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create Java source folders",
      "mentor": [
        "The Java source belongs inside the Maven folder tree. Create src/main/java/com/gradstudio/hello now, including missing parent directories, so the next file has the correct location."
      ],
      "check": "What does mkdir -p do for HelloApplication.java?",
      "links": [
        18
      ],
      "command": "mkdir -p src/main/java/com/gradstudio/hello",
      "output": "Expected: no output; the entire folder path exists.",
      "focus": null,
      "eventId": "terminal:11"
    },
    {
      "id": 20,
      "title": "Create empty HelloApplication.java",
      "phase": "Start the application",
      "path": "src/main/java/com/gradstudio/hello/HelloApplication.java",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty HelloApplication.java",
      "mentor": [
        "We have the correct parent directory ready for HelloApplication.java. Create the empty file from the terminal, then save the source in the editor when its code step arrives."
      ],
      "check": "What does touch do for HelloApplication.java?",
      "links": [
        19
      ],
      "command": "touch src/main/java/com/gradstudio/hello/HelloApplication.java",
      "output": "Expected: an empty HelloApplication.java file is created in the project.",
      "focus": null,
      "eventId": "file:src/main/java/com/gradstudio/hello/HelloApplication.java"
    },
    {
      "id": 21,
      "title": "Write the package declaration in HelloApplication.java",
      "phase": "Start the application",
      "path": "src/main/java/com/gradstudio/hello/HelloApplication.java",
      "snapshot": "package com.gradstudio.hello;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Write the package declaration in HelloApplication.java",
      "mentor": [
        "The empty HelloApplication.java file now exists in the expected folder. Add the package declaration first, so Java knows the named group this source file belongs to."
      ],
      "check": "Why does the folder include com/gradstudio/hello?",
      "links": [
        18
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:9"
    },
    {
      "id": 22,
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
        21,
        16
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 23,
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
        22
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 24,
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
        23,
        16
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 25,
      "title": "Create empty HelloController.java",
      "phase": "Create the first endpoint",
      "path": "src/main/java/com/gradstudio/hello/HelloController.java",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty HelloController.java",
      "mentor": [
        "We have the correct parent directory ready for HelloController.java. Create the empty file from the terminal, then save the source in the editor when its code step arrives."
      ],
      "check": "What does touch do for HelloController.java?",
      "links": [
        24
      ],
      "command": "touch src/main/java/com/gradstudio/hello/HelloController.java",
      "output": "Expected: an empty HelloController.java file is created in the project.",
      "focus": null,
      "eventId": "file:src/main/java/com/gradstudio/hello/HelloController.java"
    },
    {
      "id": 26,
      "title": "Write the package declaration in HelloController.java",
      "phase": "Create the first endpoint",
      "path": "src/main/java/com/gradstudio/hello/HelloController.java",
      "snapshot": "package com.gradstudio.hello;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Write the package declaration in HelloController.java",
      "mentor": [
        "The empty HelloController.java file now exists in the expected folder. Add the package declaration first, so Java knows the named group this source file belongs to."
      ],
      "check": "Which class starts the app and which will receive requests?",
      "links": [
        24
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 27,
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
        26
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 28,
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
        27
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 29,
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
        28
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 30,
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
        29
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 31,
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
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 32,
      "title": "Create resource folder",
      "phase": "Configure and run",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create resource folder",
      "mentor": [
        "The application settings belongs inside the Maven folder tree. Create src/main/resources now, including missing parent directories, so the next file has the correct location."
      ],
      "check": "What does mkdir -p do for application.properties?",
      "links": [
        31
      ],
      "command": "mkdir -p src/main/resources",
      "output": "Expected: no output; the entire folder path exists.",
      "focus": null,
      "eventId": "terminal:14"
    },
    {
      "id": 33,
      "title": "Create empty application.properties",
      "phase": "Configure and run",
      "path": "src/main/resources/application.properties",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty application.properties",
      "mentor": [
        "We have the correct parent directory ready for application.properties. Create the empty file from the terminal, then save the source in the editor when its code step arrives."
      ],
      "check": "What does touch do for application.properties?",
      "links": [
        32
      ],
      "command": "touch src/main/resources/application.properties",
      "output": "Expected: an empty application.properties file is created in the project.",
      "focus": null,
      "eventId": "file:src/main/resources/application.properties"
    },
    {
      "id": 34,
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
        24
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 35,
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
        34,
        29
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 36,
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
        24,
        31,
        35
      ],
      "command": "mvn spring-boot:run",
      "output": "Expected: Spring Boot starts HelloApplication.\nEmbedded Tomcat listens on port 8080.\nServer stays running.\nUse a second terminal for requests. Press Ctrl+C in the server terminal when finished.",
      "focus": 24,
      "eventId": "step:21"
    },
    {
      "id": 37,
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
        36,
        31
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' http://localhost:8080/hello",
      "output": "Hello, World!\nHTTP 200",
      "focus": 31,
      "eventId": "step:22"
    },
    {
      "id": 38,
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
        37
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' 'http://localhost:8080/hello?name=Sam'",
      "output": "Hello, Sam!\nHTTP 200",
      "focus": 31,
      "eventId": "step:23"
    },
    {
      "id": 39,
      "title": "Create Java test folders",
      "phase": "Test the endpoint",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create Java test folders",
      "mentor": [
        "The test source belongs inside the Maven folder tree. Create src/test/java/com/gradstudio/hello now, including missing parent directories, so the next file has the correct location."
      ],
      "check": "What does mkdir -p do for HelloControllerTest.java?",
      "links": [
        38
      ],
      "command": "mkdir -p src/test/java/com/gradstudio/hello",
      "output": "Expected: no output; the entire folder path exists.",
      "focus": null,
      "eventId": "terminal:16"
    },
    {
      "id": 40,
      "title": "Create empty HelloControllerTest.java",
      "phase": "Test the endpoint",
      "path": "src/test/java/com/gradstudio/hello/HelloControllerTest.java",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty HelloControllerTest.java",
      "mentor": [
        "We have the correct parent directory ready for HelloControllerTest.java. Create the empty file from the terminal, then save the source in the editor when its code step arrives."
      ],
      "check": "What does touch do for HelloControllerTest.java?",
      "links": [
        39
      ],
      "command": "touch src/test/java/com/gradstudio/hello/HelloControllerTest.java",
      "output": "Expected: an empty HelloControllerTest.java file is created in the project.",
      "focus": null,
      "eventId": "file:src/test/java/com/gradstudio/hello/HelloControllerTest.java"
    },
    {
      "id": 41,
      "title": "Write the package declaration in HelloControllerTest.java",
      "phase": "Test the endpoint",
      "path": "src/test/java/com/gradstudio/hello/HelloControllerTest.java",
      "snapshot": "package com.gradstudio.hello;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Write the package declaration in HelloControllerTest.java",
      "mentor": [
        "The empty HelloControllerTest.java file now exists in the expected folder. Add the package declaration first, so Java knows the named group this source file belongs to."
      ],
      "check": "Why keep tests separate from main code?",
      "links": [
        17,
        38
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 42,
      "title": "Inspect the Java source files",
      "phase": "Test the endpoint",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the Java source files",
      "mentor": [
        "Our application and test source trees are now present. Use find to inspect every regular file beneath src, confirming the hierarchy Maven will use for its build."
      ],
      "check": "What does find src -type f select?",
      "links": [
        41
      ],
      "command": "find src -type f",
      "output": "Expected file paths (order may vary):\nsrc/main/java/com/gradstudio/hello/HelloApplication.java\nsrc/main/java/com/gradstudio/hello/HelloController.java\nsrc/main/resources/application.properties\nsrc/test/java/com/gradstudio/hello/HelloControllerTest.java",
      "focus": null,
      "eventId": "terminal:18"
    },
    {
      "id": 43,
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
        41,
        22
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 44,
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
        43
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 45,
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
        44
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 46,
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
        45,
        37,
        31
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 47,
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
        46,
        38
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 48,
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
        47
      ],
      "command": "mvn test",
      "output": "Expected: Tests run: 2, Failures: 0, Errors: 0\nBUILD SUCCESS",
      "focus": 47,
      "eventId": "step:30"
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
        "Practice terminal navigation, create directories and files, and verify the tools",
        "Create the Maven project and Java entry point",
        "Connect a URL to a method and accept input",
        "Start the local server and inspect responses",
        "Write tests that protect the expected behavior"
      ],
      "prerequisites": "No Spring Boot experience needed. Follow the replay directly. Run the actual project locally with Java 17+ and Maven if you want to practice. For terminal steps, use Bash (Git Bash on Windows, macOS or Linux). Start in a fresh directory; VS Code command-line launcher is optional. Save each code edit before reading or running the file.",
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
        ],
        [
          "Terminal",
          "Bash / Git Bash",
          "Learn pwd, mkdir, cd, touch, ls, cat and find."
        ]
      ]
    }
  },
  "review": {
    "id": 50,
    "title": "Learning and confidence checklist",
    "description": "Reflect on what you can explain or do without help. Check only the skills you feel confident about, and revisit any unchecked topics.",
    "items": [
      {
        "id": "terminal-basics",
        "label": "I can locate my working directory, create project folders and files, and verify them from a terminal.",
        "step": 2
      },
      {
        "id": "client-api",
        "label": "I can explain what a backend API does and how a client sends a request.",
        "step": 0
      },
      {
        "id": "maven",
        "label": "I can explain why a Java project uses Maven and pom.xml.",
        "step": 10
      },
      {
        "id": "dependencies",
        "label": "I can describe how Spring Boot dependencies add web and testing support.",
        "step": 16
      },
      {
        "id": "java-structure",
        "label": "I can identify a Java package, class and main method.",
        "step": 21
      },
      {
        "id": "spring-start",
        "label": "I can explain how SpringApplication.run starts a Spring Boot application.",
        "step": 24
      },
      {
        "id": "rest-controller",
        "label": "I can create a REST controller and map a GET request to a URL.",
        "step": 27
      },
      {
        "id": "parameters",
        "label": "I can accept a query parameter and return a personalized greeting.",
        "step": 30
      },
      {
        "id": "configuration",
        "label": "I can configure the application name and local server port.",
        "step": 34
      },
      {
        "id": "server",
        "label": "I can start the application with Maven and send a GET request using curl.",
        "step": 36
      },
      {
        "id": "response",
        "label": "I can identify an HTTP response body and explain status 200.",
        "step": 37
      },
      {
        "id": "automated-tests",
        "label": "I can explain how JUnit and MockMvc test an API without a separate web server.",
        "step": 44
      },
      {
        "id": "test-run",
        "label": "I can read API test assertions and run the automated tests with Maven.",
        "step": 46
      }
    ]
  },
  "result": {
    "id": 49,
    "title": "Your finished backend in action",
    "description": "You built a Java backend that receives an HTTP request and returns a greeting. Here is what the client sees when it calls your finished API.",
    "examples": [
      {
        "title": "Default greeting",
        "url": "http://localhost:8080/hello",
        "method": "GET",
        "status": "200 OK",
        "body": "Hello, World!",
        "step": 37
      },
      {
        "title": "Personalized greeting",
        "url": "http://localhost:8080/hello?name=Sam",
        "method": "GET",
        "status": "200 OK",
        "body": "Hello, Sam!",
        "step": 38
      }
    ],
    "tests": {
      "command": "mvn test",
      "total": 2,
      "failures": 0,
      "errors": 0,
      "result": "BUILD SUCCESS",
      "step": 48
    },
    "note": "These are the expected responses and test output demonstrated in the replay. To reproduce them, run the actual Java project locally."
  }
};
