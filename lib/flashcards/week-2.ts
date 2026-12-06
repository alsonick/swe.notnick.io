import { Lecture } from "../../types/flashcard";

export const buildSystems: Lecture = {
  slug: "build-systems-makefiles",
  title: "Build Systems & Makefiles",
  week: 2,
  lecturer: "Sergey Ovchinnik",
  cards: [
    {
      front: "What are the drawbacks of letting the IDE build and run your project?",
      back: "It only works inside the IDE and assumes the IDE's project structure.",
      wrong: [
        "It compiles code more slowly than typing the commands yourself.",
        "It can't run tests or show errors until the project is deployed.",
        "It produces programs that only run on the developer's machine.",
      ],
    },
    {
      front: "How do you compile and run a single Java file manually into a `bin` folder?",
      back: "`javac -d bin Application.java`, then `java -cp bin Application`.",
      wrong: [
        "`java -d bin Application.java`, then `javac -cp bin Application`.",
        "`javac -cp bin Application.java`, then `java -d bin Application`.",
        "`javac Application.java -o bin`, then `java bin/Application.class`.",
      ],
    },
    {
      front: "What problems come with building a project by typing commands manually?",
      back: "It's repetitive and messy, commands get duplicated, and it's hard to automate.",
      wrong: [
        "It's slower to compile, uses more memory, and makes larger programs.",
        "It only works on Windows, needs admin rights, and can't run tests.",
        "It hides compiler errors, skips warnings, and builds one file at most.",
      ],
    },
    {
      front: "Pros and cons of keeping all your commands in a `commands.txt` and copy-pasting them?",
      back: "It's simple and reusable, but still manual, slow and hard to automate.",
      wrong: [
        "It's fully automated and fast, but hard to read and share.",
        "It's portable and automatic, but only works inside an IDE.",
        "It tracks dependencies between commands, but can't go in Git.",
      ],
    },
    {
      front: "What is the difference between `make` and a `Makefile`?",
      back: "Make is the command line tool. The Makefile is the file of commands it runs.",
      wrong: [
        "The Makefile is the command line tool. Make is the file of commands it runs.",
        "Make compiles Java code. The Makefile lists the libraries it downloads.",
        "They're the same thing: `make` is just shorthand for `Makefile`.",
      ],
    },
    {
      front: "What is a **target** in a Makefile?",
      back: "A named group of commands, like `build` or `clean`, that you run with `make build`.",
      wrong: [
        "The output file a build produces, like `app.jar`, that make uploads when it's done.",
        "A variable that holds a value, like `SRC = src`, that you use with `$(SRC)`.",
        "The platform you compile for, like `linux` or `mac`, set with `make --target`.",
      ],
    },
    {
      front: "How do you make one target depend on another?",
      back: "List it after the colon: `test: build` runs `build` before `test`.",
      wrong: [
        "List it before the colon: `build: test` runs `build` before `test`.",
        "Use an arrow: `test -> build` runs `build` before `test`.",
        "Add both to `.PHONY`: `.PHONY: build test` runs them in that order.",
      ],
    },
    {
      front: "Why can `run: clean build test` be simplified to `run: clean test`?",
      back: "`test` already depends on `build`, so listing it again is duplication.",
      wrong: [
        "`clean` already runs `build` when it finishes, so it'd run twice.",
        "Make only allows two dependencies per target, so one has to go.",
        "`build` is the default target, so make always runs it first anyway.",
      ],
    },
    {
      front: "What is `.PHONY` for in a Makefile?",
      back: "It marks targets that don't produce a file, so make always runs them.",
      wrong: [
        "It marks targets that are hidden, so they don't show up in the help.",
        "It marks targets that are broken, so make skips them in a build.",
        "It marks targets that produce a file, so make only runs them once.",
      ],
    },
    {
      front: "How do you define and use variables in a Makefile?",
      back: "Define with `NAME = value` and use with `$(NAME)`, so values are changed in one place.",
      wrong: [
        "Define with `$NAME = value` and use with `{NAME}`, so values can change while make runs.",
        "Define with `export NAME` and use with `%NAME%`, so values always come from the shell.",
        "Define with `NAME := value` and use with `@NAME`, so values stay private to one target.",
      ],
    },
    {
      front: "What happens if you run `make` with no target?",
      back: "It runs the first target in the Makefile.",
      wrong: [
        "It runs every target in the Makefile, in order.",
        "It runs the `all` target, or fails if there isn't one.",
        "It lists the available targets and then exits.",
      ],
    },
    {
      front: "What makes a good Makefile?",
      back: "Keep it simple with the main targets (build, run, test, clean) first, and use variables.",
      wrong: [
        "Put every command in one target, so a single `make` builds, tests and deploys.",
        "Avoid variables and hard-code every path, so each command reads on its own.",
        "Mark every target `.PHONY` and put `clean` first, so builds always start fresh.",
      ],
    },
    {
      front: "Which commands generate Javadoc and package a jar?",
      back: "`javadoc -d docs -sourcepath src com` and `jar cfe Application.jar com.Application -C bin com`.",
      wrong: [
        "`javac -doc docs -sourcepath src com` and `java -jar Application.jar -C bin com.Application`.",
        "`javadoc -o docs -classpath bin com` and `jar xf Application.jar com.Application -C src com`.",
        "`java -docs -sourcepath src com` and `zip -r Application.jar bin/com/*.class src/com`.",
      ],
    },
  ],
};

