# Workflow — AI Operating System

> Bản trình bày (presentation) một trang về **engineering workflow** mà project
> này (Inventory Badge) đã đi qua. Mỗi stage là một **cổng (gate)**, không phải
> gợi ý — có thể đi nhanh, nhưng không được bỏ stage nào.

---

## Pipeline

```
REQUEST
    │
    ▼
DISCOVER
    │
    ▼
BUILD CONTEXT
    │
    ▼
SPECIFICATION
    │
    ▼
TASK BREAKDOWN
(A/B/C + XS/S/M/L)
    │
    ▼
DECISION
(if needed)
    │
    ▼
IMPLEMENTATION PLAN
    │
    ▼
TEST DESIGN
    │
    ▼
TDD LOOP
(TEST → FAIL → CODE → PASS)
    │
    ▼
SELF REVIEW
    │
    ▼
QA
    │
    ▼
QUALITY GATES
    │
    ▼
UPDATE DOCUMENTATION
    │
    ▼
SHIP
```

---

## 1. Discover

AI phải **hiểu project trước**. Không được code ngay.

Đọc:

- Architecture
- Feature Registry
- Specs
- ADR
- Existing Code
- Existing Tests

> **Mục tiêu:** Hiểu trước khi làm.

## 2. Build Context

AI **tự xây dựng context**, không phụ thuộc vào prompt.

Ví dụ:

- module liên quan
- reusable code
- coding standard
- dependency

> **Mục tiêu:** Context > Prompt.

## 3. Specification First

Không code nếu chưa có:

- Goal
- Scope
- Acceptance Criteria
- Edge Cases

> Nếu requirement chưa rõ → **STOP**. Không đoán.

## 4. Task Breakdown

AI chia việc theo **Priority** và **Complexity**.

**Priority**

| Code | Ý nghĩa |
|------|---------|
| **A** | Quick Wins |
| **B** | Core Feature |
| **C** | Decision Required — *không làm khi chưa được duyệt* |

**Complexity:** `XS` · `S` · `M` · `L` · `XL`

## 5. Decision

Nếu thay đổi ảnh hưởng **Architecture / Database / API / Trade-off**:

> → Tạo **ADR** → Đợi quyết định. **Không đoán.**

## 6. TDD

```
TEST → FAIL → CODE → PASS
```

Rule:

- Test trước.
- Code tối thiểu để pass.
- **Không sửa test để pass.**

## 7. Self Review

Sau khi code, AI **đổi vai** và review độc lập từng góc nhìn:

```
Developer → Reviewer → Architect → QA → Release Manager
```

Mỗi vai review riêng, với một mandate khác nhau.

## 8. QA

Kiểm tra:

- Regression
- API
- Queue / Worker
- Permission
- Shopify Flow
- Edge Cases

## 9. Quality Gates

**Không được tạo PR nếu còn lỗi.**

Backend:

```bash
make lint
make test
make security
make build
```

Frontend:

```bash
yarn lint
yarn test:run
yarn build
```

Bắt buộc:

- ✅ Test pass
- ✅ Lint pass
- ✅ Build pass
- ✅ Docs updated

## 10. Documentation

Task **chưa hoàn thành** nếu chưa update:

- Spec
- ADR
- Task
- README
- API Docs

---

## Nguyên tắc cốt lõi

**Think Before Coding** — Hiểu trước khi code. **Context > Prompt**: AI mạnh nhờ
context, không phải prompt dài.

**Reuse First** — Ưu tiên dùng lại code. **Duplicate logic = Bug.**

**Small Iterations** — PR nhỏ → review dễ, rollback dễ.

---

## Project này đã đi qua workflow như thế nào

| Stage | Bằng chứng trong repo |
|-------|------------------------|
| Specification | [`docs/feature-spec.md`](docs/feature-spec.md) — AC1–AC9 |
| Decision | [ADR 0001–0004](.ai/decisions/) |
| Test Design | [`docs/test-design.md`](docs/test-design.md) |
| TDD | 62 Vitest tests (domain → backend → web reducer → Polaris) |
| Self Review + QA | [`docs/qa-and-review.md`](docs/qa-and-review.md) — 5 persona |
| Quality Gates | `npm test` · `npm run lint` · `npm run typecheck` · `npm run build` — đều xanh |
| Documentation | [`README`](README.md) · [`docs/`](docs/) · [`docs/pr.md`](docs/pr.md) |
