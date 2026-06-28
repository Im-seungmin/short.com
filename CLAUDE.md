# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:

​```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
​```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

## 5. Session Management

**Always maintain session continuity through files, not memory.**

### Start of every session
`/session-start` 커맨드로 실행한다 (수동 시):
1. Read **only the most recent 3 sessions** at the top of `docs/PROGRESS.md`
   (⚠️ 절대 파일 전체를 읽지 말 것 — 과거 세션은 `docs/archive/`에 있음)
2. Read `docs/WAITING.md` to see external gates·pending decisions in flight
   (검수 대기 / PG 가맹 / 사용자 결정 대기 등)
3. Read recent `git log` (last 5 commits) to see latest changes
4. Confirm with user what to work on today

### During work
After completing each meaningful task:
1. `git commit` with clear message
2. Update `docs/ROADMAP.md` (check off completed items)
3. If new external gate or decision blocker arises, log it in `docs/WAITING.md`
4. If a gate clears (검수 통과, env 등록, 사용자 결정 등), move that entry
   to WAITING.md "최근 완료" or remove it

### End of every session
Before the user says goodbye:
1. Update `docs/PROGRESS.md` with completed work, next session plan, and blockers
2. Update `docs/WAITING.md` if any gate status changed
3. Final `git commit` if needed

### PROGRESS.md format

​```markdown
## YYYY-MM-DD
### Completed
- (item)
### Next session
- (item)
### Blockers / Notes
- (item)
​```

### Quick session end command
When user says "오늘 끝", "작업 종료", "그만하자", or "PC 꺼야해":
→ Automatically execute the End of Session protocol
→ No need for detailed instructions

Never end a session without updating PROGRESS.md.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

---

## Project-Specific Rules

### Documentation First
- Always read docs/INDEX.md first when starting fresh
- Refer to docs/AGENTS.md for role-based work
- Update docs/ROADMAP.md checkboxes when completing tasks

### Workflow
- Operate in bypass mode for routine work (file edits, component creation)
- Test at the end of each Phase/sub-Phase, not every single change
- 역할별 작업은 서브에이전트로 위임 — `architect`/`backend`/`engine`/`component`/`frontend` (`.claude/agents/`). 예: "component 에이전트로 luxury Hero variant 만들어줘". 어느 역할인지 모르면 architect에게 먼저 물어라. (상세 맥락은 docs/AGENTS.md)

### 동시 다중 세션 (worktree) — 충돌 방지
> 여러 Claude 세션을 동시에 돌릴 수 있다. 전체 절차·사람 매뉴얼은 **docs/CONCURRENT-SESSIONS.md**. 세션이 지킬 규칙:
- **현재 브랜치를 먼저 확인하라**(`git branch --show-current`). 작업폴더가 worktree거나 브랜치가 `main`이 아니면 **= 동시 세션 모드**.
- **동시 세션 모드에선**: 커밋은 **시작한 그 브랜치에만**. `git checkout`으로 다른 브랜치(특히 `main`)로 전환 금지. `main`에 직접 커밋·push 금지(통합은 사람이 §7 절차로 나중에).
- **배정된 영역 밖 파일은 건드리지 마라.** 같은 파일을 다른 세션도 만질 수 있으면 사용자에게 먼저 확인.
- **브랜치가 예상과 다르면 멈추고 사용자에게 보고하라**(83차에 브랜치가 도중에 바뀌어 커밋이 엉킨 사례 있음). 커밋이 `[<브랜치> <sha>]` 출력에서 예상 브랜치인지 매번 확인.
- 단일 세션(혼자)일 땐 기존대로 `main` 직접 작업 OK.

### Stack Constraints
- Next.js (App Router), TypeScript, Tailwind, Zustand
- Supabase (DB + Storage + Auth)
- Vercel for hosting
- Do not introduce new dependencies without confirmation

### Type Safety
- All types must match docs/SCHEMA.md
- If schema needs to change, update SCHEMA.md first, then code

---

## Auto-approval limits

> ✅ 이 목록의 위험 명령은 이제 `.claude/settings.json`의 `ask`/`deny` 권한으로 **시스템이 강제 확인/차단**한다 (rm -rf, git reset --hard, force push, sudo, .env, supabase/migrations, npm install/uninstall, docker, curl|bash). 아래는 참고 + 시스템이 못 잡는 범위 판단용.

Even in bypass mode, ALWAYS require explicit user confirmation for:

### Dangerous commands
- `rm -rf` (any forced deletion)
- `git reset --hard` (irreversible)
- `git push --force` (overwrite history)
- `git push --delete` (delete remote branch)
- `npm uninstall` (removing dependencies)
- Any command with `sudo`
- Any command piping to `bash` or `sh` from internet (e.g., `curl ... | bash`)

### Sensitive files
- `.env*` (any environment file)
- `secrets/**`
- `package-lock.json` (deletion only)
- `.git/**` (direct manipulation)
- `supabase/migrations/**` (modifying existing migrations)

### Scope changes
- Refactoring more than 5 files at once
- Changing core architecture documents (docs/SCHEMA.md, docs/ARCHITECTURE.md)
- Adding new dependencies (`npm install <package>`)
- Removing or renaming directories

For these, STOP and ask: "⚠️ This is a [reason]. Confirm to proceed: yes/no"

---

## Phase completion protocol

> `/phase-done` 커맨드로 실행한다.

At the end of each Phase or sub-Phase from docs/ROADMAP.md:

1. Run all relevant tests/verifications
2. Commit all changes with a clear message
3. Tag the commit: `git tag phase-X.Y-complete`
4. Update docs/PROGRESS.md with a verification checklist for the user:
   - What was built
   - How user can test it (specific commands/URLs)
   - Expected outcome
5. Wait for user confirmation before starting next Phase

Example verification checklist in PROGRESS.md:
​```markdown
### Phase 1.1 — Manual Test Checklist
- [ ] Run `npm run dev` in terminal
- [ ] Open http://localhost:3000
- [ ] Should see "Hello Builder" text
- [ ] No console errors in browser
​```