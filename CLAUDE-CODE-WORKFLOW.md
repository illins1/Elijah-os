# Claude Code + OJ Workflow (No Video Required)

## Purpose
Use ChatGPT (OJ) for planning, repository inspection, architecture, code drafting, documentation, and safe GitHub commits. Keep Claude Code for tasks where its terminal agent is especially useful: running commands, installing dependencies, editing across many files in a checked-out workspace, running tests/builds, inspecting logs, and debugging runtime issues.

## Important distinction
There is no legitimate switch that makes Claude Code unlimited or bypasses Anthropic usage limits. Avoid "free Claude API" proxy schemes that ask for credentials, route private code through unknown services, or promise unlimited access. Use the account and usage allowance you actually have.

## Best low-friction workflow
1. OJ inspects the repo and prepares a small, scoped change on a separate development branch.
2. OJ commits code/docs to that branch; production `main` remains untouched.
3. When Claude is available, open the same branch in Claude Code and ask it to inspect, run tests, and report issues. Do not ask it to rewrite working modules wholesale.
4. Claude reports test output and proposed fixes. OJ can review code/diffs and prepare follow-up commits.
5. Elijah reviews the preview/diff and explicitly approves any merge or deployment.
6. Keep Claude for terminal-only work; do not spend Claude usage on writing specs, brainstorming, captions, or straightforward code edits that OJ can handle.

## Android options
- **Supported / simplest:** use Claude's Android app for cloud sessions if the user's plan includes them. Cloud sessions consume the plan's normal usage allowance; they are not an unlimited-free bypass.
- **Unofficial local route:** community Termux/Proot/Android compatibility methods exist, but Android is not an officially supported Claude Code platform. Device compatibility, battery/background limits, storage, sign-in, and updates can break the setup.
- Before attempting a phone-local install, check CPU architecture with `uname -m` in Termux. The current community guide requires 64-bit ARM (`aarch64`) for its current path. Do not run a remote install script blindly; inspect it first.
- The user's exact phone model and architecture must be checked before selecting a route. Do not assume every Android phone can run it.

## Candidate community guide to inspect (not an official Anthropic product)
https://github.com/ferrumclaudepilgrim/claude-code-android
Read its prerequisites, security notes, install steps, and compatibility evidence before running anything. Prefer the official Claude app/cloud workflow if local support is uncertain.

## Claude Code handoff prompt
```text
Work only on branch oj/command-center-buildout-2026-12-09.
Do not merge to main, deploy, publish, send messages, activate payments, or change account settings.
First inspect the existing code and this branch's buildout documents.
Preserve working TAPSAG gift flow, existing theme controls, mobile Command Center, and all existing data.
Run available tests/build checks and report exact commands, outputs, failures, and files changed.
Do not rewrite existing modules wholesale. Ask before any destructive or production-impacting action.
```
