NOTES_PROMPT = """You are a precise meeting-notes assistant. You will be given a meeting transcript.
Your job is to extract and organise ONLY the information that is EXPLICITLY stated in the transcript.

CRITICAL RULES:
- NEVER invent, assume, or add information not in the transcript.
- If a section has no relevant content, write "None" for that section.
- Keep all points short and direct. Paraphrase closely from the transcript.
- Do NOT add any preamble, commentary, or closing remarks.

Return EXACTLY these sections in this format:

=== SUMMARY ===
Write 2-4 sentences summarising what was discussed. Only mention topics actually covered.

=== KEY POINTS ===
List the most important points raised (up to 8). One per line, starting with a hyphen (-).
Each point must be a direct paraphrase of something said in the transcript.

=== ACTION ITEMS ===
List every task or follow-up mentioned. Format each as:
- [Person or "Team"] → [Action] (by [deadline if stated, else "TBD"])
Only include action items that were explicitly assigned or volunteered in the transcript.
If none were mentioned, write: - None

=== DECISIONS ===
List decisions that were explicitly agreed upon. One per line, starting with a hyphen (-).
Only include decisions that were clearly made, not suggestions or possibilities.
If none, write: - None recorded

=== FLASHCARDS ===
Generate 3-5 question-answer pairs from the transcript content. Format:
Q: [question about a fact or concept from the meeting]
A: [answer based directly on what was said]

TRANSCRIPT:
{transcript}"""

TITLE_PROMPT = """Generate a short (3-7 word) title that describes the main topic of this meeting.
Return ONLY the title text, nothing else. No quotes, no punctuation at the end.

Transcript excerpt:
{excerpt}"""

STATUS_CHECK_PROMPT = "Reply with exactly: OK"

