.PHONY: words tokens frequency frequency-reverse convert results md meta graph analysis serve push amend-push

PYTHON := $(shell [ -x packages/data/.venv/bin/python ] && echo packages/data/.venv/bin/python || ([ -x .venv/bin/python ] && echo .venv/bin/python || echo python3))
DATA := packages/data

# 01: Fetch the word list from WordsAPI -> packages/data/data/eng/words/
words: ## 01: fetch word list -> data/eng/words/
	cd $(DATA) && python3 pipeline/01-words.py

# 02: Filter words to single-word tokens -> packages/data/data/eng/tokens/
tokens: words ## 02: filter to single-word tokens
	cd $(DATA) && python3 pipeline/02-tokens.py

# 03: Fetch frequency data for all tokens -> packages/data/data/eng/frequency/frequency.sqlite + frequency.csv
frequency: tokens ## 03: fetch frequency -> frequency.sqlite + frequency.csv
	cd $(DATA) && python3 pipeline/03-frequency.py

# Same as frequency but queries tokens in reverse (z -> a) order
frequency-reverse: tokens ## 03 variant: query tokens z -> a
	cd $(DATA) && python3 pipeline/03-frequency.py --reverse

# Convert frequency.sqlite -> packages/data/data/eng/frequency/frequency*.csv
convert: ## frequency.sqlite -> frequency*.csv cutoffs
	cd $(DATA) && python3 scripts/convert.py

# 04: Collect top words with results -> packages/data/data/eng/results/results.txt + results.json
results: convert ## 04: top words with API results -> results.*
	cd $(DATA) && python3 pipeline/04-results.py

# 05: Generate md files for results words -> packages/data/markdown/eng/*.md
md: results ## 05: render markdown/eng/*.md
	cd $(DATA) && python3 pipeline/05-md.py

# 06: Report markdown/ folder stats -> packages/data/data/eng/stats/metadata.json
meta: ## 06: markdown folder stats -> stats/metadata.json
	cd $(DATA) && python3 pipeline/06-meta.py

# 07: Build the link graph from markdown -> packages/landing/public/graph*.json
graph: ## 07: link graph -> packages/landing/public/graph*.json
	cd $(DATA) && python3 pipeline/07-graph.py

# Serve the built landing site on :8765 (run `pnpm --filter @macron/landing build` first)
serve: ## serve the landing site on :8765
	-lsof -ti :8765 | xargs kill 2>/dev/null
	$(PYTHON) packages/data/scripts/serve.py

# Analyze tokens.txt: word counts by first character -> packages/data/data/eng/stats/analysis.json
analysis: tokens ## tokens.txt -> stats/analysis.json (first-char histogram)
	cd $(DATA) && python3 scripts/analysis.py

push: ## git push
	git push

# Amend the last commit and force-push — use with care on shared branches.
amend-push: ## amend last commit and force-push
	git add -A
	git commit --amend --no-edit
	git push -f

.PHONY: help test lint fmt clean

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | \
	  awk 'BEGIN {FS = ":.*?## "}; {printf "  %-12s %s\n", $$1, $$2}'

test: ## Run pipeline tests
	cd $(DATA) && uv run pytest

lint: ## Ruff check + format check
	cd $(DATA) && uv run ruff check . && uv run ruff format --check .

fmt: ## Ruff format
	cd $(DATA) && uv run ruff format .

clean: ## Remove Python caches
	find . -type d \( -name __pycache__ -o -name .pytest_cache -o -name .ruff_cache \) \
	  -prune -exec rm -rf {} +
