# DevFlow: GitHub Copilot CLI for Complete Development Workflows

**Hackathon Submission Template for DEV.to**

---

## 📝 Title

DevFlow: Scaffold → Test → Diagnose → Fix → PR with GitHub Copilot CLI

---

## 🎯 Summary (50 words)

DevFlow demonstrates GitHub Copilot CLI orchestrating a complete development workflow: scaffolding a TypeScript project, running tests, diagnosing failures using natural language, proposing fixes, and creating pull requests—all from the terminal. Judges can reproduce the entire flow via exact CLI commands.

---

## 🚀 What I Built

A production-grade Node.js + TypeScript + Express REST API that showcases GitHub Copilot CLI's ability to:

1. **Scaffold** a full-stack project with tests, linting, CI/CD
2. **Run tests** and detect failures (1 passing, 1 intentionally failing)
3. **Diagnose** why tests fail using natural language prompts
4. **Propose fixes** with exact code changes
5. **Create PRs** with meaningful commit messages

**Key Features**:
- TypeScript strict mode for production quality
- Jest + supertest for API testing
- GitHub Actions CI for automated testing
- Intentionally failing test to showcase diagnosis flow
- Complete demo scripts and judge checklists

---

## 🤖 How GitHub Copilot CLI Helped

### Key Copilot CLI Interactions

1. **Test Diagnosis**:
   ```bash
   gh copilot suggest "diagnose why npm test is failing"
   ```
   → Copilot identified the logical error: `expect(sum(2,2)).toBe(5)` should be `toBe(4)`

2. **Fix Proposal**:
   ```bash
   gh copilot suggest "fix the failing test in tests/failing.test.ts"
   ```
   → Copilot provided the exact line change needed

3. **PR Creation**:
   ```bash
   gh pr create --title "Fix: Correct sum test expectation"
   ```
   → Automated PR with descriptive commit message

### Impact

- **Reduced diagnosis time** from minutes to seconds
- **Accurate fix proposals** without manual debugging
- **Streamlined PR workflow** with auto-generated descriptions

---

## 🎥 Demo Link

[Insert asciinema or YouTube link here]

---

## 📂 Repository

[Insert GitHub repo URL here]

---

## 🔑 Key CLI Prompts Used

1. `gh copilot suggest "diagnose why npm test is failing"`
2. `gh copilot suggest "fix the failing test in tests/failing.test.ts"`
3. `gh pr create --title "Fix: Correct sum test expectation"`

---

## 📸 Screenshots

[Add screenshots of:]
1. Test failure output
2. Copilot diagnosis
3. Copilot fix proposal
4. All tests passing after fix
5. Created PR

---

## 🏆 Why This Matters

This demo proves GitHub Copilot CLI can handle **end-to-end development workflows**, not just code suggestions. It shows how AI can assist with:
- Understanding test failures
- Proposing contextual fixes
- Automating Git workflows
- Reducing context-switching between tools

Perfect for developers who live in the terminal! 🚀
