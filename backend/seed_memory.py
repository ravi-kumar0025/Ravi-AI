import re
from pathlib import Path

from config import USER_ID
from memory import memory


file_path = Path(__file__).resolve().parent.parent / "knowledge" / "personal_context.md"

def seed_memory():
    if not file_path.exists():
        print("personal_context.md not found!")
        return
    content = file_path.read_text(encoding="utf-8")

    sections = re.split(
        r"(?=^## )",
        content,
        flags=re.MULTILINE
    )

    sections = [
        section.strip()
        for section in sections
        if section.strip()
    ]

    print(f"Found {len(sections)} sections.")
    confirm = input("Type SEED to add this context to memory: ")

    if confirm != "SEED":
        print("Seeding cancelled.")
        return

    for i, section in enumerate(sections, start=1):
        print(f"Adding section {i}/{len(sections)}...")
        memory.add(
            [{"role": "user", "content": section}],
            user_id=USER_ID
        )

    print("\nMemory seeding completed!")

if __name__ == "__main__":
    seed_memory()
