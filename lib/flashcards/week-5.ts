import { Lecture } from "../../types/flashcard";

export const frameworks: Lecture = {
  slug: "frameworks",
  title: "Frameworks",
  week: 5,
  lecturer: "George Ramzi",
  cards: [
    {
      front: "What goes wrong writing an endpoint with only the JDK's `HttpServer`?",
      back: "You handle parsing, JSON, methods and errors by hand, so bad input crashes and wrong methods aren't rejected.",
      wrong: [
        "It only supports GET requests, so POST and PUT endpoints can't be written at all, even by hand.",
        "It can't run on a real server, so the endpoint only works while your IDE is open and running it.",
        "It always returns XML instead of JSON, so browsers and most API clients can't read the responses.",
      ],
    },
    {
      front: "What does Spring Boot give a `@GetMapping` endpoint for free?",
      back: "Parsing, JSON conversion and status codes like 404, 400 and 405.",
      wrong: [
        "A database, a login page and an admin dashboard.",
        "Caching, rate limiting and a 200 OK on every response.",
        "Unit tests, API documentation and a deploy pipeline.",
      ],
    },
    {
      front: "What is the difference between a library and a framework?",
      back: "You call a library, but a framework calls your code.",
      wrong: [
        "A library calls your code, but you call a framework.",
        "A library is free, but a framework needs a licence.",
        "A library is for frontends, but a framework is for backends.",
      ],
    },
    {
      front: "What is inversion of control? Give examples.",
      back: "The framework controls the flow and calls your code, like Spring calling controllers or JUnit calling `@Test` methods.",
      wrong: [
        "Your code controls the flow and calls the framework, like `main` calling a JSON library or a test calling `assertEquals`.",
        "Reversing a class hierarchy so parents depend on their children, like a controller that extends a model.",
        "Letting users control the flow of the UI instead of the app, like a setup wizard with a back button.",
      ],
    },
    {
      front: "What is start.spring.io, and what are starters?",
      back: "A site that generates Spring Boot projects. Starters are dependencies Spring sets up for you, like Spring Web or Spring Data JPA.",
      wrong: [
        "A site that hosts Spring Boot apps. Starters are free servers you can deploy to, like Heroku or AWS.",
        "The Spring Boot documentation. Starters are beginner tutorials, like building a REST API or a to-do app.",
        "A site that generates Spring Boot projects. Starters are example apps to copy from, like a blog or a shop.",
      ],
    },
    {
      front: "What do `@RestController`, `@GetMapping` and `@PathVariable` do?",
      back: "They mark a class that returns JSON, map a GET route, and pull a value out of the URL path.",
      wrong: [
        "They mark a class that returns HTML, map any HTTP method, and read a value from the query string.",
        "They mark a class as a REST client, send a GET request, and set an environment variable.",
        "They mark a class that returns JSON, map a GET route, and read the request's JSON body.",
      ],
    },
    {
      front: "What do `@RequestParam` and `@PostMapping` + `@RequestBody` do?",
      back: "`@RequestParam` reads query string values. `@PostMapping` with `@RequestBody` turns a POST's JSON body into an object.",
      wrong: [
        "`@RequestParam` reads the JSON body. `@PostMapping` with `@RequestBody` turns query string values into an object.",
        "`@RequestParam` reads request headers. `@PostMapping` with `@RequestBody` sends a POST to another server.",
        "`@RequestParam` reads URL path values. `@PostMapping` with `@RequestBody` sends an object back as the response.",
      ],
    },
    {
      front: "What do `@Valid`, `@NotBlank` and `@Min` do?",
      back: "Validate input and return 400 automatically if it's invalid.",
      wrong: [
        "Validate input and return 500 automatically if it's invalid.",
        "Check the database schema when the app starts up.",
        "Mark which fields are included in the JSON response.",
      ],
    },
    {
      front: "Why use a separate `NewItem` record for request bodies?",
      back: "So clients can only send the allowed fields, never binding straight onto a database entity.",
      wrong: [
        "So the JSON body is smaller, since records are serialised more efficiently than classes.",
        "Because Spring can't turn JSON into a class, only into a record.",
        "So the same database entity can be shared safely between every endpoint.",
      ],
    },
    {
      front: "What is dependency injection in Spring?",
      back: "Classes ask for their dependencies in the constructor, and Spring creates and passes them in.",
      wrong: [
        "Classes create their own dependencies with `new`, and Spring keeps track of them for you.",
        "Spring injects SQL into your queries, so classes don't have to write it themselves.",
        "Classes look up their dependencies in a global static map, which Spring fills at startup.",
      ],
    },
    {
      front: "How does dependency injection help testing?",
      back: "You can pass in a mock instead of the real dependency.",
      wrong: [
        "Spring runs your tests for you when the app starts.",
        "Injected classes don't need to be tested at all.",
        "It makes every dependency a singleton, so tests run faster.",
      ],
    },
    {
      front: "What is auto-configuration in Spring Boot?",
      back: "Spring sees which libraries you've added and sets them up automatically.",
      wrong: [
        "Spring downloads any libraries your code imports, automatically.",
        "Spring writes your `application.properties` file on the first run.",
        "Spring updates your dependencies to the latest versions on each build.",
      ],
    },
    {
      front: "How do you find out what Spring auto-configured, and why?",
      back: "Run the app with `--debug`.",
      wrong: [
        "Run `mvn dependency:tree`.",
        "Open `application.properties`.",
        "Run the app with `--verbose`.",
      ],
    },
    {
      front: "What is an ORM?",
      back: "An Object-Relational Mapper, which maps database rows to objects and writes the SQL for you.",
      wrong: [
        "An Online Resource Manager, which hosts databases in the cloud and backs them up for you.",
        "An Object-Relational Mapper, which converts objects to JSON for your API responses.",
        "An Object Request Model, which validates request bodies and returns 400 if they're invalid.",
      ],
    },
    {
      front: "What SQL does Django run for `Item.objects.filter(price__lt=1500).order_by(\"name\")`?",
      back: "`SELECT … FROM shop_item WHERE price < 1500 ORDER BY name`.",
      wrong: [
        "`SELECT … FROM shop_item WHERE price <= 1500 ORDER BY name`.",
        "`SELECT … FROM shop_item WHERE price > 1500 ORDER BY name`.",
        "`SELECT … FROM shop_item ORDER BY name LIMIT 1500`.",
      ],
    },
    {
      front: "What is the N+1 problem?",
      back: "Running one query for a list and then one more for each item's related object.",
      wrong: [
        "Adding one extra column to a table every time a migration runs.",
        "Running one query too many because a loop goes past the end of a list.",
        "Fetching a list with one query, plus one more to count its rows.",
      ],
    },
    {
      front: "How do you fix N+1 in Django?",
      back: "Use `select_related` to fetch related objects in one query with a JOIN.",
      wrong: [
        "Use `order_by` to sort the related objects before they're fetched.",
        "Use `filter` to fetch only the first related object for each item.",
        "Use `makemigrations` to add an index on the related table.",
      ],
    },
    {
      front: "Why does “your database outlive your code”?",
      back: "Code can be redeployed any time, but data can't be thrown away and recreated.",
      wrong: [
        "Databases are upgraded less often than code, so they stay on older versions.",
        "Database servers are supported for longer than most programming languages.",
        "Code is stored in Git, but databases are kept in the cloud forever.",
      ],
    },
    {
      front: "What is a database migration?",
      back: "A numbered file that changes the database schema, committed with the code and run once, in order, on every database.",
      wrong: [
        "A script that copies data from one database server to another, run by hand when you change hosting.",
        "A numbered file that changes the database schema, kept out of Git and edited whenever the schema changes.",
        "A backup of the database taken before each deploy, so that schema changes can be rolled back.",
      ],
    },
    {
      front: "How does a database know which migrations to run?",
      back: "It keeps a table of the migrations it has already applied.",
      wrong: [
        "It compares the file dates with the last deploy time.",
        "It re-runs every migration and skips any that fail.",
        "It checks the Git log for new migration commits.",
      ],
    },
    {
      front: "What's the one rule about migrations that have already run?",
      back: "Never edit them. Write a new one instead.",
      wrong: [
        "Delete them once they've been applied.",
        "Edit them, then re-run them everywhere.",
        "Keep them out of Git so they can't change.",
      ],
    },
    {
      front: "How do you create a migration in Django vs Spring Boot?",
      back: "Django generates it with `makemigrations`. In Spring Boot you write SQL like `V3__add_stock.sql` and Flyway runs it.",
      wrong: [
        "Django needs you to write SQL like `V3__add_stock.sql`. In Spring Boot you generate it with `makemigrations` and Flyway runs it.",
        "Both generate them with `migrate --create`, and the framework runs any new ones on startup.",
        "Django generates it with `makemigrations`. In Spring Boot you edit the one schema file and Hibernate re-runs it.",
      ],
    },
    {
      front: "Rank these frameworks from “bring your own batteries” to “batteries included”: Django, Express, Spring Boot, FastAPI, Vapor.",
      back: "Express, FastAPI, Vapor, Spring Boot, Django.",
      wrong: [
        "Django, Spring Boot, Vapor, FastAPI, Express.",
        "FastAPI, Express, Django, Vapor, Spring Boot.",
        "Express, Django, FastAPI, Spring Boot, Vapor.",
      ],
    },
    {
      front: "What's the trade-off between more and fewer batteries?",
      back: "More batteries means a faster start with fewer decisions. Fewer means more freedom but more to maintain.",
      wrong: [
        "More batteries means more freedom but more to maintain. Fewer means a faster start with fewer decisions.",
        "More batteries means faster code at run time. Fewer means a smaller download but slower requests.",
        "More batteries means higher licence costs. Fewer means the framework is free but unsupported.",
      ],
    },
    {
      front: "What four things should decide your choice of framework?",
      back: "Your team's skills, the problem, the ecosystem, and long-term maintenance.",
      wrong: [
        "Its GitHub stars, its newest features, its benchmark speed, and its age.",
        "Its licence cost, its release date, its download size, and its logo.",
        "What's trending, what big companies use, what's newest, and what's fastest.",
      ],
    },
    {
      front: "What does “choose boring technology” mean?",
      back: "Use proven tools your team knows, and save new ideas for the product.",
      wrong: [
        "Avoid any tool released in the last ten years, however useful it is.",
        "Pick the newest tools, so the product stays ahead of competitors.",
        "Use the simplest language available, even if your team doesn't know it.",
      ],
    },
  ],
};
