import { Lecture } from "../../types/flashcard";

export const testing: Lecture = {
  slug: "testing",
  title: "Re-introduction to Testing",
  week: 3,
  lecturer: "George Ramzi",
  cards: [
    {
      front: "Give some reasons we write tests beyond “finding bugs”.",
      back: "Tests document how code should work, catch regressions, run automatically on every change, and help teams trust each other's (and AI's) changes.",
      wrong: [
        "Tests make code run faster, shrink the final build, and replace the need for code review and documentation.",
        "Tests prove the code has no bugs, so once they pass the software never needs to be checked again.",
        "Tests are required by the compiler, raise the project's line count, and let managers measure each developer's output.",
      ],
    },
    {
      front: "What are the four levels of the testing pyramid, bottom to top?",
      back: "Unit, integration, system, then acceptance. Tests get broader and slower towards the top.",
      wrong: [
        "Acceptance, system, integration, then unit. Tests get faster and narrower towards the top.",
        "Unit, system, integration, then acceptance. Tests get broader and faster towards the top.",
        "Unit, functional, regression, then stress. Tests get more numerous towards the top.",
      ],
    },
    {
      front: "What are acceptance tests?",
      back: "Tests that check the software meets the business requirements, usually a user story's acceptance criteria.",
      wrong: [
        "Tests that check each function returns the right value, usually written before the code.",
        "Tests that check the software runs on every supported platform, usually in a device lab.",
        "Tests that check two components work together, usually with a test database.",
      ],
    },
    {
      front: "What is the Given/When/Then format used for?",
      back: "Writing acceptance test scenarios in plain English.",
      wrong: [
        "Writing user stories for the product backlog.",
        "Naming the three stages of a CI pipeline.",
        "Logging events in an event-sourced system.",
      ],
    },
    {
      front: "What are system tests?",
      back: "End-to-end tests of the whole system, usually run in a staging or QA environment.",
      wrong: [
        "Tests of a single class in isolation, usually run on the developer's machine.",
        "Tests of the operating system, usually run before the app is installed.",
        "Tests written by the customer, usually run in production after release.",
      ],
    },
    {
      front: "Acceptance tests vs system tests?",
      back: "Acceptance tests check the product meets the owner's goals. System tests check the whole product works correctly.",
      wrong: [
        "System tests check the product meets the owner's goals. Acceptance tests check the whole product works correctly.",
        "Acceptance tests check single functions. System tests check the operating system the product runs on.",
        "Acceptance tests are run by developers. System tests are run by customers after the release.",
      ],
    },
    {
      front: "What are integration tests?",
      back: "Tests that check components work together, like an app and its database or API.",
      wrong: [
        "Tests that check one function in isolation, with every dependency replaced.",
        "Tests that check the product meets a user story's acceptance criteria.",
        "Tests that check new code merges into main without any conflicts.",
      ],
    },
    {
      front: "Why do we need integration tests if every unit is tested?",
      back: "Units that work alone can still break when combined.",
      wrong: [
        "Unit tests don't count towards code coverage.",
        "Unit tests only run on the developer's machine.",
        "Integration tests replace unit tests over time.",
      ],
    },
    {
      front: "What should integration tests use instead of production systems?",
      back: "Throwaway test databases and test doubles for expensive external services.",
      wrong: [
        "A read-only copy of the production database and the real payment APIs.",
        "Mocks for every component, including the code being tested.",
        "The developer's local database, shared by the whole team.",
      ],
    },
    {
      front: "What makes a good unit test?",
      back: "It tests one behaviour and is fast, independent and deterministic.",
      wrong: [
        "It tests a whole feature and runs against a real database.",
        "It tests many behaviours at once to keep the suite short.",
        "It covers every line of a class, however long it takes.",
      ],
    },
    {
      front: "How do unit tests make changes safer?",
      back: "If the tests still pass after a change, the behaviour hasn't broken.",
      wrong: [
        "They stop anyone from merging changes to code that already has tests.",
        "They automatically fix any bugs that the change has introduced.",
        "They roll the code back automatically if it fails in production.",
      ],
    },
    {
      front: "In what order do tests run as code moves to production?",
      back: "Unit, integration, system, then acceptance, before deploying.",
      wrong: [
        "Acceptance, system, integration, then unit, before deploying.",
        "System, unit, acceptance, then integration, before deploying.",
        "Unit and integration before deploying, then system and acceptance after.",
      ],
    },
    {
      front: "What do `@Test`, `@BeforeEach` and `@DisplayName` do in JUnit?",
      back: "`@Test` marks a test, `@BeforeEach` runs setup before every test, and `@DisplayName` gives it a readable name.",
      wrong: [
        "`@Test` marks a test, `@BeforeEach` runs once before the whole class, and `@DisplayName` prints the result to the console.",
        "`@Test` marks a test class, `@BeforeEach` runs cleanup after every test, and `@DisplayName` names the test file.",
        "`@Test` runs the method in production, `@BeforeEach` checks preconditions, and `@DisplayName` sets the class name.",
      ],
    },
    {
      front: "In `assertEquals`, which argument comes first?",
      back: "The expected value: `assertEquals(expected, actual)`.",
      wrong: [
        "The actual value: `assertEquals(actual, expected)`.",
        "The failure message: `assertEquals(message, actual)`.",
        "Either: `assertEquals(a, b)` reports the same both ways.",
      ],
    },
    {
      front: "What do `assertThrows`, `assertDoesNotThrow` and `assertAll` check?",
      back: "That an exception is thrown, that none is thrown, and that a group of assertions all pass (reporting every failure).",
      wrong: [
        "That an exception is thrown, that none is thrown, and that a group of assertions all pass (stopping at the first failure).",
        "That an exception is caught, that it's logged, and that every test in the class passes.",
        "That a method returns null, that it returns a value, and that every field has been set.",
      ],
    },
    {
      front: "`@BeforeAll` / `@AfterAll` vs `@BeforeEach` / `@AfterEach`?",
      back: "The All versions run once for the whole class and must be static. The Each versions run around every test.",
      wrong: [
        "The Each versions run once for the whole class and must be static. The All versions run around every test.",
        "The All versions run around every test in every class. The Each versions run once per test file.",
        "The All versions run once for the whole class and must be private. The Each versions only run for failing tests.",
      ],
    },
    {
      front: "What does `@ParameterizedTest` with `@CsvSource` do?",
      back: "Runs the same test once per row of input values.",
      wrong: [
        "Loads the test's expected output from a CSV file.",
        "Runs every test in the class with the same inputs.",
        "Writes the test results out to a CSV report.",
      ],
    },
  ],
};

