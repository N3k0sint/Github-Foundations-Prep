// GitHub Foundations (GH-900) Comprehensive Question Bank
// Sources: Microsoft Learn GH-900, Official Microsoft Practice Assessment, GitHub Docs, DataCamp Curriculum

export const DOMAINS = {
  DOMAIN_1: "Domain 1: Understand Git & GitHub Basics (25-30%)",
  DOMAIN_2: "Domain 2: Work with GitHub Repositories (10-15%)",
  DOMAIN_3: "Domain 3: Collaboration & Project Management (15-20%)",
  DOMAIN_4: "Domain 4: Security, Privacy & Compliance (15-20%)",
  DOMAIN_5: "Domain 5: GitHub Actions & Automation (10-15%)",
  DOMAIN_6: "Domain 6: Modern GitHub Features (Copilot, Codespaces, CLI) (10-15%)",
  DOMAIN_7: "Domain 7: Explore the GitHub Community (5-10%)"
};

export const QUESTION_BANK = [
  // ==========================================
  // DOMAIN 1: GIT & GITHUB BASICS
  // ==========================================
  {
    id: 1,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What is the primary difference between Git and GitHub?",
    options: [
      "Git is a cloud-based hosting platform, while GitHub is a command-line version control system.",
      "Git is a distributed version control tool installed locally, while GitHub is a cloud-based hosting service and collaboration platform built around Git.",
      "Git only works with open-source software, whereas GitHub is exclusively for private enterprise code.",
      "Git was developed by Microsoft, while GitHub was developed by Linus Torvalds."
    ],
    correctAnswer: [1],
    explanation: "Git is an open-source distributed version control system created by Linus Torvalds that runs locally on your machine. GitHub is a cloud-hosted platform that provides hosting for Git repositories alongside collaboration features such as issues, pull requests, and CI/CD.",
    source: "Microsoft Learn & DataCamp"
  },
  {
    id: 2,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "How does Git's distributed version control model enable developers to continue working without an active internet connection?",
    options: [
      "Every developer's local clone contains a full copy of the repository and its commit history, enabling offline commits, branching, and history inspection.",
      "Git automatically caches only the most recently edited file while deferring all branch operations until reconnected.",
      "GitHub Desktop runs a temporary cloud proxy that syncs changes in the background when offline.",
      "Git requires a local SQL database server to replicate commits from the central repository before going offline."
    ],
    correctAnswer: [0],
    explanation: "In a distributed version control system (DVCS) like Git, each clone contains the entire commit history and repository metadata locally, enabling offline commits, branching, and history inspection.",
    source: "Microsoft Learn"
  },
  {
    id: 3,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "Which of the following Git commands moves changes from the working directory into the staging area (index)?",
    options: [
      "git commit",
      "git push",
      "git add",
      "git checkout"
    ],
    correctAnswer: [2],
    explanation: "`git add` stages changes by adding modified and new files from the working directory to the index (staging area). `git commit` then records the staged snapshot into the repository history.",
    source: "DataCamp Git Basics"
  },
  {
    id: 4,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "In the GitHub Flow collaboration model, what is the recommended practice when you want to start working on a new feature or bug fix?",
    options: [
      "Commit changes directly to the default `main` branch to keep history linear.",
      "Create a descriptively named branch off the default branch and make commits on that branch.",
      "Fork the repository into a separate organization and delete the original repository.",
      "Submit a pull request before creating any branches or writing code."
    ],
    correctAnswer: [1],
    explanation: "GitHub Flow is a lightweight, branch-based workflow. The core step is creating a new, descriptively named branch from `main` (e.g., `feature/login-page`), committing your work there, opening a Pull Request for discussion/review, and merging only after passing tests and review.",
    source: "GitHub Docs (GitHub Flow)"
  },
  {
    id: 5,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "Under what condition does Git perform a fast-forward merge?",
    options: [
      "When the target branch has not received any new commits since the feature branch diverged from it.",
      "When both the target branch and feature branch have new commits on different files.",
      "When a repository administrator enables squash-and-merge in repository settings.",
      "When two branches modify the same line of a file and Git automatically selects the newer timestamp."
    ],
    correctAnswer: [0],
    explanation: "When no competing commits exist on the base branch, Git simply moves the base branch pointer forward to point to the latest commit of the feature branch without creating an explicit merge commit.",
    source: "DataCamp"
  },
  {
    id: 6,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What is the primary function of the `.gitignore` file in a Git repository?",
    options: [
      "It deletes tracked files automatically from the remote GitHub server on every push.",
      "It specifies intentionally untracked files and patterns (such as build artifacts, logs, and sensitive credentials) that Git should ignore.",
      "It blocks unauthorized collaborators from pushing commits to protected branches.",
      "It encrypts secret configuration files before committing them to version control."
    ],
    correctAnswer: [1],
    explanation: "The `.gitignore` file instructs Git which files or directories (like `node_modules/`, `.env`, temporary build artifacts) should remain untracked and never prompted for staging or committing.",
    source: "Microsoft Learn Practice Assessment"
  },
  {
    id: 7,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "How are individual commits uniquely identified in Git?",
    options: [
      "Sequential integers starting from 1 (1, 2, 3...)",
      "A 40-character SHA-1 (or SHA-256) cryptographic hash string",
      "The author's email address concatenated with the date and time",
      "A randomly assigned UUID generated by GitHub's cloud API"
    ],
    correctAnswer: [1],
    explanation: "Git identifies commits using cryptographic checksums (traditionally a 40-character SHA-1 hash, with newer support for SHA-256) computed from the commit contents, tree, parent commit, author, and timestamp.",
    source: "Microsoft Learn"
  },
  {
    id: 8,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "Which Markdown syntax correctly formats text as a clickable hyperlink on GitHub?",
    options: [
      "[GitHub Website](https://github.com)",
      "(https://github.com)[GitHub Website]",
      "{link: https://github.com, text: 'GitHub Website'}",
      "<GitHub Website | https://github.com>"
    ],
    correctAnswer: [0],
    explanation: "In GitHub Flavored Markdown (GFM), hyperlinks are formatted with brackets around the display text followed immediately by parentheses containing the URL: `[display text](url)`.",
    source: "GitHub Docs (GFM)"
  },
  {
    id: 9,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What is the difference between an individual user account and an organization account on GitHub?",
    options: [
      "User accounts can own unlimited private repositories, while organizations are restricted to public repositories only.",
      "User accounts are intended for a single person with personal credentials, whereas organizations are shared accounts for businesses and open-source teams with granular member permissions and teams.",
      "Organizations can only be managed by automated GitHub Actions bots.",
      "User accounts require enterprise licenses, whereas organizations are always free of charge."
    ],
    correctAnswer: [1],
    explanation: "Personal accounts belong to an individual developer. Organizations allow teams to collaborate with shared repositories, centralized billing, role-based access, and nested teams.",
    source: "Microsoft Learn"
  },
  {
    id: 10,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "Which GitHub tools allow developers to perform common Git operations, review pull requests, and triage notifications without using the command line?",
    options: [
      "GitHub Desktop and GitHub Mobile",
      "GitHub CLI (`gh`) and Git Bash",
      "GitHub Actions and Dependabot",
      "GitHub Packages and Git LFS"
    ],
    correctAnswer: [0],
    explanation: "GitHub Desktop provides a graphical desktop interface for Git operations (commits, branches, diffs), while GitHub Mobile enables triaging notifications, reviewing code, and commenting on the go.",
    source: "Microsoft Learn GH-900 Outline"
  },
  {
    id: 11,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "Which command would you use to download a remote repository and its full commit history to your local computer for the first time?",
    options: [
      "git pull",
      "git clone",
      "git checkout",
      "git init"
    ],
    correctAnswer: [1],
    explanation: "`git clone <url>` copies an existing remote repository, sets up the default remote called `origin`, checks out the default branch, and downloads all history.",
    source: "DataCamp"
  },
  {
    id: 12,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What is the effect of running `git fetch` compared to `git pull`?",
    options: [
      "`git fetch` immediately merges changes into your active branch, while `git pull` only downloads metadata.",
      "`git fetch` downloads remote changes to your local repository without altering your working directory or merging, while `git pull` fetches and then automatically attempts to merge.",
      "`git fetch` deletes untracked local files before downloading changes.",
      "`git fetch` is deprecated and completely identical to `git push`."
    ],
    correctAnswer: [1],
    explanation: "`git pull` is effectively a combination of `git fetch` followed by `git merge FETCH_HEAD`. Fetching alone is safer because it lets you inspect remote updates before merging.",
    source: "Microsoft Learn"
  },
  {
    id: 13,
    domain: DOMAINS.DOMAIN_1,
    type: "multiple",
    question: "Which of the following are valid benefits of using a Version Control System like Git? (Select TWO)",
    options: [
      "Ability to revert files and projects back to previous working states",
      "Guarantees that your source code is completely free of software bugs",
      "Provides a complete audit trail of who made changes, when, and why",
      "Eliminates the need for writing automated unit tests"
    ],
    correctAnswer: [0, 2],
    explanation: "Version control provides historical tracking, branching, collaboration, accountability, and the ability to roll back mistakes. It does not replace testing or guarantee bug-free code.",
    source: "Microsoft Learn GH-900"
  },
  {
    id: 14,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What syntax is used in GitHub Flavored Markdown to render an interactive interactive task checkbox list?",
    options: [
      "- [ ] Incomplete task\n- [x] Completed task",
      "* ( ) Incomplete task\n* (x) Completed task",
      "#check Incomplete task\n#done Completed task",
      "<task checked=\"false\">Incomplete task</task>"
    ],
    correctAnswer: [0],
    explanation: "Task lists in GFM use `- [ ]` for an unchecked checkbox and `- [x]` for a checked item.",
    source: "GitHub Docs (GFM)"
  },
  {
    id: 15,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "How can a large company centrally manage policies, billing, SSO, and audit logs across multiple GitHub organizations?",
    options: [
      "By grouping those organizations under a GitHub Enterprise Account",
      "By linking each organization to a single personal user account with Admin permissions",
      "By creating a shared `.github` repository inside one organization and inviting other organizations as outside collaborators",
      "By enabling GitHub Projects across all personal accounts in the company"
    ],
    correctAnswer: [0],
    explanation: "An enterprise account sits above multiple organizations, providing enterprise administrators centralized billing, policy enforcement, single sign-on (SSO), and audit logs.",
    source: "Microsoft Learn (Enterprise Architecture)"
  },
  {
    id: 16,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What is the recommended command in modern Git to switch to a new branch and create it simultaneously?",
    options: [
      "git branch -m new-branch",
      "git switch -c new-branch",
      "git commit -b new-branch",
      "git merge --new new-branch"
    ],
    correctAnswer: [1],
    explanation: "`git switch -c <branch-name>` (or `git checkout -b <branch-name>`) creates and switches to the new branch in a single command.",
    source: "DataCamp & Microsoft Learn"
  },
  {
    id: 17,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "Which Git command displays untracked files, modified tracked files in the working directory, and changes staged in the index ready for commit?",
    options: [
      "`git status`",
      "`git log --stat`",
      "`git branch -a`",
      "`git remote -v`"
    ],
    correctAnswer: [0],
    explanation: "`git status` displays the current state of the working directory and the staging area (index), showing untracked, modified, and staged files.",
    source: "DataCamp"
  },
  {
    id: 18,
    domain: DOMAINS.DOMAIN_7,
    type: "single",
    question: "What is InnerSource?",
    options: [
      "Publishing proprietary software publicly to GitHub without a software license.",
      "Applying open-source development methodologies, collaboration, and transparency within an organization's private corporate boundary.",
      "Hosting your own internal Git server using open-source hardware.",
      "An automated GitHub tool that removes sensitive API keys from public repositories."
    ],
    correctAnswer: [1],
    explanation: "InnerSource is the practice of adopting open-source best practices (such as public discussions, open PRs, peer review, and cross-team contributions) inside an enterprise's private firewalls.",
    source: "Official Microsoft Practice Assessment"
  },

  // ==========================================
  // DOMAIN 2: WORK WITH GITHUB REPOSITORIES
  // ==========================================
  {
    id: 19,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "Which file in a repository root or `.github/` directory is automatically used by GitHub to determine who should be automatically requested for review when pull requests touch specific files or paths?",
    options: [
      "CONTRIBUTING.md",
      "CODEOWNERS",
      "MAINTAINERS.txt",
      "SECURITY.md"
    ],
    correctAnswer: [1],
    explanation: "The `CODEOWNERS` file defines individuals or teams responsible for code in a repository. When a PR modifies code owned by someone in `CODEOWNERS`, they are automatically added as reviewers.",
    source: "Microsoft Learn & Official Practice Assessment"
  },
  {
    id: 20,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "What is the primary purpose of the `CONTRIBUTING.md` file in a GitHub repository?",
    options: [
      "It legally defines the copyright ownership and distribution license for the project.",
      "It provides guidelines, coding standards, and step-by-step instructions for contributors on how to submit issues and pull requests.",
      "It contains credentials and secret keys for deploying to production.",
      "It automatically runs CI/CD workflows when a new developer clones the repo."
    ],
    correctAnswer: [1],
    explanation: "`CONTRIBUTING.md` explains how developers can contribute to the project, covering topics like code style, issue filing, testing requirements, and PR submission rules.",
    source: "GitHub Docs"
  },
  {
    id: 21,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "Where should instructions for privately reporting security vulnerabilities in a repository be documented according to GitHub standards?",
    options: [
      "In the public README.md file in large bold red text",
      "In a `SECURITY.md` file located in the root, `.github/`, or `docs/` directory",
      "In the LICENSE file under Section 4",
      "By tagging repository owners in public GitHub Discussions"
    ],
    correctAnswer: [1],
    explanation: "A `SECURITY.md` file gives users clear instructions on how to report a security vulnerability responsibly and confidentially (e.g., via private vulnerability reporting).",
    source: "Microsoft Learn & GitHub Docs"
  },
  {
    id: 22,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "What happens to the commit history when a user generates a new repository from a GitHub Template Repository?",
    options: [
      "The new repository starts with the same files and directory structure but with a single clean initial commit and no upstream link.",
      "The new repository inherits the entire parent commit history and remains linked to the upstream template for pull requests.",
      "Only the `README.md` and `LICENSE` files are copied; all source folders must be cloned separately.",
      "The template repository is archived automatically once a new repository is generated from it."
    ],
    correctAnswer: [0],
    explanation: "Template repositories let users scaffold new projects with a clean git history (one initial commit), unlike forking which preserves full parent commit history and creates an ongoing upstream link.",
    source: "Microsoft Learn & GitHub Docs"
  },
  {
    id: 23,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "What is the fundamental difference between forking a repository and creating a new branch within the original repository?",
    options: [
      "A fork is a completely separate copy of the repository under your own account or organization, whereas a branch lives directly inside the existing repository.",
      "Forking requires write/admin permissions to the original repository, while branching requires no permissions.",
      "Branches are permanent and cannot be deleted, whereas forks expire after 30 days.",
      "A fork can only contain public files, while branches support private files."
    ],
    correctAnswer: [0],
    explanation: "A fork creates an independent remote copy under the user's personal account, ideal when you do not have write access to the upstream repo (common in open source). A branch is created directly inside the original repo by someone with write permissions.",
    source: "DataCamp & Microsoft Learn"
  },
  {
    id: 24,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "Which feature in GitHub repository Insights allows project owners to see traffic statistics, including unique visitors, page views, and referring websites?",
    options: [
      "Dependency graph",
      "Network graph",
      "Traffic",
      "Code frequency"
    ],
    correctAnswer: [2],
    explanation: "The Traffic tab under repository Insights displays visitor numbers, page views over the last 14 days, referring sites, and popular content.",
    source: "GitHub Docs"
  },
  {
    id: 25,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "Which type of web content is supported by GitHub Pages?",
    options: [
      "Static HTML, CSS, client-side JavaScript, and Jekyll sites without server-side runtime execution",
      "Dynamic server-side PHP and Python web applications with managed SQL databases",
      "Dockerized Node.js microservices listening on custom TCP ports",
      "Compiled enterprise Java servlets requiring persistent backend sessions"
    ],
    correctAnswer: [0],
    explanation: "GitHub Pages is a static site hosting service. It natively supports Jekyll and static HTML/CSS/JS assets, but does not execute server-side code like Node.js, PHP, or Python.",
    source: "Microsoft Learn Practice Assessment"
  },
  {
    id: 26,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "From which of the following sources can GitHub Pages be configured to deploy your website?",
    options: [
      "Only from an external FTP server",
      "From a branch (such as `main` or `gh-pages` root or `/docs` folder) or via custom GitHub Actions workflows",
      "Directly from a zipped email attachment sent to GitHub Support",
      "From the GitHub Discussions tab"
    ],
    correctAnswer: [1],
    explanation: "GitHub Pages can be published by selecting a branch and folder (`/` or `/docs`), or by deploying via a custom GitHub Actions workflow.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 27,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "What is a GitHub Release based on?",
    options: [
      "A Git tag that marks a specific point in the repository's commit history, accompanied by release notes and optional binary assets",
      "A temporary branch that automatically gets deleted when closed",
      "An uncommitted stash stored locally on the administrator's computer",
      "A GitHub Project milestone with 100% completion"
    ],
    correctAnswer: [0],
    explanation: "Releases are GitHub packaging constructs tied to a specific Git tag. They let maintainers publish changelogs and compiled binary release assets (e.g. .exe, .tar.gz) for users to download.",
    source: "Microsoft Learn"
  },
  {
    id: 28,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "What legal status applies to source code in a public GitHub repository that does NOT include a `LICENSE` file?",
    options: [
      "Default copyright laws apply; the creator retains all rights, and others cannot legally copy, distribute, or modify the code.",
      "The code automatically enters the public domain and can be freely used commercially by anyone.",
      "GitHub automatically applies the MIT License after 30 days so open-source forks can proceed.",
      "Any user who forks the repository gains equal copyright ownership of the original code."
    ],
    correctAnswer: [0],
    explanation: "Without an open-source license, default copyright laws apply. The creator retains all rights to their source code, meaning nobody else may reproduce, distribute, or create derivative works from the code.",
    source: "GitHub Docs (Licensing) & Microsoft Learn"
  },

  // ==========================================
  // DOMAIN 3: COLLABORATION & PROJECT MANAGEMENT
  // ==========================================
  {
    id: 29,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "How can you assign an issue to a specific GitHub user?",
    options: [
      "Edit the issue's Markdown content to mention the user's username.",
      "Use the 'Assignees' section when creating or editing the issue.",
      "Assigning issues to users is only possible for repository owners.",
      "Send a direct message to the user containing the issue details."
    ],
    correctAnswer: [1],
    explanation: "You can assign an issue to up to 10 users using the 'Assignees' sidebar dropdown in the issue view. The assigned user is notified and designated as responsible for the work.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 30,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "How can you search for specific issues within a GitHub repository?",
    options: [
      "Use the repository's README.md file to search for issues.",
      "Search for issue titles using the global GitHub search bar or the repository's Issues search filter bar.",
      "Manually browse through each issue in the repository one by one.",
      "Open each milestone to find related issues."
    ],
    correctAnswer: [1],
    explanation: "GitHub provides search bars with qualifiers (e.g., `is:issue is:open label:bug author:octocat`) to quickly query and filter issues across the repo or globally.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 31,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "When should a team use GitHub Discussions instead of GitHub Issues?",
    options: [
      "When they want to file a specific, actionable bug report or feature request with tasks to be done.",
      "When they want an open-ended conversational space for brainstorming, Q&A, ideas, and community conversations that are not yet actionable work items.",
      "When they need to review pull requests and suggest code edits.",
      "Discussions have been completely replaced by GitHub Wiki and should not be used."
    ],
    correctAnswer: [1],
    explanation: "Issues are for actionable, trackable work (bugs, tasks, user stories). Discussions are for collaborative conversation, polling, brainstorming, and community Q&A.",
    source: "Microsoft Learn & GitHub Docs"
  },
  {
    id: 32,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "Which keyword used in a Pull Request description will automatically close issue #42 when the pull request is merged into the default branch?",
    options: [
      "Closes #42",
      "LinkTo #42",
      "Mention #42",
      "Review #42"
    ],
    correctAnswer: [0],
    explanation: "GitHub recognizes linking keywords such as `close`, `closes`, `closed`, `fix`, `fixes`, `fixed`, `resolve`, `resolves`, and `resolved`. When the PR is merged into default branch, the referenced issue closes automatically.",
    source: "Microsoft Learn & DataCamp"
  },
  {
    id: 33,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "Which three layout views are built into modern GitHub Projects for visualizing issues and pull requests?",
    options: [
      "Table, Board, and Roadmap",
      "Calendar, Mind Map, and Burndown",
      "Kanban, Wiki, and Dependency Graph",
      "Spreadsheet, Network Graph, and Pulse"
    ],
    correctAnswer: [0],
    explanation: "GitHub Projects allows users to switch between Table (spreadsheet), Board (Kanban), and Roadmap (timeline) views to organize issues and PRs.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 34,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "What is the purpose of GitHub Milestones?",
    options: [
      "To track groups of issues and pull requests targeted for a specific release, sprint, or deadline with a progress bar indicator.",
      "To award achievement badges to top code contributors.",
      "To enforce billing quotas across organizations.",
      "To backup the repository to an external cloud provider."
    ],
    correctAnswer: [0],
    explanation: "Milestones group issues and pull requests together toward a target date, displaying completion percentage based on closed versus open items.",
    source: "Microsoft Learn GH-900"
  },
  {
    id: 35,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "In an organization, what happens to repository permissions when a nested child team is added under a parent team?",
    options: [
      "Child teams automatically inherit the access permissions granted to their parent team.",
      "Child team members lose all repository access until granted by an enterprise admin.",
      "Parent teams lose permissions whenever child teams are modified.",
      "Inheritance is not supported; all teams must be completely isolated."
    ],
    correctAnswer: [0],
    explanation: "In GitHub Organizations, nested teams inherit permissions from parent teams. If a parent team has 'Write' access to a repository, child teams also inherit 'Write' access.",
    source: "Official Microsoft Practice Assessment & Docs"
  },
  {
    id: 36,
    domain: DOMAINS.DOMAIN_3,
    type: "multiple",
    question: "Which of the following actions can a reviewer perform during a Pull Request code review on GitHub? (Select THREE)",
    options: [
      "Comment on specific lines of code and suggest multi-line replacements",
      "Approve the pull request",
      "Request changes, blocking merge if required reviews are configured",
      "Permanently delete the repository without administrator permission"
    ],
    correctAnswer: [0, 1, 2],
    explanation: "Reviewers can submit comments, approve the changes, or request changes. They cannot delete the repository during a review.",
    source: "Microsoft Learn & DataCamp"
  },
  {
    id: 37,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "What happens when you mention `@username` or `@org/team-name` in a GitHub issue, pull request, or comment?",
    options: [
      "GitHub sends a notification to the mentioned user or team members and subscribes them to future updates on that thread.",
      "GitHub automatically grants the mentioned user Write access to the repository.",
      "GitHub assigns the issue to the mentioned user and moves it to the top of the Milestone.",
      "Nothing happens unless the mentioned user has already starred the repository."
    ],
    correctAnswer: [0],
    explanation: "@mentions alert the referenced users or team members and automatically subscribe them to updates on that thread unless they manually unsubscribe.",
    source: "GitHub Docs"
  },
  {
    id: 38,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "What is an Issue Template used for in GitHub?",
    options: [
      "To standardize the information contributors provide when creating bug reports or feature requests, ensuring required details are gathered.",
      "To automatically answer user questions using generative AI.",
      "To prevent non-members from reading existing issues.",
      "To compile the source code whenever an issue is saved."
    ],
    correctAnswer: [0],
    explanation: "Issue templates (configured in `.github/ISSUE_TEMPLATE/`) provide predefined forms and markdown prompts so contributors include reproduction steps, environment details, and logs.",
    source: "Microsoft Learn"
  },

  // ==========================================
  // DOMAIN 4: SECURITY, PRIVACY & COMPLIANCE
  // ==========================================
  {
    id: 39,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "Which GitHub security feature detects and alerts maintainers when a repository depends on an open-source package with a known vulnerability registered in the GitHub Advisory Database?",
    options: [
      "Dependabot alerts",
      "Secret scanning",
      "CodeQL code scanning",
      "GitHub Copilot security scan"
    ],
    correctAnswer: [0],
    explanation: "Dependabot alerts notify repository owners about vulnerable dependencies and can even automatically open pull requests (Dependabot security updates) to patch them.",
    source: "Microsoft Learn & Official Practice Assessment"
  },
  {
    id: 40,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "What does GitHub Secret Scanning do?",
    options: [
      "It scans repositories for accidentally committed credentials, API tokens, and private keys, notifying the repository admin and the issuing partner provider.",
      "It hides the names of repository collaborators from search engines.",
      "It automatically decrypts encrypted files inside pull requests.",
      "It locks user accounts that have weak passwords."
    ],
    correctAnswer: [0],
    explanation: "Secret scanning searches code, commits, and issue descriptions for known token formats (e.g. AWS keys, GitHub tokens, Slack tokens) to prevent security breaches.",
    source: "GitHub Docs (Security)"
  },
  {
    id: 41,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "How does GitHub Secret Scanning push protection prevent credential leaks?",
    options: [
      "It checks commits during `git push` and actively blocks the push if a high-confidence secret is detected, unless explicitly bypassed with a reason.",
      "It deletes the local `.git` directory on the developer's machine whenever an API key is typed into a file.",
      "It waits until after the pull request is merged to `main` and then sends a weekly digest email.",
      "It automatically encrypts all `.env` files into GitHub Actions Secrets during commit."
    ],
    correctAnswer: [0],
    explanation: "When push protection is enabled, GitHub inspects commits on `git push` and proactively blocks the push if a recognized secret is found, stopping leaks before they enter the remote repository.",
    source: "Microsoft Learn"
  },
  {
    id: 42,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "What is CodeQL primarily used for in GitHub Advanced Security?",
    options: [
      "Semantic static code analysis (SAST) to discover security vulnerabilities and coding flaws by querying source code as if it were a database.",
      "Validating credit card numbers during checkout on GitHub Marketplace.",
      "Testing whether pull request titles follow conventional commit standards.",
      "Compressing git repositories to save storage space."
    ],
    correctAnswer: [0],
    explanation: "CodeQL is GitHub's semantic code analysis engine. It treats code as data, enabling queries that trace untrusted user input to vulnerable execution sinks (SQL injection, XSS, etc.).",
    source: "GitHub Docs (Code Scanning)"
  },
  {
    id: 43,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "Which branch protection rule prevents direct commits to `main` and mandates peer verification before code can be merged?",
    options: [
      "Require pull request reviews before merging",
      "Lock branch",
      "Allow force pushes",
      "Include administrators"
    ],
    correctAnswer: [0],
    explanation: "Enabling 'Require a pull request before merging' (with a specified number of approving reviews) ensures no one pushes directly to the branch and all changes are reviewed.",
    source: "Microsoft Learn & Official Practice Assessment"
  },
  {
    id: 44,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "Why are Fine-grained Personal Access Tokens (PATs) recommended over Classic PATs for security?",
    options: [
      "They can be scoped to specific repositories with granular least-privilege permissions and mandatory expiration dates.",
      "They never expire and automatically grant organization-wide admin privileges across all repositories.",
      "They bypass two-factor authentication (2FA) and SAML SSO requirements for enterprise accounts.",
      "They are stored in plaintext inside `.gitignore` so teams can share a single token."
    ],
    correctAnswer: [0],
    explanation: "Fine-grained PATs follow the principle of least privilege: you can limit them to selected repositories and specific scopes (e.g., read-only issues) with mandatory expiration dates, unlike classic tokens which grant wide account-level access.",
    source: "Microsoft Learn (Authentication)"
  },
  {
    id: 45,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "What is the primary benefit of enabling Two-Factor Authentication (2FA) on GitHub accounts?",
    options: [
      "It adds a second verification factor (like a TOTP app or hardware security key) in addition to a password, making account takeover significantly harder.",
      "It speeds up git push commands by caching passwords.",
      "It grants unlimited free GitHub Actions runner minutes.",
      "It automatically signs all Git commits without needing GPG keys."
    ],
    correctAnswer: [0],
    explanation: "2FA requires both something you know (password) and something you have (authenticator app code or security key), protecting your account even if credentials are leaked.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 46,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "In an Enterprise setting, what feature allows centralized management of user identities, provisioning, and automatic deprovisioning via an external Identity Provider (such as Microsoft Entra ID or Okta)?",
    options: [
      "Enterprise Managed Users (EMU) and SCIM provisioning",
      "GitHub Student Developer Pack",
      "Git LFS (Large File Storage)",
      "Repository star federation"
    ],
    correctAnswer: [0],
    explanation: "GitHub Enterprise Managed Users (EMU) allows enterprises to manage user accounts through their Identity Provider (IdP) via SAML SSO and SCIM, ensuring automated onboarding and offboarding.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 47,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "What does commit signature verification (using GPG, SSH, or S/MIME keys) prove on GitHub?",
    options: [
      "That the commit genuinely came from the registered author and was not spoofed, displaying a 'Verified' badge.",
      "That all automated unit tests and CodeQL scans passed before the commit was pushed.",
      "That the commit has already been approved by all users listed in `CODEOWNERS`.",
      "That the repository's `LICENSE` file has been legally validated by GitHub."
    ],
    correctAnswer: [0],
    explanation: "Signed commits use GPG, SSH, or S/MIME keys and show a green 'Verified' badge on GitHub, confirming the authenticity and integrity of the author's identity.",
    source: "Microsoft Learn & GitHub Docs"
  },
  {
    id: 48,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "Which of the following repository permission levels on GitHub allows a user to read and clone the repository, but CANNOT push commits or open pull request reviews?",
    options: [
      "Read",
      "Triage",
      "Write",
      "Maintain"
    ],
    correctAnswer: [0],
    explanation: "`Read` permission grants read-only access (cloning, viewing issues/discussions). `Triage` allows managing issues/PRs without write access to code. `Write` grants push permissions.",
    source: "GitHub Docs (Permissions)"
  },
  {
    id: 49,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "What is the difference between Dependabot Alerts, Dependabot Security Updates, and Dependabot Version Updates?",
    options: [
      "Alerts notify you of vulnerabilities; Security Updates automatically open PRs to fix known vulnerabilities; Version Updates automatically keep dependencies updated to their latest releases.",
      "Alerts are for public repositories only, while Security Updates are exclusive to GitHub Enterprise Server.",
      "Version Updates scan for secret API tokens, whereas Security Updates manage branch protection.",
      "There is no difference; they are three names for the same feature."
    ],
    correctAnswer: [0],
    explanation: "Alerts detect CVEs; Security Updates open automated PRs for vulnerable dependencies; Version updates periodically bump packages according to `dependabot.yml`.",
    source: "Microsoft Learn GH-900"
  },

  // ==========================================
  // DOMAIN 5: GITHUB ACTIONS & AUTOMATION
  // ==========================================
  {
    id: 50,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "Where must GitHub Actions workflow YAML files be stored in a repository?",
    options: [
      "`.github/workflows/`",
      "`.github/actions/`",
      "`workflows/`",
      "`.actions/`"
    ],
    correctAnswer: [0],
    explanation: "GitHub Actions workflow files must be placed in the `.github/workflows/` directory in the repository and have `.yml` or `.yaml` extensions.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 51,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "Which of the following is NOT a valid GitHub Actions workflow trigger event (`on:`)?",
    options: [
      "A push to a specified branch",
      "Opening or updating a pull request",
      "A user visits a specified webpage or README on GitHub",
      "A scheduled cron trigger (`schedule:`)"
    ],
    correctAnswer: [2],
    explanation: "GitHub Actions triggers on Git events (push, pull_request), issue/PR lifecycle events, release events, schedules (`schedule`), repository dispatches, or manual triggers (`workflow_dispatch`). A user simply viewing a webpage does NOT trigger a workflow.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 52,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "In GitHub Actions terminology, what is a 'runner'?",
    options: [
      "A software developer who creates workflows",
      "A server or virtual machine with the GitHub Actions runner application installed that executes the jobs in a workflow",
      "A command line tool used to write commit messages quickly",
      "A special branch used for continuous deployment"
    ],
    correctAnswer: [1],
    explanation: "A runner is a virtual machine or container (either GitHub-hosted like `ubuntu-latest` or self-hosted) that executes the steps of a job when triggered.",
    source: "Microsoft Learn"
  },
  {
    id: 53,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "How do jobs in a GitHub Actions workflow execute by default if no `needs:` dependency is specified?",
    options: [
      "Sequentially in alphabetical order",
      "In parallel (concurrently), assuming sufficient runner capacity is available",
      "Only the first job executes; remaining jobs require manual approval",
      "In reverse order of declaration in the YAML file"
    ],
    correctAnswer: [1],
    explanation: "By default, all jobs in a workflow run in parallel. If you want job B to run only after job A completes successfully, you must specify `needs: jobA`.",
    source: "GitHub Docs (Actions)"
  },
  {
    id: 54,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "Where can you securely store sensitive credentials (such as cloud deployment tokens or database passwords) for use within GitHub Actions workflows?",
    options: [
      "Hardcoded in the `.github/workflows/deploy.yml` file",
      "In GitHub encrypted Secrets (at repository, environment, or organization level)",
      "In the repository's public README.md file",
      "As comments inside the source code"
    ],
    correctAnswer: [1],
    explanation: "GitHub Secrets are encrypted environment variables stored securely in repository, environment, or org settings, accessible in workflows via `${{ secrets.MY_SECRET }}`.",
    source: "Microsoft Learn & DataCamp"
  },
  {
    id: 55,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "Why does GitHub strongly advise AGAINST using self-hosted runners on public repositories?",
    options: [
      "External contributors can open pull requests from forks containing malicious code that executes directly on your private runner infrastructure.",
      "Self-hosted runners cannot execute Linux shell commands or Docker containers on public repositories.",
      "GitHub charges double per-minute compute fees for self-hosted runners attached to public repositories.",
      "Self-hosted runners automatically expose all repository secrets in public pull request comments."
    ],
    correctAnswer: [0],
    explanation: "Using self-hosted runners on public repositories poses a serious security risk because forks can submit malicious PRs that execute arbitrary code on your internal infrastructure.",
    source: "GitHub Docs (Self-hosted runner security)"
  },
  {
    id: 56,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "What syntax is used in GitHub Actions to manually trigger a workflow from the GitHub web UI or CLI?",
    options: [
      "on: [web_click]",
      "on: workflow_dispatch",
      "on: user_event",
      "on: manual_run"
    ],
    correctAnswer: [1],
    explanation: "`workflow_dispatch` enables a 'Run workflow' button in the GitHub Actions tab, allowing manual execution with optional custom input parameters.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 57,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "What are GitHub Actions Artifacts?",
    options: [
      "Historical records of deleted repositories",
      "Files produced during a workflow run (such as compiled binaries, test reports, or logs) that are persisted and can be downloaded after the run finishes",
      "Old commits that have been tagged as deprecated",
      "Third-party integrations listed on GitHub Marketplace"
    ],
    correctAnswer: [1],
    explanation: "Workflow artifacts allow you to persist data after a job has completed (using `actions/upload-artifact` and `actions/download-artifact`) for sharing between jobs or downloading.",
    source: "Microsoft Learn"
  },
  {
    id: 58,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "How do developers commonly reuse pre-built actions (such as `actions/checkout` or `actions/setup-node`) from GitHub Marketplace in a workflow?",
    options: [
      "By referencing the action inside a job step with the `uses:` keyword",
      "By copying the action's source code into `.github/CODEOWNERS`",
      "By installing the action globally using `git clone --marketplace`",
      "By adding the action name to the repository's `FUNDING.yml` file"
    ],
    correctAnswer: [0],
    explanation: "GitHub Marketplace hosts verified and community actions that you can reference directly in your workflow steps using the `uses:` keyword (for example, `uses: actions/checkout@v4`).",
    source: "Microsoft Learn"
  },

  // ==========================================
  // DOMAIN 6: MODERN GITHUB FEATURES (COPILOT, CODESPACES, CLI)
  // ==========================================
  {
    id: 59,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "What is GitHub Copilot?",
    options: [
      "An AI-powered pair programmer that provides real-time code completions, explanations, and conversational assistance within compatible IDEs and on GitHub.com",
      "A static code analysis engine that scans repositories for security vulnerabilities using semantic queries",
      "An automated project management workflow that assigns issues and pull requests to team members",
      "A cloud-hosted container runtime used to build and preview branches in the browser"
    ],
    correctAnswer: [0],
    explanation: "GitHub Copilot is an AI coding assistant powered by advanced language models that assists developers by auto-completing code, generating unit tests, chatting, and explaining complex logic.",
    source: "Microsoft Learn GH-900"
  },
  {
    id: 60,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "What is the primary configuration file used to define the development environment, installed extensions, and container settings for GitHub Codespaces?",
    options: [
      "`.devcontainer/devcontainer.json`",
      "`.github/codespace.yml`",
      "`Dockerfile.env`",
      "`environment.config`"
    ],
    correctAnswer: [0],
    explanation: "GitHub Codespaces uses the Development Containers specification, configured via `.devcontainer/devcontainer.json` (or `.devcontainer.json`), to customize tools, runtimes, and VS Code extensions.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 61,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "Which description accurately characterizes GitHub Codespaces?",
    options: [
      "A cloud-hosted development environment running in a Docker container that you can connect to via a web browser or local VS Code",
      "A local-only GUI application used to resolve Git merge conflicts without internet access",
      "A lightweight static website hosting service built into every repository's Settings tab",
      "A command-line utility (`gh`) used exclusively to manage pull requests from a local terminal"
    ],
    correctAnswer: [0],
    explanation: "Codespaces provides complete cloud-powered developer workspaces running inside Docker containers, accessible through a web browser or desktop IDEs like VS Code.",
    source: "Microsoft Learn"
  },
  {
    id: 62,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "What is the command-line syntax for the official GitHub CLI tool?",
    options: [
      "github <command>",
      "gh <command>",
      "git hub <command>",
      "cli-github <command>"
    ],
    correctAnswer: [1],
    explanation: "The official GitHub command-line interface tool uses the executable prefix `gh` (e.g. `gh pr create`, `gh issue list`, `gh repo clone`).",
    source: "GitHub Docs (GitHub CLI)"
  },
  {
    id: 63,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "Which of the following commands in the GitHub CLI creates a new Pull Request right from your terminal?",
    options: [
      "gh pr create",
      "git make-pr",
      "gh request pull",
      "gh merge new"
    ],
    correctAnswer: [0],
    explanation: "`gh pr create` opens interactive prompts to define title, body, and reviewers, or you can supply flags like `--title` and `--body`.",
    source: "GitHub CLI Docs"
  },
  {
    id: 64,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "Which GitHub Copilot Chat slash commands help developers automatically generate unit tests and clarify unfamiliar blocks of code?",
    options: [
      "`/tests` and `/explain`",
      "`/compile` and `/deploy`",
      "`/branch` and `/merge`",
      "`/audit` and `/secret`"
    ],
    correctAnswer: [0],
    explanation: "Copilot Chat supports slash commands such as `/tests` to generate unit tests, `/explain` to clarify code structure and logic, and `/fix` to propose bug fixes.",
    source: "Microsoft Learn GH-900"
  },
  {
    id: 65,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "What happens to the cloud compute charges when a GitHub Codespace remains idle past its configured timeout period?",
    options: [
      "It automatically stops the codespace container to conserve compute resources and stop compute billing.",
      "It deletes the entire repository from GitHub.",
      "It converts the user account to a paid Enterprise plan.",
      "The codespace continues running indefinitely at maximum charges."
    ],
    correctAnswer: [0],
    explanation: "To prevent unnecessary compute consumption, Codespaces automatically stops idle instances according to the timeout configuration (default is 30 minutes).",
    source: "Microsoft Learn (Codespaces)"
  },

  // ==========================================
  // ADDITIONAL HIGH-YIELD & OFFICIAL STYLE QUESTIONS
  // ==========================================
  {
    id: 66,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "Which Git command is used to record changes currently staged in the index into the local repository's permanent history?",
    options: [
      "git commit -m \"message\"",
      "git save",
      "git stage --save",
      "git upload"
    ],
    correctAnswer: [0],
    explanation: "`git commit -m <message>` creates a new commit containing the staged snapshot, along with author metadata and a descriptive message.",
    source: "DataCamp"
  },
  {
    id: 67,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What is the function of `HEAD` in Git?",
    options: [
      "A pointer referring to the currently checked out commit or branch tip in the working directory",
      "The very first commit ever made in the repository",
      "The remote URL pointing to GitHub.com",
      "The lead developer who created the repository"
    ],
    correctAnswer: [0],
    explanation: "`HEAD` is a symbolic reference in `.git/HEAD` pointing to the currently active branch or commit in your working directory.",
    source: "DataCamp & Microsoft Learn"
  },
  {
    id: 68,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "How can maintainers edit a GitHub repository's Wiki pages locally using standard Git commands?",
    options: [
      "By cloning the Wiki's own backing Git repository (ending in `.wiki.git`), editing the Markdown files locally, and pushing commits back",
      "By editing files inside the main repository's `.github/wiki/` folder and opening a pull request",
      "By exporting the Wiki as a PDF and uploading it to GitHub Releases",
      "GitHub Wikis do not use Git and can only be edited through the GitHub web interface"
    ],
    correctAnswer: [0],
    explanation: "Every GitHub repository Wiki is itself an independent Git repository ending with `.wiki.git`, which maintainers can clone locally to edit Markdown files and push changes.",
    source: "GitHub Docs (Wikis)"
  },
  {
    id: 69,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "Where can you customize the social preview image (Open Graph image) that appears when your repository link is shared on social networks or messaging apps?",
    options: [
      "In Repository Settings under the 'General' tab",
      "By adding an image named `favicon.ico` in the root",
      "In the billing tab of your personal settings",
      "Social preview images are exclusively controlled by GitHub's algorithm and cannot be customized"
    ],
    correctAnswer: [0],
    explanation: "Under Repository Settings > General, repository administrators can upload a custom Social Preview image (recommended 1280x640px).",
    source: "GitHub Docs"
  },
  {
    id: 70,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "What is the primary role of a Pull Request in GitHub Flow?",
    options: [
      "To notify maintainers that a branch is ready for code review, feedback, automated testing, and eventual merging into the target branch",
      "To automatically deploy code directly to production without requiring reviews or status checks",
      "To synchronize local tags and remote tracking branches without creating commits",
      "To transfer repository ownership from a personal account to an organization"
    ],
    correctAnswer: [0],
    explanation: "A Pull Request lets you propose changes, request peer reviews, run automated CI checks, discuss implementation details, and cleanly merge code once approved.",
    source: "Microsoft Learn"
  },
  {
    id: 71,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "What is the primary purpose of opening a Draft Pull Request on GitHub?",
    options: [
      "To get early feedback and run CI checks while signaling that the work is still in progress and preventing accidental merging until marked 'Ready for review'",
      "To hide the pull request privately so only repository administrators can view the code diff",
      "To automatically bypass all branch protection rules and required code owner reviews",
      "To save uncommitted local changes to GitHub without creating a Git branch"
    ],
    correctAnswer: [0],
    explanation: "Draft Pull Requests cannot be merged until marked as 'Ready for review', making them ideal for early feedback, CI visibility, and work-in-progress collaboration without premature merging.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 72,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "What is a merge conflict, and when does it occur?",
    options: [
      "It occurs when two branches have modified the exact same lines of a file differently, and Git cannot automatically determine which version to keep.",
      "It occurs when a developer's GitHub password expires while committing.",
      "It occurs when a repository exceeds its file storage limit.",
      "It occurs when GitHub Actions fails due to a network timeout."
    ],
    correctAnswer: [0],
    explanation: "A merge conflict happens when competing changes are made to the same lines of a file or when one branch deleted a file that another modified. Humans must resolve the discrepancy.",
    source: "DataCamp & Microsoft Learn"
  },
  {
    id: 73,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "Which file format is used by GitHub to export and display Software Bill of Materials (SBOM) information for supply chain compliance?",
    options: [
      "SPDX (Software Package Data Exchange) JSON standard",
      "Plain Microsoft Word (.docx)",
      "Adobe PDF file",
      "MP4 video summary"
    ],
    correctAnswer: [0],
    explanation: "GitHub allows exporting a repository's dependency graph as an industry-standard SPDX JSON SBOM file.",
    source: "GitHub Docs (Supply Chain)"
  },
  {
    id: 74,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "What does Private Vulnerability Reporting enable on a public GitHub repository?",
    options: [
      "It allows security researchers to confidentially report vulnerabilities directly to maintainers on GitHub so a fix can be prepared before public disclosure.",
      "It hides all open public issues and pull requests from non-maintainers.",
      "It automatically patches vulnerable npm and Python dependencies without creating pull requests.",
      "It restricts cloning of the repository to users who have enabled SAML SSO."
    ],
    correctAnswer: [0],
    explanation: "Private Vulnerability Reporting provides a secure, private channel for security researchers and repository maintainers to discuss, triage, and collaborate on security fixes before public release.",
    source: "Microsoft Learn GH-900"
  },
  {
    id: 75,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "Which of the following authentication protocols is recommended for securely pushing Git commits from your local machine to GitHub without repeatedly entering credentials?",
    options: [
      "SSH Key (Ed25519 or RSA) or Personal Access Token over HTTPS with Git Credential Manager",
      "Unencrypted plaintext HTTP with standard account password",
      "Sending your password via email to support@github.com",
      "Telnet port 23"
    ],
    correctAnswer: [0],
    explanation: "GitHub deprecated password authentication for Git operations. Users must use SSH keys or Personal Access Tokens (often managed automatically via Git Credential Manager over HTTPS).",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 76,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "In a GitHub Actions workflow, what is the role of the `actions/checkout@v4` action?",
    options: [
      "It clones the repository's code onto the runner workspace so subsequent steps can build and test it.",
      "It finalizes billing charges for the user's shopping cart on GitHub Marketplace.",
      "It checks if any pull requests are waiting for code review.",
      "It deletes the runner after the job completes."
    ],
    correctAnswer: [0],
    explanation: "`actions/checkout` checks out your repository under `$GITHUB_WORKSPACE`, so your workflow can access and execute your codebase.",
    source: "DataCamp & Microsoft Learn"
  },
  {
    id: 77,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "What is the function of the `strategy: matrix:` syntax in a GitHub Actions workflow?",
    options: [
      "It allows you to run a job multiple times simultaneously across different combinations of parameters (e.g., multiple OS versions and Node.js or Python runtimes).",
      "It renders 3D animations in the workflow visualization tab.",
      "It automatically encrypts secrets inside matrix data structures.",
      "It restricts workflow runs exclusively to weekend schedules."
    ],
    correctAnswer: [0],
    explanation: "Matrix builds let you test your project against multiple configurations (such as Node 18, 20, 22 on both Ubuntu and Windows) from a single job definition.",
    source: "Microsoft Learn GH-900"
  },
  {
    id: 78,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "How can repository maintainers ensure that all developers opening a Codespace get consistent VS Code settings and pre-installed extensions?",
    options: [
      "By configuring the `customizations.vscode.extensions` array in `.devcontainer/devcontainer.json`",
      "By manually emailing every developer a list of extensions to install",
      "By storing compiled DLLs in the root folder",
      "Codespaces does not support pre-installed extensions"
    ],
    correctAnswer: [0],
    explanation: "Inside `.devcontainer/devcontainer.json`, the `customizations.vscode.extensions` setting specifies extension IDs that are automatically installed when the container is built.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 79,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What does the `git log` command display?",
    options: [
      "A chronological history of commits in the repository with commit hashes, author details, dates, and commit messages",
      "A real-time stream of server CPU and memory usage",
      "A list of all users who recently visited your GitHub profile",
      "The contents of the `.gitignore` file"
    ],
    correctAnswer: [0],
    explanation: "`git log` lists the commit history for the current branch.",
    source: "DataCamp"
  },
  {
    id: 80,
    domain: DOMAINS.DOMAIN_7,
    type: "single",
    question: "What is the purpose of pinning a repository or gist on your GitHub profile?",
    options: [
      "To showcase up to 6 of your most important or proudest projects prominently at the top of your public profile",
      "To prevent that repository from ever receiving new commits",
      "To transfer ownership of the repository to GitHub",
      "To hide the repository from public view"
    ],
    correctAnswer: [0],
    explanation: "You can pin up to 6 public repositories or gists to highlight your work to profile visitors and recruiters.",
    source: "GitHub Docs"
  },
  {
    id: 81,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "How do GitHub 'Issue Forms' improve upon free-form Markdown issue templates?",
    options: [
      "They use YAML files in `.github/ISSUE_TEMPLATE/` to render structured web form inputs (dropdowns, checkboxes, required text fields) with validation.",
      "They automatically close any issue that is not assigned to a Milestone within 24 hours.",
      "They allow anonymous users without a GitHub account to submit bug reports.",
      "They convert every submitted issue directly into a pull request on the `main` branch."
    ],
    correctAnswer: [0],
    explanation: "Issue Forms (configured via YAML files in `.github/ISSUE_TEMPLATE/`) provide structured form fields with built-in validation so contributors submit consistent, actionable bug reports.",
    source: "Microsoft Learn"
  },
  {
    id: 82,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "What happens when you enable 'Require signed commits' in branch protection rules?",
    options: [
      "Any commit pushed to the protected branch must have a verified cryptographic signature (GPG/SSH/S/MIME), or the push will be blocked.",
      "The author must physically sign a paper document and upload a scan.",
      "All commits are automatically marked as private.",
      "Only enterprise administrators can commit."
    ],
    correctAnswer: [0],
    explanation: "Requiring signed commits ensures that all commits merged or pushed to the branch are cryptographically signed and verified.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 83,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "What is the role of the `GITHUB_TOKEN` secret in a GitHub Actions workflow?",
    options: [
      "It is automatically provisioned by GitHub for each workflow run to provide temporary, scoped authentication to the GitHub API.",
      "It is a permanent personal access token that repository admins must manually generate and paste into every YAML file.",
      "It is an SSH key used exclusively to connect to self-hosted Windows runners.",
      "It is a billing token required to enable GitHub Pages on public repositories."
    ],
    correctAnswer: [0],
    explanation: "GitHub automatically creates a temporary `GITHUB_TOKEN` for each workflow run to authenticate against the GitHub API, and its scopes can be restricted using the `permissions:` key.",
    source: "Microsoft Learn"
  },
  {
    id: 84,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "Which GitHub Copilot subscription tier is designed specifically for enterprise organizations that require policy controls, IP indemnification, and SAML SSO integration?",
    options: [
      "GitHub Copilot Enterprise (and Business)",
      "GitHub Copilot Individual Free Trial",
      "GitHub Copilot Hobbyist",
      "GitHub Copilot Personal"
    ],
    correctAnswer: [0],
    explanation: "GitHub Copilot Business and GitHub Copilot Enterprise are tailored for organizations, providing centralized license management, policy enforcement, and IP indemnification.",
    source: "GitHub Docs"
  },
  {
    id: 85,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What is the purpose of the `git diff` command?",
    options: [
      "To compare and display changes between commits, commit and working tree, or between the working tree and the staging area",
      "To delete conflicting files automatically",
      "To send code to a difference-checking AI bot",
      "To install missing Git dependencies"
    ],
    correctAnswer: [0],
    explanation: "`git diff` shows the line-by-line differences between files across various states (unstaged changes, staged changes via `--staged`, or between branches).",
    source: "DataCamp"
  },
  {
    id: 86,
    domain: DOMAINS.DOMAIN_7,
    type: "single",
    question: "How do you create a custom Profile README that displays at the top of your public GitHub profile page?",
    options: [
      "Create a public repository named exactly the same as your GitHub username (e.g., `octocat/octocat`) with a root `README.md` file.",
      "Upload a file named `PROFILE.md` inside any starred repository.",
      "Enable GitHub Pages on a private repository named `bio`.",
      "Edit the `CODEOWNERS` file in your organization's `.github` repository."
    ],
    correctAnswer: [0],
    explanation: "A public repository matching your exact GitHub username (e.g., `octocat/octocat`) containing a root `README.md` automatically renders as your GitHub profile README.",
    source: "Microsoft Learn & GitHub Docs"
  },
  {
    id: 87,
    domain: DOMAINS.DOMAIN_7,
    type: "single",
    question: "What is the primary difference between a repository Star and a repository Watch on GitHub?",
    options: [
      "Starring bookmarks or shows appreciation for a repository; Watching configures notifications for repository activity (e.g. releases, issues, PRs).",
      "Starring gives you write permissions, while Watching gives you read permissions.",
      "Watching costs money, while Starring is free.",
      "Starring is private to you, while Watching is broadcast to your employers."
    ],
    correctAnswer: [0],
    explanation: "Stars are bookmarks and signals of interest. Watching controls how many notifications you receive in your inbox for new activity in that repository.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 88,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "What is a security advisory in GitHub?",
    options: [
      "A structured vulnerability notification created by maintainers under repository Security to privately collaborate on a fix and request a CVE identifier",
      "A pop-up window warning you when you type a password incorrectly",
      "A legal subpoena delivered by GitHub Compliance",
      "An automated bot that deletes unmaintained repositories"
    ],
    correctAnswer: [0],
    explanation: "Repository security advisories allow maintainers to privately discuss and fix security vulnerabilities, collaborate in a temporary private fork, and publish a CVE to the GitHub Advisory Database.",
    source: "GitHub Docs (Security Advisories)"
  },
  {
    id: 89,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "Which keyword in a GitHub Actions job specifies the operating system environment for a GitHub-hosted runner?",
    options: [
      "`runs-on:` (e.g. `runs-on: ubuntu-latest`)",
      "`operating-system:`",
      "`env-os:`",
      "`machine-type:`"
    ],
    correctAnswer: [0],
    explanation: "`runs-on:` defines the runner image, such as `ubuntu-latest`, `windows-latest`, or `macos-latest`.",
    source: "DataCamp & Microsoft Learn"
  },
  {
    id: 90,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "What is the main benefit of configuring Codespace Prebuilds for a large repository?",
    options: [
      "Dependencies, extensions, and build caches are assembled ahead of time so developers can launch ready-to-code Codespaces in seconds instead of waiting for a cold build.",
      "Prebuilds allow Codespaces to run completely offline without an internet connection.",
      "Prebuilds automatically convert a repository's private branches into a public GitHub Pages site.",
      "Prebuilds eliminate the need for a `.devcontainer/devcontainer.json` file."
    ],
    correctAnswer: [0],
    explanation: "Codespace Prebuilds automatically prepare dependencies, extensions, and build caches ahead of time, dramatically reducing startup times for complex repositories.",
    source: "Microsoft Learn GH-900"
  },
  {
    id: 91,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "Which of the following describes a remote tracking branch in Git?",
    options: [
      "A local read-only reference to the state of a branch on a remote repository (such as `origin/main`)",
      "A branch that is physically tracked by GPS on your phone",
      "A branch that can only be accessed through GitHub Enterprise",
      "A branch that deletes itself after 24 hours"
    ],
    correctAnswer: [0],
    explanation: "Remote tracking branches (like `origin/main`) reflect the state of branches on the remote repository when you last ran `git fetch` or `git pull`.",
    source: "DataCamp"
  },
  {
    id: 92,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "What is Git LFS (Large File Storage)?",
    options: [
      "A Git extension that replaces large files (audio, video, large datasets) with lightweight text pointers in Git while storing the actual file contents on a remote server",
      "A compression tool that converts images to ASCII art",
      "A cloud backup service provided exclusively to GitHub Sponsors",
      "A feature that triples the RAM of developer machines"
    ],
    correctAnswer: [0],
    explanation: "Git LFS keeps Git repositories lean and fast by substituting large binary assets with small pointer files and storing the heavy payload on a dedicated LFS server.",
    source: "GitHub Docs (Git LFS)"
  },
  {
    id: 93,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "In a repository with branch protection enabled on `main`, what happens if 'Do not allow bypassing the above settings' is NOT checked?",
    options: [
      "Repository administrators can still bypass the branch protection rules and push or merge directly.",
      "All users with Read permission can bypass the branch protection rules.",
      "No one—including administrators—can merge pull requests until the rule is deleted.",
      "Branch protection is disabled for all non-admin contributors as well."
    ],
    correctAnswer: [0],
    explanation: "By default, repository administrators can bypass classic branch protection rules unless 'Do not allow bypassing the above settings' (previously 'Include administrators') is explicitly enforced.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 94,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "Which GitHub Enterprise authentication feature allows members to log in using corporate credentials while automatically synchronizing team memberships from Okta or Entra ID groups?",
    options: [
      "SAML Single Sign-On (SSO) with Team Synchronization",
      "OAuth apps with public client secrets",
      "Plain username and password login",
      "FTP basic authentication"
    ],
    correctAnswer: [0],
    explanation: "SAML SSO coupled with Team Sync allows enterprise organizations to map identity provider directory groups directly to GitHub teams for automated access management.",
    source: "Microsoft Learn (Security)"
  },
  {
    id: 95,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "Which of the following represents a valid cron expression in GitHub Actions for running a workflow every weekday (Monday through Friday) at 09:00 UTC?",
    options: [
      "`- cron: '0 9 * * 1-5'`",
      "`- cron: '9 0 1-5 * *'`",
      "`- cron: 'every weekday at 9am'`",
      "`- cron: '0 9 mon-fri'`"
    ],
    correctAnswer: [0],
    explanation: "Cron format follows: `minute hour day-of-month month day-of-week`. `0 9 * * 1-5` specifies minute 0, hour 9, every day of month, every month, days 1 through 5 (Monday through Friday).",
    source: "GitHub Docs (Actions Scheduling)"
  },
  {
    id: 96,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "Which of the following can GitHub Copilot Chat do inside a supported editor?",
    options: [
      "Explain selected code, suggest refactorings, write docstrings, and generate unit tests based on natural language prompts",
      "Physically recompile your CPU motherboard",
      "Automatically charge client invoices without consent",
      "Directly merge unapproved pull requests into protected production branches without review"
    ],
    correctAnswer: [0],
    explanation: "Copilot Chat is a conversational assistant that can explain code, spot bugs, propose fixes, and write documentation and tests.",
    source: "Microsoft Learn"
  },
  {
    id: 97,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What is the effect of running `git reset --hard <commit>` in a local Git repository?",
    options: [
      "It moves the branch pointer to the target commit and permanently discards all uncommitted changes in both the staging area and the working directory.",
      "It moves the branch pointer to the target commit while keeping all modified files staged in the index.",
      "It creates a new inverse commit on top of the current branch without altering commit history.",
      "It stashes all uncommitted files onto the stash stack so they can be restored with `git stash pop`."
    ],
    correctAnswer: [0],
    explanation: "`git reset --hard` is a destructive operation that resets HEAD, the staging area (index), and the working directory to match the target commit, discarding uncommitted changes.",
    source: "DataCamp"
  },
  {
    id: 98,
    domain: DOMAINS.DOMAIN_7,
    type: "single",
    question: "Which file located in `.github/` allows you to customize the default funding links (such as GitHub Sponsors, Patreon, or Open Collective) displayed in the 'Sponsor this project' button on your repository?",
    options: [
      "`FUNDING.yml`",
      "`SPONSORS.md`",
      "`DONATIONS.json`",
      "`BILLING.yml`"
    ],
    correctAnswer: [0],
    explanation: "GitHub looks for `.github/FUNDING.yml` to display a 'Sponsor' button on the repository linking to supported donation platforms.",
    source: "GitHub Docs"
  },
  {
    id: 99,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "When reviewing a Pull Request, what feature allows you to suggest an exact code change that the PR author can apply directly with a single click from GitHub's web interface?",
    options: [
      "Suggested Changes (using Markdown ````suggestion ```` code blocks)",
      "Commit override button",
      "Quick fix ticket",
      "Auto-patch bot"
    ],
    correctAnswer: [0],
    explanation: "Using suggested changes in a PR review allows reviewers to propose inline diffs that authors can commit directly from the conversation tab.",
    source: "Microsoft Learn Practice Assessment"
  },
  {
    id: 100,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "Which GitHub repositories receive Secret Scanning alerts for free on GitHub.com?",
    options: [
      "All public repositories",
      "Only private repositories under GitHub Enterprise Cloud",
      "Only repositories with at least 100 stars and a `SECURITY.md` file",
      "Only repositories that have enabled self-hosted GitHub Actions runners"
    ],
    correctAnswer: [0],
    explanation: "GitHub provides Secret Scanning alerts for free on all public repositories on GitHub.com to help protect the open-source ecosystem.",
    source: "Microsoft Learn & GitHub Docs"
  },
  {
    id: 101,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "What is an Environment in GitHub Actions?",
    options: [
      "A deployment target (like `production` or `staging`) with protection rules (required reviewers, wait timers) and environment-specific secrets",
      "A virtual machine image label such as `ubuntu-latest` or `windows-latest` specified in `runs-on:`",
      "A collection of reusable custom actions published under an organization's private registry",
      "A configuration file inside `.devcontainer/` that defines installed VS Code extensions"
    ],
    correctAnswer: [0],
    explanation: "Environments allow you to configure deployment gates (such as requiring approval from designated people before deploying to `production`) and store environment-scoped secrets.",
    source: "Microsoft Learn GH-900"
  },
  {
    id: 102,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "Which GitHub CLI command lists open issues assigned to you in the current repository?",
    options: [
      "gh issue list --assignee \"@me\"",
      "git issues --mine",
      "gh get issues --user current",
      "github list-issues -me"
    ],
    correctAnswer: [0],
    explanation: "`gh issue list --assignee \"@me\"` filters issues assigned to the currently authenticated user.",
    source: "GitHub CLI Docs"
  },
  {
    id: 103,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "Which two Git commands can both be used to switch your active working branch to an existing branch named `feature/ui`?",
    options: [
      "`git switch feature/ui` and `git checkout feature/ui`",
      "`git merge feature/ui` and `git rebase feature/ui`",
      "`git branch feature/ui` and `git fetch feature/ui`",
      "`git reset feature/ui` and `git revert feature/ui`"
    ],
    correctAnswer: [0],
    explanation: "`git switch` was introduced in Git 2.23 as a clearer command dedicated specifically to switching branches, while `git checkout` remains supported for backward compatibility.",
    source: "DataCamp"
  },
  {
    id: 104,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "What is the primary benefit of archiving a repository on GitHub?",
    options: [
      "It marks the repository as read-only for all users, closing all open issues/PRs and preventing new commits while preserving all code, forks, and history",
      "It deletes the repository permanently from GitHub servers after 90 days",
      "It makes the repository private and inaccessible to previous contributors",
      "It exports the repository to an external tape drive"
    ],
    correctAnswer: [0],
    explanation: "Archiving puts the repository into a frozen, read-only state. Code, history, issues, and PRs remain viewable, but no further modifications can be made.",
    source: "GitHub Docs (Archiving Repositories)"
  },
  {
    id: 105,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "Which of the following roles allows a user to triage issues and manage pull requests in a repository without granting write access to the source code?",
    options: [
      "Triage",
      "Write",
      "Maintain",
      "Admin"
    ],
    correctAnswer: [0],
    explanation: "The `Triage` role is tailored for issue and PR triagers. They can label, assign, close, and reopen issues and PRs without having permission to push code to the repo.",
    source: "Microsoft Learn & GitHub Docs"
  },
  {
    id: 106,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "Which Dependabot feature automatically opens pull requests on a schedule to keep packages up to date even when there are NO known security vulnerabilities?",
    options: [
      "Dependabot Version Updates (configured via `.github/dependabot.yml`)",
      "Dependabot Security Alerts",
      "Secret Scanning Push Protection",
      "CodeQL Default Setup"
    ],
    correctAnswer: [0],
    explanation: "Dependabot Version Updates (configured via `.github/dependabot.yml`) regularly check package registries and open PRs to upgrade dependencies to newer versions even without a CVE.",
    source: "Microsoft Learn"
  },
  {
    id: 107,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "In a GitHub Actions workflow YAML file, which context object provides access to information about the current workflow run, actor, repository, and ref?",
    options: [
      "`github` (e.g. `${{ github.actor }}` or `${{ github.ref }}`)",
      "`runner_info`",
      "`system_meta`",
      "`context_api`"
    ],
    correctAnswer: [0],
    explanation: "The `github` context contains information about the workflow run and the event that triggered it, such as `${{ github.repository }}`, `${{ github.sha }}`, and `${{ github.actor }}`.",
    source: "Microsoft Learn & GitHub Docs"
  },
  {
    id: 108,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "How long are inactive GitHub Codespaces retained before being automatically deleted by default?",
    options: [
      "30 days (unless custom retention is configured)",
      "24 hours",
      "1 year",
      "Codespaces are never deleted unless you manually delete them"
    ],
    correctAnswer: [0],
    explanation: "By default, stopped codespaces are retained for 30 days before being automatically deleted to free up storage space.",
    source: "GitHub Docs (Codespaces lifecycle)"
  },
  {
    id: 109,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What does the command `git stash` do?",
    options: [
      "Temporarily shelves (stashes) your uncommitted working directory changes so you can work on something else, allowing you to reapply them later with `git stash pop`",
      "Permanently deletes all untracked files from disk",
      "Compresses the `.git` folder into a ZIP archive",
      "Pushes all commits directly to production without running tests"
    ],
    correctAnswer: [0],
    explanation: "`git stash` takes your uncommitted modifications (both staged and unstaged) and saves them on a temporary stack, giving you a clean working directory.",
    source: "DataCamp"
  },
  {
    id: 110,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "Where can a repository maintainer configure GitHub to automatically delete head branches immediately after pull requests are merged?",
    options: [
      "In Repository Settings under the 'General' tab (Pull Requests section)",
      "Inside the repository's `.gitignore` file",
      "By adding `delete-branch: true` to `CODEOWNERS`",
      "Head branches can only be deleted manually using `git push origin --delete`"
    ],
    correctAnswer: [0],
    explanation: "Under Repository Settings > General > Pull Requests, maintainers can enable 'Automatically delete head branches' to keep the repository branch list clean after merges.",
    source: "Microsoft Learn & GitHub Docs"
  },
  {
    id: 111,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "What is a GitHub Project 'Field'?",
    options: [
      "A customizable column or attribute (such as Status, Priority, Iteration, Story Points, or Due Date) used to track metadata on project items",
      "A repository-level label that automatically triggers GitHub Actions workflows when applied",
      "A branch protection rule that enforces naming conventions across all organization repositories",
      "A Markdown section inside an Issue Template that collects reproduction steps"
    ],
    correctAnswer: [0],
    explanation: "In GitHub Projects, custom fields allow teams to assign custom metadata (like Priority, Estimate, Iteration, Single Select, Date) to issues and PRs.",
    source: "GitHub Docs (Projects)"
  },
  {
    id: 112,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "Which of the following is an example of Static Application Security Testing (SAST) available natively in GitHub?",
    options: [
      "CodeQL Code Scanning",
      "GitHub Sponsors badge",
      "Markdown linter",
      "Repository star counter"
    ],
    correctAnswer: [0],
    explanation: "CodeQL performs SAST by analyzing the codebase's syntax and data flow to identify security vulnerabilities before code is deployed.",
    source: "Microsoft Learn GH-900"
  },
  {
    id: 113,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "In a GitHub Actions job, what happens by default if a step exits with an error, and how can you force a cleanup step to run anyway?",
    options: [
      "Subsequent steps in the job are skipped by default; add `if: always()` (or `if: failure()`) to the cleanup step to ensure it runs.",
      "Subsequent steps continue running automatically unless `stop-on-error: true` is declared.",
      "The entire repository is rolled back to the previous commit automatically.",
      "GitHub automatically retries the failing step five times before moving to the next step."
    ],
    correctAnswer: [0],
    explanation: "By default, if any step returns a non-zero exit code, subsequent steps in that job are skipped. Using `if: always()` or `if: failure()` ensures cleanup or notification steps still run.",
    source: "Microsoft Learn"
  },
  {
    id: 114,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "How can an organization or enterprise administrator prevent GitHub Copilot from outputting code suggestions that verbatim-match public repositories on GitHub?",
    options: [
      "By configuring the 'Suggestions matching public code' (duplication detection filter) policy to Blocked at the organization or enterprise level",
      "By adding a `.copilotignore` line inside `.gitignore`",
      "By disabling Secret Scanning on all private repositories",
      "Copilot policies can only be changed individually by each developer in VS Code"
    ],
    correctAnswer: [0],
    explanation: "Administrators can enable the 'Suggestions matching public code' duplication detection policy at the organization or enterprise level to block Copilot suggestions that match public code on GitHub.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },
  {
    id: 115,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What is the default primary branch name created when initializing a new repository on GitHub today?",
    options: [
      "main",
      "master",
      "trunk",
      "develop"
    ],
    correctAnswer: [0],
    explanation: "GitHub standardized the default branch name to `main` for all newly created repositories across personal, organization, and enterprise accounts.",
    source: "GitHub Docs"
  },

  // ==========================================
  // OFFICIAL MICROSOFT LEARN PRACTICE ASSESSMENT ADDITIONS (IDs 116-149)
  // ==========================================
  {
    id: 116,
    domain: DOMAINS.DOMAIN_7,
    type: "single",
    question: "Your team has been tracking data of all kinds since your InnerSource program went live three months ago. Which of the following metrics indicates your program is great and improving?",
    options: [
      "A growing rate of bug reports that are quickly closed because they cannot be reproduced.",
      "A dramatic rise in pull requests that address bugs in your software.",
      "A steady decline in new issues.",
      "Time to open."
    ],
    correctAnswer: [1],
    explanation: "A rise in impactful pull requests addressing bugs indicates that more people across the organization are motivated to improve software quality and are actively investing in contributing.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 117,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What is a \"branch\" in Git?",
    options: [
      "A specific release version of a project.",
      "A copy of the entire repository on a different server.",
      "A separate timeline of commits for a specific feature or task.",
      "A list of contributors to a repository."
    ],
    correctAnswer: [2],
    explanation: "In Git, a branch is a separate timeline of commits that allows developers to work on specific features, bug fixes, or tasks independently without affecting the main codebase.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 118,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "How do you create a new issue in a GitHub repository?",
    options: [
      "By sending an email to the repository owner.",
      "By writing a comment on an existing issue.",
      "By clicking the \"New Issue\" button and providing details.",
      "By modifying the \"master\" branch of the repository."
    ],
    correctAnswer: [2],
    explanation: "To create a new issue, navigate to the repository's Issues tab, click the \"New Issue\" button, and provide a title, description, and any relevant labels or assignees.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 119,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "What's the appropriate repository permission role for contributors who need to actively push changes to your repository?",
    options: [
      "Admin",
      "Write",
      "Triage",
      "Maintain"
    ],
    correctAnswer: [1],
    explanation: "The `Write` permission role is the appropriate level for active contributors who need to create branches, push changes, and open or merge pull requests without granting administrative access.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 120,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "What does an iteration field help you do in GitHub Projects?",
    options: [
      "Allows you to keep track of the various changes made to an issue or pull request.",
      "Allows you to reverse the changes you made to your Project.",
      "Allows you to create sequential phases of your project and group issues and pull requests based on the phase.",
      "Allows you to edit, reiterate, and automate your project as changes are made to issues and pull requests."
    ],
    correctAnswer: [2],
    explanation: "Iteration fields enable organizing issues and pull requests into repeating, sequential blocks of time (such as sprints or project phases).",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 121,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "What field can you use to create a Priority grouping like High, Medium, and Low in your GitHub Project?",
    options: [
      "Date",
      "Single select",
      "Iteration field",
      "Issue"
    ],
    correctAnswer: [1],
    explanation: "The Single select field allows you to define custom dropdown options (like High, Medium, Low) to group, filter, and prioritize items in your Project.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 122,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "What is the easiest way to add automation to your GitHub Project?",
    options: [
      "GraphQL API",
      "Built-in Automation",
      "GitHub Actions",
      "GitHub Copilot"
    ],
    correctAnswer: [1],
    explanation: "GitHub Projects include Built-in Automation workflows that make it easy to configure common tasks—such as automatically adding new issues or updating item status when PRs merge—without writing code.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 123,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "What is the name of the settings section for changing a project's visibility, deleting a project, or closing a project?",
    options: [
      "Red Zone",
      "Visibility and Access",
      "Danger Zone",
      "More options"
    ],
    correctAnswer: [2],
    explanation: "Each GitHub Project contains a \"Danger Zone\" settings area (highlighted in red) that holds critical options such as changing visibility, closing, or deleting the project.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 124,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "How do you create a GitHub Milestone for tracking project progress?",
    options: [
      "By creating a new branch and adding a milestone label.",
      "By approving a release label associated with a pull request.",
      "By creating a new release of the project.",
      "By going to the \"Issues\" tab and selecting \"Milestones,\" then clicking \"New Milestone.\""
    ],
    correctAnswer: [3],
    explanation: "To create a Milestone, open the repository's \"Issues\" tab, select \"Milestones\", and click \"New Milestone\" to set a title, description, and due date.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 125,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "How can you make commits to a Pull Request after it has been opened?",
    options: [
      "You cannot make any commits to a Pull Request after it's opened.",
      "You must close the Pull Request and open a new one with the changes.",
      "Commits can be made directly to the \"compare\" branch in the Pull Request.",
      "Commits are made on the \"base\" branch and are automatically reflected in the Pull Request."
    ],
    correctAnswer: [2],
    explanation: "You can continue pushing new commits to the \"compare\" (head) branch of an open Pull Request, and GitHub automatically updates the PR—commonly used to address code review feedback.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 126,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "What is the purpose of linking an activity to a Pull Request?",
    options: [
      "Linking an activity helps generate automated code suggestions.",
      "Linking an activity connects the Pull Request to external repositories.",
      "Linking an activity makes code reviews more complex and confusing.",
      "Linking an activity creates connections between Pull Request discussions, issues, and other relevant entities."
    ],
    correctAnswer: [3],
    explanation: "Linking activities provides context and traceability by connecting related issues, discussions, and other pull requests directly to the PR.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 127,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "What are GitHub Gists primarily used for?",
    options: [
      "Managing public repositories with version control.",
      "Hosting large files for download.",
      "Sharing and collaborating on small code snippets or text notes.",
      "Creating private repositories for personal projects."
    ],
    correctAnswer: [2],
    explanation: "GitHub Gists provide a simple way to share and collaborate on small code snippets, configuration files, or Markdown notes.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 128,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "Which of the following statements about GitHub Gists is true?",
    options: [
      "Gists can only contain code and programming-related content.",
      "Gists are always public and cannot be made private.",
      "Gists can include both code snippets and markdown-formatted text.",
      "Gists have the same access controls as regular GitHub repositories."
    ],
    correctAnswer: [2],
    explanation: "Gists are versatile and can store code snippets, Markdown-formatted text, and small files. Note that Gists can be public or secret (unlisted), not strictly public-only.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 129,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "How are GitHub Wiki pages edited and maintained?",
    options: [
      "Only repository owners have editing access to Wiki pages.",
      "Wiki pages can only be edited using the command line interface (CLI).",
      "Editing of Wiki pages is restricted to users with write access to the repository.",
      "Any user with appropriate permissions can modify Wiki pages through the GitHub web interface."
    ],
    correctAnswer: [3],
    explanation: "GitHub Wiki pages offer a web-based editing interface separate from the main Git codebase. If configured, even users with read access to a public repository can be permitted to edit Wiki pages.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 130,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "In Git terminology, what is a \"remote\"?",
    options: [
      "A local copy of a repository stored on your computer.",
      "A separate branch used for experimental code.",
      "A backup of your repository stored in a secure location.",
      "A repository that tracks the same project but resides somewhere else."
    ],
    correctAnswer: [3],
    explanation: "A remote (commonly named `origin`) is a reference to another copy of the repository hosted elsewhere (such as on GitHub) used for collaboration and synchronization.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 131,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What Git command gives information about how to use Git?",
    options: [
      "git init",
      "git status",
      "git help",
      "git info"
    ],
    correctAnswer: [2],
    explanation: "`git help` (or `git help <command>`) displays documentation and usage information for Git commands directly in the terminal.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 132,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "What is the difference between an issue, discussion, and pull request in GitHub?",
    options: [
      "All three terms refer to the same thing in GitHub.",
      "An issue is a way to discuss code changes, discussions are about project features, and pull requests are for bug reports.",
      "Issues are for suggesting changes, discussions are for general project topics, and pull requests are for code review and merging.",
      "An issue is for code review, discussions are for bug reports, and pull requests are for general project topics."
    ],
    correctAnswer: [2],
    explanation: "Issues track actionable work (bugs, tasks, feature suggestions), Discussions are for broader community Q&A and open-ended topics, and Pull Requests are for proposing, reviewing, and merging code changes.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 133,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What is a function you can execute on GitHub Mobile?",
    options: [
      "Create branches and pull requests.",
      "Attach and remove release artifacts.",
      "Add and clone repositories.",
      "Manage, triage, and clear notifications from github.com."
    ],
    correctAnswer: [3],
    explanation: "GitHub Mobile is designed for on-the-go collaboration: managing, triaging, and clearing notifications, reviewing/merging PRs, and responding to issues.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 134,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "How do you display certain reserved characters in Markdown, like asterisks (*) and underscores (_)?",
    options: [
      "Use three in a row, like *** or ___.",
      "Escape them with a backslash, like \\* or \\_.",
      "Unfortunately, this is not supported at this time.",
      "Just type the asterisk and underscore; they will always show as literal characters."
    ],
    correctAnswer: [1],
    explanation: "In Markdown, preceding a reserved formatting character with a backslash (`\\*`, `\\_`, `\\#`) escapes it so it renders literally instead of applying formatting.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 135,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What slash command inserts a code block in GitHub Markdown?",
    options: [
      "/markdown",
      "/code",
      "/insertcode",
      "/md"
    ],
    correctAnswer: [1],
    explanation: "Typing `/code` in GitHub's Markdown editor (issues, PRs, comments) inserts a fenced code block.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 136,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "Where does a user authenticate after enabling SAML Single sign-on (SSO)?",
    options: [
      "With a GitHub login.",
      "With the organization credentials.",
      "With the Identity Provider (IdP).",
      "With a personal login."
    ],
    correctAnswer: [2],
    explanation: "When a member accesses resources in an organization protected by SAML SSO, GitHub redirects them to authenticate with the organization's external Identity Provider (IdP).",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 137,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "You are an admin and want to enable team synchronization for your organization. What installation permission do you need to configure team synchronization for Azure AD (Microsoft Entra ID)?",
    options: [
      "Provide the tenant URL",
      "Read all users' full profiles",
      "Generate a valid Single Sign-on for Web Systems (SSWS) token",
      "Enable SAML Single Sign-on (SSO)"
    ],
    correctAnswer: [1],
    explanation: "To enable team synchronization with Azure AD (Microsoft Entra ID), the GitHub application installation requires permissions including 'Read all users' full profiles', 'Sign in and read user profile', and 'Read directory data'.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 138,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "What set of settings is included in the \"Security\" tab for a repository?",
    options: [
      "Security Advisories, Security Policy, and Code scanning alerts.",
      "GDPR Compliance, Security Advisories, Security Policy, and Code scanning alerts.",
      "Dependabot Alerts, Security Policy, and Code scanning alerts.",
      "Security Advisories, Dependabot Alerts, Security Policy, and Code scanning alerts."
    ],
    correctAnswer: [3],
    explanation: "The repository Security tab centralizes Security Policy (`SECURITY.md`), Security Advisories, Dependabot Alerts, Code scanning alerts, and Secret scanning alerts.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 139,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "Someone has inadvertently committed a sensitive API key, triggering an alert. Where can you find the open alerts?",
    options: [
      "The files and line numbers will show a red exclamation mark next to them on github.com.",
      "Selecting the \"Security\" tab at the top of a repository's page.",
      "The alert is only shared to the repository owner with an email and is not visible anywhere else.",
      "Selecting the \"Open Security Alerts\" warning at the top of the repository's page."
    ],
    correctAnswer: [1],
    explanation: "Users with appropriate permissions can view all open secret scanning alerts and references to affected code in the repository's \"Security\" tab.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 140,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "As an organization owner, you want to ensure that everyone who is signed in to your corporate network can access the GitHub website without requiring additional credentials. Which technology would you enable to accomplish this?",
    options: [
      "Single sign-on",
      "Two-factor authentication",
      "Personal Access Tokens",
      "SSH keys"
    ],
    correctAnswer: [0],
    explanation: "Single sign-on (SSO) allows users already authenticated with the corporate Identity Provider to access GitHub seamlessly without maintaining separate credentials.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 141,
    domain: DOMAINS.DOMAIN_7,
    type: "single",
    question: "On the GitHub platform, how can you stay up to date and notified with a user's public activity?",
    options: [
      "By following an organization",
      "By following the user",
      "By subscribing to the user's feed",
      "By subscribing to an organization's feed"
    ],
    correctAnswer: [1],
    explanation: "Following a GitHub user shows their public activity (such as repositories they create or star) in your personal dashboard feed.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 142,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "What steps are required to create a pull request if you only have read access to a repository?",
    options: [
      "Send a patch file to maintainers via email.",
      "Clone a repo, commit changes, and force push.",
      "Get accepted as a team member.",
      "Fork a repo, clone it, commit changes, and push to your fork."
    ],
    correctAnswer: [3],
    explanation: "With read-only access, you cannot push directly to the upstream repository. Instead, you fork the repo to your own account, clone your fork, commit your changes, push to your fork, and open a Pull Request back to the upstream repo.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 143,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "You have been requested to review a pull request. As you read through it, you notice several minor coding errors and typos. How should you handle the review?",
    options: [
      "Start a review and fix obvious typos inline. Add comments in places that require further discussion or offer educational value. Complete the review with changes requested.",
      "Leave single comments for each issue you come across, do not change the code, and approve the pull request if you trust the author.",
      "Reject and close the pull request immediately so no bugs can accidentally be merged.",
      "Push directly to the main branch to bypass the pull request."
    ],
    correctAnswer: [0],
    explanation: "Best practice for constructive PR reviews is to batch feedback in a formal review, suggest inline fixes for minor typos, add helpful discussion comments where needed, and submit with 'Request changes'.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 144,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "What are some supported integrated development environments (IDEs) for GitHub Copilot?",
    options: [
      "Only Visual Studio Code and Visual Studio",
      "Visual Studio Code, Visual Studio, Xcode, JetBrains, and Neovim",
      "Visual Studio Code, Visual Studio, Spyder, Eclipse",
      "Visual Studio Code, Visual Studio, Jupyter, NetBeans, Notepad++"
    ],
    correctAnswer: [1],
    explanation: "GitHub Copilot officially supports Visual Studio Code, Visual Studio, Xcode, JetBrains IDEs, and Neovim (among others). Note: Microsoft's practice assessment explanation also explicitly lists VS Code, Visual Studio, Xcode, JetBrains IDEs, and Neovim.",
    source: "Official Microsoft Practice Assessment & GitHub Docs"
  },
  {
    id: 145,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "Which of the following is a valid way to prompt GitHub Copilot for a suggestion in the IDE?",
    options: [
      "Type a code comment or text in a markdown file. Wait for a suggestion to appear. Press the 'Tab' key to accept the suggestion.",
      "Navigate to github.com, select the Copilot Chat window and enter a question.",
      "Highlight the code with your mouse, open the command palette, and select the 'GitHub Copilot' option to print a PDF.",
      "Copilot cannot be prompted for suggestions; it only runs during GitHub Actions builds."
    ],
    correctAnswer: [0],
    explanation: "In your IDE, typing a descriptive comment or starting to write code prompts Copilot to generate an inline ghost-text suggestion, which you accept by pressing `Tab`.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 146,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "Which directory is the cloned repository placed in after creating a GitHub Codespace?",
    options: [
      "`/workspaces` directory",
      "`/temp` directory",
      "`~/.bashrc` directory",
      "`/linux` directory"
    ],
    correctAnswer: [0],
    explanation: "In GitHub Codespaces, persistent storage is mapped to the `/workspaces` directory so your cloned repository is preserved across container rebuilds.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 147,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "What's the maximum number of Codespaces that you can create per repository or branch?",
    options: [
      "You can only create two Codespaces.",
      "You can create a total of ten Codespaces.",
      "You can create a total of thirty Codespaces.",
      "You can create an unlimited number of Codespaces."
    ],
    correctAnswer: [3],
    explanation: "You can create an unlimited number of Codespaces per repository or branch, subject to your account's storage and organization policy limits.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 148,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "What defines the lifecycle of a GitHub Codespace?",
    options: [
      "It is completely manual. It begins when you create a Codespace and ends when you delete it.",
      "It is automated and exists only as long as a repository has a Codespace configuration file.",
      "Every new repository comes with a default Codespace that is deleted after 30 days.",
      "Codespace lifecycles are tied directly to creating and closing pull requests."
    ],
    correctAnswer: [0],
    explanation: "A Codespace's lifecycle starts when you manually create it and ends when you delete it (or when an organization/account retention policy removes an inactive one).",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 149,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "What are the two types of custom GitHub Actions?",
    options: [
      "Container actions and JavaScript actions",
      "Embedded actions and container actions",
      "Workflows and triggers",
      "Events and jobs"
    ],
    correctAnswer: [0],
    explanation: "Custom GitHub Actions can be built as Docker Container actions (which package the environment with the action's code) or JavaScript actions (which run directly on the runner machine without bundling a container environment), in addition to composite actions.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 150,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "You want to grant a user permissions to add and remove organization members to and from a team. Which permission would you need to grant that user?",
    options: [
      "Admin permission on all related repositories",
      "Maintain permission on at least one related repository",
      "Organization billing manager",
      "Team maintainer"
    ],
    correctAnswer: [3],
    explanation: "The Team maintainer role allows a user to manage team membership—adding and removing organization members to and from a team—without granting full organization owner privileges.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 151,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "What is the main difference between centralized and distributed version control systems?",
    options: [
      "Centralized systems use a centralized server for code storage, while distributed systems do not require a server.",
      "Centralized systems are faster than distributed systems in handling large projects.",
      "Distributed systems rely on cloud-based storage, while centralized systems use local repositories.",
      "Centralized systems provide stronger security measures compared to distributed systems."
    ],
    correctAnswer: [0],
    explanation: "Centralized VCS (like SVN) relies on a single central server to store versioned files, whereas Distributed VCS (like Git) gives every contributor a complete local repository so they can work and synchronize without requiring a central server.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 152,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "Which Markdown snippet produces italicized text with the word \"world\" also bolded (*Hello, **world**!*)?",
    options: [
      "*Hello, *world*!*",
      "**Hello, *world*!**",
      "*Hello, **world**!*",
      "#### Hello, world!"
    ],
    correctAnswer: [2],
    explanation: "Single asterisks (`*...*`) italicize text and double asterisks (`**...**`) bold text. Nesting `**world**` inside `*Hello, ...!*` renders the entire phrase in italics with `world` in bold italics.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 153,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "What happens if you lose internet connectivity while using a GitHub Codespace?",
    options: [
      "If the connection to the internet is lost while working in a Codespace, edit access is lost until connectivity is recovered.",
      "Codespaces don't require an internet connection; you can access and edit your Codespace offline.",
      "If you lose internet connection while working on your Codespace, all your unsaved changes are permanently deleted.",
      "Nothing happens; everything continues executing locally regardless of internet access."
    ],
    correctAnswer: [0],
    explanation: "Because a Codespace runs remotely in the cloud, it requires an active internet connection. If connectivity drops, you lose edit access until you reconnect, while your remote environment and saved state remain intact.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 154,
    domain: DOMAINS.DOMAIN_5,
    type: "single",
    question: "What is the primary function of a GitHub Action?",
    options: [
      "To automate software development tasks.",
      "To facilitate continuous integration and continuous delivery (CI/CD).",
      "To integrate infrastructure as code within your project's context.",
      "All of the above."
    ],
    correctAnswer: [3],
    explanation: "GitHub Actions is an automation platform supporting CI/CD pipelines, administrative/development task automation, and Infrastructure as Code (IaC) workflows.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 155,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "How can you link a Pull Request (PR) to a GitHub Issue?",
    options: [
      "Mention the PR or issue number (e.g. #42) in the description or comment.",
      "Select the related PR or issue in the \"Development\" sidebar section.",
      "Use a closing keyword like `Fixes #42` in the PR description.",
      "All of the above."
    ],
    correctAnswer: [3],
    explanation: "On GitHub, you can reference and link PRs and issues by mentioning `#number` in descriptions or comments, using closing keywords (`Closes #42`), or manually linking them via the \"Development\" section in the sidebar.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 156,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "What is the purpose of the various tabs (Files changed, Conversation, Commits, Checks) in a GitHub Pull Request?",
    options: [
      "They are decorative elements that enhance the Pull Request interface.",
      "They provide additional information about the author's personal profile.",
      "They display the repository's static README content only.",
      "They offer context, code changes, commit history, and discussions related to the Pull Request."
    ],
    correctAnswer: [3],
    explanation: "Pull Request tabs organize code review information: Conversation holds comments and reviews, Commits lists the branch's commits, Checks shows CI/CD status, and Files changed displays the line-by-line diff.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 157,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "What is the primary purpose of GitHub Wiki pages?",
    options: [
      "Storing and managing large binary files.",
      "Tracking issues and bugs within a repository.",
      "Hosting a collaborative documentation space for a project.",
      "Showcasing isolated code snippets for public viewing."
    ],
    correctAnswer: [2],
    explanation: "GitHub Wikis provide a dedicated, collaborative documentation space separate from the main repository code, ideal for user guides, architecture notes, and project handbooks.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 158,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "How does Git help with collaboration among multiple developers?",
    options: [
      "Git assigns tasks to developers and tracks their progress.",
      "Git automatically resolves all conflicts in code changes.",
      "Git provides a platform for real-time voice communication.",
      "Git allows developers to work on their own copies of a project and merge changes seamlessly."
    ],
    correctAnswer: [3],
    explanation: "Git enables distributed version control so multiple developers can work concurrently on their own local copies and branches, then merge changes together.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 159,
    domain: DOMAINS.DOMAIN_1,
    type: "single",
    question: "In Git, what is a \"commit\" used for?",
    options: [
      "A remote server where code is stored.",
      "A record of changes to a repository's history.",
      "An external plugin to integrate with other services.",
      "A summary of issues and bugs in a project."
    ],
    correctAnswer: [1],
    explanation: "A commit records a snapshot of your repository at a specific point in time, forming a permanent entry in the project's version history.",
    source: "Official Microsoft Practice Assessment"
  },
  {
    id: 160,
    domain: DOMAINS.DOMAIN_2,
    type: "single",
    question: "You would like to include an HTML snippet in your GitHub Pages website, but Markdown doesn't offer a way to render it. What should you do?",
    options: [
      "Just add the HTML inline.",
      "Cut the content; if it's not supported in Markdown, it shouldn't be included.",
      "Open an issue requesting Markdown support for your specialized scenario.",
      "Create a separate .md file in the same branch and link it to your original content."
    ],
    correctAnswer: [0],
    explanation: "Markdown is not a complete replacement for HTML—GitHub Flavored Markdown allows adding raw HTML tags inline when you need formatting or elements not natively supported by Markdown.",
    source: "Official Microsoft Practice Assessment"
  },

  // ==========================================
  // DOMAIN 7: EXPLORE THE GITHUB COMMUNITY (5-10%)
  // ==========================================
  {
    id: 161,
    domain: DOMAINS.DOMAIN_7,
    type: "single",
    question: "What is the primary purpose of GitHub Sponsors?",
    options: [
      "To allow the community and organizations to financially support open-source developers and projects directly on GitHub.",
      "To sell proprietary software licenses through the GitHub Actions runner.",
      "To purchase additional private repository storage for personal accounts.",
      "To automatically assign paid reviewers to every pull request."
    ],
    correctAnswer: [0],
    explanation: "GitHub Sponsors enables individuals and organizations to financially invest in the open-source contributors and maintainers they depend on. Personal account sponsorships carry 0% fees (100% goes to the maintainer), while organization sponsorships can incur up to 6% in processing fees.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },
  {
    id: 162,
    domain: DOMAINS.DOMAIN_7,
    type: "single",
    question: "How can repository maintainers make an open-source project more discoverable to other developers on GitHub?",
    options: [
      "Add descriptive Repository Topics, a clear description, a thorough README.md, and an open-source LICENSE.",
      "Set the repository visibility to Private and disable Issues.",
      "Rename the default branch to a random cryptographic hash.",
      "Remove all tags and releases from the repository."
    ],
    correctAnswer: [0],
    explanation: "Repository Topics act as searchable tags (e.g., `react`, `cli`, `machine-learning`) that categorize projects on GitHub Explore and search results. Combined with a clear description, README, and open-source license, topics maximize discoverability.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },
  {
    id: 163,
    domain: DOMAINS.DOMAIN_7,
    type: "multiple",
    question: "Which of the following are ways GitHub supports and advances open-source projects? (Select THREE)",
    options: [
      "Providing free public repositories with unlimited collaborators",
      "Offering free GitHub Actions minutes and Secret Scanning on public repositories",
      "Enabling community funding through GitHub Sponsors",
      "Requiring all open-source repositories to purchase an Enterprise Cloud license"
    ],
    correctAnswer: [0, 1, 2],
    explanation: "GitHub supports open source by offering free public repositories, free GitHub Actions CI/CD minutes for public repos, free Dependabot and Secret Scanning alerts, and GitHub Sponsors.",
    source: "Microsoft Learn GH-900"
  },
  {
    id: 164,
    domain: DOMAINS.DOMAIN_7,
    type: "single",
    question: "What is the purpose of adding a `CODE_OF_CONDUCT.md` file to an open-source repository?",
    options: [
      "It defines community standards and expected behavior for contributors and maintainers to foster an inclusive, welcoming environment.",
      "It specifies the compiler flags and linter rules required to build the project.",
      "It lists the IP addresses allowed to push commits to the main branch.",
      "It replaces the software copyright LICENSE file."
    ],
    correctAnswer: [0],
    explanation: "A `CODE_OF_CONDUCT.md` file communicates standards for respectful behavior and how unacceptable conduct is handled, helping open-source communities stay welcoming and safe.",
    source: "GitHub Docs (Community Health Files)"
  },
  {
    id: 165,
    domain: DOMAINS.DOMAIN_7,
    type: "single",
    question: "Which issue label convention is commonly used by open-source maintainers to help new contributors find approachable starter tasks?",
    options: [
      "`good first issue`",
      "`critical-blocker`",
      "`admin-only`",
      "`wontfix`"
    ],
    correctAnswer: [0],
    explanation: "GitHub highlights issues labeled `good first issue` across repository pages and GitHub Explore to help first-time open-source contributors find beginner-friendly ways to contribute.",
    source: "GitHub Docs (Open Source Guides)"
  },
  {
    id: 166,
    domain: DOMAINS.DOMAIN_7,
    type: "single",
    question: "When should you use a Template Repository instead of Forking a repository?",
    options: [
      "When you want to start a brand-new independent project with the same directory structure and files, but with a single clean initial commit and no upstream link.",
      "When you want to fix a bug in someone else's project and submit a Pull Request back to the original repository.",
      "When you want to mirror every future commit from the upstream repository automatically.",
      "When you do not have a GitHub account."
    ],
    correctAnswer: [0],
    explanation: "Use a **Fork** when contributing changes back to an upstream project via Pull Requests. Use a **Template Repository** when scaffolding a new, independent project with a clean commit history.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },

  // ==========================================
  // EXAM-GRADE INTERACTIVE & SCENARIO QUESTIONS (IDs 167-184)
  // Dropdown, Drag-and-Drop Match, Partial-Credit Multi-Select & Hard Scenarios
  // ==========================================
  {
    id: 167,
    domain: DOMAINS.DOMAIN_3,
    type: "dropdown",
    question: "Complete the statement about planning and automating work in GitHub Projects:",
    sentenceParts: [
      "To automatically move an item's status to 'Done' when an issue closes without writing custom YAML, configure ",
      ". To group issues into repeating two-week sprint cycles, add an ",
      " field, and to brainstorm quick ideas before creating a real repository issue, add a ",
      "."
    ],
    blanks: [
      { options: ["Built-in Automation", "GitHub Packages", "CODEOWNERS", "Branch Rulesets"], correct: 0 },
      { options: ["Single select", "Iteration", "Text", "Milestone"], correct: 1 },
      { options: ["Draft issue", "Pull request template", "GitHub Gist", "Release tag"], correct: 0 }
    ],
    explanation: "GitHub Projects uses Built-in Automation for no-code status workflows, Iteration fields for time-boxed sprints/phases, and Draft issues for quick planning items that can later be converted into real repository issues.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },
  {
    id: 168,
    domain: DOMAINS.DOMAIN_4,
    type: "dropdown",
    question: "Complete the statement about securing GitHub accounts and repository access:",
    sentenceParts: [
      "To enforce least-privilege API access scoped to a single repository with a mandatory expiration date, use a ",
      ". To provide phishing-resistant, passwordless authentication on GitHub, configure ",
      ", and to prevent developers from pushing commits containing leaked API keys before they reach GitHub, enable ",
      "."
    ],
    blanks: [
      { options: ["Fine-grained Personal Access Token", "Classic Personal Access Token", "SSH public key", "OAuth App client secret"], correct: 0 },
      { options: ["Passkeys", "SMS-only recovery", "Deploy keys", "Webhook secrets"], correct: 0 },
      { options: ["Secret Scanning push protection", "Dependabot version updates", "Git LFS", "Issue templates"], correct: 0 }
    ],
    explanation: "Fine-grained PATs restrict access to specific repositories and granular permissions; Passkeys offer phishing-resistant authentication; and Secret Scanning push protection blocks commits containing detected secrets at `git push` time.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },
  {
    id: 169,
    domain: DOMAINS.DOMAIN_5,
    type: "dropdown",
    question: "Complete the statement about GitHub Actions workflow configuration:",
    sentenceParts: [
      "Workflow YAML files must be stored in ",
      ". By default, jobs inside a workflow run in parallel unless you chain them sequentially using the ",
      " keyword, and you can enable a manual 'Run workflow' button in the GitHub UI with ",
      "."
    ],
    blanks: [
      { options: [".github/workflows/", ".github/actions/", ".devcontainer/", "workflows/"], correct: 0 },
      { options: ["needs:", "runs-on:", "uses:", "strategy:"], correct: 0 },
      { options: ["on: workflow_dispatch", "on: repository_dispatch", "on: schedule", "on: push"], correct: 0 }
    ],
    explanation: "GitHub Actions workflows live in `.github/workflows/`. Jobs execute in parallel unless ordered via `needs:`, and `on: workflow_dispatch` enables manual runs from the Actions tab or GitHub CLI.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },
  {
    id: 170,
    domain: DOMAINS.DOMAIN_6,
    type: "dropdown",
    question: "Complete the statement comparing cloud editing tools on GitHub:",
    sentenceParts: [
      "For quick, lightweight file edits directly in the browser without a compute container or integrated terminal, press '.' to open ",
      ". When you need a full Docker container with a terminal, debugger, and runtimes, launch ",
      ", whose tools and VS Code extensions are defined in ",
      "."
    ],
    blanks: [
      { options: ["github.dev", "GitHub Codespaces", "GitHub Desktop", "GitHub CLI"], correct: 0 },
      { options: ["GitHub Codespaces", "github.dev", "GitHub Pages", "GitHub Gist"], correct: 0 },
      { options: [".devcontainer/devcontainer.json", ".github/workflows/ci.yml", ".github/FUNDING.yml", "CODEOWNERS"], correct: 0 }
    ],
    explanation: "`github.dev` is a free, instant browser-based VS Code editor with no backend compute or terminal. GitHub Codespaces spins up a full cloud Docker container configured via `.devcontainer/devcontainer.json`.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },
  {
    id: 171,
    domain: DOMAINS.DOMAIN_4,
    type: "match",
    question: "Match each GitHub repository permission role to its primary level of access:",
    pairs: [
      { prompt: "Read", match: "Clone and view code, open issues/discussions, without push access" },
      { prompt: "Triage", match: "Manage, label, and close issues and pull requests without write access to code" },
      { prompt: "Write", match: "Actively push commits to branches and merge pull requests" },
      { prompt: "Maintain", match: "Manage repository settings without access to sensitive or destructive actions" }
    ],
    explanation: "GitHub repository roles follow least privilege: Read (view/clone), Triage (manage issues/PRs without code push), Write (push code), Maintain (manage repo settings safely), and Admin (full control including deletion).",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },
  {
    id: 172,
    domain: DOMAINS.DOMAIN_2,
    type: "match",
    question: "Match each repository governance file to its exact function on GitHub:",
    pairs: [
      { prompt: "CODEOWNERS", match: "Automatically requests specific users or teams to review PRs touching defined paths" },
      { prompt: "SECURITY.md", match: "Explains how to privately and responsibly report security vulnerabilities" },
      { prompt: "CONTRIBUTING.md", match: "Provides guidelines for submitting bug reports, coding standards, and pull requests" },
      { prompt: "CODE_OF_CONDUCT.md", match: "Sets community behavior standards to keep the project welcoming and inclusive" }
    ],
    explanation: "Community health and governance files live in the root, `.github/`, or `docs/` directory and automate reviewer assignment, security reporting, contributor onboarding, and community standards.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },
  {
    id: 173,
    domain: DOMAINS.DOMAIN_3,
    type: "match",
    question: "Match each GitHub Projects feature to its primary planning use case:",
    pairs: [
      { prompt: "Table View", match: "Spreadsheet-style layout for sorting, filtering, and editing custom metadata fields" },
      { prompt: "Board View", match: "Kanban-style columns grouped by status, assignee, or priority" },
      { prompt: "Roadmap View", match: "Timeline visualization scheduling items across start dates, target dates, or iterations" },
      { prompt: "Single select Field", match: "Custom dropdown options such as Priority (High, Medium, Low)" }
    ],
    explanation: "GitHub Projects supports three core views (Table, Board, Roadmap) powered by customizable fields like Single select and Iteration.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },
  {
    id: 174,
    domain: DOMAINS.DOMAIN_4,
    type: "match",
    question: "Match each GitHub Advanced Security (GHAS) capability to what it protects against:",
    pairs: [
      { prompt: "Dependabot Alerts", match: "Notifies maintainers when dependencies match known CVEs in the Advisory Database" },
      { prompt: "Secret Scanning", match: "Detects accidentally committed API tokens, credentials, and private keys" },
      { prompt: "CodeQL Code Scanning", match: "Performs semantic static analysis (SAST) to find code flaws like SQL injection" },
      { prompt: "Dependency Graph / SBOM", match: "Maps direct and transitive packages and exports SPDX supply chain inventories" }
    ],
    explanation: "GitHub secures the software supply chain through Dependabot (vulnerable packages), Secret Scanning (leaked credentials), CodeQL (static code vulnerabilities), and the Dependency Graph / SPDX SBOM.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },
  {
    id: 175,
    domain: DOMAINS.DOMAIN_3,
    type: "multiple",
    partialCredit: true,
    question: "Which THREE capabilities are supported by modern GitHub Projects? (Select THREE — 1 point each)",
    options: [
      "Tracking issues and pull requests across multiple repositories within an organization",
      "Creating Draft issues directly in the project and converting them into repository issues later",
      "Generating Insights charts to visualize burn-up, status distribution, and historical trends",
      "Automatically compiling and deploying Docker containers to Azure Kubernetes Service without GitHub Actions"
    ],
    correctAnswer: [0, 1, 2],
    explanation: "GitHub Projects works across multiple repositories, supports Draft issues that can be converted to real issues, and includes built-in Insights charts. CI/CD deployment is handled by GitHub Actions, not Projects.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },
  {
    id: 176,
    domain: DOMAINS.DOMAIN_6,
    type: "multiple",
    partialCredit: true,
    question: "Which TWO statements accurately distinguish the `github.dev` web editor from GitHub Codespaces? (Select TWO — 1 point each)",
    options: [
      "`github.dev` runs entirely in the browser with no dedicated backend compute container or integrated terminal",
      "GitHub Codespaces provides a full cloud-hosted container where you can run build commands, tests, and debuggers",
      "`github.dev` requires a paid GitHub Enterprise Cloud license to open public repositories",
      "GitHub Codespaces cannot connect to local Visual Studio Code"
    ],
    correctAnswer: [0, 1],
    explanation: "`github.dev` is free and instant in the browser for lightweight editing (no terminal/runtime), whereas Codespaces runs a full Docker container in the cloud that can be accessed from the browser or local VS Code.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },
  {
    id: 177,
    domain: DOMAINS.DOMAIN_4,
    type: "multiple",
    partialCredit: true,
    question: "An enterprise wants strict identity lifecycle control so that employees cannot create public repositories and are automatically deprovisioned when they leave the company. Which TWO technologies work together to enforce this? (Select TWO — 1 point each)",
    options: [
      "Enterprise Managed Users (EMU)",
      "SCIM provisioning integrated with SAML/OIDC Identity Provider (IdP)",
      "Classic Personal Access Tokens with repo scope",
      "Public repository Topics and GitHub Sponsors"
    ],
    correctAnswer: [0, 1],
    explanation: "Enterprise Managed Users (EMU) restricts accounts to the enterprise (blocking public repos and external collaboration), while SCIM + SAML/OIDC automates user provisioning and offboarding from the IdP.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },
  {
    id: 178,
    domain: DOMAINS.DOMAIN_5,
    type: "multiple",
    partialCredit: true,
    question: "Which TWO practices improve the security of GitHub Actions workflows? (Select TWO — 1 point each)",
    options: [
      "Restricting the default `GITHUB_TOKEN` to minimum required scopes using the `permissions:` key",
      "Pinning third-party actions to a specific full-length commit SHA rather than a mutable tag",
      "Running self-hosted runners on public repositories so community forks execute faster",
      "Storing production API keys directly in `.github/workflows/deploy.yml` for version tracking"
    ],
    correctAnswer: [0, 1],
    explanation: "Applying least-privilege `permissions:` to `GITHUB_TOKEN` and pinning third-party actions to immutable commit SHAs harden Actions security. Self-hosted runners should never be used on public repos, and secrets must never be hardcoded.",
    source: "GitHub Docs (Security Hardening for Actions)"
  },
  {
    id: 179,
    domain: DOMAINS.DOMAIN_3,
    type: "multiple",
    partialCredit: true,
    question: "Which TWO statements accurately compare GitHub Milestones and GitHub Projects? (Select TWO — 1 point each)",
    options: [
      "Milestones are scoped to a single repository and display a completion percentage bar based on closed vs. open issues",
      "GitHub Projects can aggregate and organize issues and pull requests across multiple repositories",
      "Milestones support Kanban boards, Roadmap timelines, and custom Single select fields",
      "GitHub Projects can only track issues from one repository at a time"
    ],
    correctAnswer: [0, 1],
    explanation: "Milestones belong to a single repository and track progress toward a release/date with a completion percentage. GitHub Projects spans multiple repositories and provides Table, Board, Roadmap views and custom fields.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },
  {
    id: 180,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "A product manager adds a Draft issue inside a GitHub Project to capture a rough feature idea. When the engineering team is ready to assign developers and link pull requests to it, what should they do?",
    options: [
      "Convert the Draft issue into a repository issue directly from the project item menu",
      "Delete the Draft issue and push a new commit to the `main` branch containing the idea",
      "Move the Draft issue into the repository's `.github/ISSUE_TEMPLATE/` folder",
      "Change the Project's visibility to Public so pull requests can automatically link to Draft issues"
    ],
    correctAnswer: [0],
    explanation: "Draft issues exist only inside the Project and cannot be linked to Pull Requests or assigned repository labels until converted into a real issue in a target repository via 'Convert to issue'.",
    source: "GitHub Docs (GitHub Projects)"
  },
  {
    id: 181,
    domain: DOMAINS.DOMAIN_3,
    type: "single",
    question: "What is the difference between archiving an item and deleting an item in a GitHub Project?",
    options: [
      "Archiving hides the item from active project views while preserving its project metadata so it can be restored; deleting permanently removes the item from the project (without deleting the underlying repository issue).",
      "Archiving permanently deletes the underlying repository issue and all its comments; deleting only hides it from Board view.",
      "Archiving locks the entire repository as read-only; deleting closes all pull requests in the organization.",
      "There is no difference; both actions permanently remove the issue from the repository and the project."
    ],
    correctAnswer: [0],
    explanation: "Archiving an item keeps the project clutter-free while retaining its field values and allowing restoration. Deleting removes the item from the project permanently, though the underlying repository issue remains untouched.",
    source: "GitHub Docs (Managing Items in Projects)"
  },
  {
    id: 182,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "Why would an organization administrator choose GitHub Repository Rulesets over classic branch protection rules?",
    options: [
      "Rulesets allow layering multiple rules across branches or tags, enforcing policies organization-wide, and testing impact safely using Evaluate mode.",
      "Rulesets automatically bypass all required pull request reviews for organization members with Write access.",
      "Classic branch protection rules do not support requiring pull request reviews before merging.",
      "Rulesets are the only way to enable `.gitignore` filtering on local developer machines."
    ],
    correctAnswer: [0],
    explanation: "Repository Rulesets modernize branch protection by supporting layered/combinable rules, tag protection, organization-level targeting across many repositories, and an Evaluate mode to inspect rule impact before enforcement.",
    source: "GitHub Docs (About Rulesets)"
  },
  {
    id: 183,
    domain: DOMAINS.DOMAIN_4,
    type: "single",
    question: "What is a key security advantage of enabling Passkeys on a GitHub account?",
    options: [
      "Passkeys provide phishing-resistant, cryptographic passwordless sign-in that satisfies both primary authentication and 2FA in a single step.",
      "Passkeys automatically encrypt all source code files inside public repositories.",
      "Passkeys replace the need for repository permission roles within an organization.",
      "Passkeys allow users to push commits over unencrypted HTTP without authentication."
    ],
    correctAnswer: [0],
    explanation: "Passkeys use WebAuthn/FIDO2 cryptographic credentials bound to the domain (`github.com`), preventing phishing attacks and streamlining secure sign-in without a traditional password + separate OTP code.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  },
  {
    id: 184,
    domain: DOMAINS.DOMAIN_6,
    type: "single",
    question: "You are viewing a repository on GitHub.com and want to quickly edit a typo in a documentation file using a full VS Code-style browser interface without spinning up a billable cloud container. What is the fastest option?",
    options: [
      "Press the `.` (period) key on the repository page to launch the `github.dev` web-based editor.",
      "Create a new 16-core GitHub Codespace and run `npm install` in the terminal.",
      "Clone the repository locally, install Docker Desktop, and build a custom dev container.",
      "Configure a GitHub Actions workflow with `workflow_dispatch` to rewrite the file."
    ],
    correctAnswer: [0],
    explanation: "Pressing `.` on any GitHub repository (or replacing `github.com` with `github.dev` in the URL) opens the free, lightweight `github.dev` web editor in seconds with zero container startup time or compute charges.",
    source: "Microsoft Learn GH-900 & GitHub Docs"
  }
];
