# DevFlow 🚀

**A production-ready Node.js + TypeScript demo showcasing GitHub Copilot CLI capabilities: scaffold → test → diagnose → fix → PR.**

Built for the GitHub Copilot CLI Hackathon.

---

## 📋 What This Demo Shows

This project demonstrates a complete development workflow where GitHub Copilot CLI:

1. **Scaffolds** a TypeScript + Express project
2. **Runs tests** to establish baseline (1 passing, 1 intentionally failing)
3. **Diagnoses** the failing test using natural language
4. **Proposes a fix** with exact code changes
5. **Creates a PR** with proper commit message and description

---

## 🏗️ Architecture

```
devflow/
├── src/
│   ├── index.ts           # Express app entry
│   └── routes/
│       ├── hello.ts       # GET /hello (working)
│       └── todos.ts       # POST /todos (skeleton)
├── tests/
│   ├── hello.test.ts      # ✅ Passing test
│   └── failing.test.ts    # ❌ Intentionally failing test (for demo)
├── scripts/
│   └── demo-commands.md   # Reproducible CLI commands
└── demo/
    └── demo-checklist.md  # Judge-facing evaluation guide
```

---

## ⚡ Quick Start

### Prerequisites

- Node.js >= 18.0.0
- npm or yarn
- GitHub CLI (`gh`) with Copilot extension

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd devflow

# Install dependencies
npm install

# Build the project
npm run build
```

### Run the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

Visit: `http://localhost:3000/hello`

**Expected response**:
```json
{
  "message": "hello world"
}
```

---

## 🧪 Testing

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

**Expected output**:
- ✅ `tests/hello.test.ts`: **PASSES** (verifies GET /hello works)
- ❌ `tests/failing.test.ts`: **FAILS** (intentionally expects 2+2=5)

---

## 🎬 Demo Flow (For Judges)

Follow these steps to reproduce the demo:

1. **See exact commands**: `scripts/demo-commands.md`
2. **Watch key moments**: `demo/demo-checklist.md`
3. **Review CLI transcripts**: `transcripts/` folder

### Why the Test Fails

`tests/failing.test.ts` contains:
```typescript
expect(sum(2, 2)).toBe(5); // WRONG: Should be 4!
```

This is **intentional** to demonstrate Copilot's ability to:
- Detect logical errors
- Propose correct fixes
- Generate meaningful commit messages

---

## 🛠️ Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with ts-node |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Run compiled production build |
| `npm test` | Run Jest test suite |
| `npm run lint` | Run ESLint on TypeScript files |
| `npm run lint:fix` | Auto-fix ESLint issues |

---

## 📦 Tech Stack

- **Runtime**: Node.js 18+
- **Language**: TypeScript (strict mode)
- **Framework**: Express 4.x
- **Testing**: Jest + ts-jest + supertest
- **Linting**: ESLint + @typescript-eslint
- **CI/CD**: GitHub Actions

---

## 📄 License

MIT

---

## 🤝 Contributing

This is a hackathon demo project. For improvements, open an issue or PR!

---

**Built with ❤️ and GitHub Copilot CLI**