export const tdd: Lecture = {
  slug: "test-doubles-coverage-tdd",
  title: "Test Doubles, Coverage & TDD",
  week: 3,
  lecturer: "George Ramzi",
  cards: [
    {
      front: "What is a test double?",
      back: "A stand-in for a real dependency, so the test controls how it behaves.",
      wrong: [
        "A second copy of a test, run twice to catch flaky failures.",
        "A test that checks two units at once to save time.",
        "A test written twice, once before and once after the code.",
      ],
    },
    {
      front: "What is a **stub**? When do you use one?",
      back: "A double that returns fixed answers. Use it when you need a dependency (like an API or the clock) to give a specific result.",
      wrong: [
        "A double that records calls so you can verify them. Use it when the thing you're testing is a call, like sending an email.",
        "A simple working version of the real thing. Use it when you need a full in-memory database instead of the real one.",
        "An empty test method left as a placeholder. Use it when you plan to come back and write the test later.",
      ],
    },
    {
      front: "What is a **fake**? When do you use one?",
      back: "A simple working version of the real thing, like an in-memory map instead of a database.",
      wrong: [
        "A double that returns fixed answers, like a clock that always says midnight.",
        "A test that always passes, used as a placeholder until the real one is written.",
        "A wrapper around the real object that records every call made to it.",
      ],
    },
    {
      front: "What is a **mock**? When do you use one?",
      back: "A double that records calls so you can verify them. Use it when the thing you're testing is a call, like sending an email.",
      wrong: [
        "A double that returns fixed answers. Use it when you need a dependency, like the clock, to give a specific result.",
        "A wrapper around a real object that runs its real code. Use it when you need real behaviour plus a call log.",
        "A copy of the production system. Use it when you want tests to run against real data, like live emails.",
      ],
    },
    {
      front: "What is a **spy**? When do you use one?",
      back: "A wrapper around a real object that keeps its behaviour but records every call.",
      wrong: [
        "A double that does nothing but record calls, replacing the real object entirely.",
        "A tool that watches test runs and reports which lines were covered.",
        "A simple working version of the real thing, like an in-memory database.",
      ],
    },
    {
      front: "Mock vs spy?",
      back: "A mock does nothing but record calls. A spy also runs the real code.",
      wrong: [
        "A spy does nothing but record calls. A mock also runs the real code.",
        "A mock returns fixed answers. A spy is a working in-memory version.",
        "A mock is for unit tests. A spy is only for integration tests.",
      ],
    },
    {
      front: "What is Mockito?",
      back: "A Java library for creating mocks and spies, with `mock()`, `spy()` and `verify()`.",
      wrong: [
        "A Java test runner that replaces JUnit, with `@Test`, `@Run` and `@Report`.",
        "A Java coverage tool that measures tested lines, with `cover()`, `branch()` and `report()`.",
        "A Java library for generating fake test data, with `name()`, `email()` and `address()`.",
      ],
    },
    {
      front: "When should you replace a real dependency with a test double?",
      back: "Only when the real one is slow, costs money, or isn't under your control.",
      wrong: [
        "Always, so that every unit test is fully isolated from every other class.",
        "Only when the real one has already been tested elsewhere in the suite.",
        "Whenever the real one was written by a different developer on the team.",
      ],
    },
    {
      front: "What is code coverage?",
      back: "The share of your code that runs during the tests.",
      wrong: [
        "The share of your tests that pass on each run.",
        "The share of requirements that have a user story.",
        "The share of your code that has been reviewed.",
      ],
    },
    {
      front: "Why doesn't 100% line coverage mean code is well tested?",
      back: "Coverage only shows what ran, not whether anything was checked.",
      wrong: [
        "Coverage tools can't see code inside loops or `if` statements.",
        "Coverage is measured on compiled code, not on your source.",
        "100% coverage can only be reached with integration tests.",
      ],
    },
    {
      front: "Line coverage vs branch coverage?",
      back: "Line coverage asks if each line ran. Branch coverage asks if every decision went both ways.",
      wrong: [
        "Branch coverage asks if each line ran. Line coverage asks if every decision went both ways.",
        "Line coverage counts lines of test code. Branch coverage counts tests per Git branch.",
        "Line coverage asks if each line passed. Branch coverage asks if every function was called.",
      ],
    },
    {
      front: "How do you decide which values to test?",
      back: "Split the inputs into equivalence classes and test the boundaries of each.",
      wrong: [
        "Pick a few random inputs and add more whenever a test fails.",
        "Test every possible input, so that no case is ever missed.",
        "Use only the example values given in the user story.",
      ],
    },
    {
      front: "What are the three steps of TDD?",
      back: "Red: write a failing test. Green: write the minimum code to pass it. Refactor: tidy up while keeping the tests green.",
      wrong: [
        "Red: write the code. Green: write tests that pass against it. Refactor: delete any tests that become redundant.",
        "Green: write the minimum code. Red: write a test that breaks it. Refactor: rewrite the test so it passes.",
        "Red: write a failing test. Green: write the full, final implementation. Refactor: add more tests for coverage.",
      ],
    },
    {
      front: "In TDD, why is `return true;` an acceptable first implementation of `isLeap`?",
      back: "It's the minimum code that passes the only test so far.",
      wrong: [
        "Most years are leap years, so it's usually right.",
        "The compiler needs a return value before tests can run.",
        "It's the final rule once all the tests are written.",
      ],
    },
    {
      front: "What is **triangulation** in TDD?",
      back: "Adding another test that forces the code to become a real general rule.",
      wrong: [
        "Testing a function three times to make sure it's deterministic.",
        "Comparing the code against two other versions to find bugs.",
        "Running unit, integration and system tests on every change.",
      ],
    },
    {
      front: "What's the final refactored leap year rule from the TDD example?",
      back: "Centuries are leap years only if divisible by 400. Every other year is a leap year if divisible by 4.",
      wrong: [
        "Centuries are never leap years. Every other year is a leap year if divisible by 4.",
        "Centuries are leap years only if divisible by 100. Every other year is a leap year if divisible by 4.",
        "Every year divisible by 4 is a leap year, and centuries follow the same rule with no exceptions.",
      ],
    },
    {
      front: "Myth: “TDD means no more experimenting with code.” What's the reality?",
      back: "Use TDD for core code, but stay flexible when experimenting.",
      wrong: [
        "TDD bans experimenting, so prototypes go in a separate repo.",
        "Experiments must reach 100% coverage before they're merged.",
        "Experimenting is fine as long as every test is written first.",
      ],
    },
    {
      front: "Myth: “Complex tasks need too many tests with TDD.” What's the reality?",
      back: "If a task is too big for TDD, it's too big, so break it down.",
      wrong: [
        "Complex tasks should skip TDD and be tested by hand instead.",
        "Write one large test for the whole task, not many small ones.",
        "Complex tasks only need tests for the parts that fail.",
      ],
    },
    {
      front: "Myth: “TDD means every function needs a unit test.” What's the reality?",
      back: "Some code, like networking, is better tested with integration tests.",
      wrong: [
        "Only public functions need tests, since private ones can't fail.",
        "Only functions longer than ten lines need their own unit tests.",
        "Every function needs two unit tests: one passing, one failing.",
      ],
    },
    {
      front: "How can IntelliJ help with testing?",
      back: "It can generate tests, jump between code and tests, update tests when you rename, and re-run tests automatically.",
      wrong: [
        "It can write the implementation from your tests, fix failing assertions, and hide tests that keep failing.",
        "It can deploy code once the tests pass, merge branches automatically, and email the team the results.",
        "It can generate tests, but only for Kotlin, and it can't run them without a separate build tool.",
      ],
    },
  ],
};
