import { Lecture } from "../../types/flashcard";

export const advancedGit: Lecture = {
  slug: "advanced-git",
  title: "Advanced Git",
  week: 4,
  lecturer: "George Ramzi",
  cards: [
    {
      front: "What are a commit, a branch and HEAD in Git?",
      back: "A commit is a snapshot pointing to its parent. Branches and HEAD are just labels pointing at commits.",
      wrong: [
        "A commit is a diff from its parent. Branches are copies of the repository, and HEAD is the newest commit on main.",
        "A commit is a snapshot pointing to its children. Branches and HEAD are folders holding copies of commits.",
        "A commit is a saved file. A branch is a list of commits, and HEAD is the first commit in the repository.",
      ],
    },
    {
      front: "Myth: “Git history is set in stone.” What's the reality?",
      back: "Commits can't change, but you can make new ones and move the branch label to them.",
      wrong: [
        "Commits can be edited in place, as long as nobody has pulled them yet.",
        "History can only be changed by the repository's owner on the remote.",
        "Commits can be deleted, but only within an hour of being made.",
      ],
    },
    {
      front: "Why would you rewrite a branch's history before merging?",
      back: "To turn messy commits into one clean commit per change, which is easier to review and revert.",
      wrong: [
        "To hide who wrote each change, so code reviews stay anonymous and nobody's work is judged unfairly.",
        "To shrink the repository, since GitHub and GitLab charge by the number of commits it holds.",
        "To update the commit dates, so the branch looks newer than main and gets merged first.",
      ],
    },
    {
      front: "What does `git rebase -i main` do?",
      back: "Opens a list of your commits so you can reword, combine, reorder or drop them before Git replays them.",
      wrong: [
        "Merges `main` into your branch interactively, asking you to resolve each file one at a time.",
        "Opens a list of `main`'s commits so you can pick which ones to copy onto your branch.",
        "Resets your branch to `main`, keeping your changes as unstaged files to commit again.",
      ],
    },
    {
      front: "In an interactive rebase, what do `pick`, `reword`, `fixup`, `squash` and `drop` do?",
      back: "They keep a commit, change its message, merge it into the previous one (dropping or keeping its message), or delete it.",
      wrong: [
        "They keep a commit, change its contents, merge it into the next one (keeping or dropping its message), or move it to the end.",
        "They choose a commit to push, rename its branch, fix its merge conflicts, squash its files, or stash it.",
        "They keep a commit, change its message, split it into two (with or without a message), or delete it.",
      ],
    },
    {
      front: "You amend a commit you'd already pushed. What does `git status` say, and why shouldn't you `git pull`?",
      back: "It says your branch has diverged. Pulling would merge the old commit back in.",
      wrong: [
        "It says you're up to date. Pulling would delete the amended commit.",
        "It says you're ahead by one. Pulling would undo the amend and lose it.",
        "It says HEAD is detached. Pulling would push the amend to everyone.",
      ],
    },
    {
      front: "What is the golden rule of rewriting history?",
      back: "Never rewrite history someone else has built on.",
      wrong: [
        "Never rewrite history that hasn't been pushed yet.",
        "Always rewrite your history before every pull.",
        "Never rewrite more than one commit at a time.",
      ],
    },
    {
      front: "`--force` vs `--force-with-lease`?",
      back: "`--force` overwrites the remote regardless. `--force-with-lease` refuses if someone else has pushed since you last fetched.",
      wrong: [
        "`--force-with-lease` overwrites the remote regardless. `--force` refuses if someone else has pushed since you last fetched.",
        "`--force` pushes to every branch. `--force-with-lease` only pushes to branches you've locked for a set time.",
        "`--force` skips the pre-push hooks. `--force-with-lease` also skips commit signing and the CI checks.",
      ],
    },
    {
      front: "When can you rewrite history?",
      back: "Freely if it's only local, with `--force-with-lease` if only you use the pushed branch, and never on shared branches (use `git revert`).",
      wrong: [
        "Never once it's committed, only with `git revert` once it's pushed, and freely on shared branches with `--force`.",
        "Freely on any branch, as long as you use `--force-with-lease` and tell the team afterwards.",
        "Only on `main`, with `--force` if CI passes, and never on feature branches (use `git reset`).",
      ],
    },
    {
      front: "What is `git reflog`?",
      back: "A log of everywhere HEAD has been, so you can undo mistakes like a bad reset.",
      wrong: [
        "A log of every push to the remote, so you can see who changed what.",
        "A log of every file you've edited, so you can recover unsaved work.",
        "A log of rebases in progress, so you can resume one after a conflict.",
      ],
    },
    {
      front: "What can't `git reflog` recover?",
      back: "Uncommitted work.",
      wrong: [
        "Deleted branches.",
        "Commits lost in a reset.",
        "Commits from before a rebase.",
      ],
    },
    {
      front: "How do you use `git stash` for an urgent hotfix?",
      back: "`git stash -u` to shelve your work, switch to main and fix it, then switch back and `git stash pop`.",
      wrong: [
        "`git stash pop` to shelve your work, switch to main and fix it, then switch back and `git stash -u`.",
        "`git commit --amend` to shelve your work, fix it on your branch, then `git push --force` to main.",
        "`git stash -u` to shelve your work, fix it on the same branch, then `git stash drop` to restore it.",
      ],
    },
    {
      front: "What are the downsides of `git stash`?",
      back: "You can only have one branch checked out at a time, switching rebuilds files, and stashes can clash or be forgotten.",
      wrong: [
        "Stashes are pushed to the remote, so everyone sees your unfinished work and it can't be undone.",
        "You can only stash once per branch, stashes expire after a day, and they can't include new files.",
        "Stashing commits your work to main, so it can break the build for the rest of the team.",
      ],
    },
    {
      front: "What is a git worktree?",
      back: "An extra folder with a different branch checked out, sharing the same repository.",
      wrong: [
        "A full second clone of the repository, with its own separate history.",
        "A diagram showing how branches split off from each other over time.",
        "A hidden folder where Git keeps your stashed changes.",
      ],
    },
    {
      front: "Give four uses for worktrees.",
      back: "Hotfixes without stashing, reviewing a colleague's branch, running long tests while coding, and running parallel AI agents.",
      wrong: [
        "Backing up the repository, sharing it over USB, hosting it on a server, and recovering deleted commits.",
        "Rewriting history safely, signing commits, merging without conflicts, and bisecting faster.",
        "Hotfixes on a shared branch, checking out one branch twice, running two rebases at once, and storing backups.",
      ],
    },
    {
      front: "What is the one rule of worktrees?",
      back: "A branch can only be checked out in one worktree at a time.",
      wrong: [
        "A repository can only have one extra worktree at a time.",
        "A worktree has to be deleted before you can push.",
        "A worktree can only check out branches made from main.",
      ],
    },
    {
      front: "What does `git bisect` do?",
      back: "Binary-searches between a good and a bad commit to find which commit introduced a bug.",
      wrong: [
        "Splits a large commit into two smaller ones so each can be reviewed separately.",
        "Divides a branch in half and merges each half separately to avoid conflicts.",
        "Compares two branches line by line to show where they've diverged.",
      ],
    },
    {
      front: "How does `git bisect run` use a script's exit code?",
      back: "0 means good, 125 means skip, and any other code from 1 to 127 means bad.",
      wrong: [
        "0 means bad, 125 means skip, and any other code from 1 to 127 means good.",
        "0 means good, 1 means skip, and any code from 2 to 255 means bad.",
        "0 means skip, 1 means good, and any code from 2 to 127 means bad.",
      ],
    },
    {
      front: "Why should you sign your commits?",
      back: "Git trusts any name you give it, so signing proves the commit is really yours.",
      wrong: [
        "Unsigned commits can't be pushed to GitHub or GitLab.",
        "Signing encrypts the commit, so only your team can read the code.",
        "Signing compresses the commit, so pushes and pulls are faster.",
      ],
    },
    {
      front: "How do you sign commits with your SSH key?",
      back: "Set `gpg.format ssh`, your `user.signingkey` and `commit.gpgsign true`, then add the key to GitHub as a signing key.",
      wrong: [
        "Set `ssh.sign true` and your `user.email`, then add the key to GitHub as an authentication key only.",
        "Run `ssh-keygen --sign` on each commit, then paste the signature into the commit message.",
        "Set `gpg.format ssh`, your `user.name` and `push.sign true`, then upload your private key to GitHub.",
      ],
    },
    {
      front: "Why stage **hunks** rather than whole files?",
      back: "So only the changes you mean to commit go in, not stray debug lines.",
      wrong: [
        "So each hunk gets its own commit and review automatically.",
        "So Git can compress the commit into a smaller file.",
        "So merge conflicts are resolved before you commit.",
      ],
    },
    {
      front: "What are lazygit and GitKraken?",
      back: "Git apps (terminal and graphical) that make staging hunks, rebasing and undoing easier.",
      wrong: [
        "Git hosting services (like GitHub) that store repositories and run CI pipelines.",
        "Git hooks that check commit messages and block pushes that fail the tests.",
        "Git apps (terminal and graphical) that replace Git with a faster version-control system.",
      ],
    },
  ],
};

