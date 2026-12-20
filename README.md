# Playwright CLI + Cucumber Agent

This project shows how to use an AI agent (IBM Bob) to automate a website in two steps:

1. **Explore first.** The agent opens a real browser with `playwright-cli` and runs each step of a Cucumber `.feature` file by hand.
2. **Write the code after.** Once it has seen how the page really works, it writes the page objects and step definitions (TypeScript + Cucumber + Playwright).

The example in this repo tests the login page of [Sauce Demo](https://www.saucedemo.com).

---

## 1. What you need

| Tool | Why |
|---|---|
| Node.js 18+ and npm | Runs everything |
| IBM Bob (IDE) | Hosts the agent and the skill |
| Git (optional) | Version control |

Check Node:

```bash
node --version
npm --version
```

---

## 2. Install everything

### 2.0 First: install `playwright-cli` and check it works

Run these two commands before anything else:

```bash
npm install -g @playwright/cli@latest
playwright-cli --help
```

The first command installs the `playwright-cli` command on your machine. The second one prints the list of commands. If you see the list, the install worked.

### 2.1 Install the project packages

From the project folder:

```bash
npm install
```

This installs what is already listed in `package.json`:

| Package | What it does |
|---|---|
| `@playwright/cli` | The `playwright-cli` command the agent uses to drive the browser |
| `@playwright/test` | Playwright library (browser control and `expect`) |
| `@cucumber/cucumber` | Runs the `.feature` files |
| `tsx` / `ts-node` / `typescript` | Lets Node run TypeScript |
| `@types/node` | Node type definitions |

Starting from an empty folder instead? Run:

```bash
npm init -y
npm install -D @playwright/test @cucumber/cucumber tsx ts-node typescript @types/node
npm install @playwright/cli
```

### 2.2 Check the `playwright-cli` version

The agent runs commands like `playwright-cli open ...`, so the command must be available everywhere (see step 2.0):

```bash
playwright-cli --version
```

If you do not want a global install, use the local one instead: `npx playwright cli <command>` (needs Playwright 1.59 or newer).

### 2.3 Install the browsers

```bash
npx playwright install chromium
# or, using the CLI:
playwright-cli install-browser chromium
```

### 2.4 Install the `playwright-cli` skill

A skill is a `SKILL.md` file that teaches the agent all `playwright-cli` commands. It lives here:

```
.claude/skills/playwright-cli/SKILL.md
```

To install the skill files into the project, run once from the project root:

```bash
playwright-cli install --skills
```

This creates `.claude/skills/playwright-cli/`. Use `--skills=agents` for the `agents` layout, or add `--global` to install into your home directory instead of the project.

You can check the skill works by asking Bob:

```text
/playwright-cli go to google.com and take a screenshot
```

Bob will run `playwright-cli open`, `screenshot` and `close`, and save an image in the project.

> A skill is **not a script**. It gives the agent the list of commands, and the agent runs them for the task you describe.

In Bob Settings > Skills, make sure **Allow Bob to use this skill** is turned on.

---

## 3. Project structure

```
.
├── .bob/custom_modes.yaml     # The agent (custom Bob mode)
├── .claude/skills/playwright-cli/  # The playwright-cli skill
├── features/
│   └── loginSauce.feature     # Gherkin scenarios
├── pages/
│   └── LoginPage.ts           # Page object
├── src/
│   ├── steps/loginSauce.steps.ts   # Step definitions
│   └── support/
│       ├── world.ts           # Shared state per scenario
│       └── hooks.ts           # Browser start / stop, screenshot on failure
├── tests/example.spec.ts      # Default Playwright Test example (not used by Cucumber)
├── cucumber.js                # Cucumber config
├── tsconfig.json              # TypeScript config
└── package.json
```

### Key config files

`cucumber.js` tells Cucumber where the features and code are, and how to read TypeScript:

```js
module.exports = {
    default: {
        paths: ['features/**/*.feature'],
        requireModule: ['tsx/cjs'],
        require: ['src/**/*.ts'],
    },
};
```

`package.json` has a script to run the tests:

```json
"scripts": {
  "test:cucumber": "cucumber-js"
}
```

---

## 4. The agent

The agent is a **custom mode** in Bob, defined in [`.bob/custom_modes.yaml`](.bob/custom_modes.yaml).

- **Name:** Playwright Agent (slug `playwright-agent`)
- **Scope:** this workspace only
- **Tools it can use:** read files, edit files, run commands, use skills, update the todo list

The agent follows this workflow for each `.feature` file:

```mermaid
flowchart TD
    A[Read the .feature file] --> B[Load the playwright-cli skill]
    B --> C[Run each scenario by hand in a real browser]
    C --> D[Record locators and expected results]
    D --> E[Write page objects and step definitions]
    E --> F[Run cucumber-js]
    F -->|Failure| C
    F -->|Pass| G[Final report]
```

1. **Read** the feature file and list the scenarios.
2. **Load** the `playwright-cli` skill.
3. **Explore** every Given / When / Then step in a real browser (`open`, `snapshot`, `fill`, `click`, `generate-locator`, `eval`).
4. **Write** page objects (`pages/`), step definitions (`src/steps/`) and hooks (`src/support/`).
5. **Verify** by running `npx cucumber-js`. Failures are fixed by looking at the page again, never with sleeps or fixed waits.
6. **Report** what was explored, which files were created, and any problems in the scenarios.

If a step in the feature does not match what the app really does, the agent tells you and does not silently change your feature file.

---

## 5. How to use it

### Step 1: Write (or choose) a feature file

Example: [`features/loginSauce.feature`](features/loginSauce.feature)

```gherkin
Feature: Login

    Background:
        Given the user is on the Sauce Demo login page

    Scenario: Login fails when password is empty
        When the user logs in with username "standard_user" and "" as password
        Then the error "Epic sadface: Password is required" is displayed
```

### Step 2: Switch to the agent

In the Bob chat, open the mode picker and select **Playwright Agent**.

### Step 3: Ask it to automate the feature

```text
Automate features/loginSauce.feature against https://www.saucedemo.com
```

Bob will first run the scenarios in a browser, then generate the code, then run the tests.

### Step 4: Watch what the agent is doing

The agent starts the dashboard by itself. Right after it opens the browser with `playwright-cli open`, it runs:

```bash
playwright-cli show
```

The dashboard shows the browser sessions the agent opened, so you can follow each action live. When the agent finishes its whole task (exploring, writing the code and running the tests), it closes the browser and stops the dashboard with `playwright-cli show --kill`. It does this even if the task ends early or fails.

You can also run `playwright-cli show` yourself in a terminal at any time.

Other options:

```bash
playwright-cli show --port=0     # run as a server on a random port
playwright-cli show --annotate   # annotation mode: draw on the page and leave comments for the agent
playwright-cli show --kill       # stop the dashboard
```

### Step 5: Run the tests yourself

```bash
npm run test:cucumber
```

Useful variations:

```bash
# one feature file
npx cucumber-js features/loginSauce.feature

# only scenarios with a tag
npx cucumber-js --tags "@positive"

# see the browser window
HEADED=1 npm run test:cucumber
```

By default the browser runs headless. Set `HEADED=1` to watch it.

---

## 6. Handy `playwright-cli` commands

The agent uses these. You can also run them yourself.

```bash
playwright-cli open https://www.saucedemo.com   # open a browser
playwright-cli snapshot                         # list page elements with refs (e1, e2...)
playwright-cli fill e3 "standard_user"          # type in a field
playwright-cli click e6                         # click an element
playwright-cli --raw generate-locator e3        # get a stable Playwright locator
playwright-cli screenshot --filename=page.png   # save a screenshot
playwright-cli console                          # browser console messages
playwright-cli close                            # close the browser
```

Every action prints the equivalent Playwright code ("Ran Playwright code"). The agent copies this into the page objects and steps.

---

## 7. Troubleshooting

| Problem | Fix |
|---|---|
| `playwright-cli: command not found` | Run `npm install -g @playwright/cli@latest`, or use `npx playwright cli ...` |
| Browser not found | Run `npx playwright install chromium` |
| The agent does not show in the mode picker | Check `.bob/custom_modes.yaml`. A bad slug, a duplicate slug or a wrong group name makes Bob drop the file. Slugs allow letters, numbers and dashes only. |
| The skill is not used | Turn on **Allow Bob to use this skill** in Bob Settings > Skills, or call it with `/playwright-cli` |
| `Undefined. Implement with the following snippet` | A step in the feature has no matching step definition. Ask the agent to generate it. |
| TypeScript errors when running Cucumber | Check `cucumber.js` has `requireModule: ['tsx/cjs']` and `tsx` is installed |

---

## 8. Quick summary

1. `npm install -g @playwright/cli@latest`, then `playwright-cli --help` to check it.
2. `npm install`, then `npx playwright install chromium`.
3. Make sure the `playwright-cli` skill is in `.claude/skills/playwright-cli/`.
4. Write a `.feature` file in `features/`.
5. Pick the **Playwright Agent** mode in Bob and ask it to automate the feature.
6. The agent runs `playwright-cli show` for you, so you can watch it work (or run it yourself).
7. Run `npm run test:cucumber`.
