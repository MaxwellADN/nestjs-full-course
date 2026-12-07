# Video 3: Creating the first Nest.js project

Goal: a fresh Nest.js project, `nest-concepts`, used to test the concepts of the course one by one.

## 1. Install the Nest CLI

```bash
npm install -g @nestjs/cli
nest --version
```

The version is printed when the CLI is installed correctly (recorded with Nest CLI 12.0.15).

## 2. Create the project

```bash
nest new nest-concepts
```

Answers given to the questions: package manager `npm`, `@nestjs/observe` no, agent skills none.
Nest generates the whole base structure and installs the dependencies.

## 3. Explore the project structure

Open the folder in Visual Studio Code (`code nest-concepts`). The important files are in `src`:

| File | Role |
| --- | --- |
| `main.ts` | Entry point of the application |
| `app.module.ts` | Root module |
| `app.controller.ts` | Main controller |
| `app.service.ts` | Main service |

Each of these files is detailed in the next videos.

## 4. Start the project

In a terminal opened in Visual Studio Code:

```bash
npm run start:dev
```

This starts the application in development mode with automatic reloading (`nest start --watch`).
Once it is running, open <http://localhost:3000>: the page shows `Hello World!`.
