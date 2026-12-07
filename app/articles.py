import logging
from datetime import date
from pathlib import Path

import markdown
import yaml
from django.conf import settings
from django.utils.safestring import mark_safe

logger = logging.getLogger(__name__)


def article_files():
    directory = Path(settings.BASE_DIR) / "templates" / "text_pages" / "articles"
    return (
        path for path in directory.glob("*.md")
        if path.name.casefold() != "example.md" and path.is_file()
    )


def read_article(path, *, render_content=False):
    try:
        lines = path.read_text(encoding="utf-8-sig").splitlines()
        if not lines or lines[0] != "---":
            raise ValueError("Missing YAML frontmatter")
        end = lines.index("---", 1)
        metadata = yaml.safe_load("\n".join(lines[1:end]))
        if not isinstance(metadata, dict) or not isinstance(metadata.get("title"), str) or not metadata["title"].strip():
            raise ValueError("Missing article title")

        published = metadata.get("publishedAt")
        metadata["publishedAt"] = date.fromisoformat(str(published)) if published else None
    except (OSError, ValueError, yaml.YAMLError) as exc:
        logger.warning("Cannot read article %s: %s", path.name, exc)
        return None

    metadata["slug"] = path.stem
    if render_content:
        # Articles are maintained in the repository, like the site's other Markdown pages.
        metadata["html"] = mark_safe(markdown.markdown("\n".join(lines[end + 1:]), extensions=["extra"]))
    return metadata
