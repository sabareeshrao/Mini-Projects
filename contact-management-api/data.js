globalThis.MINI_PROJECT={
  "title": "Contact Management REST API",
  "projectId": "contact-management-api",
  "stack": [
    "Java 17",
    "Spring Boot",
    "Maven",
    "JUnit"
  ],
  "files": [
    "pom.xml",
    "src/main/java/com/gradstudio/contacts/ContactManagementApplication.java",
    "src/main/java/com/gradstudio/contacts/Contact.java",
    "src/main/java/com/gradstudio/contacts/ContactController.java",
    "src/main/resources/application.properties",
    "src/test/java/com/gradstudio/contacts/ContactControllerTest.java"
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
      "command": "mkdir contact-management-api",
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
      "command": "cd contact-management-api",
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
      "output": "Expected: the displayed path ends in /contact-management-api.",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>contact-management-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n</project>\n",
      "highlight": [
        [
          7,
          9
        ]
      ],
      "goal": "Give our project an identity.",
      "mentor": [
        "groupId is a group name, artifactId is the name of this project, and version identifies this build. We choose contact-management-api because that is what we are making.",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>contact-management-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n</project>\n",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>contact-management-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n</project>\n",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>contact-management-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n    <dependencies>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-web</artifactId>\n        </dependency>\n    </dependencies>\n\n</project>\n",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>contact-management-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n    <dependencies>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-web</artifactId>\n        </dependency>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-test</artifactId>\n            <scope>test</scope>\n        </dependency>\n    </dependencies>\n\n</project>\n",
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
      "snapshot": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>3.5.0</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.gradstudio</groupId>\n    <artifactId>contact-management-api</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <properties>\n        <java.version>17</java.version>\n    </properties>\n\n    <dependencies>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-web</artifactId>\n        </dependency>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-test</artifactId>\n            <scope>test</scope>\n        </dependency>\n    </dependencies>\n\n    <build>\n        <plugins>\n            <plugin>\n                <groupId>org.springframework.boot</groupId>\n                <artifactId>spring-boot-maven-plugin</artifactId>\n            </plugin>\n        </plugins>\n    </build>\n</project>\n",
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
        "The Java source belongs inside the Maven folder tree. Create src/main/java/com/gradstudio/contacts now, including missing parent directories, so the next file has the correct location."
      ],
      "check": "What does mkdir -p do for ContactManagementApplication.java?",
      "links": [
        18
      ],
      "command": "mkdir -p src/main/java/com/gradstudio/contacts",
      "output": "Expected: no output; the entire folder path exists.",
      "focus": null,
      "eventId": "terminal:11"
    },
    {
      "id": 20,
      "title": "Create empty ContactManagementApplication.java",
      "phase": "Start the application",
      "path": "src/main/java/com/gradstudio/contacts/ContactManagementApplication.java",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty ContactManagementApplication.java",
      "mentor": [
        "We have the correct parent directory ready for ContactManagementApplication.java. Create the empty file from the terminal, then save the source in the editor when its code step arrives."
      ],
      "check": "What does touch do for ContactManagementApplication.java?",
      "links": [
        19
      ],
      "command": "touch src/main/java/com/gradstudio/contacts/ContactManagementApplication.java",
      "output": "Expected: an empty ContactManagementApplication.java file is created in the project.",
      "focus": null,
      "eventId": "file:src/main/java/com/gradstudio/contacts/ContactManagementApplication.java"
    },
    {
      "id": 21,
      "title": "Write the package declaration in ContactManagementApplication.java",
      "phase": "Start the application",
      "path": "src/main/java/com/gradstudio/contacts/ContactManagementApplication.java",
      "snapshot": "package com.gradstudio.contacts;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Write the package declaration in ContactManagementApplication.java",
      "mentor": [
        "The empty ContactManagementApplication.java file now exists in the expected folder. Add the package declaration first, so Java knows the named group this source file belongs to."
      ],
      "check": "Why does the folder include com/gradstudio/contacts?",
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
      "path": "src/main/java/com/gradstudio/contacts/ContactManagementApplication.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\n\n@SpringBootApplication\npublic class ContactManagementApplication {\n}\n",
      "highlight": [
        [
          3,
          7
        ]
      ],
      "goal": "Introduce the class and first annotation.",
      "mentor": [
        "A class is a named container for Java code. ContactManagementApplication is our application class. @SpringBootApplication is an annotation—a marker Spring Boot reads. import lets us use its short name.",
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
      "path": "src/main/java/com/gradstudio/contacts/ContactManagementApplication.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\n\n@SpringBootApplication\npublic class ContactManagementApplication {\n\n    public static void main(String[] args) {\n    }\n}\n",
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
      "path": "src/main/java/com/gradstudio/contacts/ContactManagementApplication.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.springframework.boot.SpringApplication;\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\n\n@SpringBootApplication\npublic class ContactManagementApplication {\n\n    public static void main(String[] args) {\n        SpringApplication.run(ContactManagementApplication.class, args);\n    }\n}\n",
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
        "We import SpringApplication and call SpringApplication.run inside main. ContactManagementApplication.class tells Spring which application configuration to use. args passes along startup arguments.",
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
      "title": "Create empty Contact.java",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/Contact.java",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty Contact.java",
      "mentor": [
        "The parent folder is ready. Create this file while it is still empty, then use the editor to add the actual source code in a separate step."
      ],
      "check": "What does touch do for Contact.java?",
      "links": [
        24
      ],
      "command": "touch src/main/java/com/gradstudio/contacts/Contact.java",
      "output": "Expected: an empty Contact.java file is created in the project.",
      "focus": null,
      "eventId": "file:src/main/java/com/gradstudio/contacts/Contact.java"
    },
    {
      "id": 26,
      "title": "Write the package declaration in Contact.java",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/Contact.java",
      "snapshot": "package com.gradstudio.contacts;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Write the package declaration in Contact.java",
      "mentor": [
        "The server entry point is ready. Our address book needs one clear shape for each contact, so create a Java model before adding any HTTP routes."
      ],
      "check": "Why keep contact information in a model?",
      "links": [
        25
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:102"
    },
    {
      "id": 27,
      "title": "Describe a contact with a Java record",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/Contact.java",
      "snapshot": "package com.gradstudio.contacts;\n\npublic record Contact(String phone, String name) {\n}\n",
      "highlight": [
        [
          2,
          4
        ]
      ],
      "goal": "Describe a contact with a Java record",
      "mentor": [
        "A contact needs a phone number and a name. Use a Java record, which groups named values and automatically gives us methods to read them."
      ],
      "check": "Why store a phone number as a String?",
      "links": [
        26
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:103"
    },
    {
      "id": 28,
      "title": "Create empty ContactController.java",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty ContactController.java",
      "mentor": [
        "The parent folder is ready. Create this file while it is still empty, then use the editor to add the actual source code in a separate step."
      ],
      "check": "What does touch do for ContactController.java?",
      "links": [
        27
      ],
      "command": "touch src/main/java/com/gradstudio/contacts/ContactController.java",
      "output": "Expected: an empty ContactController.java file is created in the project.",
      "focus": null,
      "eventId": "file:src/main/java/com/gradstudio/contacts/ContactController.java"
    },
    {
      "id": 29,
      "title": "Write the package declaration in ContactController.java",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Write the package declaration in ContactController.java",
      "mentor": [
        "We have a contact record to carry information. Now create a controller file where requests arrive and where this small application will manage its address book."
      ],
      "check": "What is the job of the contact controller?",
      "links": [
        28
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:105"
    },
    {
      "id": 30,
      "title": "Register the REST controller",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class ContactController {\n}\n",
      "highlight": [
        [
          2,
          7
        ]
      ],
      "goal": "Register the REST controller",
      "mentor": [
        "Spring needs to know which class should receive API requests. Register our controller with the same annotation used in earlier projects, then give it an empty body."
      ],
      "check": "What does @RestController enable?",
      "links": [
        29
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:106"
    },
    {
      "id": 31,
      "title": "Import a shared route mapping",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\npublic class ContactController {\n}\n",
      "highlight": [
        [
          3,
          3
        ]
      ],
      "goal": "Import a shared route mapping",
      "mentor": [
        "Every contact operation will use the same base URL. Import the mapping annotation so we can specify that common path once rather than repeating it in each method."
      ],
      "check": "Why group API routes under a base path?",
      "links": [
        30
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:107"
    },
    {
      "id": 32,
      "title": "Set the address book base path",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n}\n",
      "highlight": [
        [
          7,
          7
        ]
      ],
      "goal": "Set the address book base path",
      "mentor": [
        "The mapping annotation is available now. Attach the path to the controller so each method can build on /contacts, just as an address book groups its entries."
      ],
      "check": "What does @RequestMapping(\"/contacts\") establish?",
      "links": [
        31
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:108"
    },
    {
      "id": 33,
      "title": "Import Java collection types",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n}\n",
      "highlight": [
        [
          3,
          5
        ]
      ],
      "goal": "Import Java collection types",
      "mentor": [
        "The controller needs a place to keep contacts while the server runs. Import map types for fast key lookup and a list type for returning the collection."
      ],
      "check": "How does a Map differ from a List?",
      "links": [
        32
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:109"
    },
    {
      "id": 34,
      "title": "Store contacts by phone number",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n\n    private final Map<String, Contact> contacts = new HashMap<>();\n}\n",
      "highlight": [
        [
          12,
          13
        ]
      ],
      "goal": "Store contacts by phone number",
      "mentor": [
        "A phone number can serve as the unique lookup key for this simplified address book. Create a HashMap where each key points to one contact record."
      ],
      "check": "What is the key in our HashMap?",
      "links": [
        33
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:110"
    },
    {
      "id": 35,
      "title": "Import GET and path variables",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n\n    private final Map<String, Contact> contacts = new HashMap<>();\n}\n",
      "highlight": [
        [
          6,
          7
        ]
      ],
      "goal": "Import GET and path variables",
      "mentor": [
        "The collection exists. To read it, we need a GET handler for all contacts and a way to read a phone number from an individual contact URL."
      ],
      "check": "What does a path variable represent?",
      "links": [
        34
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:111"
    },
    {
      "id": 36,
      "title": "Return every saved contact",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n\n    private final Map<String, Contact> contacts = new HashMap<>();\n\n    @GetMapping\n    public synchronized List<Contact> list() {\n        return List.copyOf(contacts.values());\n    }\n}\n",
      "highlight": [
        [
          16,
          20
        ]
      ],
      "goal": "Return every saved contact",
      "mentor": [
        "Start with the simplest route: read the collection. Copy the map values into a list for the response; a HashMap does not promise a particular order."
      ],
      "check": "Does a HashMap guarantee insertion order?",
      "links": [
        34,
        35
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:112"
    },
    {
      "id": 37,
      "title": "Import HTTP error handling",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n\n    private final Map<String, Contact> contacts = new HashMap<>();\n\n    @GetMapping\n    public synchronized List<Contact> list() {\n        return List.copyOf(contacts.values());\n    }\n}\n",
      "highlight": [
        [
          6,
          7
        ]
      ],
      "goal": "Import HTTP error handling",
      "mentor": [
        "A successful list request is easy to return. Individual lookups can fail, so import Spring tools that describe an HTTP error with a clear status code."
      ],
      "check": "What is the purpose of an HTTP status code?",
      "links": [
        36
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:113"
    },
    {
      "id": 38,
      "title": "Read a contact using its phone number",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n\n    private final Map<String, Contact> contacts = new HashMap<>();\n\n    @GetMapping\n    public synchronized List<Contact> list() {\n        return List.copyOf(contacts.values());\n    }\n\n    @GetMapping(\"/{phone}\")\n    public synchronized Contact get(@PathVariable(\"phone\") String phone) {\n        Contact contact = contacts.get(phone);\n        if (contact == null) {\n            throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"Contact not found\");\n        }\n        return contact;\n    }\n}\n",
      "highlight": [
        [
          23,
          31
        ]
      ],
      "goal": "Read a contact using its phone number",
      "mentor": [
        "A client can now request one phone number directly. Ask the map for its value, return that record if present, or report a missing contact with HTTP 404."
      ],
      "check": "What does Map.get return for an absent key in this map?",
      "links": [
        34,
        35,
        37
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:114"
    },
    {
      "id": 39,
      "title": "Reject an empty contact name",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n\n    private final Map<String, Contact> contacts = new HashMap<>();\n\n    @GetMapping\n    public synchronized List<Contact> list() {\n        return List.copyOf(contacts.values());\n    }\n\n    @GetMapping(\"/{phone}\")\n    public synchronized Contact get(@PathVariable(\"phone\") String phone) {\n        Contact contact = contacts.get(phone);\n        if (contact == null) {\n            throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"Contact not found\");\n        }\n        return contact;\n    }\n\n    private void validateName(String name) {\n        if (name == null || name.isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Name is required\");\n        }\n    }\n}\n",
      "highlight": [
        [
          32,
          37
        ]
      ],
      "goal": "Reject an empty contact name",
      "mentor": [
        "Before inserting records, decide which data is acceptable. A contact without a usable name is unhelpful, so create one reusable check that rejects null and whitespace."
      ],
      "check": "Why check for null before calling isBlank()?",
      "links": [
        38
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:115"
    },
    {
      "id": 40,
      "title": "Check the simplified phone format",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n\n    private final Map<String, Contact> contacts = new HashMap<>();\n\n    @GetMapping\n    public synchronized List<Contact> list() {\n        return List.copyOf(contacts.values());\n    }\n\n    @GetMapping(\"/{phone}\")\n    public synchronized Contact get(@PathVariable(\"phone\") String phone) {\n        Contact contact = contacts.get(phone);\n        if (contact == null) {\n            throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"Contact not found\");\n        }\n        return contact;\n    }\n\n    private void validateName(String name) {\n        if (name == null || name.isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Name is required\");\n        }\n    }\n\n    private void validatePhone(String phone) {\n        if (phone == null || !phone.matches(\"[0-9]{7,15}\")) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Use 7 to 15 digits\");\n        }\n    }\n}\n",
      "highlight": [
        [
          38,
          43
        ]
      ],
      "goal": "Check the simplified phone format",
      "mentor": [
        "We also need a predictable key format. Accept seven to fifteen digits as a learning rule so numbers remain strings; this does not verify real telephone numbers."
      ],
      "check": "What does [0-9]{7,15} match?",
      "links": [
        39
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:116"
    },
    {
      "id": 41,
      "title": "Import POST and JSON body support",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n\n    private final Map<String, Contact> contacts = new HashMap<>();\n\n    @GetMapping\n    public synchronized List<Contact> list() {\n        return List.copyOf(contacts.values());\n    }\n\n    @GetMapping(\"/{phone}\")\n    public synchronized Contact get(@PathVariable(\"phone\") String phone) {\n        Contact contact = contacts.get(phone);\n        if (contact == null) {\n            throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"Contact not found\");\n        }\n        return contact;\n    }\n\n    private void validateName(String name) {\n        if (name == null || name.isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Name is required\");\n        }\n    }\n\n    private void validatePhone(String phone) {\n        if (phone == null || !phone.matches(\"[0-9]{7,15}\")) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Use 7 to 15 digits\");\n        }\n    }\n}\n",
      "highlight": [
        [
          10,
          12
        ]
      ],
      "goal": "Import POST and JSON body support",
      "mentor": [
        "Reading and validation are ready. Import the annotations that accept new contact JSON, map POST requests, and respond with the status used when a resource is created."
      ],
      "check": "Why bind a POST body with @RequestBody?",
      "links": [
        40
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:117"
    },
    {
      "id": 42,
      "title": "Introduce the contact creation route",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n\n    private final Map<String, Contact> contacts = new HashMap<>();\n\n    @GetMapping\n    public synchronized List<Contact> list() {\n        return List.copyOf(contacts.values());\n    }\n\n    @GetMapping(\"/{phone}\")\n    public synchronized Contact get(@PathVariable(\"phone\") String phone) {\n        Contact contact = contacts.get(phone);\n        if (contact == null) {\n            throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"Contact not found\");\n        }\n        return contact;\n    }\n\n    private void validateName(String name) {\n        if (name == null || name.isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Name is required\");\n        }\n    }\n\n    private void validatePhone(String phone) {\n        if (phone == null || !phone.matches(\"[0-9]{7,15}\")) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Use 7 to 15 digits\");\n        }\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public synchronized Contact create(@RequestBody Contact input) {\n        validatePhone(input.phone());\n        validateName(input.name());\n        return input;\n    }\n}\n",
      "highlight": [
        [
          47,
          54
        ]
      ],
      "goal": "Introduce the contact creation route",
      "mentor": [
        "Our validation helpers can now protect the creation route. Begin by binding the submitted contact, checking both fields, and returning the accepted value; storage comes next."
      ],
      "check": "What does HTTP 201 Created signal?",
      "links": [
        39,
        40,
        41
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:118"
    },
    {
      "id": 43,
      "title": "Protect unique phone keys",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n\n    private final Map<String, Contact> contacts = new HashMap<>();\n\n    @GetMapping\n    public synchronized List<Contact> list() {\n        return List.copyOf(contacts.values());\n    }\n\n    @GetMapping(\"/{phone}\")\n    public synchronized Contact get(@PathVariable(\"phone\") String phone) {\n        Contact contact = contacts.get(phone);\n        if (contact == null) {\n            throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"Contact not found\");\n        }\n        return contact;\n    }\n\n    private void validateName(String name) {\n        if (name == null || name.isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Name is required\");\n        }\n    }\n\n    private void validatePhone(String phone) {\n        if (phone == null || !phone.matches(\"[0-9]{7,15}\")) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Use 7 to 15 digits\");\n        }\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public synchronized Contact create(@RequestBody Contact input) {\n        validatePhone(input.phone());\n        validateName(input.name());\n        if (contacts.containsKey(input.phone())) {\n            throw new ResponseStatusException(HttpStatus.CONFLICT, \"Phone already exists\");\n        }\n        return input;\n    }\n}\n",
      "highlight": [
        [
          53,
          55
        ]
      ],
      "goal": "Protect unique phone keys",
      "mentor": [
        "A map stores only one value per key. Check for an existing phone number before creation so an accidental duplicate cannot silently overwrite someone already in the address book."
      ],
      "check": "Why use containsKey before inserting a new contact?",
      "links": [
        34,
        42
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:119"
    },
    {
      "id": 44,
      "title": "Save and return the new contact",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n\n    private final Map<String, Contact> contacts = new HashMap<>();\n\n    @GetMapping\n    public synchronized List<Contact> list() {\n        return List.copyOf(contacts.values());\n    }\n\n    @GetMapping(\"/{phone}\")\n    public synchronized Contact get(@PathVariable(\"phone\") String phone) {\n        Contact contact = contacts.get(phone);\n        if (contact == null) {\n            throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"Contact not found\");\n        }\n        return contact;\n    }\n\n    private void validateName(String name) {\n        if (name == null || name.isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Name is required\");\n        }\n    }\n\n    private void validatePhone(String phone) {\n        if (phone == null || !phone.matches(\"[0-9]{7,15}\")) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Use 7 to 15 digits\");\n        }\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public synchronized Contact create(@RequestBody Contact input) {\n        validatePhone(input.phone());\n        validateName(input.name());\n        if (contacts.containsKey(input.phone())) {\n            throw new ResponseStatusException(HttpStatus.CONFLICT, \"Phone already exists\");\n        }\n        Contact contact = new Contact(input.phone(), input.name().strip());\n        contacts.put(contact.phone(), contact);\n        return contact;\n    }\n}\n",
      "highlight": [
        [
          56,
          58
        ]
      ],
      "goal": "Save and return the new contact",
      "mentor": [
        "The duplicate check now protects existing records. Trim surrounding whitespace from the name, store the new contact under its phone key, and send that exact stored record back."
      ],
      "check": "What does HashMap.put do?",
      "links": [
        34,
        27,
        43
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:120"
    },
    {
      "id": 45,
      "title": "Import name update annotations",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.bind.annotation.PatchMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n\n    private final Map<String, Contact> contacts = new HashMap<>();\n\n    @GetMapping\n    public synchronized List<Contact> list() {\n        return List.copyOf(contacts.values());\n    }\n\n    @GetMapping(\"/{phone}\")\n    public synchronized Contact get(@PathVariable(\"phone\") String phone) {\n        Contact contact = contacts.get(phone);\n        if (contact == null) {\n            throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"Contact not found\");\n        }\n        return contact;\n    }\n\n    private void validateName(String name) {\n        if (name == null || name.isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Name is required\");\n        }\n    }\n\n    private void validatePhone(String phone) {\n        if (phone == null || !phone.matches(\"[0-9]{7,15}\")) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Use 7 to 15 digits\");\n        }\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public synchronized Contact create(@RequestBody Contact input) {\n        validatePhone(input.phone());\n        validateName(input.name());\n        if (contacts.containsKey(input.phone())) {\n            throw new ResponseStatusException(HttpStatus.CONFLICT, \"Phone already exists\");\n        }\n        Contact contact = new Contact(input.phone(), input.name().strip());\n        contacts.put(contact.phone(), contact);\n        return contact;\n    }\n}\n",
      "highlight": [
        [
          13,
          14
        ]
      ],
      "goal": "Import name update annotations",
      "mentor": [
        "Creation and lookup are complete. To edit a name without changing the contact key, use PATCH with a query parameter that carries the replacement name text."
      ],
      "check": "Why use PATCH for renaming a contact?",
      "links": [
        44
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:121"
    },
    {
      "id": 46,
      "title": "Replace the name under the same key",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.bind.annotation.PatchMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n\n    private final Map<String, Contact> contacts = new HashMap<>();\n\n    @GetMapping\n    public synchronized List<Contact> list() {\n        return List.copyOf(contacts.values());\n    }\n\n    @GetMapping(\"/{phone}\")\n    public synchronized Contact get(@PathVariable(\"phone\") String phone) {\n        Contact contact = contacts.get(phone);\n        if (contact == null) {\n            throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"Contact not found\");\n        }\n        return contact;\n    }\n\n    private void validateName(String name) {\n        if (name == null || name.isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Name is required\");\n        }\n    }\n\n    private void validatePhone(String phone) {\n        if (phone == null || !phone.matches(\"[0-9]{7,15}\")) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Use 7 to 15 digits\");\n        }\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public synchronized Contact create(@RequestBody Contact input) {\n        validatePhone(input.phone());\n        validateName(input.name());\n        if (contacts.containsKey(input.phone())) {\n            throw new ResponseStatusException(HttpStatus.CONFLICT, \"Phone already exists\");\n        }\n        Contact contact = new Contact(input.phone(), input.name().strip());\n        contacts.put(contact.phone(), contact);\n        return contact;\n    }\n\n    @PatchMapping(\"/{phone}\")\n    public synchronized Contact rename(@PathVariable(\"phone\") String phone, @RequestParam(\"name\") String name) {\n        Contact existing = get(phone);\n        validateName(name);\n        Contact updated = new Contact(existing.phone(), name.strip());\n        contacts.put(phone, updated);\n        return updated;\n    }\n}\n",
      "highlight": [
        [
          62,
          70
        ]
      ],
      "goal": "Replace the name under the same key",
      "mentor": [
        "A record cannot have its fields reassigned after construction. Find the old contact, validate the new name, and replace the map value while keeping the phone key unchanged."
      ],
      "check": "Does renaming increase the size of the map?",
      "links": [
        38,
        39,
        45,
        34
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:122"
    },
    {
      "id": 47,
      "title": "Import DELETE route support",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.bind.annotation.PatchMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.DeleteMapping;\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n\n    private final Map<String, Contact> contacts = new HashMap<>();\n\n    @GetMapping\n    public synchronized List<Contact> list() {\n        return List.copyOf(contacts.values());\n    }\n\n    @GetMapping(\"/{phone}\")\n    public synchronized Contact get(@PathVariable(\"phone\") String phone) {\n        Contact contact = contacts.get(phone);\n        if (contact == null) {\n            throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"Contact not found\");\n        }\n        return contact;\n    }\n\n    private void validateName(String name) {\n        if (name == null || name.isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Name is required\");\n        }\n    }\n\n    private void validatePhone(String phone) {\n        if (phone == null || !phone.matches(\"[0-9]{7,15}\")) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Use 7 to 15 digits\");\n        }\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public synchronized Contact create(@RequestBody Contact input) {\n        validatePhone(input.phone());\n        validateName(input.name());\n        if (contacts.containsKey(input.phone())) {\n            throw new ResponseStatusException(HttpStatus.CONFLICT, \"Phone already exists\");\n        }\n        Contact contact = new Contact(input.phone(), input.name().strip());\n        contacts.put(contact.phone(), contact);\n        return contact;\n    }\n\n    @PatchMapping(\"/{phone}\")\n    public synchronized Contact rename(@PathVariable(\"phone\") String phone, @RequestParam(\"name\") String name) {\n        Contact existing = get(phone);\n        validateName(name);\n        Contact updated = new Contact(existing.phone(), name.strip());\n        contacts.put(phone, updated);\n        return updated;\n    }\n}\n",
      "highlight": [
        [
          15,
          15
        ]
      ],
      "goal": "Import DELETE route support",
      "mentor": [
        "We can create, read, and rename contacts. The final operation removes a saved contact, so bring in the annotation that enables clients to request deletion explicitly."
      ],
      "check": "Which HTTP method usually removes a resource?",
      "links": [
        46
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:123"
    },
    {
      "id": 48,
      "title": "Remove a contact by phone number",
      "phase": "Build the contact API",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport org.springframework.http.HttpStatus;\nimport org.springframework.web.server.ResponseStatusException;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.ResponseStatus;\nimport org.springframework.web.bind.annotation.PatchMapping;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.DeleteMapping;\nimport org.springframework.web.bind.annotation.RequestMapping;\nimport org.springframework.web.bind.annotation.RestController;\n\n@RestController\n@RequestMapping(\"/contacts\")\npublic class ContactController {\n\n    private final Map<String, Contact> contacts = new HashMap<>();\n\n    @GetMapping\n    public synchronized List<Contact> list() {\n        return List.copyOf(contacts.values());\n    }\n\n    @GetMapping(\"/{phone}\")\n    public synchronized Contact get(@PathVariable(\"phone\") String phone) {\n        Contact contact = contacts.get(phone);\n        if (contact == null) {\n            throw new ResponseStatusException(HttpStatus.NOT_FOUND, \"Contact not found\");\n        }\n        return contact;\n    }\n\n    private void validateName(String name) {\n        if (name == null || name.isBlank()) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Name is required\");\n        }\n    }\n\n    private void validatePhone(String phone) {\n        if (phone == null || !phone.matches(\"[0-9]{7,15}\")) {\n            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, \"Use 7 to 15 digits\");\n        }\n    }\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    public synchronized Contact create(@RequestBody Contact input) {\n        validatePhone(input.phone());\n        validateName(input.name());\n        if (contacts.containsKey(input.phone())) {\n            throw new ResponseStatusException(HttpStatus.CONFLICT, \"Phone already exists\");\n        }\n        Contact contact = new Contact(input.phone(), input.name().strip());\n        contacts.put(contact.phone(), contact);\n        return contact;\n    }\n\n    @PatchMapping(\"/{phone}\")\n    public synchronized Contact rename(@PathVariable(\"phone\") String phone, @RequestParam(\"name\") String name) {\n        Contact existing = get(phone);\n        validateName(name);\n        Contact updated = new Contact(existing.phone(), name.strip());\n        contacts.put(phone, updated);\n        return updated;\n    }\n\n    @DeleteMapping(\"/{phone}\")\n    @ResponseStatus(HttpStatus.NO_CONTENT)\n    public synchronized void delete(@PathVariable(\"phone\") String phone) {\n        get(phone);\n        contacts.remove(phone);\n    }\n}\n",
      "highlight": [
        [
          72,
          78
        ]
      ],
      "goal": "Remove a contact by phone number",
      "mentor": [
        "Deleting should affect exactly one contact. Reuse the existing lookup to reject unknown keys, then remove the map entry and return a success status without a body."
      ],
      "check": "What happens to a HashMap entry after remove(key)?",
      "links": [
        38,
        34,
        47
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:124"
    },
    {
      "id": 49,
      "title": "Create resource folder",
      "phase": "Configure and run",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create resource folder",
      "mentor": [
        "The next file belongs in a new directory. Create the required folder path first so our source code or settings will be in the location Maven expects."
      ],
      "check": "Why create the directory for application.properties first?",
      "links": [
        48
      ],
      "command": "mkdir -p src/main/resources",
      "output": "Expected: no output; the entire folder path exists.",
      "focus": null,
      "eventId": "terminal:125"
    },
    {
      "id": 50,
      "title": "Create empty application.properties",
      "phase": "Configure and run",
      "path": "src/main/resources/application.properties",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty application.properties",
      "mentor": [
        "The parent folder is ready. Create this file while it is still empty, then use the editor to add the actual source code in a separate step."
      ],
      "check": "What does touch do for application.properties?",
      "links": [
        49
      ],
      "command": "touch src/main/resources/application.properties",
      "output": "Expected: an empty application.properties file is created in the project.",
      "focus": null,
      "eventId": "file:src/main/resources/application.properties"
    },
    {
      "id": 51,
      "title": "Name the contact application",
      "phase": "Configure and run",
      "path": "src/main/resources/application.properties",
      "snapshot": "spring.application.name=contact-management-api\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Name the contact application",
      "mentor": [
        "All contact operations are implemented. Add a project-specific application name in the settings file so the running Spring server can be distinguished from previous mini projects."
      ],
      "check": "Why name the Spring application?",
      "links": [
        50
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:127"
    },
    {
      "id": 52,
      "title": "Choose local port 8083",
      "phase": "Configure and run",
      "path": "src/main/resources/application.properties",
      "snapshot": "spring.application.name=contact-management-api\nserver.port=8083\n",
      "highlight": [
        [
          2,
          2
        ]
      ],
      "goal": "Choose local port 8083",
      "mentor": [
        "The server needs an available local port. Use 8083 for this mini project so the earlier greeting, calculator, and task APIs may keep their own ports."
      ],
      "check": "What if port 8083 is already in use?",
      "links": [
        51
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:128"
    },
    {
      "id": 53,
      "title": "Start the address book server",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/contacts/ContactManagementApplication.java",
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
      "goal": "Start the address book server",
      "mentor": [
        "Our source and configuration are ready. Run Maven inside the project folder to start the local Java server; use a second terminal for requests while it stays running."
      ],
      "check": "Why send curl requests from a second terminal?",
      "links": [
        24
      ],
      "command": "mvn spring-boot:run",
      "output": "Expected: ContactManagementApplication starts.\nEmbedded Tomcat listens on port 8083.\nKeep this terminal open; use a second terminal for curl.",
      "focus": 24,
      "eventId": "step:129"
    },
    {
      "id": 54,
      "title": "Inspect an empty address book",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": null,
      "highlight": [
        [
          16,
          20
        ]
      ],
      "goal": "Inspect an empty address book",
      "mentor": [
        "On a fresh server, the map has no keys yet. Request the collection and confirm that Spring serializes the empty list as an empty JSON array. "
      ],
      "check": "Why does the first GET return an empty array?",
      "links": [
        36
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' 'http://localhost:8083/contacts'",
      "output": "[]\nHTTP 200",
      "focus": 36,
      "eventId": "step:130"
    },
    {
      "id": 55,
      "title": "Create a contact using JSON",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": null,
      "highlight": [
        [
          56,
          58
        ]
      ],
      "goal": "Create a contact using JSON",
      "mentor": [
        "The address book starts empty. Submit a fictional test name and phone number in a JSON body, then inspect the saved record and the HTTP creation status."
      ],
      "check": "What identifies this newly created contact?",
      "links": [
        44
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' -X POST -H 'Content-Type: application/json' -d '{\"phone\":\"2025550101\",\"name\":\"Ada\"}' 'http://localhost:8083/contacts'",
      "output": "{\"phone\":\"2025550101\",\"name\":\"Ada\"}\nHTTP 201",
      "focus": 44,
      "eventId": "step:131"
    },
    {
      "id": 56,
      "title": "Try to create the same phone twice",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": null,
      "highlight": [
        [
          53,
          55
        ]
      ],
      "goal": "Try to create the same phone twice",
      "mentor": [
        "The first contact is stored. Send the same phone key again with a different name to see the conflict response instead of silently replacing the first record."
      ],
      "check": "What does HTTP 409 mean in this API?",
      "links": [
        43
      ],
      "command": "curl -sS -o /dev/null -w 'HTTP %{http_code}\\n' -X POST -H 'Content-Type: application/json' -d '{\"phone\":\"2025550101\",\"name\":\"Grace\"}' 'http://localhost:8083/contacts'",
      "output": "HTTP 409",
      "focus": 43,
      "eventId": "step:132"
    },
    {
      "id": 57,
      "title": "Read the original contact by phone",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": null,
      "highlight": [
        [
          23,
          31
        ]
      ],
      "goal": "Read the original contact by phone",
      "mentor": [
        "After the rejected duplicate, request the existing phone number. The returned name should still be Ada because the duplicate attempt did not modify the original stored value."
      ],
      "check": "How does this GET confirm the duplicate guard worked?",
      "links": [
        38
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' 'http://localhost:8083/contacts/2025550101'",
      "output": "{\"phone\":\"2025550101\",\"name\":\"Ada\"}\nHTTP 200",
      "focus": 38,
      "eventId": "step:133"
    },
    {
      "id": 58,
      "title": "See the saved contact in the list",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": null,
      "highlight": [
        [
          16,
          20
        ]
      ],
      "goal": "See the saved contact in the list",
      "mentor": [
        "The individual lookup confirms the original value is intact. Request all contacts again and compare the collection response with the empty array we saw at the beginning."
      ],
      "check": "How does the collection response differ from the single-contact response?",
      "links": [
        36
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' 'http://localhost:8083/contacts'",
      "output": "[{\"phone\":\"2025550101\",\"name\":\"Ada\"}]\nHTTP 200",
      "focus": 36,
      "eventId": "step:134"
    },
    {
      "id": 59,
      "title": "Rename the contact",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": null,
      "highlight": [
        [
          62,
          70
        ]
      ],
      "goal": "Rename the contact",
      "mentor": [
        "The address book holds one contact. Send a PATCH request with the replacement name in the query string; %20 encodes a space so the URL remains valid."
      ],
      "check": "Why does the URL use %20?",
      "links": [
        46
      ],
      "command": "curl -sS -w '\\nHTTP %{http_code}\\n' -X PATCH 'http://localhost:8083/contacts/2025550101?name=Ada%20Lovelace'",
      "output": "{\"phone\":\"2025550101\",\"name\":\"Ada Lovelace\"}\nHTTP 200",
      "focus": 46,
      "eventId": "step:135"
    },
    {
      "id": 60,
      "title": "Reject an invalid phone key",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": null,
      "highlight": [
        [
          38,
          43
        ]
      ],
      "goal": "Reject an invalid phone key",
      "mentor": [
        "Try creating a contact with letters instead of digits. The format helper should reject the submitted key before it reaches the map, leaving the address book unchanged."
      ],
      "check": "What does HTTP 400 mean here?",
      "links": [
        40
      ],
      "command": "curl -sS -o /dev/null -w 'HTTP %{http_code}\\n' -X POST -H 'Content-Type: application/json' -d '{\"phone\":\"abc\",\"name\":\"Test\"}' 'http://localhost:8083/contacts'",
      "output": "HTTP 400",
      "focus": 40,
      "eventId": "step:136"
    },
    {
      "id": 61,
      "title": "Delete the renamed contact",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": null,
      "highlight": [
        [
          72,
          78
        ]
      ],
      "goal": "Delete the renamed contact",
      "mentor": [
        "The contact now has its updated name. Delete the resource by its original phone key and check that the response reports success without any contact JSON body."
      ],
      "check": "Why does DELETE return no response body here?",
      "links": [
        48
      ],
      "command": "curl -sS -o /dev/null -w 'HTTP %{http_code}\\n' -X DELETE 'http://localhost:8083/contacts/2025550101'",
      "output": "HTTP 204",
      "focus": 48,
      "eventId": "step:137"
    },
    {
      "id": 62,
      "title": "Verify the removed phone cannot be found",
      "phase": "Configure and run",
      "path": "src/main/java/com/gradstudio/contacts/ContactController.java",
      "snapshot": null,
      "highlight": [
        [
          23,
          31
        ]
      ],
      "goal": "Verify the removed phone cannot be found",
      "mentor": [
        "We removed the contact from the map. Request the same phone again to verify that it is no longer present and the server reports a missing resource."
      ],
      "check": "Why return 404 instead of an empty object?",
      "links": [
        38
      ],
      "command": "curl -sS -o /dev/null -w 'HTTP %{http_code}\\n' 'http://localhost:8083/contacts/2025550101'",
      "output": "HTTP 404",
      "focus": 38,
      "eventId": "step:138"
    },
    {
      "id": 63,
      "title": "Create Java test folders",
      "phase": "Verify the contact API",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create Java test folders",
      "mentor": [
        "The next file belongs in a new directory. Create the required folder path first so our source code or settings will be in the location Maven expects."
      ],
      "check": "Why create the directory for ContactControllerTest.java first?",
      "links": [
        62
      ],
      "command": "mkdir -p src/test/java/com/gradstudio/contacts",
      "output": "Expected: no output; the entire folder path exists.",
      "focus": null,
      "eventId": "terminal:139"
    },
    {
      "id": 64,
      "title": "Create empty ContactControllerTest.java",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty ContactControllerTest.java",
      "mentor": [
        "The parent folder is ready. Create this file while it is still empty, then use the editor to add the actual source code in a separate step."
      ],
      "check": "What does touch do for ContactControllerTest.java?",
      "links": [
        63
      ],
      "command": "touch src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "output": "Expected: an empty ContactControllerTest.java file is created in the project.",
      "focus": null,
      "eventId": "file:src/test/java/com/gradstudio/contacts/ContactControllerTest.java"
    },
    {
      "id": 65,
      "title": "Write the package declaration in ContactControllerTest.java",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Write the package declaration in ContactControllerTest.java",
      "mentor": [
        "The manual walkthrough demonstrates the address book behavior. Create an automated test source next so each request can be checked repeatedly without relying on manual terminal inspection."
      ],
      "check": "Why write automated tests after manual requests?",
      "links": [
        64
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:141"
    },
    {
      "id": 66,
      "title": "Inspect the Java source files",
      "phase": "Verify the contact API",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the Java source files",
      "mentor": [
        "The application and test folders now exist. List every regular file beneath src to confirm that Maven will see the expected project hierarchy before writing the test class."
      ],
      "check": "What does find src -type f select?",
      "links": [
        65
      ],
      "command": "find src -type f",
      "output": "Expected file paths (order may vary):\nsrc/main/java/com/gradstudio/contacts/Contact.java\nsrc/main/java/com/gradstudio/contacts/ContactController.java\nsrc/main/java/com/gradstudio/contacts/ContactManagementApplication.java\nsrc/main/resources/application.properties\nsrc/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "focus": null,
      "eventId": "terminal:142"
    },
    {
      "id": 67,
      "title": "Set up the MVC test class",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n}\n",
      "highlight": [
        [
          2,
          10
        ]
      ],
      "goal": "Set up the MVC test class",
      "mentor": [
        "JUnit provides test and setup annotations, while MockMvc calls Spring controller routes without starting a network server. Create a test class that will hold our request simulator."
      ],
      "check": "What does MockMvc simulate?",
      "links": [
        66
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:143"
    },
    {
      "id": 68,
      "title": "Use fresh storage for each test",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();\n    }\n}\n",
      "highlight": [
        [
          10,
          14
        ]
      ],
      "goal": "Use fresh storage for each test",
      "mentor": [
        "The test client needs a controller instance. Make a new one before each test so every check starts with an empty map and cannot accidentally depend on prior tests."
      ],
      "check": "Why reset the controller between tests?",
      "links": [
        30,
        67
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:144"
    },
    {
      "id": 69,
      "title": "Import request builders and response assertions",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.http.MediaType;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();\n    }\n}\n",
      "highlight": [
        [
          6,
          12
        ]
      ],
      "goal": "Import request builders and response assertions",
      "mentor": [
        "We can now construct an isolated test client. Import helpers for JSON content types, the four request methods, and assertions that inspect HTTP statuses or JSON properties."
      ],
      "check": "What is a static import used for?",
      "links": [
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:145"
    },
    {
      "id": 70,
      "title": "Prepare one reusable example contact",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.http.MediaType;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();\n    }\n\n    private void addContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n}\n",
      "highlight": [
        [
          22,
          27
        ]
      ],
      "goal": "Prepare one reusable example contact",
      "mentor": [
        "Several tests need a saved contact before they can check lookup or updates. Extract that repeated POST into a helper while each test still gets its own fresh map."
      ],
      "check": "Why use a helper for repeated test setup?",
      "links": [
        68,
        44
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:146"
    },
    {
      "id": 71,
      "title": "Verify the initial list is empty",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.http.MediaType;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();\n    }\n\n    private void addContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n}\n",
      "highlight": [
        [
          28,
          34
        ]
      ],
      "goal": "Verify the initial list is empty",
      "mentor": [
        "Begin with the empty state. Request all contacts from the newly created controller and ensure that the response has status 200 and contains no array elements."
      ],
      "check": "Why check the empty state first?",
      "links": [
        36,
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:147"
    },
    {
      "id": 72,
      "title": "Verify creation saves the submitted fields",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.http.MediaType;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();\n    }\n\n    private void addContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.phone\").value(\"2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n}\n",
      "highlight": [
        [
          35,
          43
        ]
      ],
      "goal": "Verify creation saves the submitted fields",
      "mentor": [
        "A valid phone and name should become a saved contact. Test both response fields as well as the created status, rather than trusting the status alone."
      ],
      "check": "What does $.phone select in a JSON assertion?",
      "links": [
        44,
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:148"
    },
    {
      "id": 73,
      "title": "Verify lookup uses the saved phone key",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.http.MediaType;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();\n    }\n\n    private void addContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.phone\").value(\"2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void readsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n}\n",
      "highlight": [
        [
          44,
          51
        ]
      ],
      "goal": "Verify lookup uses the saved phone key",
      "mentor": [
        "Creation returns the expected contact, but we must also prove it remains stored. Create one through our helper and request the same phone key in a separate GET."
      ],
      "check": "Why test GET after POST?",
      "links": [
        38,
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:149"
    },
    {
      "id": 74,
      "title": "Verify the list contains the created contact",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.http.MediaType;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();\n    }\n\n    private void addContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.phone\").value(\"2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void readsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void listsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].phone\").value(\"2025550101\"));\n    }\n}\n",
      "highlight": [
        [
          52,
          59
        ]
      ],
      "goal": "Verify the list contains the created contact",
      "mentor": [
        "The single-contact lookup is covered. Verify the collection route separately by preparing one contact and checking the phone property of the only element in the JSON array."
      ],
      "check": "What does $[0].phone select?",
      "links": [
        36,
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:150"
    },
    {
      "id": 75,
      "title": "Verify duplicate keys are rejected",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.http.MediaType;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();\n    }\n\n    private void addContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.phone\").value(\"2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void readsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void listsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].phone\").value(\"2025550101\"));\n    }\n\n    @Test\n    void rejectsDuplicate() throws Exception {\n        addContact();\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Grace\\\"}\"))\n                .andExpect(status().isConflict());\n    }\n}\n",
      "highlight": [
        [
          60,
          67
        ]
      ],
      "goal": "Verify duplicate keys are rejected",
      "mentor": [
        "Our map uses unique phone keys. Prepare an existing contact and send a second creation request with the same number, checking that the server returns a conflict."
      ],
      "check": "Why test a duplicate key with a different name?",
      "links": [
        43,
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:151"
    },
    {
      "id": 76,
      "title": "Confirm the duplicate cannot overwrite the contact",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.http.MediaType;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();\n    }\n\n    private void addContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.phone\").value(\"2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void readsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void listsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].phone\").value(\"2025550101\"));\n    }\n\n    @Test\n    void rejectsDuplicate() throws Exception {\n        addContact();\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Grace\\\"}\"))\n                .andExpect(status().isConflict());\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n}\n",
      "highlight": [
        [
          66,
          68
        ]
      ],
      "goal": "Confirm the duplicate cannot overwrite the contact",
      "mentor": [
        "A conflict status is necessary but not enough. Extend the same test with a lookup that verifies the first record survived the rejected duplicate unchanged."
      ],
      "check": "What additional behavior does the lookup verify after 409?",
      "links": [
        43,
        75
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:152"
    },
    {
      "id": 77,
      "title": "Verify invalid phone format is rejected",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.http.MediaType;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();\n    }\n\n    private void addContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.phone\").value(\"2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void readsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void listsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].phone\").value(\"2025550101\"));\n    }\n\n    @Test\n    void rejectsDuplicate() throws Exception {\n        addContact();\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Grace\\\"}\"))\n                .andExpect(status().isConflict());\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void rejectsBadPhone() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"abc\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n}\n",
      "highlight": [
        [
          70,
          76
        ]
      ],
      "goal": "Verify invalid phone format is rejected",
      "mentor": [
        "The format helper accepts only the tutorial digit pattern. Try a phone made of letters and require an HTTP 400 response so invalid keys cannot be stored."
      ],
      "check": "Does this simple phone pattern validate real phone ownership?",
      "links": [
        40,
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:153"
    },
    {
      "id": 78,
      "title": "Verify whitespace-only names are rejected",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.http.MediaType;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();\n    }\n\n    private void addContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.phone\").value(\"2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void readsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void listsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].phone\").value(\"2025550101\"));\n    }\n\n    @Test\n    void rejectsDuplicate() throws Exception {\n        addContact();\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Grace\\\"}\"))\n                .andExpect(status().isConflict());\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void rejectsBadPhone() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"abc\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsBlankName() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"   \\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n}\n",
      "highlight": [
        [
          77,
          83
        ]
      ],
      "goal": "Verify whitespace-only names are rejected",
      "mentor": [
        "A valid phone alone is not enough to create a useful entry. Submit a name made entirely of spaces and verify that the name helper rejects it."
      ],
      "check": "What is the difference between empty and blank text?",
      "links": [
        39,
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:154"
    },
    {
      "id": 79,
      "title": "Verify a missing name is rejected",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.http.MediaType;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();\n    }\n\n    private void addContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.phone\").value(\"2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void readsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void listsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].phone\").value(\"2025550101\"));\n    }\n\n    @Test\n    void rejectsDuplicate() throws Exception {\n        addContact();\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Grace\\\"}\"))\n                .andExpect(status().isConflict());\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void rejectsBadPhone() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"abc\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsBlankName() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"   \\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsMissingName() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n}\n",
      "highlight": [
        [
          84,
          90
        ]
      ],
      "goal": "Verify a missing name is rejected",
      "mentor": [
        "Whitespace-only names are covered, but missing fields are another case. Send a JSON object without a name and confirm that our null check rejects the input safely."
      ],
      "check": "What does a missing JSON name become in this record?",
      "links": [
        39,
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:155"
    },
    {
      "id": 80,
      "title": "Verify an update keeps the phone key",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.http.MediaType;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();\n    }\n\n    private void addContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.phone\").value(\"2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void readsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void listsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].phone\").value(\"2025550101\"));\n    }\n\n    @Test\n    void rejectsDuplicate() throws Exception {\n        addContact();\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Grace\\\"}\"))\n                .andExpect(status().isConflict());\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void rejectsBadPhone() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"abc\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsBlankName() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"   \\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsMissingName() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void renamesContact() throws Exception {\n        addContact();\n        mvc.perform(patch(\"/contacts/2025550101\").param(\"name\", \"Ada Lovelace\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.phone\").value(\"2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada Lovelace\"));\n    }\n}\n",
      "highlight": [
        [
          91,
          99
        ]
      ],
      "goal": "Verify an update keeps the phone key",
      "mentor": [
        "A rename should update exactly the name while preserving the contact identifier. Prepare an entry, pass a new name as a query parameter, and check both returned fields."
      ],
      "check": "Why assert both fields in a rename test?",
      "links": [
        46,
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:156"
    },
    {
      "id": 81,
      "title": "Verify unknown phone lookup returns 404",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.http.MediaType;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();\n    }\n\n    private void addContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.phone\").value(\"2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void readsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void listsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].phone\").value(\"2025550101\"));\n    }\n\n    @Test\n    void rejectsDuplicate() throws Exception {\n        addContact();\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Grace\\\"}\"))\n                .andExpect(status().isConflict());\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void rejectsBadPhone() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"abc\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsBlankName() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"   \\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsMissingName() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void renamesContact() throws Exception {\n        addContact();\n        mvc.perform(patch(\"/contacts/2025550101\").param(\"name\", \"Ada Lovelace\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.phone\").value(\"2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada Lovelace\"));\n    }\n\n    @Test\n    void rejectsMissingLookup() throws Exception {\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(status().isNotFound());\n    }\n}\n",
      "highlight": [
        [
          100,
          105
        ]
      ],
      "goal": "Verify unknown phone lookup returns 404",
      "mentor": [
        "The fresh map does not contain any contacts. Request a particular phone without inserting it first and verify that the lookup method reports a missing resource."
      ],
      "check": "How is an unknown item different from an empty collection?",
      "links": [
        38,
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:157"
    },
    {
      "id": 82,
      "title": "Verify deletion removes the map entry",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.http.MediaType;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();\n    }\n\n    private void addContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.phone\").value(\"2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void readsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void listsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].phone\").value(\"2025550101\"));\n    }\n\n    @Test\n    void rejectsDuplicate() throws Exception {\n        addContact();\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Grace\\\"}\"))\n                .andExpect(status().isConflict());\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void rejectsBadPhone() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"abc\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsBlankName() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"   \\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsMissingName() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void renamesContact() throws Exception {\n        addContact();\n        mvc.perform(patch(\"/contacts/2025550101\").param(\"name\", \"Ada Lovelace\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.phone\").value(\"2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada Lovelace\"));\n    }\n\n    @Test\n    void rejectsMissingLookup() throws Exception {\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(status().isNotFound());\n    }\n\n    @Test\n    void deletesContact() throws Exception {\n        addContact();\n        mvc.perform(delete(\"/contacts/2025550101\"))\n                .andExpect(status().isNoContent());\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(status().isNotFound());\n    }\n}\n",
      "highlight": [
        [
          106,
          114
        ]
      ],
      "goal": "Verify deletion removes the map entry",
      "mentor": [
        "Deletion must change stored state rather than merely returning success. Create a contact, delete its phone key, then request that key again to confirm removal."
      ],
      "check": "Why make a second request after DELETE?",
      "links": [
        48,
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:158"
    },
    {
      "id": 83,
      "title": "Verify repeated deletion returns 404",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": "package com.gradstudio.contacts;\n\nimport org.junit.jupiter.api.BeforeEach;\nimport org.junit.jupiter.api.Test;\nimport org.springframework.test.web.servlet.MockMvc;\nimport org.springframework.http.MediaType;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;\nimport org.springframework.test.web.servlet.setup.MockMvcBuilders;\n\nclass ContactControllerTest {\n    private MockMvc mvc;\n\n    @BeforeEach\n    void setUp() {\n        mvc = MockMvcBuilders.standaloneSetup(new ContactController()).build();\n    }\n\n    private void addContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated());\n    }\n\n    @Test\n    void emptyList() throws Exception {\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.length()\").value(0));\n    }\n\n    @Test\n    void createsContact() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isCreated())\n                .andExpect(jsonPath(\"$.phone\").value(\"2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void readsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void listsContact() throws Exception {\n        addContact();\n        mvc.perform(get(\"/contacts\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$[0].phone\").value(\"2025550101\"));\n    }\n\n    @Test\n    void rejectsDuplicate() throws Exception {\n        addContact();\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"Grace\\\"}\"))\n                .andExpect(status().isConflict());\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada\"));\n    }\n\n    @Test\n    void rejectsBadPhone() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"abc\\\",\\\"name\\\":\\\"Ada\\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsBlankName() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\",\\\"name\\\":\\\"   \\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void rejectsMissingName() throws Exception {\n        mvc.perform(post(\"/contacts\").contentType(MediaType.APPLICATION_JSON)\n                .content(\"{\\\"phone\\\":\\\"2025550101\\\"}\"))\n                .andExpect(status().isBadRequest());\n    }\n\n    @Test\n    void renamesContact() throws Exception {\n        addContact();\n        mvc.perform(patch(\"/contacts/2025550101\").param(\"name\", \"Ada Lovelace\"))\n                .andExpect(status().isOk())\n                .andExpect(jsonPath(\"$.phone\").value(\"2025550101\"))\n                .andExpect(jsonPath(\"$.name\").value(\"Ada Lovelace\"));\n    }\n\n    @Test\n    void rejectsMissingLookup() throws Exception {\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(status().isNotFound());\n    }\n\n    @Test\n    void deletesContact() throws Exception {\n        addContact();\n        mvc.perform(delete(\"/contacts/2025550101\"))\n                .andExpect(status().isNoContent());\n        mvc.perform(get(\"/contacts/2025550101\"))\n                .andExpect(status().isNotFound());\n    }\n\n    @Test\n    void rejectsMissingDelete() throws Exception {\n        mvc.perform(delete(\"/contacts/2025550101\"))\n                .andExpect(status().isNotFound());\n    }\n}\n",
      "highlight": [
        [
          115,
          120
        ]
      ],
      "goal": "Verify repeated deletion returns 404",
      "mentor": [
        "Finally, check the behavior when a client attempts to delete a phone that was never stored. The reused lookup guard should return the same missing-resource status."
      ],
      "check": "Why reuse the lookup guard for deletion?",
      "links": [
        48,
        68
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:159"
    },
    {
      "id": 84,
      "title": "Run the complete contact test suite",
      "phase": "Verify the contact API",
      "path": "src/test/java/com/gradstudio/contacts/ContactControllerTest.java",
      "snapshot": null,
      "highlight": [
        [
          115,
          120
        ]
      ],
      "goal": "Run the complete contact test suite",
      "mentor": [
        "We now have repeatable checks for contact operations and validation. Run Maven tests from the project directory to verify the behaviors without manually replaying each HTTP request."
      ],
      "check": "What does BUILD SUCCESS after mvn test indicate?",
      "links": [
        83
      ],
      "command": "mvn test",
      "output": "Expected: Tests run: 12, Failures: 0, Errors: 0\nBUILD SUCCESS",
      "focus": 83,
      "eventId": "step:160"
    }
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — build a contact management API",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Understand how phone keys identify contacts in an in-memory address book.",
    "mentor": [
      "Imagine a small address book that lets you save a person, find their name by phone number, rename the contact and remove it. Our backend will provide those operations to any HTTP client.",
      "We use a Java HashMap, which associates each phone string with one contact. Duplicate keys are rejected on creation. No database or cloud account is needed; restarting the server clears the map."
    ],
    "check": "What data will identify a contact uniquely?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Contact Management REST API",
      "description": "Build a tiny address book backend. Save a contact, find it by phone number, list all contacts, rename an entry and delete it. Learn why unique keys and validation matter.",
      "metadata": [
        [
          "Difficulty",
          "Beginner · Project 04",
          "Builds on the first three Java REST API projects."
        ],
        [
          "Programming language",
          "Java 17",
          "Define contact records and methods."
        ],
        [
          "Framework",
          "Spring Boot 3.5.0",
          "Bind HTTP requests and JSON responses."
        ],
        [
          "Build tool",
          "Maven",
          "Download libraries, compile and test."
        ],
        [
          "API",
          "REST · GET, POST, PATCH, DELETE",
          "Read, create, rename and remove contacts."
        ],
        [
          "Storage",
          "Java HashMap",
          "Use the phone string as a unique key; temporary memory only."
        ],
        [
          "Testing",
          "JUnit 5 + MockMvc",
          "Check response status codes and contact fields."
        ],
        [
          "Tools",
          "VS Code / curl",
          "Edit files and send local HTTP requests."
        ],
        [
          "Infrastructure",
          "Local only · port 8083",
          "No cloud, database or credentials."
        ],
        [
          "Terminal",
          "Bash / Git Bash",
          "Practice pwd, mkdir, cd, touch, ls, cat and find."
        ]
      ],
      "flow": [
        {
          "label": "Client",
          "detail": "curl / HTTP client"
        },
        {
          "label": "HTTP request",
          "detail": "POST /contacts · {\"phone\":\"2025550101\",\"name\":\"Ada\"}"
        },
        {
          "label": "Java backend",
          "detail": "Validate phone and name; store by phone key"
        },
        {
          "label": "Response",
          "detail": "201 Created · contact JSON"
        }
      ],
      "examples": [
        {
          "request": "POST /contacts · {\"phone\":\"2025550101\",\"name\":\"Ada\"}",
          "status": "201 Created",
          "body": "{\"phone\":\"2025550101\",\"name\":\"Ada\"}"
        },
        {
          "request": "PATCH /contacts/2025550101?name=Ada%20Lovelace",
          "status": "200 OK",
          "body": "{\"phone\":\"2025550101\",\"name\":\"Ada Lovelace\"}"
        }
      ],
      "prerequisites": "Basic Java is helpful, but each new concept is explained. Use Java 17, Maven, Bash or Git Bash and curl for local execution. Start in a fresh parent folder; VS Code command line is optional. Save each file before running commands. Use fictional sample numbers; phone validation is only a tutorial format check. Data disappears on restart. The browser is a static guided replay, not a live server.",
      "roadmap": [
        "Practice terminal navigation and prepare Maven folders",
        "Configure Maven and start the Spring application",
        "Model contacts and construct a HashMap-based API",
        "Run the server and explore success and error responses",
        "Automate checks and review your confidence"
      ],
      "concepts": [
        {
          "name": "HashMap",
          "description": "Java collection that associates each unique key with a value; no guaranteed ordering."
        },
        {
          "name": "Contact record",
          "description": "A compact Java type holding a phone string and name."
        },
        {
          "name": "CRUD",
          "description": "Create, read, update and delete stored information."
        },
        {
          "name": "Validation",
          "description": "Check incoming values before storing them."
        },
        {
          "name": "HTTP 409",
          "description": "Conflict with an existing resource, here a duplicate phone key."
        }
      ]
    }
  },
  "result": {
    "id": 85,
    "title": "Your finished address book in action",
    "description": "Follow the responses on a fresh server: save a fictional contact, reject a duplicate, look it up, rename it, reject a bad phone, delete it and verify that it is gone.",
    "examples": [
      {
        "title": "Inspect an empty address book",
        "url": "http://localhost:8083/contacts",
        "method": "GET",
        "status": "200 OK",
        "body": "[]",
        "step": 54
      },
      {
        "title": "Create a contact using JSON",
        "url": "http://localhost:8083/contacts",
        "method": "POST",
        "status": "201 Created",
        "body": "{\"phone\":\"2025550101\",\"name\":\"Ada\"}",
        "step": 55
      },
      {
        "title": "Try to create the same phone twice",
        "url": "http://localhost:8083/contacts",
        "method": "POST",
        "status": "409 Conflict",
        "body": "HTTP 409",
        "step": 56,
        "bodyLabel": "Status output (body omitted)"
      },
      {
        "title": "Read the original contact by phone",
        "url": "http://localhost:8083/contacts/2025550101",
        "method": "GET",
        "status": "200 OK",
        "body": "{\"phone\":\"2025550101\",\"name\":\"Ada\"}",
        "step": 57
      },
      {
        "title": "See the saved contact in the list",
        "url": "http://localhost:8083/contacts",
        "method": "GET",
        "status": "200 OK",
        "body": "[{\"phone\":\"2025550101\",\"name\":\"Ada\"}]",
        "step": 58
      },
      {
        "title": "Rename the contact",
        "url": "http://localhost:8083/contacts/2025550101?name=Ada%20Lovelace",
        "method": "PATCH",
        "status": "200 OK",
        "body": "{\"phone\":\"2025550101\",\"name\":\"Ada Lovelace\"}",
        "step": 59
      },
      {
        "title": "Reject an invalid phone key",
        "url": "http://localhost:8083/contacts",
        "method": "POST",
        "status": "400 Bad Request",
        "body": "HTTP 400",
        "step": 60,
        "bodyLabel": "Status output (body omitted)"
      },
      {
        "title": "Delete the renamed contact",
        "url": "http://localhost:8083/contacts/2025550101",
        "method": "DELETE",
        "status": "204 No Content",
        "body": "HTTP 204",
        "step": 61,
        "bodyLabel": "Status output (body omitted)"
      },
      {
        "title": "Verify the removed phone cannot be found",
        "url": "http://localhost:8083/contacts/2025550101",
        "method": "GET",
        "status": "404 Not Found",
        "body": "HTTP 404",
        "step": 62,
        "bodyLabel": "Status output (body omitted)"
      }
    ],
    "tests": {
      "command": "mvn test",
      "total": 12,
      "failures": 0,
      "errors": 0,
      "result": "BUILD SUCCESS",
      "step": 84
    },
    "note": "Expected local responses, not live Java inside this page. Follow requests in order on the same fresh server. The sample number is fictional; request bodies and error statuses are shown in the associated terminal steps. HashMap list order is unspecified, and all contacts disappear after restart."
  },
  "review": {
    "id": 86,
    "title": "Learning and confidence checklist",
    "description": "Check each skill only when you can explain or reproduce it yourself. Revisit the linked steps for practice.",
    "items": [
      {
        "id": "terminal",
        "label": "I can create project directories and empty files from a terminal.",
        "step": 2
      },
      {
        "id": "record",
        "label": "I can model a contact using a Java record and explain why phone numbers are strings.",
        "step": 27
      },
      {
        "id": "map",
        "label": "I can use a HashMap to associate unique phone keys with contact records.",
        "step": 34
      },
      {
        "id": "routes",
        "label": "I can create a shared REST controller route.",
        "step": 32
      },
      {
        "id": "list",
        "label": "I can return all stored values as a list and explain why HashMap order is unspecified.",
        "step": 36
      },
      {
        "id": "lookup",
        "label": "I can look up a phone key and return 404 when it is absent.",
        "step": 38
      },
      {
        "id": "validation",
        "label": "I can validate a name and a simplified phone format before creation.",
        "step": 40
      },
      {
        "id": "create",
        "label": "I can accept JSON with POST and return HTTP 201 after storing a contact.",
        "step": 44
      },
      {
        "id": "duplicate",
        "label": "I can reject duplicate keys with HTTP 409 instead of overwriting existing contacts.",
        "step": 43
      },
      {
        "id": "rename",
        "label": "I can use PATCH and a query parameter to replace the contact name under its original key.",
        "step": 46
      },
      {
        "id": "delete",
        "label": "I can remove a contact with DELETE and return HTTP 204.",
        "step": 48
      },
      {
        "id": "curl",
        "label": "I can start the local API and use curl to verify the full contact lifecycle.",
        "step": 55
      },
      {
        "id": "tests",
        "label": "I can run isolated MockMvc tests with Maven and interpret their result.",
        "step": 84
      }
    ]
  }
};
