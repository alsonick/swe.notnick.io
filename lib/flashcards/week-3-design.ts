import { Lecture } from "../../types/flashcard";

export const designPrinciples: Lecture = {
  slug: "design-principles",
  title: "Design Principles",
  week: 3,
  lecturer: "Sergey Ovchinnik",
  cards: [
    {
      front: "What is **database-first** design, and when does it suit?",
      back: "Design the data and database first, then build the app around it. It suits data-heavy apps like a student records system.",
      wrong: [
        "Choose the database vendor first, then pick a language it supports. It suits small apps like a calculator.",
        "Design and document the API first, then build the database behind it. It suits tools others call, like a scraper.",
        "Design the interface first, then build the database around it. It suits apps like a mobile game.",
      ],
    },
    {
      front: "What is **UI/UX-first** design, and when does it suit?",
      back: "Design the interface first and build the rest around it. It suits apps like a mobile game.",
      wrong: [
        "Design the data first and build the interface around it. It suits apps like a student records system.",
        "Design the API first and add an interface later. It suits apps like a scraping tool.",
        "Build the backend first and test the interface with users last. It suits apps like a banking system.",
      ],
    },
    {
      front: "What is **API-first** design, and when does it suit?",
      back: "Design and document the API before building it. It suits services others use programmatically, like a scraping tool.",
      wrong: [
        "Build the app first, then generate API docs from the code. It suits apps people use directly, like a mobile game.",
        "Design the database first, then expose every table as an endpoint. It suits data-heavy apps like student records.",
        "Pick a third-party API first and build around it. It suits apps with no backend of their own, like a static website.",
      ],
    },
    {
      front: "What should you design first?",
      back: "Whatever is most central to the application.",
      wrong: [
        "Always the database, since everything depends on it.",
        "Always the user interface, since users see it first.",
        "Whatever is quickest to build, to show progress early.",
      ],
    },
    {
      front: "What are OOP design patterns?",
      back: "Classic, reusable solutions to common object-oriented design problems.",
      wrong: [
        "Code libraries you import to add object-oriented features to a language.",
        "Rules for naming classes, methods and variables consistently.",
        "High-level structures for how the major parts of a system communicate.",
      ],
    },
    {
      front: "What are the three categories of design patterns?",
      back: "Creational (creating objects), structural (connecting objects), and behavioural (specific functionality).",
      wrong: [
        "Creational (connecting objects), structural (creating objects), and behavioural (specific functionality).",
        "Static (resolved at compile time), dynamic (resolved at run time), and abstract (defined by interfaces).",
        "Frontend (user interface), backend (business logic), and database (storing data).",
      ],
    },
    {
      front: "How do you implement a **Singleton**?",
      back: "Make the constructor private, keep one static instance, and expose it through a static `getInstance()` method.",
      wrong: [
        "Make the constructor public, create a new instance for each caller, and hand them out from `getInstance()`.",
        "Make every field static, mark the class `final`, and call its methods without ever creating an object.",
        "Make the constructor private, keep a list of instances, and hand out the next free one from `getInstance()`.",
      ],
    },
    {
      front: "What problem does the **Builder** pattern solve?",
      back: "Huge, unreadable constructors, by setting each value with a named, chained method.",
      wrong: [
        "Too many instances of a class, by sharing one instance across the whole program.",
        "Slow object creation, by caching objects and reusing them later.",
        "Tightly coupled code, by letting behaviour be swapped in at run time.",
      ],
    },
    {
      front: "How does a Builder enable method chaining?",
      back: "Each method sets a field and returns `this`.",
      wrong: [
        "Each method returns the finished object.",
        "Each method sets a field and returns `void`.",
        "Each method calls the next one in the chain.",
      ],
    },
    {
      front: "What is the **Connector** pattern?",
      back: "A class that connects two parts of the software, like the frontend and backend.",
      wrong: [
        "A class that makes sure only one network connection exists at a time.",
        "Passing functions around as objects so behaviour can be swapped.",
        "A class that builds complex objects step by step with chained methods.",
      ],
    },
    {
      front: "What is the **Strategy** pattern?",
      back: "Passing functions around as objects so behaviour can be swapped.",
      wrong: [
        "Keeping a single instance of a class for the whole program.",
        "Planning the order of features before each sprint starts.",
        "Building an object step by step with chained method calls.",
      ],
    },
    {
      front: "What is DRY?",
      back: "Don't Repeat Yourself: write a solution once and reuse it.",
      wrong: [
        "Don't Rush Yourself: get it working before making it fast.",
        "Document Requirements Yearly: review the spec each year.",
        "Don't Rewrite Yet: avoid refactoring until the tests pass.",
      ],
    },
    {
      front: "What are KISS and YAGNI?",
      back: "KISS (Keep It Simple, Stupid) means avoid unnecessary complexity. YAGNI (You Aren't Gonna Need It) means don't build features you don't need.",
      wrong: [
        "KISS (Keep It Short and Sweet) means keep methods under ten lines. YAGNI (You Always Grow New Ideas) means keep adding features.",
        "KISS (Keep It Secure, Stupid) means validate every input. YAGNI (You Aren't Gonna Need It) means delete any unused tests.",
        "KISS (Keep Interfaces Small and Separate) means split big interfaces. YAGNI (Your App's Gonna Need It) means plan for future features.",
      ],
    },
    {
      front: "What is premature optimisation, and why avoid it?",
      back: "Making code as efficient as possible too early. Get it working first and optimise later.",
      wrong: [
        "Releasing a product before it's been fully tested. Wait until all the tests pass first.",
        "Refactoring code before it has any tests. Write the tests first, then tidy up.",
        "Picking a framework before gathering requirements. Write the user stories first.",
      ],
    },
    {
      front: "What is Occam's Razor as a design principle, and what's tricky about it?",
      back: "Keep everything as minimal as possible, though it can be hard to know what's truly unnecessary.",
      wrong: [
        "Cut any feature users haven't asked for, though it can upset the Product Owner.",
        "Pick the fastest solution available, though it can be hard to measure speed fairly.",
        "Remove all comments from the code, though it can make it harder for new starters.",
      ],
    },
    {
      front: "What does S.O.L.I.D. stand for?",
      back: "Single-responsibility, Open-closed, Liskov substitution, Interface segregation, Dependency inversion.",
      wrong: [
        "Single-instance, Open-source, Layered design, Interface sharing, Dependency injection.",
        "Simple design, Object orientation, Loose coupling, Inheritance, Data hiding.",
        "Single-responsibility, Open-closed, Liskov substitution, Inheritance, Data encapsulation.",
      ],
    },
    {
      front: "What is the **Single-responsibility principle**?",
      back: "A class should have only one job.",
      wrong: [
        "A class should have only one instance.",
        "A class should have only one method.",
        "A class should have only one developer.",
      ],
    },
    {
      front: "What is the **Open-closed principle**?",
      back: "Code should be open for extension but closed for modification.",
      wrong: [
        "Code should be open for modification but closed for extension.",
        "Code should be open source but closed to outside contributors.",
        "Classes should be public, but their fields should be private.",
      ],
    },
    {
      front: "What is the **Liskov substitution principle**?",
      back: "Anywhere a class is used, its subclasses should work too.",
      wrong: [
        "Anywhere a subclass is used, its parent class should work too.",
        "A class should never be subclassed more than once.",
        "Every class should be swappable for an interface at run time.",
      ],
    },
    {
      front: "What is the **Interface segregation principle**?",
      back: "Classes shouldn't be forced to depend on methods they don't use.",
      wrong: [
        "Each interface should have exactly one method.",
        "A class shouldn't implement more than one interface.",
        "Interfaces should live in a separate package from classes.",
      ],
    },
    {
      front: "What is the **Dependency inversion principle**?",
      back: "Depend on abstractions like interfaces, not concrete classes.",
      wrong: [
        "Depend on concrete classes, not abstractions like interfaces.",
        "Classes should create their own dependencies with `new`.",
        "Install dependencies in the reverse order they're used.",
      ],
    },
    {
      front: "What's the downside of OOP design patterns?",
      back: "They can bloat the codebase.",
      wrong: [
        "They only work in Java.",
        "They can't be unit tested.",
        "They stop code from compiling.",
      ],
    },
  ],
};
