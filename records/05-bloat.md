# Review 5 · Mobile, accessibility, storage and page weight

I reviewed the release website in a clean Chrome profile through Playwright. The initial mobile check at 320 × 640 covered the five main destinations, all 122 lesson pages, the first client case, a quick quiz and its results. No document-level horizontal overflow appeared in those checks. I did not test native mobile browsers or a screen reader.

## Findings and changes

- **Note loss across tabs.** With one note editor focused, a change to the same lesson in a second tab could be overwritten by the next keystroke in the first. The editor now compares the displayed version with the stored note before saving. A stale edit becomes a separate draft. The learner can append it or confirm its removal. Notebook flags the lesson and course search includes the draft. This guards against stale edits. Browser storage offers no atomic lock for simultaneous writes.
- **Unavailable storage.** A solved case previously restarted after visiting another page even though it said progress was saved for the session. Cases now use the shared store and its in-memory fallback. The warning sits above the header, leaving the footer controls accessible. Reloading or closing the tab can still lose work when storage fails.
- **Keyboard and feedback.** Selecting a unit previously sent the next Tab back to Part 1. Answering the daily question returned the next Tab to Start studying. Repainted controls now retain focus or move it to the feedback. Lesson links include saved and completed states for assistive technology. Repeating an identical hint no longer adds adjacent duplicate entries.
- **Search and case reset.** Three different search results were labeled 1.1, and smaller screens hid that label. Search now shows and matches the full part, unit and lesson number. Case restart requires confirmation.
- **Page weight.** The form library is the largest group of assets. The viewer requests individual pages and the lesson preview uses lazy loading. The build measured 746,599 bytes of JavaScript, or 248,069 bytes when compressed locally with gzip. This is a size estimate, not an assertion about server compression.

## Verification

The build succeeded and all 22 automated tests passed. The follow-up 320px Chrome checks passed for keyboard focus on part, unit, daily feedback, lesson controls, hints, quiz flags and answers. Search showed distinct 1.1.1, 2.1.1 and 3.1.1 results and supported lookup by ID without horizontal scrolling. I reproduced a two-tab conflict, verified both versions survived reload, and appended the draft. With storage deliberately disabled, the first case resumed on step two after navigating away, the footer opened, canceling a restart preserved work and confirming it returned the case to step one.
