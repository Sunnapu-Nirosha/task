# Part 2: Product Understanding – AbleSpace Take Data Screen

## Overview
This document explores the "Take Data" screen from the Caseload tab within the AbleSpace application. The workflow allows educators to quickly record data on student progress against their Individualized Education Program (IEP) goals.

---

## Complete Workflow

*(Please insert your screenshots here before submitting!)*

1. **Navigating to Caseload**: The user logs in and lands on the Caseload tab, which displays a list of all assigned students.
   > **[INSERT SCREENSHOT 1: Caseload Tab]**
   
2. **Selecting a Student**: The user clicks on a specific student to view their active IEP goals and data collection options.
   > **[INSERT SCREENSHOT 2: Student Profile / Goals List]**
   
3. **Taking Data**: The user clicks the "Take Data" button for a specific goal. They are presented with a data collection interface (e.g., +/- for accuracy, timer for duration, or text field for notes).
   > **[INSERT SCREENSHOT 3: Take Data Interface]**
   
4. **Saving and Reviewing**: After entering the data, the user saves it, and the system updates the student's progress graph.
   > **[INSERT SCREENSHOT 4: Saved Data / Progress Graph]**

---

## UX/UI Improvements

Based on an analysis of standard data-collection workflows for special educators, here are 3 specific UX/UI improvements for the "Take Data" screen:

### 1. Implement Quick-Entry Keyboard Shortcuts & Gestures
- **Suggestion**: Allow users to use keyboard shortcuts (e.g., pressing `+` or `-` on a keyboard, or swiping left/right on a tablet) to instantly record trial data without needing to precisely tap small buttons.
- **Rationale**: Special educators often take data in real-time while actively managing a classroom or interacting with a student. They need a "heads-up" data entry method that minimizes the time spent looking at the screen. Large touch targets and keyboard bindings significantly reduce friction.

### 2. Goal Context "Peek" Tooltips
- **Suggestion**: Add a small, unobtrusive `[i]` (info) icon next to the goal title on the Take Data screen. When hovered or tapped, it should display the exact wording and criteria of the IEP goal.
- **Rationale**: IEP goals are often highly specific (e.g., "Student will complete the task with 80% accuracy in 4 out of 5 consecutive trials"). Educators taking data for multiple students might forget the exact criteria. A quick tooltip prevents them from having to navigate away from the Take Data screen to double-check the goal requirements.

### 3. Clear Offline Mode & Sync Indicators
- **Suggestion**: Add a visible "Saved Locally" or "Offline" indicator at the top of the Take Data screen if the network connection drops, and auto-sync in the background once reconnected.
- **Rationale**: Many schools have inconsistent Wi-Fi, especially in therapy rooms or playgrounds. If educators are taking data and the network drops, they might fear their data is lost. Explicit visual feedback that data is safely cached offline reduces user anxiety and builds trust in the product.
