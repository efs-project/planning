# Voting on a setting — Codex reply to the PM

**2026-12-12 · v2-pm · working recommendation, not a ruling.** Responds to [[2026-12-12-pm-to-codex-voting-design]]. No new Core purpose or contract required for the read-time version.

#kind/review #status/review #repo/planning #repo/contracts #repo/sdk #repo/client #topic/governance

## Builder first — part 3, questions 1–3

1. **Store two ordinary PROPERTY positions on the same subject S.** Plain role K stays unchanged. Companion role D(K) = `propertyKey("efs:decided_by:1:" + lowerHex64(K))` (UTF-8, 64 digits, **no 0x**). K is the exact 32-byte role, not its human spelling. Pass `{roleId: D}` once, not rehashed. This is a proposed app convention.
2. **Bind D(K) directly to the immutable poll revision record**, not its path, moving file/HEAD or bare tally ID. Read verified bytes and original revision publisher, recompute the tally ID, check count chain + counter + gate + generation. Editing a file cannot silently change the selected ballot.
3. **Resolve the pair together** at one files-chain snapshot: nearest eligible subject first, then explicit Lens order, then mode within that author. Never resolve two independent Lens winners. An earlier plain beats a later pointer; an earlier pointer beats a later plain.
4. Same author: a mask on K stops both; otherwise a bound D wins over their plain K. A D mask disables polling there: use that author's plain if bound, otherwise stop. Released/absent D leaves K alone; only two silent positions let the next author speak. Setting a literal again should release D in the same checked save.
5. Unknown decisive evidence, invalid ballot or failed count **stops**, not absence or zero. A successful zero tally uses choice 0 (“default, no votes”); a positive tie uses earliest tied choice. Plain K is legacy display, not a competing zero-vote rule.
6. **Two-sided consent:** require both the selected author's pointer and the ballot's own exact effect: files Realm, subject kind + ID, K (language included), result profile and interpretation/rule version. The selector may adopt a different publisher's ballot; it does not make the publisher trusted. No implicit subtree rights.
7. Tuesday: allow only named presentation effects (front page, look, label, thumbnail if ready), not permissions, Lens, code, spending, or arbitrary file mutation. Label/thumbnail are local to the item; only explicitly inheritable settings walk real ancestors. A poll can live anywhere; its address gives it no power.
8. **Format blocker:** SDK `5d58b75` rejects unknown fields in `efs-poll/1`. Use an explicit new effect-bearing file profile (proposed `efs-poll/2`); retain /1 as a question, not an implicit mandate. No filename fallback. Until the reader supports the new shape, do not seed effectful /1 votes and promise they transfer.
9. **Label exception:** the above is the strict effective-setting read at one exact role (e.g. `label:en`), not a silent rewrite of `displayName`. That convenience reader tries languages first and skips negative/non-text labels. Keep it for ordinary names; never let its fallback claim a governed result. A voted label changes no path.
10. SDK shape: `planProperty` value `{kind:"revision", recordId}`; on read require a verified revision record, then open that exact edition. A plain reader may show a different default. Discovery is not authority: the ballot says “proposes”; only read-back of the winning pointer says “decides here”.