export const architecturalPatterns: Lecture = {
  slug: "architectural-patterns",
  title: "Architectural Patterns",
  week: 4,
  lecturer: "Sergey Ovchinnik",
  cards: [
    {
      front: "How do architectural patterns differ from design patterns?",
      back: "Architectural patterns describe the high-level structure: the major components and how they communicate and scale.",
      wrong: [
        "Architectural patterns describe how to write single classes: their constructors, fields and methods.",
        "Architectural patterns describe the hardware a system runs on: its servers, racks and networks.",
        "Architectural patterns are design patterns for frontend code: layout, styling and user interaction.",
      ],
    },
    {
      front: "What is a monolith architecture?",
      back: "The whole application is one self-contained program and codebase.",
      wrong: [
        "The application is split into small services that each scale on their own.",
        "The application's data is all stored in a single large table.",
        "The application is built in layers that only talk to their neighbours.",
      ],
    },
    {
      front: "What is a layered architecture? Give examples.",
      back: "Components grouped into layers that only talk to neighbouring layers, like the TCP/IP stack or presentation, business and persistence.",
      wrong: [
        "Components that can each call any other component directly, like microservices, a mesh, or a peer-to-peer network.",
        "Data passed through a fixed sequence of processing steps, like a compiler, a Unix pipe or a data science workflow.",
        "Components that send events without knowing who receives them, like a message bus, a notification system or a news feed.",
      ],
    },
    {
      front: "Pros and cons of a layered architecture?",
      back: "Layers can be replaced and built independently, but the system can be inefficient and hard to change.",
      wrong: [
        "Layers make the system faster, but every layer has to be written in the same language.",
        "Layers can talk to any other layer freely, but the system is harder to test.",
        "Layers remove the need for a database, but the system can only run on one machine.",
      ],
    },
    {
      front: "What is a three-tier architecture?",
      back: "A client, a server and a database talking over a network, the classic web app setup.",
      wrong: [
        "A model, a view and a controller in one program, the classic desktop app setup.",
        "Three copies of a server behind a load balancer, the classic high-availability setup.",
        "A frontend, a backend and a cache running on one machine, the classic monolith setup.",
      ],
    },
    {
      front: "What are the parts of MVC?",
      back: "The Model holds data and logic, the View shows it, and the Controller handles input and connects them.",
      wrong: [
        "The Model shows the data, the View handles input, and the Controller stores the data and logic.",
        "The Model is the database schema, the View is a SQL view, and the Controller runs the migrations.",
        "The Model holds data and logic, the View handles input, and the Controller draws the interface.",
      ],
    },
    {
      front: "What is a service-oriented architecture (SOA)?",
      back: "An app built from separate services that call each other, each doing a different job.",
      wrong: [
        "An app built as one program, with each job handled by a different class.",
        "An app built from layers, each only talking to the layer below it.",
        "An app built from steps that pass data along in a fixed order.",
      ],
    },
    {
      front: "Pros and cons of SOA? Give example services.",
      back: "It separates logic and teams but can get heavy and complex. Examples are order, warehouse and shipping services.",
      wrong: [
        "It's simple and lightweight but can't scale. Examples are login, logout and settings pages.",
        "It keeps everything in one codebase but is slow to deploy. Examples are model, view and controller.",
        "It removes the need for a network but limits languages. Examples are build, test and deploy stages.",
      ],
    },
    {
      front: "How do microservices differ from classic SOA?",
      back: "They're smaller and simpler, communicate over REST, can each use different languages, and auto-scale in the cloud.",
      wrong: [
        "They're larger and share one database, communicate over a central bus, and must all use the same language.",
        "They run inside one process, communicate through function calls, and are deployed together as one program.",
        "They're smaller and simpler, but communicate only through shared files and can't be scaled on their own.",
      ],
    },
    {
      front: "What is the publish–subscribe pattern?",
      back: "Publishers send events without knowing who receives them, and subscribers listen for the types they care about.",
      wrong: [
        "Publishers send messages straight to each subscriber's address, and subscribers must reply to confirm.",
        "Subscribers request data from publishers on a schedule, and publishers only respond when asked.",
        "Publishers write to a shared database, and subscribers poll every table for changes.",
      ],
    },
    {
      front: "How might you choose an architecture for: a simple website with DB access, a large distributed system, and a complex multi-abstraction system?",
      back: "MVC for the website, microservices for the distributed system, and a custom layered architecture for the complex one.",
      wrong: [
        "Microservices for the website, MVC for the distributed system, and a monolith for the complex one.",
        "A monolith for all three, since it's the simplest to build and deploy.",
        "A pipeline for the website, a blackboard for the distributed system, and MVC for the complex one.",
      ],
    },
    {
      front: "What is Conway's Law?",
      back: "A system's structure ends up mirroring the communication structure of the organisation that built it.",
      wrong: [
        "The number of transistors on a chip doubles roughly every two years, so software can always get bigger.",
        "Adding more people to a late software project only makes it later, because of the extra communication.",
        "A system is only as fast as its slowest component, however fast the rest of the system is.",
      ],
    },
    {
      front: "What is a pipeline architecture?",
      back: "Data processed through a sequence of steps, common in data science.",
      wrong: [
        "Services that call each other over REST, common in web apps.",
        "Workers sharing global data through a central store, common in AI.",
        "Events stored instead of the final state, common in banking.",
      ],
    },
    {
      front: "Benefits and open questions of a pipeline architecture?",
      back: "Steps are small and composable, but you need to agree on the data format passed between them.",
      wrong: [
        "Steps share all their data globally, but you need a central process to coordinate them.",
        "Steps can run in any order, but you need a database to store every intermediate result.",
        "Steps are large and self-contained, but you have to rewrite one to add another.",
      ],
    },
    {
      front: "What is a blackboard architecture?",
      back: "Many independent workers share global data, coordinated by a central process.",
      wrong: [
        "One worker processes data through a fixed sequence of steps.",
        "Services publish events and subscribers react, with no coordinator.",
        "A shared whiteboard teams use to plan the system's design.",
      ],
    },
    {
      front: "What is event sourcing?",
      back: "Storing every action as an event instead of the final state, used where data can't be lost, like banking.",
      wrong: [
        "Storing only the final state and deleting old events, used where storage is tight, like mobile apps.",
        "Sending events between services without knowing who receives them, used in apps like chat.",
        "Finding the source of a bug by replaying a user's clicks, used in testing tools like Selenium.",
      ],
    },
    {
      front: "What do you need to implement event sourcing?",
      back: "An event format, an event store, and a function that applies an event to a state.",
      wrong: [
        "A message broker, a list of subscribers, and a retry queue.",
        "A snapshot of the latest state, a backup server, and a cron job.",
        "An event format, a central coordinator, and global shared memory.",
      ],
    },
  ],
};
