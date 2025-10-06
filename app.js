// Application Data and State Management
class RoadmapApp {
    constructor() {
        this.data = {
            "roadmapSections": [
                {
                    "id": 1,
                    "title": "Computational Thinking",
                    "description": "Understanding how computers solve problems and breaking down complex issues into manageable parts",
                    "topicCount": 6,
                    "estimatedHours": 20,
                    "difficulty": "Beginner",
                    "prerequisites": [],
                    "topics": [
                        "What computation really means",
                        "Inputs, processes, outputs",
                        "Decomposition and abstraction",
                        "Recognizing patterns in problems", 
                        "Flowcharts and logic diagrams",
                        "Turning human reasoning into algorithmic steps"
                    ],
                    "projects": [
                        "Create flowcharts for daily activities (making breakfast, getting dressed)",
                        "Design a simple decision tree for choosing what to wear based on weather",
                        "Break down a complex problem (planning a trip) into smaller components",
                        "Pattern recognition exercise with number sequences and visual patterns"
                    ],
                    "resources": [
                        "MIT Introduction to Computational Thinking course",
                        "Khan Academy Computer Programming basics",
                        "Codecademy Logic and Computational Thinking",
                        "CS Unplugged activities for computational thinking"
                    ]
                },
                {
                    "id": 2,
                    "title": "Programming Fundamentals",
                    "description": "Core programming concepts that form the foundation of all software development",
                    "topicCount": 8,
                    "estimatedHours": 40,
                    "difficulty": "Beginner",
                    "prerequisites": ["Computational Thinking"],
                    "topics": [
                        "Variables and data types",
                        "Operators and expressions", 
                        "Conditionals (if, else, switch)",
                        "Loops (for, while, do-while)",
                        "Functions and scope",
                        "Input/output basics",
                        "Code commenting and clarity",
                        "Writing your first simple program"
                    ],
                    "projects": [
                        "Simple calculator program",
                        "Number guessing game",
                        "Temperature converter",
                        "Basic quiz application",
                        "Simple text-based adventure game",
                        "Grade calculator with letter grades"
                    ],
                    "resources": [
                        "freeCodeCamp JavaScript Basics",
                        "Python.org beginner tutorials",
                        "Codecademy Programming Fundamentals",
                        "Programming Fundamentals course by University of Alberta"
                    ]
                },
                {
                    "id": 3,
                    "title": "Pseudocode and Translating Ideas",
                    "description": "Learning to express programming logic in plain language before implementing in code",
                    "topicCount": 5,
                    "estimatedHours": 15,
                    "difficulty": "Beginner", 
                    "prerequisites": ["Programming Fundamentals"],
                    "topics": [
                        "How to express logic in pseudocode",
                        "Converting pseudocode to code",
                        "Writing algorithms before implementation",
                        "Refining ideas through step-by-step reasoning",
                        "Debugging through algorithm tracing"
                    ],
                    "projects": [
                        "Write pseudocode for sorting a list of names",
                        "Design algorithm for finding largest number in array",
                        "Create pseudocode for ATM withdrawal process",
                        "Algorithm for determining if a year is a leap year",
                        "Pseudocode for basic shopping cart functionality"
                    ],
                    "resources": [
                        "Algorithm design and pseudocode tutorials",
                        "MIT Problem Solving approaches",
                        "Programming methodology courses",
                        "Pseudocode examples and exercises"
                    ]
                },
                {
                    "id": 4,
                    "title": "Data Types and Structures",
                    "description": "Understanding how data is organized and stored in programming",
                    "topicCount": 7,
                    "estimatedHours": 35,
                    "difficulty": "Beginner",
                    "prerequisites": ["Programming Fundamentals"],
                    "topics": [
                        "Primitive data types",
                        "Arrays and lists", 
                        "Strings and character arrays",
                        "Dictionaries and hash maps",
                        "Sets and unique data",
                        "Stacks and queues",
                        "When to choose each structure"
                    ],
                    "projects": [
                        "Contact list application using arrays",
                        "Word frequency counter using dictionaries",
                        "Stack-based calculator for postfix notation",
                        "Queue simulation for print jobs",
                        "Set operations program (union, intersection)",
                        "String manipulation toolkit",
                        "Data structure performance comparison"
                    ],
                    "resources": [
                        "GeeksforGeeks Data Structures",
                        "Khan Academy Algorithms course",
                        "Coursera Data Structures specialization",
                        "LeetCode easy data structure problems"
                    ]
                },
                {
                    "id": 5,
                    "title": "Algorithm Design Foundations", 
                    "description": "Core principles and techniques for designing efficient algorithms",
                    "topicCount": 8,
                    "estimatedHours": 50,
                    "difficulty": "Intermediate",
                    "prerequisites": ["Data Types and Structures"],
                    "topics": [
                        "Defining algorithms formally",
                        "Flow control in algorithms",
                        "Problem breakdown and recursive thinking", 
                        "Divide and conquer",
                        "Sorting and searching",
                        "Greedy and dynamic programming",
                        "Backtracking and brute-force",
                        "Designing algorithms from scratch"
                    ],
                    "projects": [
                        "Implement various sorting algorithms (bubble, selection, merge)",
                        "Binary search implementation",
                        "Recursive Fibonacci calculator",
                        "Eight queens problem solver",
                        "Dijkstra's shortest path algorithm",
                        "Knapsack problem solution",
                        "Maze solver using backtracking"
                    ],
                    "resources": [
                        "MIT Design and Analysis of Algorithms",
                        "Coursera Algorithms Specialization",
                        "Algorithm Design Manual book",
                        "HackerRank algorithm challenges"
                    ]
                },
                {
                    "id": 6,
                    "title": "Big-O and Efficiency",
                    "description": "Understanding algorithm complexity and performance analysis",
                    "topicCount": 4,
                    "estimatedHours": 25,
                    "difficulty": "Intermediate", 
                    "prerequisites": ["Algorithm Design Foundations"],
                    "topics": [
                        "Measuring time and space complexity",
                        "Asymptotic notation (O, Ω, Θ)",
                        "Trade-offs between speed and memory",
                        "Profiling and optimization techniques"
                    ],
                    "projects": [
                        "Algorithm complexity analyzer tool", 
                        "Performance comparison of different sorting algorithms",
                        "Memory usage profiler for data structures",
                        "Time complexity visualization tool"
                    ],
                    "resources": [
                        "Khan Academy Asymptotic Notation",
                        "Big O notation tutorials",
                        "Algorithm complexity analysis courses",
                        "Performance profiling tools documentation"
                    ]
                },
                {
                    "id": 7,
                    "title": "Recursion Mastery",
                    "description": "Deep understanding of recursive algorithms and their applications",
                    "topicCount": 5,
                    "estimatedHours": 30,
                    "difficulty": "Intermediate",
                    "prerequisites": ["Algorithm Design Foundations"],
                    "topics": [
                        "Base and recursive cases",
                        "Stack frames and memory behavior",
                        "Common recursive algorithms (factorial, Fibonacci, tree traversal)",
                        "Tail recursion",
                        "Rewriting recursion as iteration"
                    ],
                    "projects": [
                        "Recursive directory tree explorer",
                        "Fractal generator (Sierpinski triangle, Koch snowflake)",
                        "Recursive parsing of mathematical expressions", 
                        "Tower of Hanoi solver",
                        "Binary tree operations (traversal, search, insert)"
                    ],
                    "resources": [
                        "Recursion tutorials and examples",
                        "Visualizing recursion tools",
                        "Functional programming recursion patterns",
                        "Recursive algorithm practice problems"
                    ]
                },
                {
                    "id": 8,
                    "title": "Object-Oriented Programming (OOP)",
                    "description": "Programming paradigm based on objects containing data and methods",
                    "topicCount": 9,
                    "estimatedHours": 60,
                    "difficulty": "Intermediate",
                    "prerequisites": ["Programming Fundamentals"],
                    "topics": [
                        "The OOP paradigm",
                        "Classes and objects",
                        "Encapsulation", 
                        "Inheritance",
                        "Polymorphism",
                        "Abstraction",
                        "Interfaces and abstract classes",
                        "Composition vs inheritance",
                        "Real-world OOP examples"
                    ],
                    "projects": [
                        "Library management system",
                        "Vehicle rental system with inheritance hierarchy",
                        "Banking system with account types",
                        "Game character system with abilities",
                        "Employee management system"
                    ],
                    "resources": [
                        "Object-Oriented Programming courses",
                        "Java OOP tutorials",
                        "Python OOP guide",
                        "Design patterns in OOP"
                    ]
                },
                {
                    "id": 9,
                    "title": "Design Principles",
                    "description": "Fundamental principles for writing clean, maintainable code",
                    "topicCount": 7,
                    "estimatedHours": 35,
                    "difficulty": "Intermediate",
                    "prerequisites": ["Object-Oriented Programming"],
                    "topics": [
                        "SOLID principles",
                        "DRY, KISS, YAGNI philosophies",
                        "Separation of concerns",
                        "Coupling vs cohesion",
                        "Refactoring and code smells",
                        "Code modularity", 
                        "Readability as a design goal"
                    ],
                    "projects": [
                        "Refactor legacy code following SOLID principles",
                        "Code smell detector tool",
                        "Modular calculator with plugin architecture",
                        "Design principle violation examples and fixes"
                    ],
                    "resources": [
                        "Clean Code book by Robert Martin",
                        "SOLID principles tutorials",
                        "Refactoring techniques guide",
                        "Code quality tools and linters"
                    ]
                },
                {
                    "id": 10,
                    "title": "Design Patterns",
                    "description": "Proven solutions to common software design problems",
                    "topicCount": 10,
                    "estimatedHours": 55,
                    "difficulty": "Advanced",
                    "prerequisites": ["Design Principles"],
                    "topics": [
                        "What design patterns solve",
                        "Creational patterns: Singleton, Factory, Builder",
                        "Structural patterns: Adapter, Decorator, Composite", 
                        "Behavioral patterns: Observer, Strategy, Command",
                        "MVC and MVVM",
                        "Dependency Injection",
                        "Template Method",
                        "Repository and Service patterns",
                        "When not to use a pattern",
                        "Implementing patterns in code"
                    ],
                    "projects": [
                        "GUI framework using Observer pattern",
                        "Plugin system with Factory pattern",
                        "Game engine with Strategy pattern for AI",
                        "Web application using MVC pattern",
                        "Document editor with Command pattern (undo/redo)"
                    ],
                    "resources": [
                        "Gang of Four Design Patterns book",
                        "Head First Design Patterns", 
                        "Design pattern implementations in multiple languages",
                        "Refactoring Guru pattern catalog"
                    ]
                },
                {
                    "id": 11,
                    "title": "Data Structure Design",
                    "description": "Creating custom data structures for specific use cases",
                    "topicCount": 6,
                    "estimatedHours": 45,
                    "difficulty": "Advanced",
                    "prerequisites": ["Data Types and Structures", "Algorithm Design Foundations"],
                    "topics": [
                        "Designing custom structures",
                        "Linked lists, trees, and graphs",
                        "Tries and hash tables",
                        "Heaps and priority queues", 
                        "Balancing and rebalancing trees",
                        "Hybrid data structures"
                    ],
                    "projects": [
                        "Custom hash table implementation with collision handling",
                        "Auto-complete system using Trie",
                        "Task scheduler with priority queue",
                        "Social network graph with friend recommendations"
                    ],
                    "resources": [
                        "Advanced data structures course",
                        "Competitive programming data structure tutorials", 
                        "Algorithm design manual",
                        "Data structure visualization tools"
                    ]
                },
                {
                    "id": 12,
                    "title": "Algorithm Optimization",
                    "description": "Techniques for improving algorithm performance and efficiency",
                    "topicCount": 5,
                    "estimatedHours": 40,
                    "difficulty": "Advanced", 
                    "prerequisites": ["Big-O and Efficiency"],
                    "topics": [
                        "Recognizing bottlenecks",
                        "Caching and memoization",
                        "Parallelization",
                        "Space-time trade-offs",
                        "Algorithmic complexity in real projects"
                    ],
                    "projects": [
                        "Algorithm performance profiler",
                        "Parallel sorting implementation",
                        "Memoized dynamic programming solutions",
                        "Cache-aware algorithm implementations"
                    ],
                    "resources": [
                        "Algorithm optimization techniques",
                        "Parallel programming courses",
                        "Performance tuning guides",
                        "Profiling tools documentation"
                    ]
                },
                {
                    "id": 13,
                    "title": "Functional Programming Basics",
                    "description": "Programming paradigm treating computation as evaluation of functions",
                    "topicCount": 5,
                    "estimatedHours": 35,
                    "difficulty": "Intermediate",
                    "prerequisites": ["Programming Fundamentals"],
                    "topics": [
                        "Pure functions and immutability",
                        "Higher-order functions",
                        "Map, filter, reduce",
                        "Closures and lambda expressions",
                        "Function composition and pipelines"
                    ],
                    "projects": [
                        "Data processing pipeline using functional programming",
                        "Functional reactive programming demo",
                        "Immutable data structure library", 
                        "Stream processing application"
                    ],
                    "resources": [
                        "Functional Programming courses",
                        "Haskell or Clojure tutorials",
                        "JavaScript functional programming guide",
                        "Functional programming patterns"
                    ]
                },
                {
                    "id": 14,
                    "title": "Software Architecture Fundamentals",
                    "description": "High-level structural design of software systems", 
                    "topicCount": 7,
                    "estimatedHours": 45,
                    "difficulty": "Advanced",
                    "prerequisites": ["Design Patterns"],
                    "topics": [
                        "What architecture means in software",
                        "Monolith vs modular design",
                        "Layers and responsibilities",
                        "Separation of concerns at system level",
                        "Dependency management",
                        "Abstractions and interfaces between modules",
                        "Versioning and stability"
                    ],
                    "projects": [
                        "Layered architecture web application",
                        "Modular plugin-based system",
                        "Architecture documentation and diagramming tool",
                        "Legacy system modernization plan"
                    ],
                    "resources": [
                        "Software Architecture courses by University of Alberta",
                        "Clean Architecture book",
                        "Fundamentals of Software Architecture book",
                        "Architecture decision records templates"
                    ]
                },
                {
                    "id": 15,
                    "title": "System Design Basics",
                    "description": "Designing scalable and reliable distributed systems",
                    "topicCount": 9,
                    "estimatedHours": 60,
                    "difficulty": "Advanced",
                    "prerequisites": ["Software Architecture Fundamentals"],
                    "topics": [
                        "Understanding client-server models",
                        "Requests, responses, and latency",
                        "API design principles (REST, GraphQL)",
                        "Load balancing", 
                        "Caching strategies",
                        "Message queues",
                        "Databases in system design",
                        "Stateless vs stateful systems",
                        "CAP theorem"
                    ],
                    "projects": [
                        "Design a URL shortener (like bit.ly)",
                        "Chat application system design",
                        "E-commerce platform architecture",
                        "Social media feed system",
                        "Video streaming service design"
                    ],
                    "resources": [
                        "System Design Interview courses",
                        "Designing Data-Intensive Applications book",
                        "High Scalability website articles",
                        "System design primer on GitHub"
                    ]
                },
                {
                    "id": 16,
                    "title": "Advanced System Design",
                    "description": "Complex distributed systems and enterprise-level architecture",
                    "topicCount": 8,
                    "estimatedHours": 70,
                    "difficulty": "Expert",
                    "prerequisites": ["System Design Basics"],
                    "topics": [
                        "Scalability and elasticity",
                        "Distributed systems concepts",
                        "Fault tolerance and redundancy",
                        "Consistency models",
                        "Microservices architecture", 
                        "Event-driven systems",
                        "Design trade-offs and bottlenecks",
                        "Designing for observability"
                    ],
                    "projects": [
                        "Microservices architecture for large application",
                        "Event-driven inventory management system",
                        "Distributed consensus algorithm implementation",
                        "Multi-region application deployment"
                    ],
                    "resources": [
                        "Microservices patterns book",
                        "Building Microservices book", 
                        "Event-driven architecture guides",
                        "Kubernetes and container orchestration"
                    ]
                },
                {
                    "id": 17,
                    "title": "Databases & Storage",
                    "description": "Data persistence, management, and optimization strategies",
                    "topicCount": 8,
                    "estimatedHours": 55,
                    "difficulty": "Intermediate",
                    "prerequisites": ["System Design Basics"],
                    "topics": [
                        "SQL fundamentals",
                        "NoSQL concepts",
                        "Schema design",
                        "Transactions and ACID properties",
                        "Indexing and optimization",
                        "Caching layers (Redis, Memcached)",
                        "Backup and replication", 
                        "When to mix database types"
                    ],
                    "projects": [
                        "Library management database with complex queries",
                        "NoSQL document store for product catalog",
                        "Database performance optimization case study",
                        "Multi-database application (SQL + NoSQL)"
                    ],
                    "resources": [
                        "SQL tutorial and practice platforms",
                        "MongoDB university courses",
                        "Database design and normalization guides",
                        "Redis documentation and tutorials"
                    ]
                },
                {
                    "id": 18,
                    "title": "APIs & Integration",
                    "description": "Building and consuming application programming interfaces",
                    "topicCount": 6,
                    "estimatedHours": 40,
                    "difficulty": "Intermediate",
                    "prerequisites": ["System Design Basics"],
                    "topics": [
                        "REST vs GraphQL",
                        "Designing endpoints and resources",
                        "Authentication and tokens",
                        "Rate limiting and throttling", 
                        "Webhooks and event-driven APIs",
                        "API documentation and versioning"
                    ],
                    "projects": [
                        "RESTful API for blog platform",
                        "GraphQL API with real-time subscriptions",
                        "API gateway with authentication and rate limiting",
                        "Webhook system for payment processing"
                    ],
                    "resources": [
                        "REST API design best practices",
                        "GraphQL tutorials and documentation",
                        "API security guidelines",
                        "OpenAPI specification guides"
                    ]
                },
                {
                    "id": 19,
                    "title": "UI/UX Design Fundamentals",
                    "description": "Creating intuitive and engaging user experiences",
                    "topicCount": 9,
                    "estimatedHours": 50,
                    "difficulty": "Intermediate",
                    "prerequisites": [],
                    "topics": [
                        "What is user experience?",
                        "Human-centered design",
                        "Wireframes and user flows",
                        "Visual hierarchy",
                        "Color theory and accessibility", 
                        "Typography and readability",
                        "Feedback and error states",
                        "Interaction design principles",
                        "Prototyping tools (Figma, Sketch, Pen & Paper)"
                    ],
                    "projects": [
                        "Mobile app wireframes and prototypes",
                        "Web application UI redesign",
                        "Accessibility audit and improvements",
                        "User journey mapping exercise"
                    ],
                    "resources": [
                        "Google UX Design Certificate",
                        "Figma design tutorials",
                        "Web accessibility guidelines (WCAG)",
                        "Material Design principles"
                    ]
                },
                {
                    "id": 20,
                    "title": "Front-End Development",
                    "description": "Building user interfaces and client-side applications",
                    "topicCount": 8,
                    "estimatedHours": 65,
                    "difficulty": "Intermediate", 
                    "prerequisites": ["UI/UX Design Fundamentals"],
                    "topics": [
                        "HTML semantics",
                        "CSS layout and responsive design",
                        "JavaScript DOM manipulation",
                        "Component-based frameworks (React, Vue)",
                        "State management",
                        "Frontend architecture",
                        "Accessibility and performance",
                        "Testing UIs"
                    ],
                    "projects": [
                        "Responsive portfolio website",
                        "Interactive dashboard with charts",
                        "Single-page application with routing",
                        "Progressive web app (PWA)",
                        "E-commerce product catalog"
                    ],
                    "resources": [
                        "freeCodeCamp Frontend Development",
                        "React or Vue.js official documentation",
                        "CSS Grid and Flexbox guides",
                        "Frontend performance optimization"
                    ]
                },
                {
                    "id": 21,
                    "title": "Backend Development",
                    "description": "Server-side programming and API development",
                    "topicCount": 8,
                    "estimatedHours": 65,
                    "difficulty": "Intermediate",
                    "prerequisites": ["Programming Fundamentals"],
                    "topics": [
                        "Server basics",
                        "Routing and middleware",
                        "Handling requests and responses",
                        "Databases and ORMs",
                        "Authentication and sessions", 
                        "Error handling and logging",
                        "Building APIs",
                        "Testing and documentation"
                    ],
                    "projects": [
                        "REST API for task management",
                        "Authentication system with JWT",
                        "File upload and processing service",
                        "Real-time WebSocket server",
                        "Background job processing system"
                    ],
                    "resources": [
                        "Node.js or Django tutorials",
                        "Express.js or Flask documentation", 
                        "Database ORM guides",
                        "API testing with Postman"
                    ]
                },
                {
                    "id": 22,
                    "title": "Full-Stack Integration",
                    "description": "Connecting frontend and backend systems seamlessly",
                    "topicCount": 6,
                    "estimatedHours": 45,
                    "difficulty": "Advanced",
                    "prerequisites": ["Front-End Development", "Backend Development"],
                    "topics": [
                        "Connecting frontend and backend",
                        "JSON and data transfer",
                        "Asynchronous programming",
                        "Handling latency and network failures",
                        "Deploying full-stack applications", 
                        "Maintaining consistent design across layers"
                    ],
                    "projects": [
                        "Full-stack blogging platform",
                        "E-commerce website with payment integration",
                        "Real-time collaborative editor",
                        "Social media application"
                    ],
                    "resources": [
                        "Full-stack development courses",
                        "MERN/MEAN stack tutorials",
                        "Deployment platform documentation",
                        "Full-stack project examples"
                    ]
                },
                {
                    "id": 23,
                    "title": "Testing and Quality Assurance",
                    "description": "Ensuring software reliability through comprehensive testing",
                    "topicCount": 7,
                    "estimatedHours": 45,
                    "difficulty": "Intermediate",
                    "prerequisites": ["Programming Fundamentals"],
                    "topics": [
                        "Unit testing",
                        "Integration testing",
                        "Test-driven development (TDD)",
                        "Mocking and stubs",
                        "CI/CD pipelines for testing", 
                        "Code coverage and metrics",
                        "Manual vs automated testing"
                    ],
                    "projects": [
                        "Comprehensive test suite for calculator app",
                        "TDD implementation of shopping cart",
                        "Automated testing pipeline with CI/CD",
                        "Mock API server for frontend testing"
                    ],
                    "resources": [
                        "Jest or JUnit testing frameworks",
                        "Test-driven development guides",
                        "Selenium automation tutorials",
                        "CI/CD platform documentation"
                    ]
                },
                {
                    "id": 24,
                    "title": "Security Fundamentals",
                    "description": "Protecting applications from common security vulnerabilities",
                    "topicCount": 6,
                    "estimatedHours": 40,
                    "difficulty": "Intermediate",
                    "prerequisites": ["Backend Development"],
                    "topics": [
                        "Common vulnerabilities (XSS, SQL injection, CSRF)",
                        "Encryption basics",
                        "Secure authentication and authorization",
                        "Data privacy and compliance",
                        "Safe coding practices", 
                        "Security auditing"
                    ],
                    "projects": [
                        "Secure login system with encryption",
                        "SQL injection prevention examples",
                        "HTTPS implementation and certificates",
                        "Security vulnerability scanner"
                    ],
                    "resources": [
                        "OWASP security guidelines",
                        "Cybersecurity courses",
                        "Encryption and cryptography tutorials",
                        "Security testing tools"
                    ]
                },
                {
                    "id": 25,
                    "title": "Version Control and Collaboration",
                    "description": "Managing code changes and team collaboration effectively",
                    "topicCount": 5,
                    "estimatedHours": 25,
                    "difficulty": "Beginner",
                    "prerequisites": ["Programming Fundamentals"],
                    "topics": [
                        "Git fundamentals",
                        "Branching strategies",
                        "Pull requests and reviews",
                        "Merging and conflict resolution", 
                        "GitHub/GitLab workflows"
                    ],
                    "projects": [
                        "Collaborative coding project with multiple contributors",
                        "Open source contribution to existing project",
                        "Git workflow automation scripts",
                        "Code review checklist and templates"
                    ],
                    "resources": [
                        "Git official documentation",
                        "GitHub Skills interactive courses",
                        "Atlassian Git tutorials",
                        "Git workflow best practices"
                    ]
                },
                {
                    "id": 26,
                    "title": "DevOps and Deployment",
                    "description": "Automating software deployment and infrastructure management",
                    "topicCount": 8,
                    "estimatedHours": 60,
                    "difficulty": "Advanced",
                    "prerequisites": ["Backend Development", "Version Control and Collaboration"],
                    "topics": [
                        "Continuous integration and delivery",
                        "Docker and containers",
                        "Infrastructure as code",
                        "Cloud platforms (AWS, GCP, Azure)",
                        "Monitoring and logging", 
                        "Scaling and load balancing",
                        "Automation and pipelines",
                        "Rollbacks and recovery"
                    ],
                    "projects": [
                        "Dockerized application deployment",
                        "CI/CD pipeline with automated testing",
                        "Infrastructure as code with Terraform",
                        "Monitoring dashboard with alerts"
                    ],
                    "resources": [
                        "Docker and Kubernetes tutorials",
                        "AWS/Azure/GCP certification paths",
                        "CI/CD platform documentation",
                        "Infrastructure as code guides"
                    ]
                },
                {
                    "id": 27,
                    "title": "Performance and Optimization",
                    "description": "Optimizing software performance and resource utilization",
                    "topicCount": 6,
                    "estimatedHours": 40,
                    "difficulty": "Advanced",
                    "prerequisites": ["Algorithm Optimization"],
                    "topics": [
                        "Profiling code",
                        "Caching and memoization",
                        "Parallel processing",
                        "Lazy loading and throttling",
                        "Query optimization", 
                        "Benchmarking"
                    ],
                    "projects": [
                        "Application performance profiler",
                        "Caching layer implementation",
                        "Parallel image processing tool",
                        "Database query optimizer"
                    ],
                    "resources": [
                        "Performance optimization guides",
                        "Profiling tools documentation",
                        "Parallel programming courses",
                        "Database performance tuning"
                    ]
                },
                {
                    "id": 28,
                    "title": "Documentation and Communication",
                    "description": "Effectively communicating technical concepts and decisions",
                    "topicCount": 5,
                    "estimatedHours": 30,
                    "difficulty": "Intermediate",
                    "prerequisites": [],
                    "topics": [
                        "Writing technical documentation",
                        "Using diagrams effectively",
                        "Communicating design decisions",
                        "README and API docs", 
                        "Explaining code to non-engineers"
                    ],
                    "projects": [
                        "Comprehensive API documentation",
                        "Technical writing portfolio",
                        "Architecture decision records",
                        "Code commenting standards guide"
                    ],
                    "resources": [
                        "Technical writing courses",
                        "Documentation tools (GitBook, Notion)",
                        "Diagram creation tools",
                        "API documentation best practices"
                    ]
                },
                {
                    "id": 29,
                    "title": "Software Project Lifecycle",
                    "description": "Managing software projects from conception to deployment",
                    "topicCount": 7,
                    "estimatedHours": 45,
                    "difficulty": "Intermediate",
                    "prerequisites": ["Version Control and Collaboration"],
                    "topics": [
                        "Agile, Scrum, Kanban",
                        "Requirements gathering",
                        "Estimation and planning",
                        "Milestones and iterations",
                        "Code reviews", 
                        "Refactoring cycles",
                        "Retrospectives and improvement"
                    ],
                    "projects": [
                        "Agile project management for software team",
                        "Requirements analysis for client project",
                        "Sprint planning and retrospective tools",
                        "Code review process automation"
                    ],
                    "resources": [
                        "Agile and Scrum certification courses",
                        "Project management tools training",
                        "Requirements engineering guides",
                        "Estimation techniques for software"
                    ]
                },
                {
                    "id": 30,
                    "title": "Mastery & Continuous Growth",
                    "description": "Strategies for lifelong learning and career advancement",
                    "topicCount": 6,
                    "estimatedHours": "Ongoing",
                    "difficulty": "All Levels",
                    "prerequisites": [],
                    "topics": [
                        "Building side projects",
                        "Reading source code of great projects",
                        "Contributing to open source",
                        "Interview and portfolio preparation",
                        "Staying current with new tech", 
                        "Teaching or mentoring others"
                    ],
                    "projects": [
                        "Personal portfolio website with case studies",
                        "Open source contribution plan",
                        "Technical interview preparation system",
                        "Learning journal and reflection tool"
                    ],
                    "resources": [
                        "Open source contribution guides",
                        "Interview preparation platforms",
                        "Portfolio development resources",
                        "Conference speaking opportunities"
                    ]
                }
            ],
            "certifications": [
                {
                    "name": "Professional Software Developer Certification",
                    "provider": "IEEE Computer Society",
                    "cost": "$485",
                    "duration": "3 hours exam",
                    "prerequisites": "2+ years experience",
                    "relevantSections": [8, 9, 10, 14, 23]
                },
                {
                    "name": "Certified Secure Software Lifecycle Professional",
                    "provider": "(ISC)²", 
                    "cost": "$599",
                    "duration": "4 hours exam",
                    "prerequisites": "4+ years experience",
                    "relevantSections": [24, 26, 29]
                },
                {
                    "name": "AWS Certified Solutions Architect",
                    "provider": "Amazon Web Services",
                    "cost": "$150",
                    "duration": "130 minutes exam", 
                    "prerequisites": "1+ year AWS experience",
                    "relevantSections": [15, 16, 26]
                },
                {
                    "name": "Microsoft Certified: Azure Developer Associate",
                    "provider": "Microsoft",
                    "cost": "$165",
                    "duration": "Various", 
                    "prerequisites": "Basic programming knowledge",
                    "relevantSections": [20, 21, 22, 26]
                },
                {
                    "name": "Oracle Java SE Developer",
                    "provider": "Oracle",
                    "cost": "$245",
                    "duration": "180 minutes exam",
                    "prerequisites": "Java programming experience", 
                    "relevantSections": [2, 8, 9]
                }
            ],
            "learningPaths": [
                {
                    "name": "Beginner Path",
                    "description": "Start your software engineering journey", 
                    "sections": [1, 2, 3, 4, 19, 25, 28],
                    "estimatedMonths": 4
                },
                {
                    "name": "Algorithm & Data Structures Focus",
                    "description": "Master computational problem-solving",
                    "sections": [5, 6, 7, 11, 12],
                    "estimatedMonths": 6
                },
                {
                    "name": "Web Development Track",
                    "description": "Become a full-stack web developer",
                    "sections": [19, 20, 21, 22, 18],
                    "estimatedMonths": 8
                },
                {
                    "name": "System Design Path",
                    "description": "Learn to design scalable systems", 
                    "sections": [14, 15, 16, 17, 26],
                    "estimatedMonths": 10
                },
                {
                    "name": "Enterprise Development",
                    "description": "Advanced enterprise software skills",
                    "sections": [8, 9, 10, 23, 24, 29],
                    "estimatedMonths": 12
                }
            ]
        };
        
        this.progress = this.loadProgress();
        this.activeView = 'dashboard';
        this.activeFilters = {
            difficulty: '',
            progress: '',
            time: '',
            search: ''
        };
        this.activeLearningPath = null;
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.render();
        this.updateProgress();
        this.renderLearningPaths();
    }

