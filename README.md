<<<<<<< HEAD
﻿# PulseTrack — Phase 1

PulseTrack is a product analytics platform built with Angular, Java, Spring Boot, and PostgreSQL. Phase 1 sets up a local modular-monolith foundation; Kafka and Redis come later.

## 1. Install the Windows tools

Open **Windows Terminal or PowerShell as Administrator**. These commands use WinGet and may ask Windows to approve installers. If WinGet is unavailable, use the official download links below instead.

```powershell
winget install --exact --id EclipseAdoptium.Temurin.21.JDK
winget install --exact --id OpenJS.NodeJS.LTS
winget install --exact --id Git.Git
winget install --exact --id Docker.DockerDesktop
winget install --exact --id Microsoft.VisualStudioCode
winget install --exact --id Apache.Maven
```

Official downloads: [Temurin JDK 21](https://adoptium.net/temurin/releases/?version=21), [Node.js LTS](https://nodejs.org/en/download), [Git for Windows](https://git-scm.com/download/win), [Docker Desktop](https://docs.docker.com/desktop/setup/install/windows-install/), [VS Code](https://code.visualstudio.com/Download), [Maven](https://maven.apache.org/download.cgi).

For Docker Desktop on Windows, enable the WSL 2 backend when prompted. Restart Windows if the installer requests it. Then launch Docker Desktop and wait until it reports that its engine is running.

Close and reopen VS Code/PowerShell after installation so PATH changes are picked up. Verify:

```powershell
java -version
node --version
npm --version
git --version
mvn --version
docker --version
docker compose version
code --version
```

Expected major versions: Java 21, Node 24 or 26 LTS, npm bundled with Node, Git 2.x, Maven 3.9+, Docker Compose v2. Angular 22 supports current Node LTS lines; the generated frontend pins Angular CLI 22.

## 2. Configure VS Code

Open VS Code, press `Ctrl+Shift+X`, and install these extensions by searching their names:

- Extension Pack for Java (`vscjava.vscode-java-pack`)
- Angular Language Service (`Angular.ng-template`)
- Docker (`ms-azuretools.vscode-docker`)

Open the repository folder in VS Code with `code .` from this directory.

## 3. Start PostgreSQL

From the repository root:

```powershell
docker compose up -d db
docker compose ps
```

Wait until the database health is `healthy`. PostgreSQL is published on port `5432` with local-only development credentials (`pulsetrack` / `pulsetrack_dev`). These are placeholders for local development; do not reuse them in a shared or deployed environment.

## 4. Run the Spring Boot API

```powershell
cd backend
mvn spring-boot:run
```

The first run downloads Maven dependencies. Check <http://localhost:8080/api/health> for a JSON response showing `status: UP`. Keep this terminal open while using the API.

## 5. Create and run the Angular app

In a second terminal, return to the repository root and run:

```powershell
npx @angular/cli@22 new pulsetrack-web --directory frontend --routing --style scss --skip-git --ssr=false
```

If Angular asks about sharing anonymous usage data, choose `No`. Then run:

```powershell
cd frontend
npm start
```

Open <http://localhost:4200>. The UI and API run separately at this stage; connecting them through a development proxy is a follow-up step.

## Stop local services

Stop PostgreSQL and keep its data:

```powershell
docker compose down
```

Only if you intentionally want to erase the local database and start fresh:

```powershell
docker compose down --volumes
```

## Secrets

No real credentials belong in Git. `backend/.env.example` documents the environment variable names only. The Compose credentials are explicitly local development values. Use environment variables or an untracked `.env` file for any non-local secret, and never commit it.
=======
# PulseTracker
Pulse tracker to Track events of a website
>>>>>>> a2e4d3f7267f6958c203557ed3e9f8061470c32f
