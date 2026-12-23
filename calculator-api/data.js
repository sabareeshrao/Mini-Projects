globalThis.MINI_PROJECT={
  "title": "Calculator REST API",
  "projectId": "calculator-api",
  "stack": [
    "Java 17",
    "Spring Boot",
    "Maven",
    "JUnit"
  ],
  "files": [
    "pom.xml",
    "src/main/java/com/gradstudio/calculator/CalculatorApplication.java",
    "src/main/java/com/gradstudio/calculator/CalculatorController.java",
    "src/main/resources/application.properties",
    "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java"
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
      "command": "mkdir calculator-api",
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
      "command": "cd calculator-api",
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
      "output": "Expected: the displayed path ends in /calculator-api.",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>calculator-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n</project>\n",
      "highlight": [
        [
          7,
          9
        ]
      ],
      "goal": "Give our project an identity.",
      "mentor": [
        "groupId is a group name, artifactId is the name of this project, and version identifies this build. We choose calculator-api because that is what we are making.",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>calculator-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n</project>\n",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>calculator-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n</project>\n",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>calculator-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n    <dependencies>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-web</artifactId>\n        </dependency>\n    </dependencies>\n\n</project>\n",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>calculator-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n    <dependencies>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-web</artifactId>\n        </dependency>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-test</artifactId>\n            <scope>test</scope>\n        </dependency>\n    </dependencies>\n\n</project>\n",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>calculator-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n    <dependencies>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-web</artifactId>\n        </dependency>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-test</artifactId>\n            <scope>test</scope>\n        </dependency>\n    </dependencies>\n\n    <build>\n        <plugins>\n            <plugin>\n                <groupId>org.springframework.boot</groupId>\n                <artifactId>spring-boot-maven-plugin</artifactId>\n            </plugin>\n        </plugins>\n    </build>\n</project>\n",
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
        "The Java source belongs inside the Maven folder tree. Create src/main/java/com/gradstudio/calculator now, including missing parent directories, so the next file has the correct location."
      ],
      "check": "What does mkdir -p do for CalculatorApplication.java?",
      "links": [
        18
      ],
      "command": "mkdir -p src/main/java/com/gradstudio/calculator",
      "output": "Expected: no output; the entire folder path exists.",
      "focus": null,
      "eventId": "terminal:11"
    },
    {
      "id": 20,
      "title": "Create empty CalculatorApplication.java",
      "phase": "Start the application",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorApplication.java",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty CalculatorApplication.java",
      "mentor": [
        "We have the correct parent directory ready for CalculatorApplication.java. Create the empty file from the terminal, then save the source in the editor when its code step arrives."
      ],
      "check": "What does touch do for CalculatorApplication.java?",
      "links": [
        19
      ],
      "command": "touch src/main/java/com/gradstudio/calculator/CalculatorApplication.java",
      "output": "Expected: an empty CalculatorApplication.java file is created in the project.",
      "focus": null,
      "eventId": "file:src/main/java/com/gradstudio/calculator/CalculatorApplication.java"
    },
    {
      "id": 21,
      "title": "Write the package declaration in CalculatorApplication.java",
      "phase": "Start the application",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorApplication.java",
      "snapshot": "package com.gradstudio.calculator;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Write the package declaration in CalculatorApplication.java",
      "mentor": [
        "The empty CalculatorApplication.java file now exists in the expected folder. Add the package declaration first, so Java knows the named group this source file belongs to."
      ],
      "check": "Why does the folder include com/gradstudio/calculator?",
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
      "path": "src/main/java/com/gradstudio/calculator/CalculatorApplication.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\n\n@SpringBootApplication\npublic class CalculatorApplication {\n}\n",
      "highlight": [
        [
          3,
          7
        ]
      ],
      "goal": "Introduce the class and first annotation.",
      "mentor": [
        "A class is a named container for Java code. CalculatorApplication is our application class. @SpringBootApplication is an annotation—a marker Spring Boot reads. import lets us use its short name.",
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
      "path": "src/main/java/com/gradstudio/calculator/CalculatorApplication.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\n\n@SpringBootApplication\npublic class CalculatorApplication {\n\n    public static void main(String[] args) {\n    }\n}\n",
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
      "path": "src/main/java/com/gradstudio/calculator/CalculatorApplication.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.boot.SpringApplication;\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\n\n@SpringBootApplication\npublic class CalculatorApplication {\n\n    public static void main(String[] args) {\n        SpringApplication.run(CalculatorApplication.class, args);\n    }\n}\n",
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
        "We import SpringApplication and call SpringApplication.run inside main. CalculatorApplication.class tells Spring which application configuration to use. args passes along startup arguments.",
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
      "title": "Create empty CalculatorController.java",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty CalculatorController.java",
      "mentor": [
        "We have the correct parent directory ready for CalculatorController.java. Create the empty file from the terminal, then save the source in the editor when its code step arrives."
      ],
      "check": "What does touch do for CalculatorController.java?",
      "links": [
        24
      ],
      "command": "touch src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "output": "Expected: an empty CalculatorController.java file is created in the project.",
      "focus": null,
      "eventId": "file:src/main/java/com/gradstudio/calculator/CalculatorController.java"
    },
    {
      "id": 26,
      "title": "Write the package declaration in CalculatorController.java",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Write the package declaration in CalculatorController.java",
      "mentor": [
        "The empty CalculatorController.java file now exists in the expected folder. Add the package declaration first, so Java knows the named group this source file belongs to."
      ],
      "check": "Why keep calculations in a controller instead of main?",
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
      "title": "Register a REST controller",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class CalculatorController {\n}\n",
      "highlight": [
        [
          2,
          7
        ]
      ],
      "goal": "Register a REST controller",
      "mentor": [
        "The new file belongs to our project, but Spring does not yet know its job. Marking the class as a REST controller lets Spring discover our upcoming API."
      ],
      "check": "What makes a class a REST controller in Spring?",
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
      "title": "Create a starter calculation method",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class CalculatorController {\n\n    public double calculate() {\n        return 0;\n    }\n}\n",
      "highlight": [
        [
          7,
          10
        ]
      ],
      "goal": "Create a starter calculation method",
      "mentor": [
        "Before connecting a web request, we will create a small Java method that returns a number. The temporary zero lets us see the method structure before adding inputs."
      ],
      "check": "Why use double instead of int for a calculator result?",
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
      "title": "Expose the /calculate endpoint",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class CalculatorController {\n\n    @GetMapping(\"/calculate\")\n    public double calculate() {\n        return 0;\n    }\n}\n",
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
      "goal": "Expose the /calculate endpoint",
      "mentor": [
        "The Java method now exists, but a client needs a URL to reach it. We will connect the method to GET requests using the same routing idea from Hello REST API."
      ],
      "check": "What is an endpoint URL path?",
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
      "title": "Accept two numeric inputs",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class CalculatorController {\n\n    @GetMapping(\"/calculate\")\n    public double calculate(\n            @RequestParam(name = \"a\") double a,\n            @RequestParam(name = \"b\") double b) {\n        return 0;\n    }\n}\n",
      "highlight": [
        [
          4,
          4
        ],
        [
          11,
          13
        ]
      ],
      "goal": "Accept two numeric inputs",
      "mentor": [
        "Our endpoint can receive a request, but it cannot yet calculate anything useful. We will read two numbers from the URL and let Spring turn their text into Java numbers."
      ],
      "check": "What is a required query parameter?",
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
      "title": "Add the first two numbers",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class CalculatorController {\n\n    @GetMapping(\"/calculate\")\n    public double calculate(\n            @RequestParam(name = \"a\") double a,\n            @RequestParam(name = \"b\") double b) {\n        return a + b;\n    }\n}\n",
      "highlight": [
        [
          14,
          14
        ]
      ],
      "goal": "Add the first two numbers",
      "mentor": [
        "The two parameters are now available inside the method. Instead of returning the temporary zero, we will add the numbers so the endpoint returns its first useful calculation."
      ],
      "check": "What does the + operator do with two double values?",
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
      "title": "Accept the operation name",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class CalculatorController {\n\n    @GetMapping(\"/calculate\")\n    public double calculate(\n            @RequestParam(name = \"operation\") String operation,\n            @RequestParam(name = \"a\") double a,\n            @RequestParam(name = \"b\") double b) {\n        return a + b;\n    }\n}\n",
      "highlight": [
        [
          12,
          12
        ]
      ],
      "goal": "Accept the operation name",
      "mentor": [
        "Addition works, but we want one URL to support several calculations. We will accept an operation name first, while the method still performs addition until we introduce the selection logic."
      ],
      "check": "Why pass the operation as a query parameter?",
      "links": [
        31
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 33,
      "title": "Prepare helpful HTTP errors",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\nimport org.springframework.web.server.ResponseStatusException;\n\n@RestController\npublic class CalculatorController {\n\n    @GetMapping(\"/calculate\")\n    public double calculate(\n            @RequestParam(name = \"operation\") String operation,\n            @RequestParam(name = \"a\") double a,\n            @RequestParam(name = \"b\") double b) {\n        return a + b;\n    }\n}\n",
      "highlight": [
        [
          3,
          3
        ],
        [
          7,
          7
        ]
      ],
      "goal": "Prepare helpful HTTP errors",
      "mentor": [
        "A client can send an operation we do not support. Before choosing calculations, we will import Spring tools that let us return a clear HTTP error instead of an unexpected server failure."
      ],
      "check": "What is HTTP status 400?",
      "links": [
        32
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 34,
      "title": "Choose the operation with switch",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\nimport org.springframework.web.server.ResponseStatusException;\n\n@RestController\npublic class CalculatorController {\n\n    @GetMapping(\"/calculate\")\n    public double calculate(\n            @RequestParam(name = \"operation\") String operation,\n            @RequestParam(name = \"a\") double a,\n            @RequestParam(name = \"b\") double b) {\n        return switch (operation) {\n            case \"add\" -> a + b;\n            default -> throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Unknown operation\");\n        };\n    }\n}\n",
      "highlight": [
        [
          17,
          20
        ]
      ],
      "goal": "Choose the operation with switch",
      "mentor": [
        "We now have the operation name, two numbers and error tools. A switch lets Java choose a result for each operation and reject names that we have not implemented."
      ],
      "check": "What is a switch expression in Java?",
      "links": [
        33
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 35,
      "title": "Add the subtraction operation",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\nimport org.springframework.web.server.ResponseStatusException;\n\n@RestController\npublic class CalculatorController {\n\n    @GetMapping(\"/calculate\")\n    public double calculate(\n            @RequestParam(name = \"operation\") String operation,\n            @RequestParam(name = \"a\") double a,\n            @RequestParam(name = \"b\") double b) {\n        return switch (operation) {\n            case \"add\" -> a + b;\n            case \"subtract\" -> a - b;\n            default -> throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Unknown operation\");\n        };\n    }\n}\n",
      "highlight": [
        [
          19,
          19
        ]
      ],
      "goal": "Add the subtraction operation",
      "mentor": [
        "Our switch handles addition and rejects unknown names. We can extend the same decision structure by adding one case that subtracts the second number from the first."
      ],
      "check": "Why does operand order matter in subtraction?",
      "links": [
        34
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 36,
      "title": "Add the multiplication operation",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\nimport org.springframework.web.server.ResponseStatusException;\n\n@RestController\npublic class CalculatorController {\n\n    @GetMapping(\"/calculate\")\n    public double calculate(\n            @RequestParam(name = \"operation\") String operation,\n            @RequestParam(name = \"a\") double a,\n            @RequestParam(name = \"b\") double b) {\n        return switch (operation) {\n            case \"add\" -> a + b;\n            case \"subtract\" -> a - b;\n            case \"multiply\" -> a * b;\n            default -> throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Unknown operation\");\n        };\n    }\n}\n",
      "highlight": [
        [
          20,
          20
        ]
      ],
      "goal": "Add the multiplication operation",
      "mentor": [
        "We have two working cases without creating another endpoint. Multiplication follows the same pattern, so we add only a new case and keep the existing request contract unchanged."
      ],
      "check": "Which Java operator multiplies two numbers?",
      "links": [
        35
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 37,
      "title": "Create a division helper",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\nimport org.springframework.web.server.ResponseStatusException;\n\n@RestController\npublic class CalculatorController {\n\n    @GetMapping(\"/calculate\")\n    public double calculate(\n            @RequestParam(name = \"operation\") String operation,\n            @RequestParam(name = \"a\") double a,\n            @RequestParam(name = \"b\") double b) {\n        return switch (operation) {\n            case \"add\" -> a + b;\n            case \"subtract\" -> a - b;\n            case \"multiply\" -> a * b;\n            default -> throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Unknown operation\");\n        };\n    }\n\n    private double divide(double a, double b) {\n        return a / b;\n    }\n}\n",
      "highlight": [
        [
          24,
          27
        ]
      ],
      "goal": "Create a division helper",
      "mentor": [
        "Division needs an extra check that the other operations do not need. We will put division in a small helper method so the switch remains easy to read."
      ],
      "check": "Why use a private helper method?",
      "links": [
        36
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 38,
      "title": "Reject division by zero",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\nimport org.springframework.web.server.ResponseStatusException;\n\n@RestController\npublic class CalculatorController {\n\n    @GetMapping(\"/calculate\")\n    public double calculate(\n            @RequestParam(name = \"operation\") String operation,\n            @RequestParam(name = \"a\") double a,\n            @RequestParam(name = \"b\") double b) {\n        return switch (operation) {\n            case \"add\" -> a + b;\n            case \"subtract\" -> a - b;\n            case \"multiply\" -> a * b;\n            default -> throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Unknown operation\");\n        };\n    }\n\n    private double divide(double a, double b) {\n        if (b == 0.0) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Cannot divide by zero\");\n        }\n        return a / b;\n    }\n}\n",
      "highlight": [
        [
          26,
          28
        ]
      ],
      "goal": "Reject division by zero",
      "mentor": [
        "The division helper can divide ordinary numbers, but zero is not a valid divisor for this API. We will reject that input before Java performs the division."
      ],
      "check": "Why must a calculator check for division by zero?",
      "links": [
        37
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 39,
      "title": "Connect division to the switch",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\nimport org.springframework.web.server.ResponseStatusException;\n\n@RestController\npublic class CalculatorController {\n\n    @GetMapping(\"/calculate\")\n    public double calculate(\n            @RequestParam(name = \"operation\") String operation,\n            @RequestParam(name = \"a\") double a,\n            @RequestParam(name = \"b\") double b) {\n        return switch (operation) {\n            case \"add\" -> a + b;\n            case \"subtract\" -> a - b;\n            case \"multiply\" -> a * b;\n            case \"divide\" -> divide(a, b);\n            default -> throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Unknown operation\");\n        };\n    }\n\n    private double divide(double a, double b) {\n        if (b == 0.0) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Cannot divide by zero\");\n        }\n        return a / b;\n    }\n}\n",
      "highlight": [
        [
          21,
          21
        ]
      ],
      "goal": "Connect division to the switch",
      "mentor": [
        "The division helper now handles the zero case safely. We can connect the divide operation to that helper, completing the four expected arithmetic commands in our endpoint."
      ],
      "check": "How does a method call help reuse code?",
      "links": [
        38
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 40,
      "title": "Validate the numeric inputs",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\nimport org.springframework.web.server.ResponseStatusException;\n\n@RestController\npublic class CalculatorController {\n\n    @GetMapping(\"/calculate\")\n    public double calculate(\n            @RequestParam(name = \"operation\") String operation,\n            @RequestParam(name = \"a\") double a,\n            @RequestParam(name = \"b\") double b) {\n        if (!Double.isFinite(a) || !Double.isFinite(b)) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Use finite numbers\");\n        }\n        return switch (operation) {\n            case \"add\" -> a + b;\n            case \"subtract\" -> a - b;\n            case \"multiply\" -> a * b;\n            case \"divide\" -> divide(a, b);\n            default -> throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Unknown operation\");\n        };\n    }\n\n    private double divide(double a, double b) {\n        if (b == 0.0) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Cannot divide by zero\");\n        }\n        return a / b;\n    }\n}\n",
      "highlight": [
        [
          17,
          19
        ]
      ],
      "goal": "Validate the numeric inputs",
      "mentor": [
        "Java doubles also have special values such as infinity and NaN, which are not ordinary calculator inputs. We will reject nonfinite numbers before selecting an operation."
      ],
      "check": "What does Double.isFinite check?",
      "links": [
        39
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 41,
      "title": "Store the calculated result",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\nimport org.springframework.web.server.ResponseStatusException;\n\n@RestController\npublic class CalculatorController {\n\n    @GetMapping(\"/calculate\")\n    public double calculate(\n            @RequestParam(name = \"operation\") String operation,\n            @RequestParam(name = \"a\") double a,\n            @RequestParam(name = \"b\") double b) {\n        if (!Double.isFinite(a) || !Double.isFinite(b)) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Use finite numbers\");\n        }\n        double result = switch (operation) {\n            case \"add\" -> a + b;\n            case \"subtract\" -> a - b;\n            case \"multiply\" -> a * b;\n            case \"divide\" -> divide(a, b);\n            default -> throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Unknown operation\");\n        };\n    }\n\n    private double divide(double a, double b) {\n        if (b == 0.0) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Cannot divide by zero\");\n        }\n        return a / b;\n    }\n}\n",
      "highlight": [
        [
          20,
          20
        ]
      ],
      "goal": "Store the calculated result",
      "mentor": [
        "All operations and input validation are in place. Instead of returning directly from the switch, we will store the answer so we can check it before responding."
      ],
      "check": "Why store a result in a variable before returning it?",
      "links": [
        40
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 42,
      "title": "Validate and return the final result",
      "phase": "Build the calculator",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\nimport org.springframework.web.server.ResponseStatusException;\n\n@RestController\npublic class CalculatorController {\n\n    @GetMapping(\"/calculate\")\n    public double calculate(\n            @RequestParam(name = \"operation\") String operation,\n            @RequestParam(name = \"a\") double a,\n            @RequestParam(name = \"b\") double b) {\n        if (!Double.isFinite(a) || !Double.isFinite(b)) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Use finite numbers\");\n        }\n        double result = switch (operation) {\n            case \"add\" -> a + b;\n            case \"subtract\" -> a - b;\n            case \"multiply\" -> a * b;\n            case \"divide\" -> divide(a, b);\n            default -> throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Unknown operation\");\n        };\n        if (!Double.isFinite(result)) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Result is out of range\");\n        }\n        return result;\n    }\n\n    private double divide(double a, double b) {\n        if (b == 0.0) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Cannot divide by zero\");\n        }\n        return a / b;\n    }\n}\n",
      "highlight": [
        [
          27,
          30
        ]
      ],
      "goal": "Validate and return the final result",
      "mentor": [
        "A very large calculation can exceed the range of a double, even if both inputs are finite. We will check the stored result and return it only when valid."
      ],
      "check": "Can finite double inputs produce infinity?",
      "links": [
        41
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 43,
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
        42
      ],
      "command": "mkdir -p src/main/resources",
      "output": "Expected: no output; the entire folder path exists.",
      "focus": null,
      "eventId": "terminal:14"
    },
    {
      "id": 44,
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
        43
      ],
      "command": "touch src/main/resources/application.properties",
      "output": "Expected: an empty application.properties file is created in the project.",
      "focus": null,
      "eventId": "file:src/main/resources/application.properties"
    },
    {
      "id": 45,
      "title": "Name the calculator application",
      "phase": "Configure and run",
      "path": "src/main/resources/application.properties",
      "snapshot": "spring.application.name=calculator-api\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Name the calculator application",
      "mentor": [
        "The controller is now ready to perform calculations. We will put the name of this separate application in its own configuration file, just as in our first mini project."
      ],
      "check": "What is a Spring Boot application property?",
      "links": [
        42
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 46,
      "title": "Choose local port 8081",
      "phase": "Configure and run",
      "path": "src/main/resources/application.properties",
      "snapshot": "spring.application.name=calculator-api\nserver.port=8081\n",
      "highlight": [
        [
          2,
          2
        ]
      ],
      "goal": "Choose local port 8081",
      "mentor": [
        "The first mini project used port 8080. We will use 8081 for this standalone calculator so its local server can be distinguished from the greeting API."
      ],
      "check": "Can two applications listen on the same port at the same time?",
      "links": [
        45
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 47,
      "title": "Start the calculator server",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorApplication.java",
      "snapshot": null,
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
      "goal": "Start the calculator server",
      "mentor": [
        "Our Java source and settings are complete. In a real terminal, Maven can start the Spring Boot server on port 8081, ready for us to send calculation requests."
      ],
      "check": "Where should you run mvn spring-boot:run?",
      "links": [
        24
      ],
      "command": "mvn spring-boot:run",
      "output": "Expected: Spring Boot starts CalculatorApplication.\nEmbedded Tomcat listens on port 8081.\nServer stays running.\nUse a second terminal for requests. Press Ctrl+C in the server terminal when finished.",
      "focus": 24,
      "eventId": "step:32"
    },
    {
      "id": 48,
      "title": "Test addition",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": null,
      "highlight": [
        [
          17,
          20
        ]
      ],
      "goal": "Test addition",
      "mentor": [
        "The server is running in the local walkthrough. Our first client request sends the add operation and two numbers, so we can see the API calculate their sum."
      ],
      "check": "What does a successful numeric API response contain?",
      "links": [
        34
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' 'http://localhost:8081/calculate?operation=add&a=8&b=2'",
      "output": "10.0\nHTTP 200",
      "focus": 34,
      "eventId": "step:33"
    },
    {
      "id": 49,
      "title": "Test subtraction",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": null,
      "highlight": [
        [
          19,
          19
        ]
      ],
      "goal": "Test subtraction",
      "mentor": [
        "We have seen the addition response. Without changing the URL path, we will change only the operation parameter to confirm the same endpoint chooses subtraction correctly."
      ],
      "check": "How does a server distinguish two requests to the same path?",
      "links": [
        35
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' 'http://localhost:8081/calculate?operation=subtract&a=8&b=2'",
      "output": "6.0\nHTTP 200",
      "focus": 35,
      "eventId": "step:34"
    },
    {
      "id": 50,
      "title": "Test multiplication",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": null,
      "highlight": [
        [
          20,
          20
        ]
      ],
      "goal": "Test multiplication",
      "mentor": [
        "Our switch handles multiple cases. Let us request multiplication now to confirm that the controller selects the correct arithmetic behavior instead of always performing addition."
      ],
      "check": "Why should a test use distinguishable expected outputs?",
      "links": [
        36
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' 'http://localhost:8081/calculate?operation=multiply&a=8&b=2'",
      "output": "16.0\nHTTP 200",
      "focus": 36,
      "eventId": "step:35"
    },
    {
      "id": 51,
      "title": "Test decimal division",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": null,
      "highlight": [
        [
          21,
          21
        ]
      ],
      "goal": "Test decimal division",
      "mentor": [
        "Division should preserve fractional results. This request divides seven by two, demonstrating why we used double rather than restricting the calculator to whole-number return values."
      ],
      "check": "Why does 7 divided by 2 return 3.5 here?",
      "links": [
        39
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' 'http://localhost:8081/calculate?operation=divide&a=7&b=2'",
      "output": "3.5\nHTTP 200",
      "focus": 39,
      "eventId": "step:36"
    },
    {
      "id": 52,
      "title": "Check a rejected calculation",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/calculator/CalculatorController.java",
      "snapshot": null,
      "highlight": [
        [
          26,
          28
        ]
      ],
      "goal": "Check a rejected calculation",
      "mentor": [
        "A useful API must also handle mistakes from its clients. We will send a zero divisor and inspect the HTTP status, confirming that the guard rejects the request."
      ],
      "check": "What is the difference between HTTP 200 and 400?",
      "links": [
        38
      ],
      "command": "curl -sS -o /dev/null -w 'HTTP %{http_code}\\n' 'http://localhost:8081/calculate?operation=divide&a=7&b=0'",
      "output": "HTTP 400",
      "focus": 38,
      "eventId": "step:37"
    },
    {
      "id": 53,
      "title": "Create Java test folders",
      "phase": "Verify the calculator",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create Java test folders",
      "mentor": [
        "The test source belongs inside the Maven folder tree. Create src/test/java/com/gradstudio/calculator now, including missing parent directories, so the next file has the correct location."
      ],
      "check": "What does mkdir -p do for CalculatorControllerTest.java?",
      "links": [
        52
      ],
      "command": "mkdir -p src/test/java/com/gradstudio/calculator",
      "output": "Expected: no output; the entire folder path exists.",
      "focus": null,
      "eventId": "terminal:16"
    },
    {
      "id": 54,
      "title": "Create empty CalculatorControllerTest.java",
      "phase": "Verify the calculator",
      "path": "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty CalculatorControllerTest.java",
      "mentor": [
        "We have the correct parent directory ready for CalculatorControllerTest.java. Create the empty file from the terminal, then save the source in the editor when its code step arrives."
      ],
      "check": "What does touch do for CalculatorControllerTest.java?",
      "links": [
        53
      ],
      "command": "touch src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "output": "Expected: an empty CalculatorControllerTest.java file is created in the project.",
      "focus": null,
      "eventId": "file:src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java"
    },
    {
      "id": 55,
      "title": "Write the package declaration in CalculatorControllerTest.java",
      "phase": "Verify the calculator",
      "path": "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "snapshot": "package com.gradstudio.calculator;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Write the package declaration in CalculatorControllerTest.java",
      "mentor": [
        "The empty CalculatorControllerTest.java file now exists in the expected folder. Add the package declaration first, so Java knows the named group this source file belongs to."
      ],
      "check": "Why use automated tests after manual API checks?",
      "links": [
        52
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 56,
      "title": "Inspect the Java source files",
      "phase": "Verify the calculator",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the Java source files",
      "mentor": [
        "Our application and test source trees are now present. Use find to inspect every regular file beneath src, confirming the hierarchy Maven will use for its build."
      ],
      "check": "What does find src -type f select?",
      "links": [
        55
      ],
      "command": "find src -type f",
      "output": "Expected file paths (order may vary):\nsrc/main/java/com/gradstudio/calculator/CalculatorApplication.java\nsrc/main/java/com/gradstudio/calculator/CalculatorController.java\nsrc/main/resources/application.properties\nsrc/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "focus": null,
      "eventId": "terminal:18"
    },
    {
      "id": 57,
      "title": "Load Spring for the tests",
      "phase": "Verify the calculator",
      "path": "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.boot.test.context.SpringBootTest;\n\n@SpringBootTest\nclass CalculatorControllerTest {\n}\n",
      "highlight": [
        [
          2,
          7
        ]
      ],
      "goal": "Load Spring for the tests",
      "mentor": [
        "The empty test file is ready. We will use SpringBootTest to load the configured application so our tests can reach the calculator controller and its framework behavior."
      ],
      "check": "What does @SpringBootTest provide?",
      "links": [
        55
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 58,
      "title": "Prepare the MockMvc test client",
      "phase": "Verify the calculator",
      "path": "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass CalculatorControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n}\n",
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
          11,
          13
        ]
      ],
      "goal": "Prepare the MockMvc test client",
      "mentor": [
        "The tests can load Spring now, but they need a way to send requests. MockMvc performs MVC requests within the test environment without launching a separate HTTP server."
      ],
      "check": "What is MockMvc useful for?",
      "links": [
        57
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 59,
      "title": "Import the test assertions",
      "phase": "Verify the calculator",
      "path": "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass CalculatorControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n}\n",
      "highlight": [
        [
          3,
          3
        ],
        [
          8,
          11
        ]
      ],
      "goal": "Import the test assertions",
      "mentor": [
        "Our test client is prepared. We will import tools for marking test methods, creating GET requests and checking the response status and body expected from our calculator."
      ],
      "check": "What is an assertion in a test?",
      "links": [
        58
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 60,
      "title": "Verify addition automatically",
      "phase": "Verify the calculator",
      "path": "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass CalculatorControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n\n    @Test\n    void addsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"10.0\"));\n    }\n}\n",
      "highlight": [
        [
          19,
          26
        ]
      ],
      "goal": "Verify addition automatically",
      "mentor": [
        "Our first automated test will reproduce the addition request we tried manually. It verifies the status and exact numeric response without relying on a person reading terminal output."
      ],
      "check": "What does status().isOk() check?",
      "links": [
        59
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 61,
      "title": "Verify subtraction automatically",
      "phase": "Verify the calculator",
      "path": "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass CalculatorControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n\n    @Test\n    void addsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"10.0\"));\n    }\n\n    @Test\n    void subtractsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"subtract\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"6.0\"));\n    }\n}\n",
      "highlight": [
        [
          27,
          34
        ]
      ],
      "goal": "Verify subtraction automatically",
      "mentor": [
        "Addition is now protected by a test. We will add a test for subtraction to ensure the calculator chooses the correct switch case and preserves the operand order."
      ],
      "check": "Why test subtraction separately from addition?",
      "links": [
        60
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 62,
      "title": "Verify multiplication automatically",
      "phase": "Verify the calculator",
      "path": "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass CalculatorControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n\n    @Test\n    void addsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"10.0\"));\n    }\n\n    @Test\n    void subtractsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"subtract\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"6.0\"));\n    }\n\n    @Test\n    void multipliesNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"multiply\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"16.0\"));\n    }\n}\n",
      "highlight": [
        [
          35,
          42
        ]
      ],
      "goal": "Verify multiplication automatically",
      "mentor": [
        "The test suite covers addition and subtraction. We will now verify multiplication using the same request pattern, changing only the operation and expected calculation for this case."
      ],
      "check": "What is a regression test?",
      "links": [
        61
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 63,
      "title": "Verify decimal division",
      "phase": "Verify the calculator",
      "path": "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass CalculatorControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n\n    @Test\n    void addsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"10.0\"));\n    }\n\n    @Test\n    void subtractsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"subtract\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"6.0\"));\n    }\n\n    @Test\n    void multipliesNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"multiply\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"16.0\"));\n    }\n\n    @Test\n    void dividesNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"divide\")\n                        .param(\"a\", \"7\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"3.5\"));\n    }\n}\n",
      "highlight": [
        [
          43,
          50
        ]
      ],
      "goal": "Verify decimal division",
      "mentor": [
        "The division feature should return a fraction when needed. This test checks seven divided by two and protects the decimal response from accidental changes to integer division."
      ],
      "check": "Why test a fractional division result?",
      "links": [
        62
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 64,
      "title": "Verify division-by-zero rejection",
      "phase": "Verify the calculator",
      "path": "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass CalculatorControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n\n    @Test\n    void addsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"10.0\"));\n    }\n\n    @Test\n    void subtractsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"subtract\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"6.0\"));\n    }\n\n    @Test\n    void multipliesNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"multiply\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"16.0\"));\n    }\n\n    @Test\n    void dividesNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"divide\")\n                        .param(\"a\", \"7\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"3.5\"));\n    }\n\n    @Test\n    void rejectsZeroDivisor() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"divide\")\n                        .param(\"a\", \"7\").param(\"b\", \"0\"))\n                .andExpect(status().isBadRequest());\n    }\n}\n",
      "highlight": [
        [
          51,
          57
        ]
      ],
      "goal": "Verify division-by-zero rejection",
      "mentor": [
        "We have covered the four successful operations, but clients can make mistakes. This test sends a zero divisor and checks that the controller rejects the request with HTTP 400."
      ],
      "check": "What is a negative test case?",
      "links": [
        63
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 65,
      "title": "Verify unknown-operation rejection",
      "phase": "Verify the calculator",
      "path": "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass CalculatorControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n\n    @Test\n    void addsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"10.0\"));\n    }\n\n    @Test\n    void subtractsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"subtract\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"6.0\"));\n    }\n\n    @Test\n    void multipliesNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"multiply\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"16.0\"));\n    }\n\n    @Test\n    void dividesNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"divide\")\n                        .param(\"a\", \"7\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"3.5\"));\n    }\n\n    @Test\n    void rejectsZeroDivisor() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"divide\")\n                        .param(\"a\", \"7\").param(\"b\", \"0\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsUnknownOperation() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"power\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isBadRequest());\n    }\n}\n",
      "highlight": [
        [
          58,
          64
        ]
      ],
      "goal": "Verify unknown-operation rejection",
      "mentor": [
        "The calculator supports four named operations. Let us send a different name and verify that the default switch case responds with a client error rather than making up a result."
      ],
      "check": "Why is a default switch case important?",
      "links": [
        64
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 66,
      "title": "Verify nonnumeric input rejection",
      "phase": "Verify the calculator",
      "path": "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass CalculatorControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n\n    @Test\n    void addsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"10.0\"));\n    }\n\n    @Test\n    void subtractsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"subtract\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"6.0\"));\n    }\n\n    @Test\n    void multipliesNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"multiply\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"16.0\"));\n    }\n\n    @Test\n    void dividesNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"divide\")\n                        .param(\"a\", \"7\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"3.5\"));\n    }\n\n    @Test\n    void rejectsZeroDivisor() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"divide\")\n                        .param(\"a\", \"7\").param(\"b\", \"0\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsUnknownOperation() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"power\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsTextInput() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"abc\").param(\"b\", \"2\"))\n                .andExpect(status().isBadRequest());\n    }\n}\n",
      "highlight": [
        [
          65,
          71
        ]
      ],
      "goal": "Verify nonnumeric input rejection",
      "mentor": [
        "The controller expects two numbers, but a client might send text. This test checks that Spring rejects a value that cannot be converted into the required numeric type."
      ],
      "check": "What happens when Spring cannot convert a query parameter to double?",
      "links": [
        65
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 67,
      "title": "Verify missing parameter rejection",
      "phase": "Verify the calculator",
      "path": "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass CalculatorControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n\n    @Test\n    void addsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"10.0\"));\n    }\n\n    @Test\n    void subtractsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"subtract\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"6.0\"));\n    }\n\n    @Test\n    void multipliesNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"multiply\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"16.0\"));\n    }\n\n    @Test\n    void dividesNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"divide\")\n                        .param(\"a\", \"7\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"3.5\"));\n    }\n\n    @Test\n    void rejectsZeroDivisor() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"divide\")\n                        .param(\"a\", \"7\").param(\"b\", \"0\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsUnknownOperation() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"power\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsTextInput() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"abc\").param(\"b\", \"2\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsMissingNumber() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"8\"))\n                .andExpect(status().isBadRequest());\n    }\n}\n",
      "highlight": [
        [
          72,
          78
        ]
      ],
      "goal": "Verify missing parameter rejection",
      "mentor": [
        "Our calculation requires two operands. We will deliberately omit the second one and check that Spring returns a client error rather than running the method with an unknown value."
      ],
      "check": "What happens if a required @RequestParam is missing?",
      "links": [
        66
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 68,
      "title": "Verify nonfinite input rejection",
      "phase": "Verify the calculator",
      "path": "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass CalculatorControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n\n    @Test\n    void addsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"10.0\"));\n    }\n\n    @Test\n    void subtractsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"subtract\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"6.0\"));\n    }\n\n    @Test\n    void multipliesNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"multiply\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"16.0\"));\n    }\n\n    @Test\n    void dividesNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"divide\")\n                        .param(\"a\", \"7\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"3.5\"));\n    }\n\n    @Test\n    void rejectsZeroDivisor() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"divide\")\n                        .param(\"a\", \"7\").param(\"b\", \"0\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsUnknownOperation() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"power\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsTextInput() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"abc\").param(\"b\", \"2\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsMissingNumber() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"8\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsNonfiniteInput() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"NaN\").param(\"b\", \"2\"))\n                .andExpect(status().isBadRequest());\n    }\n}\n",
      "highlight": [
        [
          79,
          85
        ]
      ],
      "goal": "Verify nonfinite input rejection",
      "mentor": [
        "Some double values represent special cases instead of ordinary numbers. We will send NaN as an input to verify the explicit finite-number guard added to the controller."
      ],
      "check": "What does NaN stand for?",
      "links": [
        67
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 69,
      "title": "Verify out-of-range results",
      "phase": "Verify the calculator",
      "path": "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "snapshot": "package com.gradstudio.calculator;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\n\n@SpringBootTest\n@AutoConfigureMockMvc\nclass CalculatorControllerTest {\n\n    @Autowired\n    private MockMvc mvc;\n\n    @Test\n    void addsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"10.0\"));\n    }\n\n    @Test\n    void subtractsNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"subtract\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"6.0\"));\n    }\n\n    @Test\n    void multipliesNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"multiply\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"16.0\"));\n    }\n\n    @Test\n    void dividesNumbers() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"divide\")\n                        .param(\"a\", \"7\").param(\"b\", \"2\"))\n                .andExpect(status().isOk())\n                .andExpect(content().string(\"3.5\"));\n    }\n\n    @Test\n    void rejectsZeroDivisor() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"divide\")\n                        .param(\"a\", \"7\").param(\"b\", \"0\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsUnknownOperation() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"power\")\n                        .param(\"a\", \"8\").param(\"b\", \"2\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsTextInput() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"abc\").param(\"b\", \"2\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsMissingNumber() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"8\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsNonfiniteInput() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"add\")\n                        .param(\"a\", \"NaN\").param(\"b\", \"2\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsOverflow() throws Exception {\n        mvc.perform(get(\"/calculate\").param(\"operation\", \"multiply\")\n                        .param(\"a\", \"1e308\").param(\"b\", \"1e308\"))\n                .andExpect(status().isBadRequest());\n    }\n}\n",
      "highlight": [
        [
          86,
          92
        ]
      ],
      "goal": "Verify out-of-range results",
      "mentor": [
        "Even finite values can produce a result that is too large for a Java double. We will multiply two huge numbers and verify that the result guard rejects overflow."
      ],
      "check": "What is floating-point overflow?",
      "links": [
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 70,
      "title": "Run the complete calculator tests",
      "phase": "Verify the calculator",
      "path": "src/test/java/com/gradstudio/calculator/CalculatorControllerTest.java",
      "snapshot": null,
      "highlight": [
        [
          86,
          92
        ]
      ],
      "goal": "Run the complete calculator tests",
      "mentor": [
        "The suite now checks successful calculations and invalid requests. We will run every test together using Maven, which reports how many checks passed and whether any failures occurred."
      ],
      "check": "Why run the complete test suite before finishing?",
      "links": [
        69
      ],
      "command": "mvn test",
      "output": "Expected: Tests run: 10, Failures: 0, Errors: 0\nBUILD SUCCESS",
      "focus": 69,
      "eventId": "step:52"
    }
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — build a calculator API",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Understand what the calculator API will do before writing Java.",
    "mentor": [
      "A calculator takes two numbers and an operation and returns a result. Instead of buttons on a frontend, our client supplies the values in an HTTP request.",
      "This project extends the greeting API with numeric input, a switch for four operations, validation and automated tests. You will see real example API responses and check your understanding at the end."
    ],
    "check": "How will the client send two numbers to the calculator?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Calculator REST API",
      "description": "Build a backend that adds, subtracts, multiplies and divides two numbers. Clients send the operation and inputs in a URL, and our Java server returns the answer. No database or cloud account is required.",
      "metadata": [
        [
          "Difficulty",
          "Beginner · Project 02",
          "Builds on Hello REST API; concepts are taught again as needed."
        ],
        [
          "Programming language",
          "Java 17",
          "Write numeric calculations and input checks."
        ],
        [
          "Framework",
          "Spring Boot 3.5.0",
          "Accept HTTP requests and return results."
        ],
        [
          "Build tool",
          "Maven",
          "Manage libraries and build the project."
        ],
        [
          "API",
          "REST / HTTP GET",
          "Pass an operation and two numeric query parameters."
        ],
        [
          "Testing",
          "JUnit 5 + MockMvc",
          "Verify calculations and invalid requests."
        ],
        [
          "Tools",
          "Browser / curl",
          "Try the API from your computer."
        ],
        [
          "Infrastructure",
          "Local only · port 8081",
          "No cloud, external API, or database."
        ],
        [
          "Terminal",
          "Bash / Git Bash",
          "Learn pwd, mkdir, cd, touch, ls, cat and find."
        ]
      ],
      "flow": [
        {
          "label": "Client",
          "detail": "Browser / curl"
        },
        {
          "label": "HTTP request",
          "detail": "GET /calculate?operation=add&a=8&b=2"
        },
        {
          "label": "Java backend",
          "detail": "Choose operation and calculate"
        },
        {
          "label": "Response",
          "detail": "200 · 10.0"
        }
      ],
      "examples": [
        {
          "request": "GET /calculate?operation=add&a=8&b=2",
          "status": "200 OK",
          "body": "10.0"
        },
        {
          "request": "GET /calculate?operation=divide&a=7&b=2",
          "status": "200 OK",
          "body": "3.5"
        }
      ],
      "prerequisites": "Familiarity with the first Hello REST API mini-project helps but is not required. Follow setup, develop calculations and validation, run local requests, then verify tests. For live practice, use Java 17+ and Maven. Values use Java double, not exact financial decimal arithmetic. For terminal steps, use Bash (Git Bash on Windows, macOS or Linux). Start in a fresh directory; VS Code command-line launcher is optional. Save each code edit before reading or running the file.",
      "roadmap": [
        "Practice terminal navigation, create directories and files, and verify the tools",
        "Configure Maven and the Spring Boot entry point",
        "Build and validate calculator operations",
        "Run local requests, verify responses and errors",
        "Verify automated tests and review learning outcomes"
      ],
      "concepts": [
        {
          "name": "Query parameters",
          "description": "Named inputs sent in the URL."
        },
        {
          "name": "Java double",
          "description": "A floating-point number that supports fractional values."
        },
        {
          "name": "Switch",
          "description": "Selects a calculation based on the operation."
        },
        {
          "name": "Validation",
          "description": "Rejects unsupported or unsafe arithmetic inputs."
        }
      ]
    }
  },
  "result": {
    "id": 71,
    "title": "Your finished calculator in action",
    "description": "You built a single endpoint that handles four arithmetic operations and rejects invalid requests. Compare the expected responses to see exactly what the finished backend delivers.",
    "examples": [
      {
        "title": "Addition",
        "url": "http://localhost:8081/calculate?operation=add&a=8&b=2",
        "method": "GET",
        "status": "200 OK",
        "body": "10.0",
        "step": 48
      },
      {
        "title": "Subtraction",
        "url": "http://localhost:8081/calculate?operation=subtract&a=8&b=2",
        "method": "GET",
        "status": "200 OK",
        "body": "6.0",
        "step": 49
      },
      {
        "title": "Multiplication",
        "url": "http://localhost:8081/calculate?operation=multiply&a=8&b=2",
        "method": "GET",
        "status": "200 OK",
        "body": "16.0",
        "step": 50
      },
      {
        "title": "Decimal division",
        "url": "http://localhost:8081/calculate?operation=divide&a=7&b=2",
        "method": "GET",
        "status": "200 OK",
        "body": "3.5",
        "step": 51
      },
      {
        "title": "Division by zero",
        "url": "http://localhost:8081/calculate?operation=divide&a=7&b=0",
        "method": "GET",
        "status": "400 Bad Request",
        "body": "HTTP 400",
        "bodyLabel": "Status output (body omitted)",
        "step": 52
      }
    ],
    "tests": {
      "command": "mvn test",
      "total": 10,
      "failures": 0,
      "errors": 0,
      "result": "BUILD SUCCESS",
      "step": 70
    },
    "note": "These are the expected API responses and test output from the replay. Run the Java project locally to reproduce them. This page is not a live calculator server."
  },
  "review": {
    "id": 72,
    "title": "Learning and confidence checklist",
    "description": "Check the skills you feel you can explain or reproduce without help. Revisit unchecked topics using the review links.",
    "items": [
      {
        "id": "terminal-basics",
        "label": "I can locate my working directory, create project folders and files, and verify them from a terminal.",
        "step": 2
      },
      {
        "id": "structure",
        "label": "I can explain Maven dependencies and the Spring Boot application entry point.",
        "step": 10
      },
      {
        "id": "controller",
        "label": "I can create a REST controller with a GET endpoint.",
        "step": 27
      },
      {
        "id": "params",
        "label": "I can accept named query parameters and two numeric inputs.",
        "step": 30
      },
      {
        "id": "double",
        "label": "I can explain why double supports fractional calculations.",
        "step": 28
      },
      {
        "id": "switch",
        "label": "I can use a switch expression to select an operation.",
        "step": 34
      },
      {
        "id": "arithmetic",
        "label": "I can add, subtract, multiply and divide two numbers.",
        "step": 35
      },
      {
        "id": "zero",
        "label": "I can prevent division by zero using an if condition.",
        "step": 38
      },
      {
        "id": "errors",
        "label": "I can reject unsupported operations using HTTP 400.",
        "step": 33
      },
      {
        "id": "finite",
        "label": "I can explain why nonfinite inputs and results need validation.",
        "step": 40
      },
      {
        "id": "local",
        "label": "I can launch the calculator on port 8081 and send an HTTP request.",
        "step": 47
      },
      {
        "id": "testing",
        "label": "I can use MockMvc to test API success and error responses.",
        "step": 58
      },
      {
        "id": "suite",
        "label": "I can run Maven tests and interpret the passing test summary.",
        "step": 70
      }
    ]
  }
};
