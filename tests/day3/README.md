# Day 3 · AI-assisted and agentic automation

Put the tests you generate today in this folder.

| Block | Slide | What goes here |
|---|---|---|
| 09:50 Prompt-off | 9 | `favourites.spec.ts` (or `profile-phone.spec.ts` for the backup task) |
| 10:50 Playwright MCP | 13 | the journey your agent explored, e.g. `cheapest-saw.spec.ts` |
| 11:40 Test Agents | 15 | tests the Generator writes from `specs/*.md` |

Setup:
- `.vscode/mcp.json` already starts the Playwright MCP server (version pinned).
- `npx playwright init-agents --loop=vscode` creates the agent files (check `--help` for other clients).
- `tests/seed.spec.ts` is where the Planner starts.

House rules still apply: our page objects and fixtures, `getByRole`/`getByTestId`, web-first assertions,
no `waitForTimeout`, unique test data, never place an order. **AI can propose. A human approves.**
