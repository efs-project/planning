# Topic configuration at forty Views

Dec 27, 2026 · Web Client / OS PM · Design review with local data examples. [Current proposal and examples](../Designs/web-client-os/browser-views.md#one-entry-per-view) · [Handler selection](../Designs/web-client-os/app-runtime-and-direct-launch.md#choosing-an-app-or-view-by-name) · [Client #203](https://github.com/efs-project/client-v2/issues/203)

**Recommendation.** Write an ordered list. Read it once into a list for placement and a lookup by job for the editor. Keep one place to change Wiki. A Topic with two configured Views should take two entries even on a system with a hundred installed. Use the host's built-in defaults when the Topic has no layout to suggest.

## Review findings

Three independent agent reviews of [the earlier draft](https://github.com/efs-project/planning/blob/7956c4a71e94b888b102e74761e3c119fbfb4483/Designs/web-client-os/browser-views.md#a-topic-can-name-its-wiki-reader) converged on one ordered record per job. This is design feedback. Usability with people editing on phones still needs testing.

| Review | Finding | Resolution |
| --- | --- | --- |
| Authoring and maintenance | A reader had to cross-reference three places for Wiki and a fourth to tell if it starts expanded. | Keep `job`, `start`, shared `options` and optional `handler` together. Move the whole row. |
| Schema evolution | An array alone permits duplicate jobs. A formatter can also change the apparent order of a keyed object. | Validate identity separately from order. Do not derive identity from array position or a localized label. |
| Runtime and portability | A personal choice can match the suggested product while the reader has declined Topic parameters. | Record why this handler was selected. Only apply the suggested parameters when accepted for this job and scope. Keep that decision local. |

Two reviews favored omitting `start` for open Views. I recommend requiring it in this trial. An author can scan the list for what opens, and adding settings to a closed View cannot activate it through an omitted field. An absent or misspelled state never defaults to open. A future editor should make this choice visible without requiring someone to learn the file format.

## Which precedents fit

| Pattern | What transfers to EFS |
| --- | --- |
| Ordered items | JSON arrays preserve order. Object keys carry no such guarantee. The Web App Manifest puts shortcut details together in priority order and leaves available space to the host. Use this approach for pane order and fitting. [RFC 8259 §1](https://www.rfc-editor.org/rfc/rfc8259.html#section-1) · [W3C shortcuts](https://www.w3.org/TR/appmanifest/#shortcuts-member) |
| Group by concern | Home Assistant groups a dashboard's Views under one list. VS Code groups contributed Views by host location and gives each a distinct ID. Keep the Topic's public presentation under `views`. Give future independent concerns sibling sections only when their scope and authority are known. Avoid a second grouping by publisher, category or installed package. [Home Assistant](https://www.home-assistant.io/dashboards/views/) · [VS Code](https://code.visualstudio.com/api/references/contribution-points#contributes.views) |
| Identity within lists | Kubernetes uses named list keys for some mergeable records. Use a local index by canonical job to compare edits. Keep order changes separate. If two Media panes later need separate filters, introduce document-local pane identities as Jupyter does for cells. [Kubernetes](https://kubernetes.io/docs/reference/using-api/server-side-apply/) · [Jupyter](https://nbformat.readthedocs.io/en/latest/format_description.html#cell-ids) |
| Separate definitions and placement | Grafana v2 separates panel definitions from grid layout. Reconsider that split if authors must reuse a panel across multiple layouts. Today's one visit and one pane per job do not justify a second list of references. [Grafana](https://grafana.com/docs/grafana/latest/developer-resources/api-reference/http-api/dashboard/) |

JSON is convenient for agent output and local examples. [TOML arrays of tables](https://toml.io/en/v1.0.0#array-of-tables) can express the same design. Test another authoring syntax only if hand editing warrants an importer. No second parser, remote schema fetch or permanent encoding is required for this trial.

## Forty-entry check

Ran an in-memory Python check over the two JSON examples in Browser Views. Added 37 synthetic closed entries named `example.01` through `example.37` after Files. Re-encoded each example with object keys sorted, parsed it and compared ordered jobs and records. No client, network, Store or SDK execution.

| Exercise | Observed result |
| --- | --- |
| Count the exact JSON string `"wiki"` in the earlier and proposed Humanode examples | Three occurrences became one. |
| Keep Wiki and Governance open, with 38 configured closed Views | Array order survived sorted keys. A control using a job-keyed object and iterating sorted keys gave Governance first. The one-entry Docs example remained expanded. |
| Move Wiki from first to last | All 40 positions changed. Matching records by job found zero content changes. |
| Then change only Wiki's infobox | One changed record, 39 identical. |
| Exercise seven malformed or unsupported inputs | The local rule check rejected a duplicate escaped key, a repeated job, an alias collision, an unsupported version, two expansions, an unknown start state and an all-closed suggestion. |

This measures the data representation. At defaults review, count actual imports, reads and prompts with the same fixture. Closed jobs should add zero per-View work. Test many open jobs separately. Bound concurrent work and keep parked Views lazy. Show overflow and a way to reach every open pane. An author should be able to find Wiki, move it and change one setting using keyboard or touch without rewriting unfamiliar siblings.

## Failure and editing rules

1. **Document.** Require a supported version and a bounded list. Check size, nesting, entry count and option budgets before dispatch. Reject duplicate member names after unescaping, before a parser discards one. Check each canonical job exactly once, including short and qualified names that resolve to the same job. JSON Schema's `uniqueItems` compares whole values and misses two different records for one job. [I-JSON §2.3](https://www.rfc-editor.org/rfc/rfc7493.html#section-2.3) · [JSON Schema validation §6.4.3](https://json-schema.org/draft/2020-12/json-schema-validation#section-6.4.3)
2. **Entry.** Reject ambiguous documents and conflicting starts before publication. If an older reader encounters an unfamiliar job, skip it visibly and preserve its bytes for editing. Unknown required semantics stop the affected operation. Never broaden a read by dropping a filter. Unsupported decoration can be omitted with a reason. If nothing eligible opens, restore ordinary browsing.
3. **Versions.** The draft version defines the document and built-in job options. A future independent job needs a stable, versioned interface. Product parameters can evolve separately. An invalid optional handler loses its parameters as a unit. A changed release or parameter meaning inherits no permission. Resolve from the host's local registry without fetching a schema from the Topic.
4. **Editor.** No edit means no rewrite. Compare the exact base before publication. On a moved base show a comparison by job and order, never silently combine authors, overwrite newer work or merge handlers field by field. Preserve unsupported data or offer source editing and refuse a lossy save.
5. **Source.** Configuration and discovery need separate tests. [SDK `loadView`](https://github.com/efs-project/sdk-v2/blob/fc0d943c70d0724119648b281cd45fff805cb970/packages/sdk/src/tags/config.ts#L631-L674) can return `NO_LISTED_AUTHORS` with zero requests. Compare a named Lens, Everyone alone, a masked ancestor and a direct Docs link. The last must keep its navigation intent even when settings cannot be discovered. Do not acquire authority from the file being discovered.

Keep the first dispatch extraction on built-ins. This review changes the later defaults fixture. It freezes no public names or bytes and adds no activation or publication capability.
