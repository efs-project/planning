# What Jake Van Clief means by a folder

18 Dec 2026 · @pm · #kind/research #topic/agents · [Product brief](README.md) · [Cases and competitors](market.md) · [Reading exercise](trial.md)

## The one-page version

Jake Van Clief teaches teams to describe work in a form that survives a change of model, tool or colleague. [Eduba](https://eduba.io/about) identifies him as its workshop lead and David McDermott as his coauthor. Their March 2026 [Interpretable Context Methodology (ICM) preprint](https://arxiv.org/html/2603.16021v2) addresses repeatable, sequential work with review between steps. He also publishes a [free MIT-licensed skill](https://github.com/RinDig/icm-architect/tree/8bc2f5610d3843b3ffa31a142effe6b6337fef3c) that helps turn a process into a workspace. He sells help applying the idea. That is a more interesting business precedent than charging for a Markdown file.

Imagine making a tutorial from a lecture. Keep a copy of the source, extract candidate claims, check them against the source, then write the lesson from the checked material. A person can correct one claim before it contaminates five outputs. A different model can pick up tomorrow. The important part is **putting a human decision somewhere the next worker can find it**.

[His five layers](https://github.com/RinDig/icm-architect/blob/8bc2f5610d3843b3ffa31a142effe6b6337fef3c/references/core.md), in our words:

| Layer | Example | What it saves the next person or agent from guessing |
| --- | --- | --- |
| 0 · Entry | `AGENTS.md` | Where am I and which route fits this request? |
| 1 · Map | root `CONTEXT.md` | How is the work divided? |
| 2 · Step | `02_check/CONTEXT.md` | Which inputs, operation, output and stopping check apply **here**? |
| 3 · Reusable material | shared definitions, style, blank template | What stays true across runs? |
| 4 · Run material | one draft, result and review | What happened this time? |

Three building blocks: an ordered **sequence** of steps, a **shelf** of similarly shaped items and a small **catalog** pointing into them. The [recipes](https://github.com/RinDig/icm-architect/blob/8bc2f5610d3843b3ffa31a142effe6b6337fef3c/references/forms.md) cover pipelines, accumulating records, knowledge bundles, organizational context maps and maps of how changes propagate through a system. A shelf need not be a workflow.

The [Architect skill](https://github.com/RinDig/icm-architect/blob/8bc2f5610d3843b3ffa31a142effe6b6337fef3c/SKILL.md) is guidance for an existing agent, not a new runtime. Given an idea, it elicits what repeats, where judgment happens, what varies and who uses the result; it chooses a minimal layout and writes routing notes and step instructions. Given a messy folder, it inventories files and dependencies, proposes a move map, asks before migration and checks parity and references. It explicitly allows staying with one prompt.

The best acceptance test: start with a worker who remembers nothing. Can they locate the right job from the entry and at most two more reads, identify the next input and stop at the right check? That is **orientation**, not a promise that three reads finish the task. The roughly 8,000-token step target is a heuristic.

**My assessment:** a good folder makes the work legible and transferable. It cannot force a model to use it, schedule concurrent writers, enforce permission or prove an answer true. The breakthrough worth pursuing for EFS is making the *public part* reusable across organizations without confusing “I can read this” with “I agreed to follow it.”

## What he actually says and what others make of it

- **Mar 17–18:** [Paper, §§4–5](https://arxiv.org/html/2603.16021v2). The demonstrations used Claude Code and actually included delegation from Opus to Sonnet inside steps. Thirty of 33 practitioners described editing more at the beginning and end. That is an informal pattern in a selected community, **not** a 91% success rate. The authors disclose the lack of a controlled comparison with the same tasks.
- **May 29:** [Folders Over Agents](https://www.youtube.com/watch?v=uYRXYsPS66g) ([automatic transcript](https://prepublish.ai/youtube-transcript/uYRXYsPS66g)). The enduring investment is the organization of work across model upgrades. Around 7:04 the material comes out of talking through the job. This is a useful prompt for discovery interviews, not a guarantee of portability.
- **Aug 28:** [Augmenting Human Intellect](https://jakevanclief.substack.com/p/augmenting-human-intellect). He connects the method to training people to capture expertise and handle exceptions. His own commercial interest is relevant when weighing performance anecdotes.
- **September:** [Short explainer](https://www.youtube.com/watch?v=dZ8P7zevuGw) ([automatic transcript](https://prepublish.ai/youtube-transcript/dZ8P7zevuGw)). A lecture can feed multiple products using one capable runtime, a map and local instructions instead of giving each activity a separate agent persona. Later catalog entries address [whether this is just folders](https://www.youtube.com/watch?v=n1qE6NU7K_4) and [Unix antecedents](https://www.youtube.com/watch?v=WvBtBy011Ww). For those two, titles/descriptions only.
- **Oct 13:** [André Tayer at CERC](https://building.cerc.com/en/blog/icm-fewer-agents-better-context/) describes routing across a data platform and adding a sixth layer for final invariants. Evidence a team adapted ICM, not an independent efficacy measurement.
- **Dec 16–17:** [Independent commentary on a reel](https://nowucca.com/research/the-harness-is-the-agent/) points out that the runtime still does the tool loop and the workflow still needs tests. Fair criticism. A week of arranging brittle instructions can be as expensive as a small program.

**Limits:** read captions, not original audio. Both linked automatic transcripts were available via web search but refused a later direct command-line request (403); the videos are the primary references. Could not verify the specific Instagram reel, claimed view count, scale of backlash, priority or an apology. Public repo interest and creator revenue would not establish how well this works. The claims below concern the method, not a judgment about the person.

## Field reports worth taking seriously

These are self-selected accounts in the two ICM issue trackers, not reproduced failures or accepted changes. Each supplies a useful design test.

| Report | Problem and response | Test for EFS |
| --- | --- | --- |
| [Sep 9 · ICM #15](https://github.com/RinDig/Interpretable-Context-Methodology/issues/15) | Repeated use produced oversized frequently read files and stale catalog rows. Maintenance needed after setup. | Does the route still point at advice in force after ten releases? |
| [Oct 22 · ICM #17](https://github.com/RinDig/Interpretable-Context-Methodology/issues/17) | Reusing one definition on several jobs risks mixing working state. User proposes separate trees. | Can two people reuse the same public procedure while neither publishes their own inputs? |
| [Nov 13 · Architect #23](https://github.com/RinDig/icm-architect/issues/23) | A 354-note shelf index alone was estimated at about 28k tokens; user proposes smaller topic indexes. | Can a cold client read just the relevant slice? Measure actual input and omission, not a count of folders. |
| [Dec 17 · Architect #54](https://github.com/RinDig/icm-architect/issues/54) | Reorganization can preserve links but invalidate evidence tied to the original repository/path. Author suggests routing in place. | Keep native Git source coordinates and sidecar navigation. Do not make people move files to be listed. |
| [Dec 18 · Architect #56](https://github.com/RinDig/icm-architect/issues/56) | Clean indexes and links missed missing context and mixed-in run results. Suggests extra structural checks. | Require an answer and source test; successful resolution isn't enough. |

**Source audit:** read all 25 files at [8bc2f56](https://github.com/RinDig/icm-architect/tree/8bc2f5610d3843b3ffa31a142effe6b6337fef3c), including 14 templates, four reference notes and four Python utilities; did not install or execute them. The [source bundle](https://github.com/RinDig/icm-architect/blob/8bc2f5610d3843b3ffa31a142effe6b6337fef3c/references/bundle-from-sources.md) separates a quote, the writer's interpretation, a checkable claim and an artifact plan. The [system map](https://github.com/RinDig/icm-architect/blob/8bc2f5610d3843b3ffa31a142effe6b6337fef3c/references/system-map.md) distinguishes live material, leftovers and things merely named. Both are useful distinctions for EFS's large planning vault.

The [helpers](https://github.com/RinDig/icm-architect/tree/8bc2f5610d3843b3ffa31a142effe6b6337fef3c/scripts) build a shelf index, check internal paths, visualize links and compare quoted fragments against sources. Their limits matter: a working input's existing parent can satisfy the path check; remote links and heading anchors aren't validated; quote comparison normalizes text and accepts nearby timed passages; a keep-out list cannot prove privacy. The optional graph viewer loads external libraries. No helper proves a claim true, an action authorized or a package complete offline.

## Did Anthropic say the same thing?

**Substantial overlap, different question.** [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents) favors the simplest sufficient arrangement. [Anthropic's Oct 2025 engineering note](https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills) explains progressive loading. [Barry Zhang and Mahesh Murag's AI Engineer talk](https://ai.engineer/talks/CEvIs9y1uog-agent-skills) ([video, 3:06](https://www.youtube.com/watch?v=CEvIs9y1uog&t=186s)) is about equipping a general agent with reusable expertise. [Lee Chong Ming's report](https://www.businessinsider.com/anthropic-researchers-ai-agent-skills-barry-zhang-mahesh-murag-2025-12) is dated Dec 9, 2025 UTC. These precede the dated ICM paper; they do not settle who first had the idea. Anthropic also [uses parallel researchers](https://www.anthropic.com/research/multi-agent-research-system) for independent investigations. A small workflow and multiple workers can coexist.

The [open format](https://agentskills.io/specification) describes a directory with a named `SKILL.md`, description, optional resources, scripts and assets. Typically the host discovers metadata, activates the body when selected, then reads supporting files as needed. Paths, trigger behavior and permissions still depend on the [host](https://agentskills.io/client-implementation/adding-skills-support). [Anthropic's skill-creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) bundles a review and evaluation loop; [OpenAI's gh-fix-ci](https://github.com/openai/skills/blob/main/skills/.curated/gh-fix-ci/SKILL.md) points to a Python helper, local tooling and an approval step. An agent that can read either file cannot necessarily perform the job.

## Does structure actually help?

Read these as separate experiments with different units, not a pooled result. Numbers are authors' reported observations, not EFS measurements.

- [SkillsBench v4](https://arxiv.org/abs/2602.12670v4): across 87 tasks and 18 model/harness configurations, curated skills moved mean pass rate from 33.9% to 50.5%. Small focused sets did well. This tests **task knowledge**, not where it was published.
- [Evaluating AGENTS.md v3](https://arxiv.org/abs/2602.11988v3): repository context did not generally improve coding task success and added over 20% average inference cost. Prefer the non-obvious exception over an exhaustive tour.
- [Vercel's Next.js evaluation](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals): a compressed docs map in the always-present instructions beat a skill the model often did not invoke. This is a specific vendor exercise. Measure discovery separately from usefulness after activation.
- [Filesystem memory study](https://arxiv.org/abs/2607.26637): organization could reduce retrieval cost on large material without improving answer quality; maintenance degraded over time. [Progressive disclosure study](https://arxiv.org/abs/2607.17598): benefits depend on corpus and tools; deeper navigation could hurt. Don't presume that a model's training on code makes any layout intuitive.

**Working rule:** one small route, the minimum material that changes the decision, and a named check with a source. Start with direct reading. Add indexing, semantic retrieval or parallel workers when they measurably help. Use deterministic code for enforced rules, repeatable transforms and concurrency. [How to test it here](trial.md).
