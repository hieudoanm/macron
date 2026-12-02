"""Smoke tests for pure helpers in the pipeline scripts.

Pipeline filenames contain hyphens, so they are loaded via importlib —
the same trick documented in AGENTS.md. Importing the modules is
side-effect free: all network/file work happens inside `main()`.
"""

import importlib.util
from pathlib import Path

ROOT = Path(__file__).parent.parent


def load_module(name: str, filename: str):
    spec = importlib.util.spec_from_file_location(name, ROOT / "pipeline" / filename)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


graph = load_module("pipeline_07_graph", "07-graph.py")
md = load_module("pipeline_05_md", "05-md.py")


def test_stem_strips_md_extension():
    assert graph.stem("hello.md") == "hello"
    assert graph.stem("a.b.md") == "a.b"


def test_minify_compacts_nodes_and_links():
    graph_dict = {
        "nodes": [
            {"id": "a", "file": "a.md", "isolated": False},
            {"id": "b", "file": "b.md", "isolated": True},
        ],
        "links": [{"source": "a", "target": "b", "weight": 3}],
    }
    assert graph.minify(graph_dict) == {
        "nodes": [["a", "a.md"], ["b", "b.md"]],
        "links": [["a", "b", 3]],
    }


def test_human_size_scales_units():
    assert graph.human_size(512) == "512 B"
    assert graph.human_size(2048) == "2.0 KB"
    assert graph.human_size(5 * 1024 * 1024) == "5.0 MB"


def test_slug_sanitizes_filesystem_characters():
    assert md.slug("hello") == "hello"
    assert md.slug("a/b:c") == "a-b-c"


def test_to_link_builds_markdown_link():
    assert md.to_link("hello") == "[hello](hello.md)"


def test_link_list_links_only_known_words():
    known = {"cat"}
    assert md.link_list(["cat", "a phrase"], known) == ("[cat](cat.md), a phrase")
