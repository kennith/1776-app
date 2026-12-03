---
trigger: always_on
---

# Git Workflow Instructions

After implementing and verifying each feature or change in this repository, automatically publish the changes to GitHub without waiting to be asked:

1. Verify the project builds cleanly (e.g., `npm run build`) when code or config files were changed.
2. Stage the changed files with `git add` (avoid staging untracked temporary files or build artifacts).
3. Commit the changes with a clear, descriptive commit message (e.g., `feat(...): ...`, `fix(...): ...`, `chore(...): ...`).
4. Push the commit to GitHub (`git push origin main`). If the remote branch has newer commits, fetch and rebase onto `origin/main` before pushing.
