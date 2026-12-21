---
"@kovenlabs/animated-icons": patch
---

Lines that draw themselves on now finish whole: browsers measure curves slightly short, which left arcs with a small gap at the end of the move (`rainbow`, `podcast`, `at-sign`, `webhook` and others).