export const apis: Lecture = {
  slug: "apis",
  title: "APIs",
  week: 2,
  lecturer: "Sergey Ovchinnik",
  cards: [
    {
      front: "What is an API?",
      back: "An Application Programming Interface: a set of rules that lets applications communicate and share data.",
      wrong: [
        "An Automated Program Installer: a tool that downloads and installs the libraries an application needs.",
        "An Application Process Index: a list of the programs running on a server and the ports they use.",
        "An Application Programming Interface: the buttons and menus a user clicks to control an app.",
      ],
    },
    {
      front: "What is an API endpoint?",
      back: "A specific path the API exposes for one operation, like `/grab`.",
      wrong: [
        "The server machine that hosts an API, like `kent.ac.uk`.",
        "The last response an API sends before it closes the connection.",
        "A header telling the API which format to reply in, like `Accept`.",
      ],
    },
    {
      front: "What are the parts of an HTTP request?",
      back: "A method and path, headers, and an optional body.",
      wrong: [
        "A status code, headers, and a required body.",
        "A method and path, cookies, and a session ID.",
        "A URL, a port number, and a status code.",
      ],
    },
    {
      front: "What is a resource-oriented API?",
      back: "An API organised around resources, each with its own URI like `/users/so362`.",
      wrong: [
        "An API organised around actions, each with its own verb like `/getUser?id=so362`.",
        "An API that limits how much CPU and memory each client is allowed to use.",
        "An API that returns files like images and PDFs rather than JSON data.",
      ],
    },
    {
      front: "What is the difference between a URI and a URL?",
      back: "A URI identifies a resource (`/users/so362`). A URL also says where and how to reach it (`https://kent.ac.uk/users/so362`).",
      wrong: [
        "A URL identifies a resource (`/users/so362`). A URI also says where and how to reach it (`https://kent.ac.uk/users/so362`).",
        "A URI is used for websites (`https://kent.ac.uk`). A URL is used for API paths (`/api/users/so362`).",
        "They're the same thing: URI is just the older name for a URL (`https://kent.ac.uk/users/so362`).",
      ],
    },
    {
      front: "What does CRUD stand for, and which HTTP methods map to it?",
      back: "Create (POST), Read (GET), Update (PUT/PATCH) and Delete (DELETE).",
      wrong: [
        "Create (PUT), Read (GET), Update (POST) and Delete (DELETE).",
        "Connect (GET), Request (POST), Update (PUT) and Disconnect (DELETE).",
        "Create (POST), Retrieve (FETCH), Update (PATCH) and Drop (REMOVE).",
      ],
    },
    {
      front: "What do these HTTP status codes mean?\n200, 201, 202, 204",
      back: "OK, Created, Accepted, and No Content.",
      wrong: [
        "OK, Accepted, Created, and Not Found.",
        "OK, Created, No Content, and Accepted.",
        "OK, Updated, Redirected, and Deleted.",
      ],
    },
    {
      front: "What do these HTTP status codes mean?\n400, 401, 403, 404, 500",
      back: "Bad Request, Unauthorised, Forbidden, Not Found, and Internal Server Error.",
      wrong: [
        "Bad Request, Forbidden, Unauthorised, Not Found, and Service Unavailable.",
        "Not Found, Unauthorised, Forbidden, Bad Request, and Internal Server Error.",
        "Bad Gateway, Payment Required, Timeout, Not Found, and Server Overloaded.",
      ],
    },
    {
      front: "What does a successful **create** look like (request and response)?",
      back: "A `POST` with the new data returns 201 Created, with the new URI in the `Location` header.",
      wrong: [
        "A `GET` with the new data in the query string returns 200 OK, with the new resource in the body.",
        "A `POST` with the new data returns 204 No Content, with the new URI in the `Host` header.",
        "A `PATCH` to the collection returns 202 Accepted, with the new ID stored in a cookie.",
      ],
    },
    {
      front: "What does a successful **read** look like?",
      back: "A `GET` to the resource's URI returns 200 OK with the resource.",
      wrong: [
        "A `POST` to the resource's URI returns 201 Created with the resource.",
        "A `GET` to the collection returns 202 Accepted and a link to the resource.",
        "A `READ` to the resource's URI returns 200 OK with the resource.",
      ],
    },
    {
      front: "What does a successful **update** with PUT look like?",
      back: "A `PUT` with the whole resource returns 200 OK.",
      wrong: [
        "A `PUT` with only the changed fields returns 201 Created.",
        "A `PUT` with the whole resource returns 201 Created.",
        "A `PUT` with an empty body returns 202 Accepted.",
      ],
    },
    {
      front: "What does a successful **delete** look like?",
      back: "A `DELETE` to the URI returns 204 No Content.",
      wrong: [
        "A `DELETE` to the URI returns 404 Not Found.",
        "A `POST` to `/delete` returns 201 Created.",
        "A `DELETE` to the URI returns 202 Accepted.",
      ],
    },
    {
      front: "PUT vs PATCH?",
      back: "PUT replaces the whole resource, while PATCH changes only some fields.",
      wrong: [
        "PATCH replaces the whole resource, while PUT changes only some fields.",
        "PUT creates a new resource, while PATCH deletes an existing one.",
        "PUT sends a JSON body, while PATCH sends the data as form fields.",
      ],
    },
    {
      front: "What does it mean for an operation to be **idempotent**?",
      back: "Repeating it has no extra effect after the first time.",
      wrong: [
        "It always returns exactly the same response.",
        "It can't change any data on the server.",
        "It always finishes in a fixed amount of time.",
      ],
    },
    {
      front: "Which CRUD methods are idempotent?",
      back: "GET, PUT and DELETE are idempotent, POST isn't, and PATCH usually is.",
      wrong: [
        "GET and POST are idempotent, PUT and DELETE aren't, and PATCH never is.",
        "Only GET is idempotent, since it's the only method that doesn't change data.",
        "POST, PUT and DELETE are idempotent, GET isn't, and PATCH always is.",
      ],
    },
    {
      front: "Why might PATCH not be idempotent?",
      back: "The server might track changes, so each repeat adds a log entry or bumps a counter.",
      wrong: [
        "PATCH requests have no body, so the server has to guess the changes each time.",
        "PATCH always creates a new resource, so each repeat adds another copy.",
        "Browsers cache PATCH responses, so a repeat might return stale data.",
      ],
    },
    {
      front: "What does REST stand for?",
      back: "REpresentational State Transfer.",
      wrong: [
        "REmote Service Transfer.",
        "REsource State Technology.",
        "REliable Server Transport.",
      ],
    },
    {
      front: "What are the key characteristics of a REST API?",
      back: "Everything is a resource with a URI and is acted on with HTTP methods. It's stateless, so each request carries all the data it needs.",
      wrong: [
        "Everything is a function called by name over HTTP. The server keeps a session for each client, so requests can be short.",
        "Everything is a resource with a URI and is acted on with HTTP methods. The server remembers each client, so requests can skip data.",
        "Every request goes to one endpoint with a query describing the data. Responses are always XML so any client can read them.",
      ],
    },
  ],
};

