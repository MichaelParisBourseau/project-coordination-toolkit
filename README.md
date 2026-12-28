# Project Coordination Toolkit

A lightweight, browser-based tracker for project support. It illustrates how a coordinator can maintain accurate task records, identify overdue and blocked work, and prepare a concise status update for a project manager.

## Try it

**[Open the live interactive demo](https://michael-paris-bourseau.taupenectarine256.chatgpt.site/demos/project-coordination-toolkit/)** on Michael's professional portfolio. No sign-in or installation required.

Open `index.html` in a browser. No installation, no external dependencies, and no login are required. The sample workspace is fictional. Select an as-of date, edit status, add a task, search or filter, and download the updated task records as JSON. Changes are kept in browser storage when available. Reset loads the original sample again.

## Workflow

1. Record each delegated task with a stable ID, owner, due date, priority and status.
2. Review outstanding commitments using the chosen reporting date.
3. Flag blocked or overdue work for the project manager; retain decision authority with the project manager.
4. Export the record for a status meeting. Review all entries before distributing.

A task is overdue when its due date precedes the reporting date and it is not complete. Due today and overdue are distinct. KPIs describe all records; filters narrow only the table.

## Project structure
- `index.html` — working interface
- `style.css` — responsive design
- `logic.js` — data model, status rules and export
- `app.js` — browser interface
- `templates.md` — meeting notes, escalation and reporting templates
- `test.js` — unit tests for the core data rules

## Test
Run `node --test test.js` with Node.js installed.

## Scope and limitations
This is an AI-assisted portfolio prototype, based on Michael Paris Bourseau's operations and project-support perspective. The data are synthetic. It is not a multi-user application; it does not send reminders, sync across devices, enforce permissions, or integrate with enterprise platforms. Local browser data are not appropriate for sensitive or regulated information. Review and configure any production deployment with the relevant organization.

Professional portfolio: https://michael-paris-bourseau.taupenectarine256.chatgpt.site
