globalThis.MINI_PROJECT={
  "title": "Task Manager REST API",
  "projectId": "task-manager-api",
  "stack": [
    "Java 17",
    "Spring Boot",
    "Maven",
    "JUnit"
  ],
  "files": [
    "pom.xml",
    "src/main/java/com/gradstudio/tasks/TaskManagerApplication.java",
    "src/main/java/com/gradstudio/tasks/Task.java",
    "src/main/java/com/gradstudio/tasks/TaskRequest.java",
    "src/main/java/com/gradstudio/tasks/TaskController.java",
    "src/main/resources/application.properties",
    "src/test/java/com/gradstudio/tasks/TaskControllerTest.java"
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
      "command": "mkdir task-manager-api",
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
      "command": "cd task-manager-api",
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
      "output": "Expected: the displayed path ends in /task-manager-api.",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>task-manager-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n</project>\n",
      "highlight": [
        [
          7,
          9
        ]
      ],
      "goal": "Give our project an identity.",
      "mentor": [
        "groupId is a group name, artifactId is the name of this project, and version identifies this build. We choose task-manager-api because that is what we are making.",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>task-manager-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n</project>\n",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>task-manager-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n</project>\n",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>task-manager-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n    <dependencies>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-web</artifactId>\n        </dependency>\n    </dependencies>\n\n</project>\n",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>task-manager-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n    <dependencies>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-web</artifactId>\n        </dependency>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-test</artifactId>\n            <scope>test</scope>\n        </dependency>\n    </dependencies>\n\n</project>\n",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>task-manager-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n    <dependencies>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-web</artifactId>\n        </dependency>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-test</artifactId>\n            <scope>test</scope>\n        </dependency>\n    </dependencies>\n\n    <build>\n        <plugins>\n            <plugin>\n                <groupId>org.springframework.boot</groupId>\n                <artifactId>spring-boot-maven-plugin</artifactId>\n            </plugin>\n        </plugins>\n    </build>\n</project>\n",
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
        "The Java source belongs inside the Maven folder tree. Create src/main/java/com/gradstudio/tasks now, including missing parent directories, so the next file has the correct location."
      ],
      "check": "What does mkdir -p do for TaskManagerApplication.java?",
      "links": [
        18
      ],
      "command": "mkdir -p src/main/java/com/gradstudio/tasks",
      "output": "Expected: no output; the entire folder path exists.",
      "focus": null,
      "eventId": "terminal:11"
    },
    {
      "id": 20,
      "title": "Create empty TaskManagerApplication.java",
      "phase": "Start the application",
      "path": "src/main/java/com/gradstudio/tasks/TaskManagerApplication.java",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty TaskManagerApplication.java",
      "mentor": [
        "We have the correct parent directory ready for TaskManagerApplication.java. Create the empty file from the terminal, then save the source in the editor when its code step arrives."
      ],
      "check": "What does touch do for TaskManagerApplication.java?",
      "links": [
        19
      ],
      "command": "touch src/main/java/com/gradstudio/tasks/TaskManagerApplication.java",
      "output": "Expected: an empty TaskManagerApplication.java file is created in the project.",
      "focus": null,
      "eventId": "file:src/main/java/com/gradstudio/tasks/TaskManagerApplication.java"
    },
    {
      "id": 21,
      "title": "Write the package declaration in TaskManagerApplication.java",
      "phase": "Start the application",
      "path": "src/main/java/com/gradstudio/tasks/TaskManagerApplication.java",
      "snapshot": "package com.gradstudio.tasks;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Write the package declaration in TaskManagerApplication.java",
      "mentor": [
        "The empty TaskManagerApplication.java file now exists in the expected folder. Add the package declaration first, so Java knows the named group this source file belongs to."
      ],
      "check": "Why does the folder include com/gradstudio/tasks?",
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
      "path": "src/main/java/com/gradstudio/tasks/TaskManagerApplication.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\n\n@SpringBootApplication\npublic class TaskManagerApplication {\n}\n",
      "highlight": [
        [
          3,
          7
        ]
      ],
      "goal": "Introduce the class and first annotation.",
      "mentor": [
        "A class is a named container for Java code. TaskManagerApplication is our application class. @SpringBootApplication is an annotation—a marker Spring Boot reads. import lets us use its short name.",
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
      "path": "src/main/java/com/gradstudio/tasks/TaskManagerApplication.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\n\n@SpringBootApplication\npublic class TaskManagerApplication {\n\n    public static void main(String[] args) {\n    }\n}\n",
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
      "path": "src/main/java/com/gradstudio/tasks/TaskManagerApplication.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.boot.SpringApplication;\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\n\n@SpringBootApplication\npublic class TaskManagerApplication {\n\n    public static void main(String[] args) {\n        SpringApplication.run(TaskManagerApplication.class, args);\n    }\n}\n",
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
        "We import SpringApplication and call SpringApplication.run inside main. TaskManagerApplication.class tells Spring which application configuration to use. args passes along startup arguments.",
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
      "title": "Create empty Task.java",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/Task.java",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty Task.java",
      "mentor": [
        "We have the correct parent directory ready for Task.java. Create the empty file from the terminal, then save the source in the editor when its code step arrives."
      ],
      "check": "What does touch do for Task.java?",
      "links": [
        24
      ],
      "command": "touch src/main/java/com/gradstudio/tasks/Task.java",
      "output": "Expected: an empty Task.java file is created in the project.",
      "focus": null,
      "eventId": "file:src/main/java/com/gradstudio/tasks/Task.java"
    },
    {
      "id": 26,
      "title": "Write the package declaration in Task.java",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/Task.java",
      "snapshot": "package com.gradstudio.tasks;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Write the package declaration in Task.java",
      "mentor": [
        "The empty Task.java file now exists in the expected folder. Add the package declaration first, so Java knows the named group this source file belongs to."
      ],
      "check": "Why define a model for a task?",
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
      "title": "Describe one task with a record",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/Task.java",
      "snapshot": "package com.gradstudio.tasks;\n\npublic record Task(int id, String title, boolean completed) {\n}\n",
      "highlight": [
        [
          2,
          4
        ]
      ],
      "goal": "Describe one task with a record",
      "mentor": [
        "Each task needs an identifier, a readable title and a completion flag. A Java record groups these values into one object without writing repetitive getter methods."
      ],
      "check": "What is a Java record?",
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
      "title": "Create empty TaskRequest.java",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskRequest.java",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty TaskRequest.java",
      "mentor": [
        "We have the correct parent directory ready for TaskRequest.java. Create the empty file from the terminal, then save the source in the editor when its code step arrives."
      ],
      "check": "What does touch do for TaskRequest.java?",
      "links": [
        27
      ],
      "command": "touch src/main/java/com/gradstudio/tasks/TaskRequest.java",
      "output": "Expected: an empty TaskRequest.java file is created in the project.",
      "focus": null,
      "eventId": "file:src/main/java/com/gradstudio/tasks/TaskRequest.java"
    },
    {
      "id": 29,
      "title": "Write the package declaration in TaskRequest.java",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskRequest.java",
      "snapshot": "package com.gradstudio.tasks;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Write the package declaration in TaskRequest.java",
      "mentor": [
        "The empty TaskRequest.java file now exists in the expected folder. Add the package declaration first, so Java knows the named group this source file belongs to."
      ],
      "check": "Why use different request and response types?",
      "links": [
        27
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 30,
      "title": "Accept only a task title",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskRequest.java",
      "snapshot": "package com.gradstudio.tasks;\n\npublic record TaskRequest(String title) {\n}\n",
      "highlight": [
        [
          2,
          4
        ]
      ],
      "goal": "Accept only a task title",
      "mentor": [
        "The request needs just one text value to create a task. This small record will let Spring convert an incoming JSON object into a Java value."
      ],
      "check": "What does JSON represent in a REST API?",
      "links": [
        29
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 31,
      "title": "Create empty TaskController.java",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty TaskController.java",
      "mentor": [
        "We have the correct parent directory ready for TaskController.java. Create the empty file from the terminal, then save the source in the editor when its code step arrives."
      ],
      "check": "What does touch do for TaskController.java?",
      "links": [
        30
      ],
      "command": "touch src/main/java/com/gradstudio/tasks/TaskController.java",
      "output": "Expected: an empty TaskController.java file is created in the project.",
      "focus": null,
      "eventId": "file:src/main/java/com/gradstudio/tasks/TaskController.java"
    },
    {
      "id": 32,
      "title": "Write the package declaration in TaskController.java",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Write the package declaration in TaskController.java",
      "mentor": [
        "The empty TaskController.java file now exists in the expected folder. Add the package declaration first, so Java knows the named group this source file belongs to."
      ],
      "check": "What is the role of a controller?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 33,
      "title": "Register the task controller",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class TaskController {\n}\n",
      "highlight": [
        [
          2,
          7
        ]
      ],
      "goal": "Register the task controller",
      "mentor": [
        "The controller file now belongs to our application package. As in the previous projects, Spring needs an annotation to discover this class as an HTTP request handler."
      ],
      "check": "What does @RestController tell Spring?",
      "links": [
        32
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 34,
      "title": "Choose a shared route prefix",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class TaskController {\n}\n",
      "highlight": [
        [
          3,
          3
        ]
      ],
      "goal": "Choose a shared route prefix",
      "mentor": [
        "Every task endpoint will belong under the same URL path. Spring provides a class-level mapping so we do not have to repeat the prefix on every method."
      ],
      "check": "What is an API route prefix?",
      "links": [
        33
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 35,
      "title": "Map the controller to /tasks",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/tasks\")\npublic class TaskController {\n}\n",
      "highlight": [
        [
          7,
          7
        ]
      ],
      "goal": "Map the controller to /tasks",
      "mentor": [
        "We imported the mapping annotation in the previous step. Now use it on the class so all handler methods will start from the common tasks path."
      ],
      "check": "Where can @RequestMapping be placed?",
      "links": [
        34
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 36,
      "title": "Import simple Java collections",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/tasks\")\npublic class TaskController {\n}\n",
      "highlight": [
        [
          4,
          6
        ]
      ],
      "goal": "Import simple Java collections",
      "mentor": [
        "To manage multiple tasks, we need collections that keep objects together. A map stores tasks by identifier, while a list will be useful when returning all tasks."
      ],
      "check": "How does a map differ from a list?",
      "links": [
        35
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 37,
      "title": "Store tasks in memory",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/tasks\")\npublic class TaskController {\n\n    private final Map<Integer, Task> tasks = new LinkedHashMap<>();\n    private int nextId = 1;\n}\n",
      "highlight": [
        [
          12,
          14
        ]
      ],
      "goal": "Store tasks in memory",
      "mentor": [
        "The collection imports are ready. We will create one map for task objects and a counter for unique IDs, keeping this first CRUD project free of a database."
      ],
      "check": "Will these tasks survive a server restart?",
      "links": [
        36
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 38,
      "title": "Import GET for reading tasks",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/tasks\")\npublic class TaskController {\n\n    private final Map<Integer, Task> tasks = new LinkedHashMap<>();\n    private int nextId = 1;\n}\n",
      "highlight": [
        [
          7,
          7
        ]
      ],
      "goal": "Import GET for reading tasks",
      "mentor": [
        "We have somewhere to store tasks, so our first endpoint can read that collection. HTTP GET requests should retrieve information rather than create or delete task records."
      ],
      "check": "What is the purpose of HTTP GET?",
      "links": [
        37
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 39,
      "title": "Return all stored tasks",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/tasks\")\npublic class TaskController {\n\n    private final Map<Integer, Task> tasks = new LinkedHashMap<>();\n    private int nextId = 1;\n\n    @GetMapping\n    public synchronized List<Task> list() {\n        return List.copyOf(tasks.values());\n    }\n}\n",
      "highlight": [
        [
          16,
          20
        ]
      ],
      "goal": "Return all stored tasks",
      "mentor": [
        "The GET annotation is available. We will expose the current task collection as a list; synchronized prevents another request changing the map while we take this snapshot."
      ],
      "check": "Why return a copy of the task list?",
      "links": [
        37,
        38
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 40,
      "title": "Import creation and error annotations",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/tasks\")\npublic class TaskController {\n\n    private final Map<Integer, Task> tasks = new LinkedHashMap<>();\n    private int nextId = 1;\n\n    @GetMapping\n    public synchronized List<Task> list() {\n        return List.copyOf(tasks.values());\n    }\n}\n",
      "highlight": [
        [
          8,
          12
        ]
      ],
      "goal": "Import creation and error annotations",
      "mentor": [
        "Reading works, but an empty list is not very useful. We need POST for creating tasks, JSON request binding and status codes for success or invalid input."
      ],
      "check": "How does POST differ from GET?",
      "links": [
        39
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 41,
      "title": "Create and store a new task",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/tasks\")\npublic class TaskController {\n\n    private final Map<Integer, Task> tasks = new LinkedHashMap<>();\n    private int nextId = 1;\n\n    @GetMapping\n    public synchronized List<Task> list() {\n        return List.copyOf(tasks.values());\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public synchronized Task create(@RequestBody TaskRequest request) {\n        Task task = new Task(nextId++, request.title(), false);\n        tasks.put(task.id(), task);\n        return task;\n    }\n}\n",
      "highlight": [
        [
          26,
          33
        ]
      ],
      "goal": "Create and store a new task",
      "mentor": [
        "The server can now read JSON into our request record. We will create a task using the next ID, put it in the map and return it."
      ],
      "check": "Why return HTTP 201 for task creation?",
      "links": [
        30,
        27,
        37,
        40
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 42,
      "title": "Reject missing and blank titles",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/tasks\")\npublic class TaskController {\n\n    private final Map<Integer, Task> tasks = new LinkedHashMap<>();\n    private int nextId = 1;\n\n    @GetMapping\n    public synchronized List<Task> list() {\n        return List.copyOf(tasks.values());\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public synchronized Task create(@RequestBody TaskRequest request) {\n        if (request.title() == null || request.title().isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Title is required\");\n        }\n        Task task = new Task(nextId++, request.title(), false);\n        tasks.put(task.id(), task);\n        return task;\n    }\n}\n",
      "highlight": [
        [
          30,
          32
        ]
      ],
      "goal": "Reject missing and blank titles",
      "mentor": [
        "Creation currently accepts any supplied title. We will check that the client provides actual nonblank text, because an empty task would be meaningless in a task list."
      ],
      "check": "Why validate data on the server?",
      "links": [
        41
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 43,
      "title": "Trim unnecessary title whitespace",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/tasks\")\npublic class TaskController {\n\n    private final Map<Integer, Task> tasks = new LinkedHashMap<>();\n    private int nextId = 1;\n\n    @GetMapping\n    public synchronized List<Task> list() {\n        return List.copyOf(tasks.values());\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public synchronized Task create(@RequestBody TaskRequest request) {\n        if (request.title() == null || request.title().isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Title is required\");\n        }\n        Task task = new Task(nextId++, request.title().trim(), false);\n        tasks.put(task.id(), task);\n        return task;\n    }\n}\n",
      "highlight": [
        [
          33,
          33
        ]
      ],
      "goal": "Trim unnecessary title whitespace",
      "mentor": [
        "The validation now rejects blank titles. We can also remove accidental spaces around a valid title before storing the task, without changing spaces in the middle of it."
      ],
      "check": "What does String.trim() do?",
      "links": [
        42
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 44,
      "title": "Import path variable binding",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/tasks\")\npublic class TaskController {\n\n    private final Map<Integer, Task> tasks = new LinkedHashMap<>();\n    private int nextId = 1;\n\n    @GetMapping\n    public synchronized List<Task> list() {\n        return List.copyOf(tasks.values());\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public synchronized Task create(@RequestBody TaskRequest request) {\n        if (request.title() == null || request.title().isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Title is required\");\n        }\n        Task task = new Task(nextId++, request.title().trim(), false);\n        tasks.put(task.id(), task);\n        return task;\n    }\n}\n",
      "highlight": [
        [
          13,
          13
        ]
      ],
      "goal": "Import path variable binding",
      "mentor": [
        "So far, clients use the collection route. To work with one particular task, we will identify it by a number placed directly in the URL path."
      ],
      "check": "What is a path variable?",
      "links": [
        43
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 45,
      "title": "Retrieve one task by its ID",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/tasks\")\npublic class TaskController {\n\n    private final Map<Integer, Task> tasks = new LinkedHashMap<>();\n    private int nextId = 1;\n\n    @GetMapping\n    public synchronized List<Task> list() {\n        return List.copyOf(tasks.values());\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public synchronized Task create(@RequestBody TaskRequest request) {\n        if (request.title() == null || request.title().isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Title is required\");\n        }\n        Task task = new Task(nextId++, request.title().trim(), false);\n        tasks.put(task.id(), task);\n        return task;\n    }\n\n    @GetMapping(\"/{id}\")\n    public synchronized Task get(@PathVariable(\"id\") int id) {\n        Task task = tasks.get(id);\n        if (task == null) {\n            throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"Task not found\");\n        }\n        return task;\n    }\n}\n",
      "highlight": [
        [
          38,
          46
        ]
      ],
      "goal": "Retrieve one task by its ID",
      "mentor": [
        "A path variable gives us the requested identifier. Look up that key in the map, report an error when it is missing, or return the matching task."
      ],
      "check": "What does HTTP 404 mean?",
      "links": [
        37,
        44
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 46,
      "title": "Import PATCH for partial updates",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.PatchMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/tasks\")\npublic class TaskController {\n\n    private final Map<Integer, Task> tasks = new LinkedHashMap<>();\n    private int nextId = 1;\n\n    @GetMapping\n    public synchronized List<Task> list() {\n        return List.copyOf(tasks.values());\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public synchronized Task create(@RequestBody TaskRequest request) {\n        if (request.title() == null || request.title().isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Title is required\");\n        }\n        Task task = new Task(nextId++, request.title().trim(), false);\n        tasks.put(task.id(), task);\n        return task;\n    }\n\n    @GetMapping(\"/{id}\")\n    public synchronized Task get(@PathVariable(\"id\") int id) {\n        Task task = tasks.get(id);\n        if (task == null) {\n            throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"Task not found\");\n        }\n        return task;\n    }\n}\n",
      "highlight": [
        [
          14,
          14
        ]
      ],
      "goal": "Import PATCH for partial updates",
      "mentor": [
        "We can now create and read individual tasks. The next operation changes only the completion flag, so use HTTP PATCH to express a partial change to a task."
      ],
      "check": "What is HTTP PATCH useful for?",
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
      "title": "Mark an existing task complete",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.PatchMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/tasks\")\npublic class TaskController {\n\n    private final Map<Integer, Task> tasks = new LinkedHashMap<>();\n    private int nextId = 1;\n\n    @GetMapping\n    public synchronized List<Task> list() {\n        return List.copyOf(tasks.values());\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public synchronized Task create(@RequestBody TaskRequest request) {\n        if (request.title() == null || request.title().isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Title is required\");\n        }\n        Task task = new Task(nextId++, request.title().trim(), false);\n        tasks.put(task.id(), task);\n        return task;\n    }\n\n    @GetMapping(\"/{id}\")\n    public synchronized Task get(@PathVariable(\"id\") int id) {\n        Task task = tasks.get(id);\n        if (task == null) {\n            throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"Task not found\");\n        }\n        return task;\n    }\n\n    @PatchMapping(\"/{id}/complete\")\n    public synchronized Task complete(@PathVariable(\"id\") int id) {\n        Task previous = get(id);\n        Task updated = new Task(previous.id(), previous.title(), true);\n        tasks.put(id, updated);\n        return updated;\n    }\n}\n",
      "highlight": [
        [
          48,
          55
        ]
      ],
      "goal": "Mark an existing task complete",
      "mentor": [
        "The task record is immutable, meaning its fields cannot be changed after creation. We will make a replacement record with the same ID and title but completed set to true."
      ],
      "check": "Why create a new record rather than editing a record field?",
      "links": [
        27,
        45,
        46
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 48,
      "title": "Import DELETE for removal",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.PatchMapping;\nimport org.springframework.web.bind.annotation.DeleteMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/tasks\")\npublic class TaskController {\n\n    private final Map<Integer, Task> tasks = new LinkedHashMap<>();\n    private int nextId = 1;\n\n    @GetMapping\n    public synchronized List<Task> list() {\n        return List.copyOf(tasks.values());\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public synchronized Task create(@RequestBody TaskRequest request) {\n        if (request.title() == null || request.title().isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Title is required\");\n        }\n        Task task = new Task(nextId++, request.title().trim(), false);\n        tasks.put(task.id(), task);\n        return task;\n    }\n\n    @GetMapping(\"/{id}\")\n    public synchronized Task get(@PathVariable(\"id\") int id) {\n        Task task = tasks.get(id);\n        if (task == null) {\n            throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"Task not found\");\n        }\n        return task;\n    }\n\n    @PatchMapping(\"/{id}/complete\")\n    public synchronized Task complete(@PathVariable(\"id\") int id) {\n        Task previous = get(id);\n        Task updated = new Task(previous.id(), previous.title(), true);\n        tasks.put(id, updated);\n        return updated;\n    }\n}\n",
      "highlight": [
        [
          15,
          15
        ]
      ],
      "goal": "Import DELETE for removal",
      "mentor": [
        "Create, read and update are implemented. The last CRUD operation removes a task from our stored collection, using the HTTP DELETE method for a specific identifier."
      ],
      "check": "What does CRUD stand for?",
      "links": [
        47
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 49,
      "title": "Delete a task by ID",
      "phase": "Build the task API",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.PatchMapping;\nimport org.springframework.web.bind.annotation.DeleteMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/tasks\")\npublic class TaskController {\n\n    private final Map<Integer, Task> tasks = new LinkedHashMap<>();\n    private int nextId = 1;\n\n    @GetMapping\n    public synchronized List<Task> list() {\n        return List.copyOf(tasks.values());\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public synchronized Task create(@RequestBody TaskRequest request) {\n        if (request.title() == null || request.title().isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Title is required\");\n        }\n        Task task = new Task(nextId++, request.title().trim(), false);\n        tasks.put(task.id(), task);\n        return task;\n    }\n\n    @GetMapping(\"/{id}\")\n    public synchronized Task get(@PathVariable(\"id\") int id) {\n        Task task = tasks.get(id);\n        if (task == null) {\n            throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"Task not found\");\n        }\n        return task;\n    }\n\n    @PatchMapping(\"/{id}/complete\")\n    public synchronized Task complete(@PathVariable(\"id\") int id) {\n        Task previous = get(id);\n        Task updated = new Task(previous.id(), previous.title(), true);\n        tasks.put(id, updated);\n        return updated;\n    }\n\n    @DeleteMapping(\"/{id}\")\n    @ResponseStatus(HttpStatus.NO_CONTENT)\n    public synchronized void delete(@PathVariable(\"id\") int id) {\n        get(id);\n        tasks.remove(id);\n    }\n}\n",
      "highlight": [
        [
          57,
          63
        ]
      ],
      "goal": "Delete a task by ID",
      "mentor": [
        "Deletion should remove only the requested record. We can reuse the existing lookup for unknown identifiers, remove the task, and return a successful response without a body."
      ],
      "check": "What does HTTP 204 No Content mean?",
      "links": [
        45,
        48
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 50,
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
        49
      ],
      "command": "mkdir -p src/main/resources",
      "output": "Expected: no output; the entire folder path exists.",
      "focus": null,
      "eventId": "terminal:16"
    },
    {
      "id": 51,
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
        50
      ],
      "command": "touch src/main/resources/application.properties",
      "output": "Expected: an empty application.properties file is created in the project.",
      "focus": null,
      "eventId": "file:src/main/resources/application.properties"
    },
    {
      "id": 52,
      "title": "Name the task application",
      "phase": "Configure and run",
      "path": "src/main/resources/application.properties",
      "snapshot": "spring.application.name=task-manager-api\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Name the task application",
      "mentor": [
        "All five routes are ready. We will add a small settings file so our application has its own name, separate from the greeting and calculator projects."
      ],
      "check": "Why give an application a distinct name?",
      "links": [
        49
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 53,
      "title": "Choose local port 8082",
      "phase": "Configure and run",
      "path": "src/main/resources/application.properties",
      "snapshot": "spring.application.name=task-manager-api\nserver.port=8082\n",
      "highlight": [
        [
          2,
          2
        ]
      ],
      "goal": "Choose local port 8082",
      "mentor": [
        "Our server needs a listening port for HTTP requests. Use 8082 so the task manager can run locally alongside the earlier greeting and calculator applications."
      ],
      "check": "What is a server port?",
      "links": [
        52
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 54,
      "title": "Start the task manager server",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/tasks/TaskManagerApplication.java",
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
      "goal": "Start the task manager server",
      "mentor": [
        "The task manager source and configuration are complete. Run Maven from the actual project directory to launch a local Spring Boot server and begin testing its API."
      ],
      "check": "Why keep the first terminal open during API requests?",
      "links": [
        24
      ],
      "command": "mvn spring-boot:run",
      "output": "Expected: TaskManagerApplication starts.\nEmbedded Tomcat listens on port 8082.\nServer stays running; storage starts empty.\nUse a second terminal for requests. Press Ctrl+C in the server terminal when finished.",
      "focus": 24,
      "eventId": "step:37"
    },
    {
      "id": 55,
      "title": "Read an empty task list",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": null,
      "highlight": [
        [
          16,
          20
        ]
      ],
      "goal": "Read an empty task list",
      "mentor": [
        "On a fresh server, no tasks have been created. First request the collection to see how Spring turns an empty Java list into an empty JSON array."
      ],
      "check": "What does an empty JSON array indicate here?",
      "links": [
        39
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' 'http://localhost:8082/tasks'",
      "output": "[]\nHTTP 200",
      "focus": 39,
      "eventId": "step:38"
    },
    {
      "id": 56,
      "title": "Create your first task",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": null,
      "highlight": [
        [
          26,
          33
        ]
      ],
      "goal": "Create your first task",
      "mentor": [
        "The list was empty. Send the title Learn Spring as JSON to the creation endpoint; the server should assign ID one and mark the task incomplete."
      ],
      "check": "Why specify Content-Type: application/json?",
      "links": [
        41
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' -X POST -H 'Content-Type: application/json' -d '{\"title\":\"Learn Spring\"}' 'http://localhost:8082/tasks'",
      "output": "{\"id\":1,\"title\":\"Learn Spring\",\"completed\":false}\nHTTP 201",
      "focus": 41,
      "eventId": "step:39"
    },
    {
      "id": 57,
      "title": "Read the populated task list",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": null,
      "highlight": [
        [
          16,
          20
        ]
      ],
      "goal": "Read the populated task list",
      "mentor": [
        "Our first POST stored a task in the same running process. Request the collection again to confirm that the previously empty list now contains the new record."
      ],
      "check": "Why does this GET return a different body than the first GET?",
      "links": [
        39
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' 'http://localhost:8082/tasks'",
      "output": "[{\"id\":1,\"title\":\"Learn Spring\",\"completed\":false}]\nHTTP 200",
      "focus": 39,
      "eventId": "step:40"
    },
    {
      "id": 58,
      "title": "Retrieve the task by ID",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": null,
      "highlight": [
        [
          38,
          46
        ]
      ],
      "goal": "Retrieve the task by ID",
      "mentor": [
        "The collection now contains the assigned ID. Use that number in a separate GET path to retrieve the individual task without returning all the other stored records."
      ],
      "check": "How does GET /tasks/1 differ from GET /tasks?",
      "links": [
        45
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' 'http://localhost:8082/tasks/1'",
      "output": "{\"id\":1,\"title\":\"Learn Spring\",\"completed\":false}\nHTTP 200",
      "focus": 45,
      "eventId": "step:41"
    },
    {
      "id": 59,
      "title": "Complete the task",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": null,
      "highlight": [
        [
          48,
          55
        ]
      ],
      "goal": "Complete the task",
      "mentor": [
        "We know the task exists, so now request its completion route. The response should show the same ID and title with its completion flag changed to true."
      ],
      "check": "Does marking a task complete create a second task?",
      "links": [
        47
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' -X PATCH 'http://localhost:8082/tasks/1/complete'",
      "output": "{\"id\":1,\"title\":\"Learn Spring\",\"completed\":true}\nHTTP 200",
      "focus": 47,
      "eventId": "step:42"
    },
    {
      "id": 60,
      "title": "Delete the completed task",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": null,
      "highlight": [
        [
          57,
          63
        ]
      ],
      "goal": "Delete the completed task",
      "mentor": [
        "The task has been completed. Delete it by its identifier, and inspect the status code to confirm that the server accepted the removal without returning a body."
      ],
      "check": "Why is there no JSON response after this deletion?",
      "links": [
        49
      ],
      "command": "curl -sS -o /dev/null -w 'HTTP %{http_code}\\n' -X DELETE 'http://localhost:8082/tasks/1'",
      "output": "HTTP 204",
      "focus": 49,
      "eventId": "step:43"
    },
    {
      "id": 61,
      "title": "Check that the deleted task is gone",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/tasks/TaskController.java",
      "snapshot": null,
      "highlight": [
        [
          38,
          46
        ]
      ],
      "goal": "Check that the deleted task is gone",
      "mentor": [
        "We deleted task one from memory. Request the same individual URL again to verify that the lookup no longer finds it and returns the expected client error."
      ],
      "check": "What is the difference between an empty list and a missing task?",
      "links": [
        45
      ],
      "command": "curl -sS -o /dev/null -w 'HTTP %{http_code}\\n' 'http://localhost:8082/tasks/1'",
      "output": "HTTP 404",
      "focus": 45,
      "eventId": "step:44"
    },
    {
      "id": 62,
      "title": "Create Java test folders",
      "phase": "Verify the task API",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create Java test folders",
      "mentor": [
        "The test source belongs inside the Maven folder tree. Create src/test/java/com/gradstudio/tasks now, including missing parent directories, so the next file has the correct location."
      ],
      "check": "What does mkdir -p do for TaskControllerTest.java?",
      "links": [
        61
      ],
      "command": "mkdir -p src/test/java/com/gradstudio/tasks",
      "output": "Expected: no output; the entire folder path exists.",
      "focus": null,
      "eventId": "terminal:18"
    },
    {
      "id": 63,
      "title": "Create empty TaskControllerTest.java",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty TaskControllerTest.java",
      "mentor": [
        "We have the correct parent directory ready for TaskControllerTest.java. Create the empty file from the terminal, then save the source in the editor when its code step arrives."
      ],
      "check": "What does touch do for TaskControllerTest.java?",
      "links": [
        62
      ],
      "command": "touch src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "output": "Expected: an empty TaskControllerTest.java file is created in the project.",
      "focus": null,
      "eventId": "file:src/test/java/com/gradstudio/tasks/TaskControllerTest.java"
    },
    {
      "id": 64,
      "title": "Write the package declaration in TaskControllerTest.java",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "package com.gradstudio.tasks;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Write the package declaration in TaskControllerTest.java",
      "mentor": [
        "The empty TaskControllerTest.java file now exists in the expected folder. Add the package declaration first, so Java knows the named group this source file belongs to."
      ],
      "check": "Why automate the manual API checks?",
      "links": [
        61
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 65,
      "title": "Inspect the Java source files",
      "phase": "Verify the task API",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the Java source files",
      "mentor": [
        "Our application and test source trees are now present. Use find to inspect every regular file beneath src, confirming the hierarchy Maven will use for its build."
      ],
      "check": "What does find src -type f select?",
      "links": [
        64
      ],
      "command": "find src -type f",
      "output": "Expected file paths (order may vary):\nsrc/main/java/com/gradstudio/tasks/Task.java\nsrc/main/java/com/gradstudio/tasks/TaskController.java\nsrc/main/java/com/gradstudio/tasks/TaskManagerApplication.java\nsrc/main/java/com/gradstudio/tasks/TaskRequest.java\nsrc/main/resources/application.properties\nsrc/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "focus": null,
      "eventId": "terminal:20"
    },
    {
      "id": 66,
      "title": "Prepare an isolated MVC test class",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass TaskControllerTest {\n    private MockMvc mvc;\n}\n",
      "highlight": [
        [
          2,
          10
        ]
      ],
      "goal": "Prepare an isolated MVC test class",
      "mentor": [
        "Our tests need a fresh request simulator. JUnit marks test methods and setup methods, while MockMvc can call controller endpoints and inspect their HTTP-style responses."
      ],
      "check": "What does MockMvc let us test?",
      "links": [
        64
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 67,
      "title": "Reset task storage for every test",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass TaskControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new TaskController()).build();\n    }\n}\n",
      "highlight": [
        [
          10,
          14
        ]
      ],
      "goal": "Reset task storage for every test",
      "mentor": [
        "The controller holds mutable in-memory data, so shared test state could produce confusing results. Before each test, construct a new controller and attach a fresh MockMvc instance."
      ],
      "check": "Why start every test with a new controller?",
      "links": [
        66,
        37
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 68,
      "title": "Import requests and assertions",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\nimport org.springframework.http.MediaType;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\n\nclass TaskControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new TaskController()).build();\n    }\n}\n",
      "highlight": [
        [
          7,
          14
        ]
      ],
      "goal": "Import requests and assertions",
      "mentor": [
        "Each test now gets a clean controller. Add the request builders for our HTTP methods and assertion helpers for comparing actual response status codes and JSON fields."
      ],
      "check": "What is a JSON path assertion?",
      "links": [
        67
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 69,
      "title": "Prepare a reusable test task",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\nimport org.springframework.http.MediaType;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\n\nclass TaskControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new TaskController()).build();\n    }\n\n    private void createTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n}\n",
      "highlight": [
        [
          23,
          28
        ]
      ],
      "goal": "Prepare a reusable test task",
      "mentor": [
        "Several checks need a task to exist first. A reusable helper performs a valid creation request, reducing repetitive setup without sharing tasks across different test methods."
      ],
      "check": "Why use a helper for repeated test setup?",
      "links": [
        67,
        41
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 70,
      "title": "Verify the initial list is empty",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\nimport org.springframework.http.MediaType;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\n\nclass TaskControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new TaskController()).build();\n    }\n\n    private void createTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n}\n",
      "highlight": [
        [
          29,
          35
        ]
      ],
      "goal": "Verify the initial list is empty",
      "mentor": [
        "We can now make assertions against JSON responses. Request the list immediately after setup and check that no leftover state appears in a newly created controller."
      ],
      "check": "Why verify an empty list before creation?",
      "links": [
        67,
        39
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 71,
      "title": "Verify creation assigns an ID",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\nimport org.springframework.http.MediaType;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\n\nclass TaskControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new TaskController()).build();\n    }\n\n    private void createTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.id\").value(1))\n                .andExpect(jsonPath(\"$.completed\").value(false));\n    }\n}\n",
      "highlight": [
        [
          36,
          44
        ]
      ],
      "goal": "Verify creation assigns an ID",
      "mentor": [
        "A successful POST should create a resource with a server-generated ID and an incomplete flag. Check those response fields and the creation status in an automated test."
      ],
      "check": "Why check the assigned ID and completion flag?",
      "links": [
        41,
        67
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 72,
      "title": "Verify lookup returns the stored title",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\nimport org.springframework.http.MediaType;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\n\nclass TaskControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new TaskController()).build();\n    }\n\n    private void createTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.id\").value(1))\n                .andExpect(jsonPath(\"$.completed\").value(false));\n    }\n\n    @Test\n    void readsStoredTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks/1\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.title\").value(\"Learn Spring\"));\n    }\n}\n",
      "highlight": [
        [
          45,
          52
        ]
      ],
      "goal": "Verify lookup returns the stored title",
      "mentor": [
        "The creation test checks the response to POST. This test creates a task, retrieves its assigned identifier and checks that its stored title can be read correctly."
      ],
      "check": "Why check stored data using a second request?",
      "links": [
        69,
        45
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 73,
      "title": "Verify the collection includes the task",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\nimport org.springframework.http.MediaType;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\n\nclass TaskControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new TaskController()).build();\n    }\n\n    private void createTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.id\").value(1))\n                .andExpect(jsonPath(\"$.completed\").value(false));\n    }\n\n    @Test\n    void readsStoredTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks/1\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.title\").value(\"Learn Spring\"));\n    }\n\n    @Test\n    void listsCreatedTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].title\").value(\"Learn Spring\"));\n    }\n}\n",
      "highlight": [
        [
          53,
          60
        ]
      ],
      "goal": "Verify the collection includes the task",
      "mentor": [
        "The single-resource lookup is covered. Request the whole collection after creating a task and check that its first JSON element contains exactly the title we submitted."
      ],
      "check": "What does $[0].title select in JSON?",
      "links": [
        69,
        39
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 74,
      "title": "Verify completion changes the flag",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\nimport org.springframework.http.MediaType;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\n\nclass TaskControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new TaskController()).build();\n    }\n\n    private void createTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.id\").value(1))\n                .andExpect(jsonPath(\"$.completed\").value(false));\n    }\n\n    @Test\n    void readsStoredTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks/1\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.title\").value(\"Learn Spring\"));\n    }\n\n    @Test\n    void listsCreatedTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].title\").value(\"Learn Spring\"));\n    }\n\n    @Test\n    void completesTask() throws Exception {\n        createTask();\n        mvc.perform(patch(\"/tasks/1/complete\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.completed\").value(true));\n    }\n}\n",
      "highlight": [
        [
          61,
          68
        ]
      ],
      "goal": "Verify completion changes the flag",
      "mentor": [
        "Create a task that starts incomplete, then send its PATCH request. The update must return a successful status and show that the record has become completed."
      ],
      "check": "Which field should change when completing a task?",
      "links": [
        69,
        47
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 75,
      "title": "Verify deletion actually removes the task",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\nimport org.springframework.http.MediaType;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\n\nclass TaskControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new TaskController()).build();\n    }\n\n    private void createTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.id\").value(1))\n                .andExpect(jsonPath(\"$.completed\").value(false));\n    }\n\n    @Test\n    void readsStoredTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks/1\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.title\").value(\"Learn Spring\"));\n    }\n\n    @Test\n    void listsCreatedTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].title\").value(\"Learn Spring\"));\n    }\n\n    @Test\n    void completesTask() throws Exception {\n        createTask();\n        mvc.perform(patch(\"/tasks/1/complete\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.completed\").value(true));\n    }\n\n    @Test\n    void deletesTask() throws Exception {\n        createTask();\n        mvc.perform(delete(\"/tasks/1\")).andExpect(status().isNoContent());\n        mvc.perform(get(\"/tasks/1\")).andExpect(status().isNotFound());\n    }\n}\n",
      "highlight": [
        [
          69,
          75
        ]
      ],
      "goal": "Verify deletion actually removes the task",
      "mentor": [
        "A successful deletion status alone cannot prove the resource disappeared. Check that DELETE returns 204 and that a subsequent GET for the same identifier returns 404."
      ],
      "check": "Why test a GET after DELETE?",
      "links": [
        69,
        49,
        45
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 76,
      "title": "Verify unknown IDs return 404",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\nimport org.springframework.http.MediaType;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\n\nclass TaskControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new TaskController()).build();\n    }\n\n    private void createTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.id\").value(1))\n                .andExpect(jsonPath(\"$.completed\").value(false));\n    }\n\n    @Test\n    void readsStoredTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks/1\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.title\").value(\"Learn Spring\"));\n    }\n\n    @Test\n    void listsCreatedTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].title\").value(\"Learn Spring\"));\n    }\n\n    @Test\n    void completesTask() throws Exception {\n        createTask();\n        mvc.perform(patch(\"/tasks/1/complete\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.completed\").value(true));\n    }\n\n    @Test\n    void deletesTask() throws Exception {\n        createTask();\n        mvc.perform(delete(\"/tasks/1\")).andExpect(status().isNoContent());\n        mvc.perform(get(\"/tasks/1\")).andExpect(status().isNotFound());\n    }\n\n    @Test\n    void rejectsUnknownLookup() throws Exception {\n        mvc.perform(get(\"/tasks/99\"))\n                .andExpect(status().isNotFound());\n    }\n}\n",
      "highlight": [
        [
          76,
          81
        ]
      ],
      "goal": "Verify unknown IDs return 404",
      "mentor": [
        "A fresh controller has no stored tasks. Request an identifier that does not exist and confirm the server responds with a clear missing-resource status instead of null."
      ],
      "check": "Why return 404 instead of 200 with null?",
      "links": [
        67,
        45
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 77,
      "title": "Verify completion requires an existing task",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\nimport org.springframework.http.MediaType;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\n\nclass TaskControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new TaskController()).build();\n    }\n\n    private void createTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.id\").value(1))\n                .andExpect(jsonPath(\"$.completed\").value(false));\n    }\n\n    @Test\n    void readsStoredTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks/1\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.title\").value(\"Learn Spring\"));\n    }\n\n    @Test\n    void listsCreatedTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].title\").value(\"Learn Spring\"));\n    }\n\n    @Test\n    void completesTask() throws Exception {\n        createTask();\n        mvc.perform(patch(\"/tasks/1/complete\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.completed\").value(true));\n    }\n\n    @Test\n    void deletesTask() throws Exception {\n        createTask();\n        mvc.perform(delete(\"/tasks/1\")).andExpect(status().isNoContent());\n        mvc.perform(get(\"/tasks/1\")).andExpect(status().isNotFound());\n    }\n\n    @Test\n    void rejectsUnknownLookup() throws Exception {\n        mvc.perform(get(\"/tasks/99\"))\n                .andExpect(status().isNotFound());\n    }\n\n    @Test\n    void rejectsUnknownCompletion() throws Exception {\n        mvc.perform(patch(\"/tasks/99/complete\"))\n                .andExpect(status().isNotFound());\n    }\n}\n",
      "highlight": [
        [
          82,
          87
        ]
      ],
      "goal": "Verify completion requires an existing task",
      "mentor": [
        "The completion handler reuses the task lookup. Check that sending PATCH for a nonexistent ID returns 404 rather than creating a record or reporting false success."
      ],
      "check": "Can completing an unknown ID create a task in our API?",
      "links": [
        67,
        47
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 78,
      "title": "Verify deletion requires an existing task",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\nimport org.springframework.http.MediaType;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\n\nclass TaskControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new TaskController()).build();\n    }\n\n    private void createTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.id\").value(1))\n                .andExpect(jsonPath(\"$.completed\").value(false));\n    }\n\n    @Test\n    void readsStoredTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks/1\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.title\").value(\"Learn Spring\"));\n    }\n\n    @Test\n    void listsCreatedTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].title\").value(\"Learn Spring\"));\n    }\n\n    @Test\n    void completesTask() throws Exception {\n        createTask();\n        mvc.perform(patch(\"/tasks/1/complete\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.completed\").value(true));\n    }\n\n    @Test\n    void deletesTask() throws Exception {\n        createTask();\n        mvc.perform(delete(\"/tasks/1\")).andExpect(status().isNoContent());\n        mvc.perform(get(\"/tasks/1\")).andExpect(status().isNotFound());\n    }\n\n    @Test\n    void rejectsUnknownLookup() throws Exception {\n        mvc.perform(get(\"/tasks/99\"))\n                .andExpect(status().isNotFound());\n    }\n\n    @Test\n    void rejectsUnknownCompletion() throws Exception {\n        mvc.perform(patch(\"/tasks/99/complete\"))\n                .andExpect(status().isNotFound());\n    }\n\n    @Test\n    void rejectsUnknownDeletion() throws Exception {\n        mvc.perform(delete(\"/tasks/99\"))\n                .andExpect(status().isNotFound());\n    }\n}\n",
      "highlight": [
        [
          88,
          93
        ]
      ],
      "goal": "Verify deletion requires an existing task",
      "mentor": [
        "Our deletion handler also relies on lookup for missing IDs. Add a separate check to confirm that a DELETE request cannot silently report success for an unknown task."
      ],
      "check": "Why test the missing-ID behavior for each route?",
      "links": [
        67,
        49
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 79,
      "title": "Verify blank titles are rejected",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\nimport org.springframework.http.MediaType;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\n\nclass TaskControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new TaskController()).build();\n    }\n\n    private void createTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.id\").value(1))\n                .andExpect(jsonPath(\"$.completed\").value(false));\n    }\n\n    @Test\n    void readsStoredTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks/1\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.title\").value(\"Learn Spring\"));\n    }\n\n    @Test\n    void listsCreatedTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].title\").value(\"Learn Spring\"));\n    }\n\n    @Test\n    void completesTask() throws Exception {\n        createTask();\n        mvc.perform(patch(\"/tasks/1/complete\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.completed\").value(true));\n    }\n\n    @Test\n    void deletesTask() throws Exception {\n        createTask();\n        mvc.perform(delete(\"/tasks/1\")).andExpect(status().isNoContent());\n        mvc.perform(get(\"/tasks/1\")).andExpect(status().isNotFound());\n    }\n\n    @Test\n    void rejectsUnknownLookup() throws Exception {\n        mvc.perform(get(\"/tasks/99\"))\n                .andExpect(status().isNotFound());\n    }\n\n    @Test\n    void rejectsUnknownCompletion() throws Exception {\n        mvc.perform(patch(\"/tasks/99/complete\"))\n                .andExpect(status().isNotFound());\n    }\n\n    @Test\n    void rejectsUnknownDeletion() throws Exception {\n        mvc.perform(delete(\"/tasks/99\"))\n                .andExpect(status().isNotFound());\n    }\n\n    @Test\n    void rejectsBlankTitle() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"   \\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n}\n",
      "highlight": [
        [
          94,
          100
        ]
      ],
      "goal": "Verify blank titles are rejected",
      "mentor": [
        "We tested missing identifiers, but creation has its own validation rule. Send a title consisting entirely of spaces and verify that the server rejects this invalid request."
      ],
      "check": "When should an API return HTTP 400?",
      "links": [
        42,
        67
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 80,
      "title": "Verify missing titles are rejected",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": "package com.gradstudio.tasks;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\nimport org.springframework.http.MediaType;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\n\nclass TaskControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new TaskController()).build();\n    }\n\n    private void createTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsTask() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"Learn Spring\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.id\").value(1))\n                .andExpect(jsonPath(\"$.completed\").value(false));\n    }\n\n    @Test\n    void readsStoredTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks/1\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.title\").value(\"Learn Spring\"));\n    }\n\n    @Test\n    void listsCreatedTask() throws Exception {\n        createTask();\n        mvc.perform(get(\"/tasks\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].title\").value(\"Learn Spring\"));\n    }\n\n    @Test\n    void completesTask() throws Exception {\n        createTask();\n        mvc.perform(patch(\"/tasks/1/complete\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.completed\").value(true));\n    }\n\n    @Test\n    void deletesTask() throws Exception {\n        createTask();\n        mvc.perform(delete(\"/tasks/1\")).andExpect(status().isNoContent());\n        mvc.perform(get(\"/tasks/1\")).andExpect(status().isNotFound());\n    }\n\n    @Test\n    void rejectsUnknownLookup() throws Exception {\n        mvc.perform(get(\"/tasks/99\"))\n                .andExpect(status().isNotFound());\n    }\n\n    @Test\n    void rejectsUnknownCompletion() throws Exception {\n        mvc.perform(patch(\"/tasks/99/complete\"))\n                .andExpect(status().isNotFound());\n    }\n\n    @Test\n    void rejectsUnknownDeletion() throws Exception {\n        mvc.perform(delete(\"/tasks/99\"))\n                .andExpect(status().isNotFound());\n    }\n\n    @Test\n    void rejectsBlankTitle() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"title\\\":\\\"   \\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsMissingTitle() throws Exception {\n        mvc.perform(post(\"/tasks\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{}\"))\n                .andExpect(status().isBadRequest());\n    }\n}\n",
      "highlight": [
        [
          101,
          107
        ]
      ],
      "goal": "Verify missing titles are rejected",
      "mentor": [
        "A JSON object may omit its title entirely. Send an empty object to check that the null-title guard returns a client error rather than storing incomplete data."
      ],
      "check": "How is an omitted title represented in the request record?",
      "links": [
        42,
        67
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 81,
      "title": "Run the complete task test suite",
      "phase": "Verify the task API",
      "path": "src/test/java/com/gradstudio/tasks/TaskControllerTest.java",
      "snapshot": null,
      "highlight": [
        [
          101,
          107
        ]
      ],
      "goal": "Run the complete task test suite",
      "mentor": [
        "All success and failure scenarios now have automated checks. Run Maven tests to verify the entire set of behaviors without manually repeating the requests in a terminal."
      ],
      "check": "What does BUILD SUCCESS tell us after mvn test?",
      "links": [
        80
      ],
      "command": "mvn test",
      "output": "Expected: Tests run: 11, Failures: 0, Errors: 0\nBUILD SUCCESS",
      "focus": 80,
      "eventId": "step:61"
    }
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — build a task manager API",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Understand what a task API stores and how clients manage it.",
    "mentor": [
      "Imagine a to-do list with a title and a completed checkbox. Our backend stores the task information, assigns identifiers and responds to requests from a client.",
      "We will practice create, read, update and delete, known together as CRUD. No database or frontend is needed; curl will demonstrate the actual JSON responses. Tasks are cleared when the server restarts."
    ],
    "check": "Which HTTP method would you use to create a task?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Task Manager REST API",
      "description": "Build the backend for a small to-do list. Create tasks, retrieve them, mark them complete and delete them. Learn the four CRUD operations, how JSON carries task data and how HTTP status codes describe the result.",
      "metadata": [
        [
          "Difficulty",
          "Beginner · Project 03",
          "Builds on the greeting and calculator APIs."
        ],
        [
          "Programming language",
          "Java 17",
          "Model tasks using records, collections and methods."
        ],
        [
          "Framework",
          "Spring Boot 3.5.0",
          "Map HTTP requests and convert between Java and JSON."
        ],
        [
          "Build tool",
          "Maven",
          "Download project libraries, build and test."
        ],
        [
          "API",
          "REST · GET, POST, PATCH, DELETE",
          "Read, create, update and remove task records."
        ],
        [
          "Storage",
          "In-memory Java map",
          "Store tasks by ID while the server is running."
        ],
        [
          "Testing",
          "JUnit 5 + MockMvc",
          "Simulate HTTP requests and verify JSON and status codes."
        ],
        [
          "Tools",
          "Browser / curl",
          "Send requests from your own machine."
        ],
        [
          "Infrastructure",
          "Local only · port 8082",
          "No database, cloud service or credentials."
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
          "detail": "curl / HTTP client"
        },
        {
          "label": "HTTP request",
          "detail": "POST /tasks · {\"title\":\"Learn Spring\"}"
        },
        {
          "label": "Java backend",
          "detail": "Validate, assign ID, store task"
        },
        {
          "label": "Response",
          "detail": "201 Created · task JSON"
        }
      ],
      "examples": [
        {
          "request": "POST /tasks · {\"title\":\"Learn Spring\"}",
          "status": "201 Created",
          "body": "{\"id\":1,\"title\":\"Learn Spring\",\"completed\":false}"
        },
        {
          "request": "PATCH /tasks/1/complete",
          "status": "200 OK",
          "body": "{\"id\":1,\"title\":\"Learn Spring\",\"completed\":true}"
        }
      ],
      "prerequisites": "Basic Java syntax is helpful; the mentor explains each new concept. Begin with models and in-memory storage, build the CRUD routes, try them locally, then test. Use Java 17 and Maven for live execution. Tasks disappear when the server restarts. The simulator is a guided replay, not a running HTTP server. For terminal steps, use Bash (Git Bash on Windows, macOS or Linux). Start in a fresh directory; VS Code command-line launcher is optional. Save each code edit before reading or running the file.",
      "roadmap": [
        "Practice terminal navigation, create directories and files, and verify the tools",
        "Configure Maven and Spring Boot",
        "Model tasks and build five CRUD routes",
        "Run the local server and try the API lifecycle",
        "Automate checks and reflect on what you learned"
      ],
      "concepts": [
        {
          "name": "CRUD",
          "description": "Create, read, update and delete a resource."
        },
        {
          "name": "JSON",
          "description": "Text format used for structured request and response data."
        },
        {
          "name": "Record",
          "description": "Compact Java data type."
        },
        {
          "name": "Map",
          "description": "Collection that associates a key with a value."
        },
        {
          "name": "HTTP status",
          "description": "Number telling the client how the request ended."
        }
      ]
    }
  },
  "result": {
    "id": 82,
    "title": "Your finished task manager in action",
    "description": "Follow these responses in order on a fresh server: the task list starts empty, a task is created, retrieved, completed, deleted and then no longer found. All data is stored in memory.",
    "examples": [
      {
        "title": "Read an empty task list",
        "url": "http://localhost:8082/tasks",
        "method": "GET",
        "status": "200 OK",
        "body": "[]",
        "step": 55
      },
      {
        "title": "Create your first task",
        "url": "http://localhost:8082/tasks",
        "method": "POST",
        "status": "201 Created",
        "body": "{\"id\":1,\"title\":\"Learn Spring\",\"completed\":false}",
        "step": 56
      },
      {
        "title": "Read the populated task list",
        "url": "http://localhost:8082/tasks",
        "method": "GET",
        "status": "200 OK",
        "body": "[{\"id\":1,\"title\":\"Learn Spring\",\"completed\":false}]",
        "step": 57
      },
      {
        "title": "Retrieve the task by ID",
        "url": "http://localhost:8082/tasks/1",
        "method": "GET",
        "status": "200 OK",
        "body": "{\"id\":1,\"title\":\"Learn Spring\",\"completed\":false}",
        "step": 58
      },
      {
        "title": "Complete the task",
        "url": "http://localhost:8082/tasks/1/complete",
        "method": "PATCH",
        "status": "200 OK",
        "body": "{\"id\":1,\"title\":\"Learn Spring\",\"completed\":true}",
        "step": 59
      },
      {
        "title": "Delete the completed task",
        "url": "http://localhost:8082/tasks/1",
        "method": "DELETE",
        "status": "204 No Content",
        "body": "HTTP 204",
        "step": 60,
        "bodyLabel": "Status output (body omitted)"
      },
      {
        "title": "Check that the deleted task is gone",
        "url": "http://localhost:8082/tasks/1",
        "method": "GET",
        "status": "404 Not Found",
        "body": "HTTP 404",
        "step": 61,
        "bodyLabel": "Status output (body omitted)"
      }
    ],
    "tests": {
      "command": "mvn test",
      "total": 11,
      "failures": 0,
      "errors": 0,
      "result": "BUILD SUCCESS",
      "step": 81
    },
    "note": "Expected responses from the guided local walkthrough. POST sends {\"title\":\"Learn Spring\"}. Requests must run in order on the same fresh server; restart clears all tasks. The browser does not execute Java."
  },
  "review": {
    "id": 83,
    "title": "Learning and confidence checklist",
    "description": "Check each skill you can explain or reproduce on your own. Use the review links if you want to revisit any concept.",
    "items": [
      {
        "id": "terminal-basics",
        "label": "I can locate my working directory, create project folders and files, and verify them from a terminal.",
        "step": 2
      },
      {
        "id": "record",
        "label": "I can define a Java record with an ID, title and completion flag.",
        "step": 27
      },
      {
        "id": "request",
        "label": "I can use a separate record for incoming JSON request data.",
        "step": 30
      },
      {
        "id": "map",
        "label": "I can store tasks in a map keyed by ID and explain why storage is temporary.",
        "step": 37
      },
      {
        "id": "controller",
        "label": "I can register a REST controller and define a shared URL path.",
        "step": 35
      },
      {
        "id": "list",
        "label": "I can return an ordered list of stored tasks using GET.",
        "step": 39
      },
      {
        "id": "create",
        "label": "I can bind a JSON body with @RequestBody and create a task with HTTP 201.",
        "step": 41
      },
      {
        "id": "validate",
        "label": "I can reject missing and blank titles with HTTP 400.",
        "step": 42
      },
      {
        "id": "read",
        "label": "I can read a task ID using @PathVariable and handle HTTP 404.",
        "step": 45
      },
      {
        "id": "patch",
        "label": "I can implement a partial update using PATCH.",
        "step": 47
      },
      {
        "id": "delete",
        "label": "I can delete a resource and return HTTP 204 without a body.",
        "step": 49
      },
      {
        "id": "curl",
        "label": "I can start the local server and send a complete task lifecycle with curl.",
        "step": 56
      },
      {
        "id": "tests",
        "label": "I can use MockMvc, isolate tests, and interpret Maven test results.",
        "step": 81
      }
    ]
  }
};
