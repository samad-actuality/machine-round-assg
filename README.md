# Project Scope Pagination Challenge

<video src="./final-output.mp4" controls width="100%"></video>

> [!TIP]
> **View the screen recording:** [final-output.mp4](./final-output.mp4) (If the video doesn't play in your preview, click this link to open it directly).

The goal is to transform the current single-page editor into a dynamic "paged" layout that mimics a physical document structure (A3 format).

**The Task:**
1.  **Three-Column Layout**: Modify the `#content-container` (the main text area in the scope template) to display all content in a three-column layout.
2.  **Dynamic Pagination**: Implement a system where content automatically "flows" from one page to the next. If the text in the three columns exceeds the fixed height of the current A3 page, a new instance of the scope component should be added to contain the overflow.
3.  **No Scrollbars**: This is a strict document-view requirement. No individual page component should have a scrollbar. The overall page list can scroll, but each A3 page must be contained and fixed in height.
4.  **Tiptap Integration**: The content is currently managed by a state-driven Tiptap editor. Your solution should handle HTML content dynamically and ensure that page breaks do not split tags (like `<ul>` or `<h1>`) in a way that breaks the layout.

**Environment Note:**
The repo is already set up with Tiptap, shadcn/ui, and a basic A3 page layout (`ScopeTemplate`). You'll find the dummy content at the root of `page.tsx` is quite large—exactly what you need to test the multi-page flow.

**Submission Requirements:**
*   A clean PR with the implemented logic.
*   **Crucial:** A short screen recording showing the result, specifically demonstrating how content flows across multiple pages when edited or when large amounts of text are present.
