# DevFlow Demo Commands

**Exact commands to reproduce the hackathon demo flow.**

---

## 🎬 PHASE 1: Initial Scaffold

```bash
# Clone the repository
git clone <your-repo-url>
cd devflow

# Install dependencies
npm install

# Verify installation
npm run build
npm run lint
```

**Expected**: Build succeeds, linter shows no errors.

---

## 🧪 PHASE 2: Run Tests (Baseline)

```bash
# Run all tests
npm test
```

**Expected**: 1 test passes (hello.test.ts), 1 test FAILS (failing.test.ts).

**Output snippet**:
```
PASS  tests/hello.test.ts
FAIL  tests/failing.test.ts
  ● sum function adds two numbers
    expect(received).toBe(expected)
    Expected: 5
    Received: 4
```

---

## 🤖 PHASE 3: GitHub Copilot CLI Diagnosis

**Use GitHub Copilot CLI to diagnose the failing test:**

```bash
# Ask Copilot to diagnose test failures
gh copilot suggest "diagnose why npm test is failing"
```

**Expected Copilot response**: Identifies that `failing.test.ts` expects `sum(2,2)` to be 5, but it returns 4.

---

## 🔧 PHASE 4: Copilot Proposes Fix

```bash
# Ask Copilot to propose a fix
gh copilot suggest "fix the failing test in tests/failing.test.ts"
```

**Expected Copilot suggestion**: Change `toBe(5)` to `toBe(4)` in line 19 of `tests/failing.test.ts`.

---

## 🌿 PHASE 5: Create PR with Fix

```bash
# Create a new branch
git checkout -b fix/correct-sum-test

# Apply Copilot's suggested fix manually or via CLI
# Edit tests/failing.test.ts: change .toBe(5) to .toBe(4)

# Verify fix
npm test

# Commit and push
git add tests/failing.test.ts
git commit -m "fix(tests): correct expected value in sum test"
git push origin fix/correct-sum-test

# Create PR
gh pr create --title "Fix: Correct sum test expectation" --body "Fixes the failing test by correcting expected value from 5 to 4."
```

**Expected**: All tests now pass. PR created successfully.