export const cicd: Lecture = {
  slug: "ci-cd",
  title: "CI/CD",
  week: 2,
  lecturer: "Sergey Ovchinnik",
  cards: [
    {
      front: "What does a team need in order to deliver software continuously?",
      back: "Ways to deploy, change, update, verify and roll back the software.",
      wrong: [
        "A fixed release date, a frozen spec and a final round of testing.",
        "A dedicated server for each developer and a nightly code freeze.",
        "A separate operations team that deploys once the code is done.",
      ],
    },
    {
      front: "Why can't you just write the final version, test it thoroughly and deploy once?",
      back: "Requirements and environments change, and testing can never prove there are no bugs.",
      wrong: [
        "Servers charge per deployment, so deploying more than once wastes money.",
        "Customers won't pay for software until they've seen at least three releases.",
        "A full test suite takes months to run, so it can only ever be run once anyway.",
      ],
    },
    {
      front: "Describe the **manual** approach to deployment.",
      back: "Develop incrementally, test by hand, and deploy by hand whenever a version is stable.",
      wrong: [
        "Write the whole program first, then test and deploy it once at the end.",
        "Develop incrementally, test automatically, and deploy by hand once a year.",
        "Develop on one branch, skip testing, and deploy every change straight away.",
      ],
    },
    {
      front: "Describe the **automated** approach to deployment.",
      back: "Every change is tested automatically before merging. Builds are made and deployed automatically if they pass.",
      wrong: [
        "Every change is deployed straight to users. Testing happens afterwards, based on bug reports.",
        "Changes are collected for a month, tested by hand, and then deployed together in one release.",
        "Testers check every change by hand before merging. Builds are made and deployed overnight in one batch.",
      ],
    },
    {
      front: "What is Continuous Integration?",
      back: "Tools and practices that automate building, testing and deploying.",
      wrong: [
        "Merging every branch into main once, at the end of the project.",
        "Adding third-party libraries to a project as soon as they're released.",
        "Testing that checks separate modules work together correctly.",
      ],
    },
    {
      front: "What do you need to automate a build?",
      back: "Build instructions, dependencies, a fresh copy of the code, tests, and a clean environment.",
      wrong: [
        "A developer's laptop, their IDE settings, and their local build folder.",
        "A production server, live user data, and admin access to the database.",
        "Build instructions, a copy of the last build, and the developer's environment variables.",
      ],
    },
    {
      front: "What is a clean build environment, and how is one usually provided?",
      back: "An environment with only the tools the build needs, usually a Docker container.",
      wrong: [
        "A developer's machine after deleting the build folder, usually with `make clean`.",
        "A production server with no users on it, usually used overnight.",
        "An environment with every tool the team uses, usually a shared VM.",
      ],
    },
    {
      front: "Unit vs integration vs functional testing?",
      back: "Unit tests check single functions, integration tests check parts work together, and functional tests check the software completes tasks.",
      wrong: [
        "Unit tests check the whole system, integration tests check single functions, and functional tests check performance under load.",
        "Unit tests check parts work together, integration tests check the software completes tasks, and functional tests check single functions.",
        "Unit tests check the UI, integration tests check third-party APIs, and functional tests check that the code compiles.",
      ],
    },
    {
      front: "What are regression, stress, security and compatibility testing?",
      back: "They check that old features still work, that the system survives heavy load, that there are no vulnerabilities, and that it runs on different platforms.",
      wrong: [
        "They check that the system survives heavy load, that old features still work, that it runs on different platforms, and that there are no vulnerabilities.",
        "They check that new features work, that the code is formatted, that passwords are strong, and that it runs on old hardware.",
        "They check that bugs are logged, that the team isn't overloaded, that data is backed up, and that the UI suits every browser.",
      ],
    },
    {
      front: "What does automated deployment usually involve?",
      back: "Producing daily builds and deploying working ones to customers, often watched by a separate team.",
      wrong: [
        "Deploying straight from developers' laptops whenever they push, with no one watching.",
        "Producing one build per release and shipping it to customers on physical media.",
        "Producing daily builds and deploying every one to customers, whether it passes or not.",
      ],
    },
    {
      front: "What is a CI/CD pipeline and how is it usually defined?",
      back: "An automated build-test-deploy process, defined in a YAML file in the repository.",
      wrong: [
        "A manual release checklist, kept in a shared document outside the repository.",
        "A queue of pull requests waiting for review, set up in the project settings.",
        "An automated build-test-deploy process, defined in a Makefile on the CI server.",
      ],
    },
    {
      front: "What does YAML stand for?",
      back: "YAML Ain't Markup Language.",
      wrong: [
        "YAML Application Modelling Language.",
        "Your Automated Make Language.",
        "YAML Annotated Metadata Language.",
      ],
    },
    {
      front: "What are **triggers**, **jobs** and **scripts** in a pipeline?",
      back: "Triggers start the pipeline, jobs are the tasks it runs (grouped into stages), and scripts are the commands inside each job.",
      wrong: [
        "Triggers are the commands inside each job, jobs start the pipeline, and scripts are the stages it runs in order.",
        "Triggers are tests that fail the pipeline, jobs are the servers it runs on, and scripts are the YAML files that define it.",
        "Triggers start the pipeline, jobs are the commands inside each script, and scripts are the stages (grouped into jobs).",
      ],
    },
    {
      front: "What does this `.gitlab-ci.yml` do?\n```\nimage: maven:3.9-eclipse-temurin-21\nstages: [build, test]\nbuild:\n  stage: build\n  script: [mvn -B -DskipTests package]\ntest:\n  stage: test\n  script: [mvn -B test]\n```",
      back: "In a Maven container, it packages the app in a build stage and then runs the tests in a test stage.",
      wrong: [
        "In a Maven container, it runs the tests in a build stage and then deploys the app in a test stage.",
        "On your own machine, it installs Maven and Java 21, then packages and tests the app in one stage.",
        "In a Maven container, it builds and tests the app in parallel, skipping any tests that fail.",
      ],
    },
    {
      front: "How does CI/CD support Agile?",
      back: "It lets developers build and deploy quickly, so the team can keep up with changing priorities.",
      wrong: [
        "It replaces sprint planning, so the team no longer needs a backlog or a Product Owner.",
        "It fixes the release date up front, so the team can plan the whole project in advance.",
        "It removes the need for testing, so the team can spend every sprint on new features.",
      ],
    },
    {
      front: "What is DevOps?",
      back: "Combining development and IT operations into one workflow, and sometimes one team.",
      wrong: [
        "A separate team that takes finished code from developers and runs it in production.",
        "A cloud provider's tool for deploying apps, sold as a monthly subscription.",
        "Pairing developers with testers so they review each other's code.",
      ],
    },
    {
      front: "Why can a separate operations team be inefficient, and how does DevOps address it?",
      back: "Handing work between teams slows things down. In DevOps, developers run their own pipelines and take turns being on call.",
      wrong: [
        "Ops teams cost more to hire. In DevOps, all operations are outsourced to a cloud provider.",
        "Ops staff can't read code. In DevOps, a manager reviews every deployment before it goes live.",
        "Handing work between teams slows things down. In DevOps, ops staff write the features and developers test them.",
      ],
    },
  ],
};
