# Humanode public documentation: URL and conversion inventory

[Feasibility & pilot](README.md) · Observed 2026-12-15 · **92 candidate routes, not 92 migrated pages.** This is public metadata only, not an export, rights clearance or a list of articles checked for accuracy.

Each line pairs a public sitemap URL with the published Markdown path at the same host. The five section roots have different Markdown slugs; do not derive those by appending `.md`. Preserve the bare [site entry](https://gitbook.humanode.io/), too. In the migration working copy, default to the same path. Record an explicit destination or retirement, old heading IDs, page ID, asset status, named reviewer and result for every row. Test actual browser navigation, not just HTTP status. No row has passed migration QA yet.

**How collected.** Starting with the docs and mainnet guide, follow same-host section links in the public text indexes. Within each section compare `sitemap-pages.xml`, `llms.txt` and `llms-full.txt`: route order and Markdown slugs align except for the five roots; each top-level heading matched the corresponding index title. Below, count Markdown images and HTML img sources (not bytes), and flag GitBook tabs, HTML tables, hints, content references (card), embeds and code fences by scanning each page's text. These are review aids, not a full parser. The aggregate has **139 image occurrences, 130 distinct URL strings** before resolving or hashing; duplicates, missing media, other attachment types and permissions require an authorized export. No asset URLs or article bodies are reproduced here.

**Not covered by these rows:** earlier aliases, deep fragments, unlisted/private/draft pages, other sites, downloadable assets, integrations and API routes. Reconcile with the administrator’s space list, redirects and inbound links. Keep or explicitly replace machine paths (including the indexes linked below); don't assume a public crawl backs up the account.

## /docs · 53 pages

[Routes](https://gitbook.humanode.io/docs/sitemap-pages.xml) · [Markdown index](https://gitbook.humanode.io/docs/llms.txt) · [Text for block inventory](https://gitbook.humanode.io/docs/llms-full.txt)

| Existing route | Published Markdown | Images | Review markers |
| --- | --- | ---: | --- |
| [/docs](https://gitbook.humanode.io/docs) | [readme.md](https://gitbook.humanode.io/docs/readme.md) | 0 | embed |
| [/docs/overview](https://gitbook.humanode.io/docs/overview) | [.md](https://gitbook.humanode.io/docs/overview.md) | 0 | card |
| [/docs/concepts](https://gitbook.humanode.io/docs/concepts) | [.md](https://gitbook.humanode.io/docs/concepts.md) | 0 | — |
| [/docs/chains](https://gitbook.humanode.io/docs/chains) | [.md](https://gitbook.humanode.io/docs/chains.md) | 0 | tabs, table, hint |
| [/docs/help/troubleshooting](https://gitbook.humanode.io/docs/help/troubleshooting) | [.md](https://gitbook.humanode.io/docs/help/troubleshooting.md) | 0 | embed |
| [/docs/help/faq](https://gitbook.humanode.io/docs/help/faq) | [.md](https://gitbook.humanode.io/docs/help/faq.md) | 0 | — |
| [/docs/node/overview](https://gitbook.humanode.io/docs/node/overview) | [.md](https://gitbook.humanode.io/docs/node/overview.md) | 0 | card |
| [/docs/node/system-requirements](https://gitbook.humanode.io/docs/node/system-requirements) | [.md](https://gitbook.humanode.io/docs/node/system-requirements.md) | 0 | hint |
| [/docs/node/setup](https://gitbook.humanode.io/docs/node/setup) | [.md](https://gitbook.humanode.io/docs/node/setup.md) | 0 | card |
| [/docs/node/cli](https://gitbook.humanode.io/docs/node/cli) | [.md](https://gitbook.humanode.io/docs/node/cli.md) | 0 | table, embed, fence |
| [/docs/node/cli/dev-mode](https://gitbook.humanode.io/docs/node/cli/dev-mode) | [.md](https://gitbook.humanode.io/docs/node/cli/dev-mode.md) | 0 | fence |
| [/docs/node/json-rpc](https://gitbook.humanode.io/docs/node/json-rpc) | [.md](https://gitbook.humanode.io/docs/node/json-rpc.md) | 0 | — |
| [/docs/launcher/about](https://gitbook.humanode.io/docs/launcher/about) | [.md](https://gitbook.humanode.io/docs/launcher/about.md) | 0 | hint, card |
| [/docs/launcher/installation](https://gitbook.humanode.io/docs/launcher/installation) | [.md](https://gitbook.humanode.io/docs/launcher/installation.md) | 0 | tabs, hint, embed |
| [/docs/launcher/workspace-creation](https://gitbook.humanode.io/docs/launcher/workspace-creation) | [.md](https://gitbook.humanode.io/docs/launcher/workspace-creation.md) | 3 | — |
| [/docs/launcher/workspace-creation/remote](https://gitbook.humanode.io/docs/launcher/workspace-creation/remote) | [.md](https://gitbook.humanode.io/docs/launcher/workspace-creation/remote.md) | 3 | fence |
| [/docs/launcher/workspace-creation/local](https://gitbook.humanode.io/docs/launcher/workspace-creation/local) | [.md](https://gitbook.humanode.io/docs/launcher/workspace-creation/local.md) | 0 | — |
| [/docs/launcher/workspace-creation/local/linux-macos](https://gitbook.humanode.io/docs/launcher/workspace-creation/local/linux-macos) | [.md](https://gitbook.humanode.io/docs/launcher/workspace-creation/local/linux-macos.md) | 2 | — |
| [/docs/launcher/workspace-creation/local/windows](https://gitbook.humanode.io/docs/launcher/workspace-creation/local/windows) | [.md](https://gitbook.humanode.io/docs/launcher/workspace-creation/local/windows.md) | 4 | — |
| [/docs/launcher/node-installation](https://gitbook.humanode.io/docs/launcher/node-installation) | [.md](https://gitbook.humanode.io/docs/launcher/node-installation.md) | 2 | — |
| [/docs/launcher/node-configuration](https://gitbook.humanode.io/docs/launcher/node-configuration) | [.md](https://gitbook.humanode.io/docs/launcher/node-configuration.md) | 10 | hint |
| [/docs/launcher/running-the-node](https://gitbook.humanode.io/docs/launcher/running-the-node) | [.md](https://gitbook.humanode.io/docs/launcher/running-the-node.md) | 2 | — |
| [/docs/launcher/stopping-the-node](https://gitbook.humanode.io/docs/launcher/stopping-the-node) | [.md](https://gitbook.humanode.io/docs/launcher/stopping-the-node.md) | 0 | hint |
| [/docs/distribution/about](https://gitbook.humanode.io/docs/distribution/about) | [.md](https://gitbook.humanode.io/docs/distribution/about.md) | 0 | hint |
| [/docs/distribution/preparation](https://gitbook.humanode.io/docs/distribution/preparation) | [.md](https://gitbook.humanode.io/docs/distribution/preparation.md) | 0 | embed |
| [/docs/distribution/node-installation](https://gitbook.humanode.io/docs/distribution/node-installation) | [.md](https://gitbook.humanode.io/docs/distribution/node-installation.md) | 0 | hint, fence |
| [/docs/distribution/node-installation/manual](https://gitbook.humanode.io/docs/distribution/node-installation/manual) | [.md](https://gitbook.humanode.io/docs/distribution/node-installation/manual.md) | 0 | fence |
| [/docs/distribution/running-the-node](https://gitbook.humanode.io/docs/distribution/running-the-node) | [.md](https://gitbook.humanode.io/docs/distribution/running-the-node.md) | 0 | hint, fence |
| [/docs/validators/about](https://gitbook.humanode.io/docs/validators/about) | [.md](https://gitbook.humanode.io/docs/validators/about.md) | 0 | hint, card |
| [/docs/validators/becoming-a-validator](https://gitbook.humanode.io/docs/validators/becoming-a-validator) | [.md](https://gitbook.humanode.io/docs/validators/becoming-a-validator.md) | 0 | — |
| [/docs/validators/check](https://gitbook.humanode.io/docs/validators/check) | [.md](https://gitbook.humanode.io/docs/validators/check.md) | 1 | — |
| [/docs/tools-and-services/polkadotjs-apps](https://gitbook.humanode.io/docs/tools-and-services/polkadotjs-apps) | [.md](https://gitbook.humanode.io/docs/tools-and-services/polkadotjs-apps.md) | 0 | embed |
| [/docs/tools-and-services/polkadotjs-extension](https://gitbook.humanode.io/docs/tools-and-services/polkadotjs-extension) | [.md](https://gitbook.humanode.io/docs/tools-and-services/polkadotjs-extension.md) | 0 | hint, embed |
| [/docs/tools-and-services/polkadotjs-extension/wallet-setup](https://gitbook.humanode.io/docs/tools-and-services/polkadotjs-extension/wallet-setup) | [.md](https://gitbook.humanode.io/docs/tools-and-services/polkadotjs-extension/wallet-setup.md) | 3 | hint, embed |
| [/docs/tools-and-services/evm-playground](https://gitbook.humanode.io/docs/tools-and-services/evm-playground) | [.md](https://gitbook.humanode.io/docs/tools-and-services/evm-playground.md) | 0 | hint, card |
| [/docs/tools-and-services/subscan](https://gitbook.humanode.io/docs/tools-and-services/subscan) | [.md](https://gitbook.humanode.io/docs/tools-and-services/subscan.md) | 0 | embed |
| [/docs/tools-and-services/exchanges](https://gitbook.humanode.io/docs/tools-and-services/exchanges) | [.md](https://gitbook.humanode.io/docs/tools-and-services/exchanges.md) | 0 | hint |
| [/docs/tools-and-services/oracles](https://gitbook.humanode.io/docs/tools-and-services/oracles) | [.md](https://gitbook.humanode.io/docs/tools-and-services/oracles.md) | 0 | tabs, table, embed |
| [/docs/tools-and-services/testnet-faucets](https://gitbook.humanode.io/docs/tools-and-services/testnet-faucets) | [.md](https://gitbook.humanode.io/docs/tools-and-services/testnet-faucets.md) | 1 | card |
| [/docs/tools-and-services/substrate-api-sidecar](https://gitbook.humanode.io/docs/tools-and-services/substrate-api-sidecar) | [.md](https://gitbook.humanode.io/docs/tools-and-services/substrate-api-sidecar.md) | 0 | tabs, fence |
| [/docs/tools-and-services/humanode-truffle-box](https://gitbook.humanode.io/docs/tools-and-services/humanode-truffle-box) | [.md](https://gitbook.humanode.io/docs/tools-and-services/humanode-truffle-box.md) | 0 | hint, embed |
| [/docs/tools-and-services/humanode-token-claim](https://gitbook.humanode.io/docs/tools-and-services/humanode-token-claim) | [.md](https://gitbook.humanode.io/docs/tools-and-services/humanode-token-claim.md) | 0 | hint, embed |
| [/docs/bioauth/about-bioauth](https://gitbook.humanode.io/docs/bioauth/about-bioauth) | [.md](https://gitbook.humanode.io/docs/bioauth/about-bioauth.md) | 0 | hint |
| [/docs/bioauth/enrolling](https://gitbook.humanode.io/docs/bioauth/enrolling) | [.md](https://gitbook.humanode.io/docs/bioauth/enrolling.md) | 7 | tabs, hint, card |
| [/docs/bioauth/authenticating](https://gitbook.humanode.io/docs/bioauth/authenticating) | [.md](https://gitbook.humanode.io/docs/bioauth/authenticating.md) | 5 | tabs, card |
| [/docs/bioauth/robonode](https://gitbook.humanode.io/docs/bioauth/robonode) | [.md](https://gitbook.humanode.io/docs/bioauth/robonode.md) | 0 | — |
| [/docs/evm/evm-compatibility](https://gitbook.humanode.io/docs/evm/evm-compatibility) | [.md](https://gitbook.humanode.io/docs/evm/evm-compatibility.md) | 0 | card, embed |
| [/docs/evm/precompiles](https://gitbook.humanode.io/docs/evm/precompiles) | [.md](https://gitbook.humanode.io/docs/evm/precompiles.md) | 0 | table, fence |
| [/docs/evm/architecture](https://gitbook.humanode.io/docs/evm/architecture) | [.md](https://gitbook.humanode.io/docs/evm/architecture.md) | 0 | hint |
| [/docs/evm/hmnd-ehmnd-swap](https://gitbook.humanode.io/docs/evm/hmnd-ehmnd-swap) | [.md](https://gitbook.humanode.io/docs/evm/hmnd-ehmnd-swap.md) | 0 | hint, card |
| [/docs/evm/evm-dev-mode-and-keys](https://gitbook.humanode.io/docs/evm/evm-dev-mode-and-keys) | [.md](https://gitbook.humanode.io/docs/evm/evm-dev-mode-and-keys.md) | 0 | hint, fence |
| [/docs/evm/sample-contract-erc20-token](https://gitbook.humanode.io/docs/evm/sample-contract-erc20-token) | [.md](https://gitbook.humanode.io/docs/evm/sample-contract-erc20-token.md) | 0 | hint, embed |
| [/docs/validator-address-submission/guide-to-tie-your-verified-discord-account-to-your-human-node](https://gitbook.humanode.io/docs/validator-address-submission/guide-to-tie-your-verified-discord-account-to-your-human-node) | [.md](https://gitbook.humanode.io/docs/validator-address-submission/guide-to-tie-your-verified-discord-account-to-your-human-node.md) | 5 | — |

## /mainnet-guide · 33 pages

[Routes](https://gitbook.humanode.io/mainnet-guide/sitemap-pages.xml) · [Markdown index](https://gitbook.humanode.io/mainnet-guide/llms.txt) · [Text for block inventory](https://gitbook.humanode.io/mainnet-guide/llms-full.txt)

| Existing route | Published Markdown | Images | Review markers |
| --- | --- | ---: | --- |
| [/mainnet-guide](https://gitbook.humanode.io/mainnet-guide) | [welcome.md](https://gitbook.humanode.io/mainnet-guide/welcome.md) | 0 | embed |
| [/mainnet-guide/launcher/launch-and-run-a-node-using-launcher-app](https://gitbook.humanode.io/mainnet-guide/launcher/launch-and-run-a-node-using-launcher-app) | [.md](https://gitbook.humanode.io/mainnet-guide/launcher/launch-and-run-a-node-using-launcher-app.md) | 0 | — |
| [/mainnet-guide/launcher/step-1-download-and-install-the-launcher](https://gitbook.humanode.io/mainnet-guide/launcher/step-1-download-and-install-the-launcher) | [.md](https://gitbook.humanode.io/mainnet-guide/launcher/step-1-download-and-install-the-launcher.md) | 1 | embed |
| [/mainnet-guide/launcher/step-1-download-and-install-the-launcher/for-macos](https://gitbook.humanode.io/mainnet-guide/launcher/step-1-download-and-install-the-launcher/for-macos) | [.md](https://gitbook.humanode.io/mainnet-guide/launcher/step-1-download-and-install-the-launcher/for-macos.md) | 0 | — |
| [/mainnet-guide/launcher/step-1-download-and-install-the-launcher/for-linux](https://gitbook.humanode.io/mainnet-guide/launcher/step-1-download-and-install-the-launcher/for-linux) | [.md](https://gitbook.humanode.io/mainnet-guide/launcher/step-1-download-and-install-the-launcher/for-linux.md) | 0 | — |
| [/mainnet-guide/launcher/step-1-download-and-install-the-launcher/for-windows](https://gitbook.humanode.io/mainnet-guide/launcher/step-1-download-and-install-the-launcher/for-windows) | [.md](https://gitbook.humanode.io/mainnet-guide/launcher/step-1-download-and-install-the-launcher/for-windows.md) | 0 | — |
| [/mainnet-guide/launcher/step-2-creating-a-workspace](https://gitbook.humanode.io/mainnet-guide/launcher/step-2-creating-a-workspace) | [.md](https://gitbook.humanode.io/mainnet-guide/launcher/step-2-creating-a-workspace.md) | 2 | hint |
| [/mainnet-guide/launcher/installing-the-workspace-remotely](https://gitbook.humanode.io/mainnet-guide/launcher/installing-the-workspace-remotely) | [.md](https://gitbook.humanode.io/mainnet-guide/launcher/installing-the-workspace-remotely.md) | 5 | hint, fence |
| [/mainnet-guide/launcher/installing-the-workspace-locally](https://gitbook.humanode.io/mainnet-guide/launcher/installing-the-workspace-locally) | [.md](https://gitbook.humanode.io/mainnet-guide/launcher/installing-the-workspace-locally.md) | 0 | hint |
| [/mainnet-guide/launcher/installing-the-workspace-locally/installation-on-linux-or-macos](https://gitbook.humanode.io/mainnet-guide/launcher/installing-the-workspace-locally/installation-on-linux-or-macos) | [.md](https://gitbook.humanode.io/mainnet-guide/launcher/installing-the-workspace-locally/installation-on-linux-or-macos.md) | 2 | hint |
| [/mainnet-guide/launcher/installing-the-workspace-locally/installation-on-windows](https://gitbook.humanode.io/mainnet-guide/launcher/installing-the-workspace-locally/installation-on-windows) | [.md](https://gitbook.humanode.io/mainnet-guide/launcher/installing-the-workspace-locally/installation-on-windows.md) | 5 | hint |
| [/mainnet-guide/launcher/step-3-configuring-and-launching-the-node](https://gitbook.humanode.io/mainnet-guide/launcher/step-3-configuring-and-launching-the-node) | [.md](https://gitbook.humanode.io/mainnet-guide/launcher/step-3-configuring-and-launching-the-node.md) | 1 | — |
| [/mainnet-guide/launcher/step-3-configuring-and-launching-the-node/configuring-the-node](https://gitbook.humanode.io/mainnet-guide/launcher/step-3-configuring-and-launching-the-node/configuring-the-node) | [.md](https://gitbook.humanode.io/mainnet-guide/launcher/step-3-configuring-and-launching-the-node/configuring-the-node.md) | 8 | hint |
| [/mainnet-guide/launcher/step-3-configuring-and-launching-the-node/running-the-node](https://gitbook.humanode.io/mainnet-guide/launcher/step-3-configuring-and-launching-the-node/running-the-node) | [.md](https://gitbook.humanode.io/mainnet-guide/launcher/step-3-configuring-and-launching-the-node/running-the-node.md) | 4 | hint |
| [/mainnet-guide/launcher/step-3-configuring-and-launching-the-node/stopping-the-node](https://gitbook.humanode.io/mainnet-guide/launcher/step-3-configuring-and-launching-the-node/stopping-the-node) | [.md](https://gitbook.humanode.io/mainnet-guide/launcher/step-3-configuring-and-launching-the-node/stopping-the-node.md) | 0 | hint |
| [/mainnet-guide/manual/launch-and-set-up-a-node-manually](https://gitbook.humanode.io/mainnet-guide/manual/launch-and-set-up-a-node-manually) | [.md](https://gitbook.humanode.io/mainnet-guide/manual/launch-and-set-up-a-node-manually.md) | 0 | — |
| [/mainnet-guide/manual/preparation](https://gitbook.humanode.io/mainnet-guide/manual/preparation) | [.md](https://gitbook.humanode.io/mainnet-guide/manual/preparation.md) | 0 | embed |
| [/mainnet-guide/manual/node-installation](https://gitbook.humanode.io/mainnet-guide/manual/node-installation) | [.md](https://gitbook.humanode.io/mainnet-guide/manual/node-installation.md) | 0 | fence |
| [/mainnet-guide/manual/running-the-node](https://gitbook.humanode.io/mainnet-guide/manual/running-the-node) | [.md](https://gitbook.humanode.io/mainnet-guide/manual/running-the-node.md) | 0 | hint, fence |
| [/mainnet-guide/validator/become-a-validator](https://gitbook.humanode.io/mainnet-guide/validator/become-a-validator) | [.md](https://gitbook.humanode.io/mainnet-guide/validator/become-a-validator.md) | 0 | — |
| [/mainnet-guide/validator/wallet-setup](https://gitbook.humanode.io/mainnet-guide/validator/wallet-setup) | [.md](https://gitbook.humanode.io/mainnet-guide/validator/wallet-setup.md) | 0 | — |
| [/mainnet-guide/validator/wallet-setup/polkadot-substrate-wallet](https://gitbook.humanode.io/mainnet-guide/validator/wallet-setup/polkadot-substrate-wallet) | [.md](https://gitbook.humanode.io/mainnet-guide/validator/wallet-setup/polkadot-substrate-wallet.md) | 5 | hint, embed |
| [/mainnet-guide/validator/wallet-setup/talisman-wallet](https://gitbook.humanode.io/mainnet-guide/validator/wallet-setup/talisman-wallet) | [.md](https://gitbook.humanode.io/mainnet-guide/validator/wallet-setup/talisman-wallet.md) | 4 | hint, embed |
| [/mainnet-guide/validator/becoming-a-validator](https://gitbook.humanode.io/mainnet-guide/validator/becoming-a-validator) | [.md](https://gitbook.humanode.io/mainnet-guide/validator/becoming-a-validator.md) | 2 | hint |
| [/mainnet-guide/validator/checking-your-validator-status](https://gitbook.humanode.io/mainnet-guide/validator/checking-your-validator-status) | [.md](https://gitbook.humanode.io/mainnet-guide/validator/checking-your-validator-status.md) | 1 | — |
| [/mainnet-guide/faqs](https://gitbook.humanode.io/mainnet-guide/faqs) | [.md](https://gitbook.humanode.io/mainnet-guide/faqs.md) | 0 | — |
| [/mainnet-guide/token-claims/claiming-the-hmnd-tokens](https://gitbook.humanode.io/mainnet-guide/token-claims/claiming-the-hmnd-tokens) | [.md](https://gitbook.humanode.io/mainnet-guide/token-claims/claiming-the-hmnd-tokens.md) | 0 | hint, embed |
| [/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-1-select-a-substrate-address](https://gitbook.humanode.io/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-1-select-a-substrate-address) | [.md](https://gitbook.humanode.io/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-1-select-a-substrate-address.md) | 1 | — |
| [/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-2-select-evm-address](https://gitbook.humanode.io/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-2-select-evm-address) | [.md](https://gitbook.humanode.io/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-2-select-evm-address.md) | 4 | — |
| [/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-3-send-token-claim-transaction](https://gitbook.humanode.io/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-3-send-token-claim-transaction) | [.md](https://gitbook.humanode.io/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-3-send-token-claim-transaction.md) | 2 | — |
| [/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-4-token-claim-transaction-in-process](https://gitbook.humanode.io/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-4-token-claim-transaction-in-process) | [.md](https://gitbook.humanode.io/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-4-token-claim-transaction-in-process.md) | 0 | — |
| [/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-5-claim-successful](https://gitbook.humanode.io/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-5-claim-successful) | [.md](https://gitbook.humanode.io/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-5-claim-successful.md) | 0 | — |
| [/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-6-unlock-your-tokens-and-verify-balance](https://gitbook.humanode.io/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-6-unlock-your-tokens-and-verify-balance) | [.md](https://gitbook.humanode.io/mainnet-guide/token-claims/claiming-the-hmnd-tokens/step-6-unlock-your-tokens-and-verify-balance.md) | 3 | embed |

## /hmnd-ehmnd · 4 pages

[Routes](https://gitbook.humanode.io/hmnd-ehmnd/sitemap-pages.xml) · [Markdown index](https://gitbook.humanode.io/hmnd-ehmnd/llms.txt) · [Text for block inventory](https://gitbook.humanode.io/hmnd-ehmnd/llms-full.txt)

| Existing route | Published Markdown | Images | Review markers |
| --- | --- | ---: | --- |
| [/hmnd-ehmnd](https://gitbook.humanode.io/hmnd-ehmnd) | [hmnd-ehmnd-swap-guide.md](https://gitbook.humanode.io/hmnd-ehmnd/hmnd-ehmnd-swap-guide.md) | 2 | hint |
| [/hmnd-ehmnd/hmnd-ehmnd-swap-guide/hmnd-to-ehmnd](https://gitbook.humanode.io/hmnd-ehmnd/hmnd-ehmnd-swap-guide/hmnd-to-ehmnd) | [.md](https://gitbook.humanode.io/hmnd-ehmnd/hmnd-ehmnd-swap-guide/hmnd-to-ehmnd.md) | 5 | — |
| [/hmnd-ehmnd/hmnd-ehmnd-swap-guide/ehmnd-to-hmnd](https://gitbook.humanode.io/hmnd-ehmnd/hmnd-ehmnd-swap-guide/ehmnd-to-hmnd) | [.md](https://gitbook.humanode.io/hmnd-ehmnd/hmnd-ehmnd-swap-guide/ehmnd-to-hmnd.md) | 11 | fence |
| [/hmnd-ehmnd/deploy-an-example-smart-contract](https://gitbook.humanode.io/hmnd-ehmnd/deploy-an-example-smart-contract) | [.md](https://gitbook.humanode.io/hmnd-ehmnd/deploy-an-example-smart-contract.md) | 7 | — |

## /troubleshooting · 1 page

[Routes](https://gitbook.humanode.io/troubleshooting/sitemap-pages.xml) · [Markdown index](https://gitbook.humanode.io/troubleshooting/llms.txt) · [Text for block inventory](https://gitbook.humanode.io/troubleshooting/llms-full.txt)

| Existing route | Published Markdown | Images | Review markers |
| --- | --- | ---: | --- |
| [/troubleshooting](https://gitbook.humanode.io/troubleshooting) | [troubleshooting.md](https://gitbook.humanode.io/troubleshooting/troubleshooting.md) | 6 | hint |

## /guide-to-get-a-verified-role-for-individual-use · 1 page

[Routes](https://gitbook.humanode.io/guide-to-get-a-verified-role-for-individual-use/sitemap-pages.xml) · [Markdown index](https://gitbook.humanode.io/guide-to-get-a-verified-role-for-individual-use/llms.txt) · [Text for block inventory](https://gitbook.humanode.io/guide-to-get-a-verified-role-for-individual-use/llms-full.txt)

| Existing route | Published Markdown | Images | Review markers |
| --- | --- | ---: | --- |
| [/guide-to-get-a-verified-role-for-individual-use](https://gitbook.humanode.io/guide-to-get-a-verified-role-for-individual-use) | [botbasher-guide-to-getting-a-verified-role-for-individual-users.md](https://gitbook.humanode.io/guide-to-get-a-verified-role-for-individual-use/botbasher-guide-to-getting-a-verified-role-for-individual-users.md) | 10 | — |
