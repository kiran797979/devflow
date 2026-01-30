PR Link: https://github.com/kiran797979/devflow/pull/1


# DevFlow Demo Checklist for Judges

**What to watch for in the demo recording.**

---

## 📍 Key Timestamps to Watch

| Timestamp | Action | What to Look For |
|-----------|--------|------------------|
| 0:00-0:30 | Initial setup | `npm install`, `npm test` showing 1 pass, 1 fail |
| 0:30-1:00 | Copilot diagnosis | CLI command: `gh copilot suggest "diagnose test failures"` |
| 1:00-1:30 | Copilot suggests fix | CLI identifies wrong expectation (5 instead of 4) |
| 1:30-2:00 | Apply fix | Edit `tests/failing.test.ts` or use Copilot to apply |
| 2:00-2:30 | Verify fix | `npm test` shows all tests passing |
| 2:30-3:00 | Create PR | `gh pr create` with descriptive title/body |

---

## 🎯 Critical Copilot CLI Prompts Used

1. **Diagnosis**:
   ```
   gh copilot suggest "diagnose why npm test is failing"
   ```

2. **Fix Proposal**:
   ```
   gh copilot suggest "fix the failing test in tests/failing.test.ts"
   ```

3. **PR Creation**:
   ```
   gh pr create --title "Fix: Correct sum test expectation" --body "..."
   ```

---

## 📂 Artifacts Location

- **CLI Transcripts**: `transcripts/` folder
- **Demo Recording**: `demo/` folder (asciinema or GIF)
- **Exact Commands**: `scripts/demo-commands.md`

---

## ✅ Success Criteria

- [ ] Copilot correctly identified the failing test
- [ ] Copilot proposed the correct fix (toBe(4) not toBe(5))
- [ ] All tests pass after applying fix
- [ ] PR created with meaningful commit message
- [ ] Demo is reproducible via `scripts/demo-commands.md`
