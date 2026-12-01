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
    },
    {
      front: "What does Spring Boot give a `@GetMapping` endpoint for free?",
      back: "Parsing, JSON conversion and status codes like 404, 400 and 405.",
    },
    {
      front: "What is the difference between a library and a framework?",
      back: "You call a library, but a framework calls your code.",
    },
    {
      front: "What is inversion of control? Give examples.",
      back: "The framework controls the flow and calls your code, like Spring calling controllers or JUnit calling `@Test` methods.",
    },
    {
      front: "What is start.spring.io, and what are starters?",
      back: "A site that generates Spring Boot projects. Starters are dependencies Spring sets up for you, like Spring Web or Spring Data JPA.",
    },
    {
      front: "What do `@RestController`, `@GetMapping` and `@PathVariable` do?",
      back: "They mark a class that returns JSON, map a GET route, and pull a value out of the URL path.",
    },
    {
      front: "What do `@RequestParam` and `@PostMapping` + `@RequestBody` do?",
      back: "`@RequestParam` reads query string values. `@PostMapping` with `@RequestBody` turns a POST's JSON body into an object.",
    },
    {
      front: "What do `@Valid`, `@NotBlank` and `@Min` do?",
      back: "Validate input and return 400 automatically if it's invalid.",
    },
    {
      front: "Why use a separate `NewItem` record for request bodies?",
      back: "So clients can only send the allowed fields, never binding straight onto a database entity.",
    },
    {
      front: "What is dependency injection in Spring?",
      back: "Classes ask for their dependencies in the constructor, and Spring creates and passes them in.",
    },
    {
      front: "How does dependency injection help testing?",
      back: "You can pass in a mock instead of the real dependency.",
    },
    {
      front: "What is auto-configuration in Spring Boot?",
      back: "Spring sees which libraries you've added and sets them up automatically.",
    },
    {
      front: "How do you find out what Spring auto-configured, and why?",
      back: "Run the app with `--debug`.",
    },
    {
      front: "What is an ORM?",
      back: "An Object-Relational Mapper, which maps database rows to objects and writes the SQL for you.",
    },
    {
      front: "What SQL does Django run for `Item.objects.filter(price__lt=1500).order_by(\"name\")`?",
      back: "`SELECT … FROM shop_item WHERE price < 1500 ORDER BY name`.",
    },
    {
      front: "What is the N+1 problem?",
      back: "Running one query for a list and then one more for each item's related object.",
    },
    {
      front: "How do you fix N+1 in Django?",
      back: "Use `select_related` to fetch related objects in one query with a JOIN.",
    },
    {
      front: "Why does “your database outlive your code”?",
      back: "Code can be redeployed any time, but data can't be thrown away and recreated.",
    },
    {
      front: "What is a database migration?",
      back: "A numbered file that changes the database schema, committed with the code and run once, in order, on every database.",
    },
    {
      front: "How does a database know which migrations to run?",
      back: "It keeps a table of the migrations it has already applied.",
    },
    {
      front: "What's the one rule about migrations that have already run?",
      back: "Never edit them. Write a new one instead.",
    },
    {
      front: "How do you create a migration in Django vs Spring Boot?",
      back: "Django generates it with `makemigrations`. In Spring Boot you write SQL like `V3__add_stock.sql` and Flyway runs it.",
    },
    {
      front: "Rank these frameworks from “bring your own batteries” to “batteries included”: Django, Express, Spring Boot, FastAPI, Vapor.",
      back: "Express, FastAPI, Vapor, Spring Boot, Django.",
    },
    {
      front: "What's the trade-off between more and fewer batteries?",
      back: "More batteries means a faster start with fewer decisions. Fewer means more freedom but more to maintain.",
    },
    {
      front: "What four things should decide your choice of framework?",
      back: "Your team's skills, the problem, the ecosystem, and long-term maintenance.",
    },
    {
      front: "What does “choose boring technology” mean?",
      back: "Use proven tools your team knows, and save new ideas for the product.",
    },
  ],
};