    bindEvents() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const view = e.target.dataset.view;
                if (view) {
                    this.switchView(view);
                }
            });
        });

        // Filters
        document.getElementById('difficultyFilter').addEventListener('change', (e) => {
            this.activeFilters.difficulty = e.target.value;
            this.applyFilters();
        });

        document.getElementById('progressFilter').addEventListener('change', (e) => {
            this.activeFilters.progress = e.target.value;
            this.applyFilters();
        });

        document.getElementById('timeFilter').addEventListener('change', (e) => {
            this.activeFilters.time = e.target.value;
            this.applyFilters();
        });

        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.activeFilters.search = e.target.value.toLowerCase();
            this.applyFilters();
        });

        document.getElementById('clearFilters').addEventListener('click', () => {
            this.clearFilters();
        });

        // Modal events
        document.getElementById('modalClose').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('modalBackdrop').addEventListener('click', () => {
            this.closeModal();
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    switchView(viewName) {
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        const activeNavItem = document.querySelector(`[data-view="${viewName}"]`);
        if (activeNavItem) {
            activeNavItem.classList.add('active');
        }

        // Update views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });
        const activeView = document.getElementById(`${viewName}View`);
        if (activeView) {
            activeView.classList.add('active');
        }

        this.activeView = viewName;

        // Render content for the active view
        switch(viewName) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'projects':
                this.renderProjects();
                break;
            case 'resources':
                this.renderResources();
                break;
            case 'certifications':
                this.renderCertifications();
                break;
            case 'analytics':
                this.renderAnalytics();
                break;
        }
    }

    render() {
        this.renderDashboard();
    }

    renderDashboard() {
        const grid = document.getElementById('sectionsGrid');
        const sections = this.getFilteredSections();
        
        if (sections.length === 0) {
            grid.innerHTML = '<div class="empty-state"><h3>No sections found</h3><p>Try adjusting your filters to see more results.</p></div>';
            return;
        }

        grid.innerHTML = sections.map(section => this.createSectionCard(section)).join('');

        // Add click events to section cards
        grid.querySelectorAll('.section-card').forEach(card => {
            card.addEventListener('click', () => {
                const sectionId = parseInt(card.dataset.sectionId);
                this.openSectionModal(sectionId);
            });

            // Add keyboard support
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const sectionId = parseInt(card.dataset.sectionId);
                    this.openSectionModal(sectionId);
                }
            });
        });
    }

    createSectionCard(section) {
        const progress = this.getSectionProgress(section.id);
        const progressPercentage = (progress.completed / section.topicCount) * 100;
        const status = this.getSectionStatus(section.id);
        const prerequisites = section.prerequisites.map(prereqTitle => {
            const prereqSection = this.data.roadmapSections.find(s => s.title === prereqTitle);
            return prereqSection ? prereqSection.title : prereqTitle;
        }).join(', ');

        return `
            <div class="section-card" data-section-id="${section.id}" tabindex="0">
                <div class="section-card__header">
                    <div class="section-number">${section.id}</div>
                    <div class="section-status section-status--${status}">${status.replace('-', ' ')}</div>
                </div>
                <h3 class="section-card__title">${section.title}</h3>
                <p class="section-card__description">${section.description}</p>
                <div class="section-card__meta">
                    <div class="meta-item">
                        <span class="difficulty-badge difficulty-badge--${section.difficulty.toLowerCase()}">${section.difficulty}</span>
                    </div>
                    <div class="meta-item">
                        📚 ${section.topicCount} topics
                    </div>
                    <div class="meta-item">
                        ⏱️ ${section.estimatedHours === 'Ongoing' ? 'Ongoing' : section.estimatedHours + 'h'}
                    </div>
                </div>
                <div class="section-card__progress">
                    <div class="section-progress-bar">
                        <div class="section-progress-fill" style="width: ${progressPercentage}%"></div>
                    </div>
                    <div class="section-progress-text">${progress.completed}/${section.topicCount} topics completed</div>
                </div>
                ${prerequisites ? `
                    <div class="prerequisites">
                        <div class="prerequisites-label">Prerequisites</div>
                        <div class="prerequisites-list">${prerequisites}</div>
                    </div>
                ` : ''}
            </div>
        `;
    }

    openSectionModal(sectionId) {
        const section = this.data.roadmapSections.find(s => s.id === sectionId);
        if (!section) return;

        const modal = document.getElementById('sectionModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');

        modalTitle.textContent = `${section.id}. ${section.title}`;
        modalBody.innerHTML = this.createModalContent(section);

        // Add event listeners for topic checkboxes
        modalBody.querySelectorAll('.topic-checkbox').forEach(checkbox => {
            checkbox.addEventListener('click', (e) => {
                const topicIndex = parseInt(e.target.dataset.topicIndex);
                this.toggleTopic(sectionId, topicIndex);
                this.updateTopicDisplay(e.target, sectionId, topicIndex);
            });
        });

        modal.classList.remove('hidden');
    }

    createModalContent(section) {
        const progress = this.getSectionProgress(section.id);
        
        return `
            <div class="modal-section">
                <p>${section.description}</p>
                <div class="section-card__meta">
                    <div class="meta-item">
                        <span class="difficulty-badge difficulty-badge--${section.difficulty.toLowerCase()}">${section.difficulty}</span>
                    </div>
                    <div class="meta-item">
                        📚 ${section.topicCount} topics
                    </div>
                    <div class="meta-item">
                        ⏱️ ${section.estimatedHours === 'Ongoing' ? 'Ongoing' : section.estimatedHours + ' hours'}
                    </div>
                </div>
            </div>

            <div class="modal-section">
                <h3>📋 Topics to Master</h3>
                <ul class="topics-list">
                    ${section.topics.map((topic, index) => `
                        <li class="topic-item">
                            <div class="topic-checkbox ${progress.topics[index] ? 'checked' : ''}" 
                                 data-topic-index="${index}"></div>
                            <div class="topic-text ${progress.topics[index] ? 'completed' : ''}">${topic}</div>
                        </li>
                    `).join('')}
                </ul>
            </div>

            <div class="modal-section">
                <h3>🛠️ Hands-on Projects</h3>
                <div class="projects-grid">
                    ${section.projects.map(project => `
                        <div class="project-item">
                            <p>${project}</p>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="modal-section">
                <h3>📚 Learning Resources</h3>
                <div class="resources-grid">
                    ${section.resources.map(resource => `
                        <div class="resource-item">
                            <p>${resource}</p>
                        </div>
                    `).join('')}
                </div>
            </div>

            ${section.prerequisites.length > 0 ? `
                <div class="modal-section">
                    <h3>📖 Prerequisites</h3>
                    <p>Complete these sections first: ${section.prerequisites.join(', ')}</p>
                </div>
            ` : ''}
        `;
    }

    closeModal() {
        document.getElementById('sectionModal').classList.add('hidden');
        this.updateProgress();
        this.renderDashboard(); // Refresh to show updated progress
    }

    toggleTopic(sectionId, topicIndex) {
        if (!this.progress[sectionId]) {
            this.progress[sectionId] = { topics: {} };
        }
        
        this.progress[sectionId].topics[topicIndex] = !this.progress[sectionId].topics[topicIndex];
        this.saveProgress();
    }

    updateTopicDisplay(checkbox, sectionId, topicIndex) {
        const isCompleted = this.progress[sectionId]?.topics[topicIndex];
        const topicText = checkbox.nextElementSibling;
        
        if (isCompleted) {
            checkbox.classList.add('checked');
            topicText.classList.add('completed');
        } else {
            checkbox.classList.remove('checked');
            topicText.classList.remove('completed');
        }
    }

    getSectionProgress(sectionId) {
        const sectionProgress = this.progress[sectionId] || { topics: {} };
        const completed = Object.values(sectionProgress.topics).filter(Boolean).length;
        return { completed, topics: sectionProgress.topics };
    }

    getSectionStatus(sectionId) {
        const progress = this.getSectionProgress(sectionId);
        const section = this.data.roadmapSections.find(s => s.id === sectionId);
        
        if (progress.completed === 0) return 'not-started';
        if (progress.completed === section.topicCount) return 'completed';
        return 'in-progress';
    }

    updateProgress() {
        const totalTopics = this.data.roadmapSections.reduce((sum, section) => sum + section.topicCount, 0);
        const completedTopics = this.data.roadmapSections.reduce((sum, section) => {
            return sum + this.getSectionProgress(section.id).completed;
        }, 0);
        
        const percentage = Math.round((completedTopics / totalTopics) * 100);
        
        document.getElementById('overallProgress').style.width = `${percentage}%`;
        document.getElementById('progressPercentage').textContent = `${percentage}%`;
        
        // Update analytics if on analytics view
        if (this.activeView === 'analytics') {
            this.updateAnalyticsStats();
        }
    }

    getFilteredSections() {
        let sections = [...this.data.roadmapSections];

        // Apply learning path filter
        if (this.activeLearningPath) {
            const path = this.data.learningPaths.find(p => p.name === this.activeLearningPath);
            if (path) {
                sections = sections.filter(section => path.sections.includes(section.id));
            }
        }

        // Apply filters
        if (this.activeFilters.difficulty) {
            sections = sections.filter(section => 
                section.difficulty === this.activeFilters.difficulty
            );
        }

        if (this.activeFilters.progress) {
            sections = sections.filter(section => 
                this.getSectionStatus(section.id) === this.activeFilters.progress
            );
        }

        if (this.activeFilters.time) {
            sections = sections.filter(section => {
                const hours = section.estimatedHours;
                if (hours === 'Ongoing') return this.activeFilters.time === 'long';
                const numHours = parseInt(hours);
                switch(this.activeFilters.time) {
                    case 'short': return numHours < 30;
                    case 'medium': return numHours >= 30 && numHours <= 50;
                    case 'long': return numHours > 50;
                    default: return true;
                }
            });
        }

        if (this.activeFilters.search) {
            sections = sections.filter(section =>
                section.title.toLowerCase().includes(this.activeFilters.search) ||
                section.description.toLowerCase().includes(this.activeFilters.search) ||
                section.topics.some(topic => topic.toLowerCase().includes(this.activeFilters.search))
            );
        }

        return sections;
    }

    applyFilters() {
        if (this.activeView === 'dashboard') {
            this.renderDashboard();
        }
    }

    clearFilters() {
        this.activeFilters = { difficulty: '', progress: '', time: '', search: '' };
        this.activeLearningPath = null;
        
        document.getElementById('difficultyFilter').value = '';
        document.getElementById('progressFilter').value = '';
        document.getElementById('timeFilter').value = '';
        document.getElementById('searchInput').value = '';
        
        // Clear learning path selection
        document.querySelectorAll('.learning-path').forEach(path => {
            path.classList.remove('active');
        });
        
        this.applyFilters();
    }

    renderLearningPaths() {
        const container = document.getElementById('learningPaths');
        container.innerHTML = this.data.learningPaths.map(path => `
            <div class="learning-path" data-path="${path.name}">
                <h4>${path.name}</h4>
                <p>${path.description} • ${path.estimatedMonths} months</p>
            </div>
        `).join('');

        // Add click events
        container.querySelectorAll('.learning-path').forEach(pathEl => {
            pathEl.addEventListener('click', () => {
                const pathName = pathEl.dataset.path;
                
                // Toggle selection
                if (this.activeLearningPath === pathName) {
                    this.activeLearningPath = null;
                    pathEl.classList.remove('active');
                } else {
                    // Clear previous selection
                    container.querySelectorAll('.learning-path').forEach(p => p.classList.remove('active'));
                    
                    this.activeLearningPath = pathName;
                    pathEl.classList.add('active');
                }
                
                this.applyFilters();
            });
        });
    }

    renderProjects() {
        const container = document.getElementById('projectsContent');
        const difficulties = ['Beginner', 'Intermediate', 'Advanced', 'Expert', 'All Levels'];
        
        container.innerHTML = difficulties.map(difficulty => {
            const sectionsForDifficulty = this.data.roadmapSections.filter(s => s.difficulty === difficulty);
            if (sectionsForDifficulty.length === 0) return '';
            
            return `
                <div class="category-section">
                    <h3>${difficulty} Level Projects</h3>
                    <div class="projects-grid">
                        ${sectionsForDifficulty.map(section => 
                            section.projects.map(project => `
                                <div class="project-item">
                                    <h4>${section.title} Project</h4>
                                    <p>${project}</p>
                                </div>
                            `).join('')
                        ).join('')}
                    </div>
                </div>
            `;
        }).join('');
    }

    renderResources() {
        const container = document.getElementById('resourcesContent');
        const categories = ['Beginner', 'Intermediate', 'Advanced', 'Expert', 'All Levels'];
        
        container.innerHTML = categories.map(category => {
            const sectionsForCategory = this.data.roadmapSections.filter(s => s.difficulty === category);
            if (sectionsForCategory.length === 0) return '';
            
            return `
                <div class="category-section">
                    <h3>${category} Level Resources</h3>
                    <div class="resources-grid">
                        ${sectionsForCategory.map(section => 
                            section.resources.map(resource => `
                                <div class="resource-item">
                                    <h4>${section.title}</h4>
                                    <p>${resource}</p>
                                </div>
                            `).join('')
                        ).join('')}
                    </div>
                </div>
            `;
        }).join('');
    }

    renderCertifications() {
        const container = document.getElementById('certificationsContent');
        container.innerHTML = this.data.certifications.map(cert => `
            <div class="certification-card">
                <div class="certification-header">
                    <h3 class="certification-name">${cert.name}</h3>
                    <div class="certification-cost">${cert.cost}</div>
                </div>
                <div class="certification-meta">
                    <span>📅 ${cert.duration}</span>
                    <span>🏢 ${cert.provider}</span>
                    <span>📋 ${cert.prerequisites}</span>
                </div>
                <div class="relevant-sections">
                    <div class="relevant-sections-label">Relevant Roadmap Sections:</div>
                    <div class="section-tags">
                        ${cert.relevantSections.map(sectionId => {
                            const section = this.data.roadmapSections.find(s => s.id === sectionId);
                            return section ? `<span class="section-tag">${section.title}</span>` : '';
                        }).join('')}
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderAnalytics() {
        this.updateAnalyticsStats();
        setTimeout(() => {
            this.renderCharts();
        }, 100);
    }

    updateAnalyticsStats() {
        const sections = this.data.roadmapSections;
        const completedSections = sections.filter(s => this.getSectionStatus(s.id) === 'completed').length;
        const inProgressSections = sections.filter(s => this.getSectionStatus(s.id) === 'in-progress').length;
        const totalTopics = sections.reduce((sum, section) => sum + section.topicCount, 0);
        const completedTopics = sections.reduce((sum, section) => {
            return sum + this.getSectionProgress(section.id).completed;
        }, 0);
        const completedHours = sections.reduce((sum, section) => {
            const status = this.getSectionStatus(section.id);
            if (status === 'completed' && section.estimatedHours !== 'Ongoing') {
                return sum + parseInt(section.estimatedHours);
            }
            return sum;
        }, 0);

        document.getElementById('completedSections').textContent = completedSections;
        document.getElementById('inProgressSections').textContent = inProgressSections;
        document.getElementById('totalHours').textContent = completedHours;
        document.getElementById('completedTopics').textContent = completedTopics;
    }

    renderCharts() {
        this.renderDifficultyChart();
        this.renderPathChart();
        this.renderTimeChart();
    }

    renderDifficultyChart() {
        const ctx = document.getElementById('difficultyChart').getContext('2d');
        const difficulties = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
        
        const data = difficulties.map(difficulty => {
            const sectionsForDifficulty = this.data.roadmapSections.filter(s => s.difficulty === difficulty);
            const completedSections = sectionsForDifficulty.filter(s => this.getSectionStatus(s.id) === 'completed').length;
            return {
                total: sectionsForDifficulty.length,
                completed: completedSections,
                percentage: sectionsForDifficulty.length > 0 ? (completedSections / sectionsForDifficulty.length) * 100 : 0
            };
        });

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: difficulties,
                datasets: [{
                    label: 'Completion %',
                    data: data.map(d => d.percentage),
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    renderPathChart() {
        const ctx = document.getElementById('pathChart').getContext('2d');
        
        const pathData = this.data.learningPaths.map(path => {
            const pathSections = this.data.roadmapSections.filter(s => path.sections.includes(s.id));
            const completedSections = pathSections.filter(s => this.getSectionStatus(s.id) === 'completed').length;
            return {
                name: path.name,
                percentage: pathSections.length > 0 ? (completedSections / pathSections.length) * 100 : 0
            };
        });

        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: pathData.map(p => p.name),
                datasets: [{
                    data: pathData.map(p => p.percentage),
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    renderTimeChart() {
        const ctx = document.getElementById('timeChart').getContext('2d');
        
        const timeCategories = [
            { label: 'Under 30h', filter: s => s.estimatedHours !== 'Ongoing' && parseInt(s.estimatedHours) < 30 },
            { label: '30-50h', filter: s => s.estimatedHours !== 'Ongoing' && parseInt(s.estimatedHours) >= 30 && parseInt(s.estimatedHours) <= 50 },
            { label: 'Over 50h', filter: s => s.estimatedHours === 'Ongoing' || parseInt(s.estimatedHours) > 50 }
        ];

        const data = timeCategories.map(category => {
            const sectionsInCategory = this.data.roadmapSections.filter(category.filter);
            const completedSections = sectionsInCategory.filter(s => this.getSectionStatus(s.id) === 'completed').length;
            return completedSections;
        });

        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: timeCategories.map(c => c.label),
                datasets: [{
                    data: data,
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Progress persistence
    loadProgress() {
        try {
            const saved = localStorage.getItem('roadmapProgress');
            return saved ? JSON.parse(saved) : {};
        } catch (e) {
            return {};
        }
    }

    saveProgress() {
        try {
            localStorage.setItem('roadmapProgress', JSON.stringify(this.progress));
        } catch (e) {
            console.warn('Could not save progress to localStorage');
        }
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new RoadmapApp();
});