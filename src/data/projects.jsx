export const projects = [
  {
    title: "PCMS",
    description:
      "Intelligent Placement Cell Management Platform: a role-aware MERN application that carries a campus placement drive from announcement through eligibility checks, applications, interview queues and offers, with a full audit trail.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "Tailwind CSS", "Jest"],
    github: "https://github.com/HarshitaLokhande/PCMS",
    live: "https://pcms-ruddy.vercel.app",
    image: "/projects/pcms.png",
    deepDive: {
      heading: "PCMS: Intelligent Placement Cell Management Platform",
      subtitle: "The problem, the solution, architecture, and testing",
      sections: [
        {
          title: "The Problem: Why PCMS Exists",
          points: [
            "Campus placement runs across a central cell, department officers and student coordinators, yet announcements, registrations, eligibility checks, results and offers usually live in separate tools.",
            "Eligibility combines company criteria with institutional policy (one student one offer, dream companies set by the central cell), and it is mostly checked by hand.",
            "Ownership is multi-level, so it is hard to keep track of who may see or change which drive and which students.",
            "Interview experiences and preparation material get lost outside the drive record.",
            "I built it as my 7th-semester project at IIPS, DAVV, starting from how placement is actually run, which I learned from a placement coordinator.",
          ],
        },
        {
          title: "The Solution: What PCMS Delivers",
          points: [
            "Six roles (admin, Placement Officer, coordinator, volunteer, student and training staff) with assignment-scoped access, so duties can change from drive to drive.",
            "A configurable eligibility and offer-policy rules engine that returns Eligible, Not Eligible or Requires Review, with clear reasons.",
            "An application and offer pipeline with status history, multi-offer choice, an automatic fallback to the earliest joining date, and debarment that the officer confirms or waives.",
            "Offline interview panels and queues with live status updates for coordinators and volunteers on drive day.",
            "Scoped analytics, notifications with selected email events, and an append-only audit log.",
            "Preparation modules: resume skill hints, an interview experience archive and training sessions. These never affect eligibility.",
          ],
        },
        {
          title: "Architecture & Engineering Decisions",
          points: [
            "A three-tier modular monolith: React client, a single Node.js and Express process hosting the REST API, Socket.IO and scheduled jobs, and MongoDB as the source of truth.",
            "Eligibility is a pure function with no database access, which makes every rule easy to test.",
            "Every request passes the same path: security headers and rate limiting, authentication, role check, assignment scope, Zod validation, then the service layer.",
            "Status changes follow fixed transition maps and use atomic updates, so two simultaneous edits cannot silently overwrite each other.",
            "Policy values such as dream mode and offer deadlines are stored as settings, so changing a rule changes data instead of code.",
            "Time-based rules run both as scheduled jobs and on request, so a deadline is still enforced if the free-tier host was asleep.",
          ],
        },
        {
          title: "Real-Time Queue Updates",
          points: [
            "Coordinators update the queue through the REST API. The server saves and audits the change first, then broadcasts it over Socket.IO.",
            "Socket connections are verified with the same JWT check as HTTP, and rooms are access-controlled.",
            "Messages carry only identifiers and a status word, and screens refetch through REST. If the socket drops, the app falls back to polling.",
          ],
        },
        {
          title: "Security",
          points: [
            "JWT authentication with role and assignment checks on every route.",
            "Helmet, CORS, rate limiting and Zod input validation.",
            "Protection against privilege escalation through request bodies, and against one student accessing another student's data.",
            "No stack traces in production errors, and secrets kept out of the repository.",
          ],
        },
        {
          title: "Testing: Verified Under Pressure",
          points: [
            "1,811 automated tests across 75 suites, all passing, using Jest, Supertest and an in-memory MongoDB.",
            "Unit tests for the rules engine, integration tests for every module, and eleven end-to-end demo scenarios.",
            "Security suites covering rate limits, injection, mass assignment and an access-control sweep across more than one hundred routes.",
          ],
        },
        {
          title: "Tech Stack & Deployment",
          points: [
            "Frontend: React 19, Vite, Tailwind CSS, React Router and Recharts for analytics.",
            "Backend: Node.js, Express 5, Mongoose, Zod, JWT, Socket.IO, Nodemailer and node-cron.",
            "Hosting: client on Vercel, API on Render, database on MongoDB Atlas.",
            "The demo runs on free-tier hosting, so the first load may take a few seconds while the server wakes up.",
          ],
        },
      ],
    },
  },
  {
    title: "pagedb",
    description:
      "A relational database engine built from scratch in Python. It stores data in a single page-based file, runs SQL with joins and transactions, recovers from crashes, and visualizes its B+ tree live in a web interface.",
    tech: ["Python", "Flask", "JavaScript", "HTML/CSS", "pytest"],
    github: "https://github.com/HarshitaLokhande/pagedb",
    live: "",
    image: "/projects/pagedb.png",
    deepDive: {
      heading: "pagedb: A Database Engine from Scratch",
      subtitle: "Motivation, architecture, engineering decisions, and testing",
      sections: [
        {
          title: "The Motivation: Why I Built It",
          points: [
            "Most developers use databases every day without seeing what happens inside them. I wanted to understand how a query actually runs and how data survives a crash mid-write.",
            "Building the engine myself meant working through storage, indexing, query planning and crash safety first-hand.",
            "The name stands for page-based database: all data lives in fixed-size numbered pages inside a single file.",
          ],
        },
        {
          title: "Storage & Indexing",
          points: [
            "Fixed 4096-byte pages served through a page cache.",
            "A persistent B+ tree supporting insert, search, range scan and delete, including node borrowing and merging.",
            "Variable-length records with values up to 1,000 bytes.",
            "Secondary indexes for faster lookups.",
          ],
        },
        {
          title: "SQL Engine",
          points: [
            "DDL and DML: CREATE, DROP and ALTER TABLE, plus INSERT, UPDATE, DELETE and SELECT.",
            "Rich filtering with AND, OR, NOT, IN, BETWEEN, LIKE and IS NULL.",
            "ORDER BY, LIMIT, DISTINCT, GROUP BY, HAVING and aggregate functions.",
            "INNER and LEFT joins, executed as index nested loop, hash join or nested loop.",
            "Scalar, IN and EXISTS subqueries, including correlated ones.",
            "INT, TEXT, REAL and BOOLEAN types with NOT NULL, DEFAULT and UNIQUE constraints.",
            "A query planner with EXPLAIN to show how a query will run.",
          ],
        },
        {
          title: "Reliability: Transactions & Crash Recovery",
          points: [
            "Write-ahead logging with BEGIN, COMMIT and ROLLBACK.",
            "Crash recovery that preserves every committed transaction.",
            "A single-writer file lock to prevent conflicting access.",
          ],
        },
        {
          title: "Tooling & Visualization",
          points: [
            "A command-line shell for running SQL directly.",
            "A web UI that draws the B+ tree live as queries run, so you can watch nodes split and merge.",
            "Five selectable themes in the web interface.",
          ],
        },
        {
          title: "Engineering Decisions: Why This Stack",
          points: [
            "Python's readability let me focus on database concepts instead of language details.",
            "The engine uses only the standard library, so every component is my own code.",
            "Flask is lightweight and enough to serve a local web interface.",
            "The frontend is plain HTML, CSS and JavaScript with no framework, so it works offline and needs no build step.",
          ],
        },
        {
          title: "Testing: Verified Under Pressure",
          points: [
            "471 automated tests written with pytest and pytest-timeout.",
            "Randomized tests that check the database against a Python dictionary.",
            "Process-kill crash tests and fault-injection tests to validate recovery.",
            "Slow tests are marked separately, so the everyday test run stays fast.",
          ],
        },
      ],
    },
  },
];