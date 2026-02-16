# Spanish Word Buddy - Comprehensive Test Plan

## Application Overview

Spanish Word Buddy is a comprehensive language learning web application designed to help users learn Spanish vocabulary through flashcards, searchable dictionary, and interactive testing. The application provides three main learning modes: Vocabulary (flashcards), Words (searchable dictionary), and Test (various quiz formats). Key features include progress tracking, audio pronunciation, difficulty categorization, and multiple assessment methods.

## Test Scenarios

### 1. Core Navigation and UI

**Seed:** `tests/seed.spec.ts`

#### 1.1. Application loads successfully

**File:** `tests/core-ui/app-loading.spec.ts`

**Steps:**
  1. Navigate to https://spanish-word-buddy.vercel.app/
    - expect: The page loads without errors
    - expect: The page title shows 'Spanish Connection'
    - expect: The main heading '¡Aprende!' is visible
    - expect: The subtitle 'Spanish Flashcards' is displayed
    - expect: Loading state transitions to the main interface within 5 seconds
  2. Verify all main navigation elements are present
    - expect: Three navigation buttons are visible: 'Vocabulary', 'Words', and 'Test'
    - expect: Each navigation button has an associated icon
    - expect: By default, 'Vocabulary' mode should be active

#### 1.2. Navigation between main sections works correctly

**File:** `tests/core-ui/navigation.spec.ts`

**Steps:**
  1. Click on the 'Words' button
    - expect: Words section loads successfully
    - expect: Search functionality is visible
    - expect: Word categories and statistics are displayed
    - expect: 'Words' button becomes active state
  2. Click on the 'Test' button
    - expect: Test selection screen is displayed
    - expect: Three test mode options are available
    - expect: 'Test' button becomes active state
  3. Click on the 'Vocabulary' button
    - expect: Flashcard interface is displayed
    - expect: Progress indicators are visible
    - expect: 'Vocabulary' button becomes active state

### 2. Vocabulary Flashcards

**Seed:** `tests/seed.spec.ts`

#### 2.1. Flashcard interface displays correctly

**File:** `tests/vocabulary/flashcard-display.spec.ts`

**Steps:**
  1. Navigate to the Vocabulary section
    - expect: Card counter shows 'Card X of Y' format (e.g., 'Card 1 of 286')
    - expect: Progress tracking shows 'Known: 0' and 'Learning: 0' initially
    - expect: A flashcard is displayed with Spanish word
    - expect: English translation section is visible
    - expect: 'Tap to reveal translation' instruction is shown
  2. Verify flashcard content structure
    - expect: Spanish word section is labeled 'Español'
    - expect: English translation section is labeled 'English'
    - expect: Usage example is provided in the English section
    - expect: Pronunciation button with audio icon is available

#### 2.2. Progress tracking functionality works correctly

**File:** `tests/vocabulary/progress-tracking.spec.ts`

**Steps:**
  1. Click 'I Know This' button on the first flashcard
    - expect: Card counter advances to next card (e.g., 'Card 2 of 286')
    - expect: 'Known' counter increases by 1
    - expect: A new flashcard is displayed
    - expect: Action buttons are available for the new card
  2. Click 'Still Learning' button on the current flashcard
    - expect: Card counter advances to next card
    - expect: 'Learning' counter increases by 1
    - expect: A new flashcard is displayed
    - expect: Progress indicators maintain their values from previous actions
  3. Verify navigation controls
    - expect: Back button is enabled after advancing cards
    - expect: Forward button is available and functional
    - expect: 'Reset All' button is present and clickable

#### 2.3. Reset functionality works properly

**File:** `tests/vocabulary/reset-functionality.spec.ts`

**Steps:**
  1. Mark several cards as 'Known' and 'Learning'
    - expect: Progress counters show accurate numbers
    - expect: Cards advance properly
  2. Click the 'Reset All' button
    - expect: Progress counters reset to 'Known: 0' and 'Learning: 0'
    - expect: Card counter returns to 'Card 1 of X'
    - expect: First flashcard is displayed again

### 3. Words Dictionary

**Seed:** `tests/seed.spec.ts`

#### 3.1. Words section displays all vocabulary correctly

**File:** `tests/words/words-display.spec.ts`

**Steps:**
  1. Navigate to the Words section
    - expect: Search box with placeholder 'Search in English or Spanish...' is visible
    - expect: Total word count is displayed (e.g., 'All Words (394)')
    - expect: Overall progress statistics show 'Known' and 'Learning' counts
    - expect: Difficulty categories are shown (e.g., 'Easy (64 words)')
  2. Expand a difficulty category (e.g., 'Easy')
    - expect: Word entries are displayed with Spanish word, English translation, and usage example
    - expect: Each word entry has a pronunciation button with audio icon
    - expect: Words are properly formatted and readable

#### 3.2. Search functionality works correctly

**File:** `tests/words/search-functionality.spec.ts`

**Steps:**
  1. Type 'help' in the search box
    - expect: Search results are displayed showing matches
    - expect: Result count is updated (e.g., 'Results (2 of 394)')
    - expect: Matching words are grouped by difficulty categories
    - expect: Both Spanish and English matches are shown
  2. Type a Spanish word (e.g., 'ayuda') in the search box
    - expect: Relevant Spanish word entries are displayed
    - expect: English translations and usage examples are shown
    - expect: Search results update in real-time
  3. Clear the search box
    - expect: All words are displayed again
    - expect: Categories return to their original expanded/collapsed state
    - expect: Word count returns to total count

#### 3.3. Audio pronunciation functionality

**File:** `tests/words/audio-pronunciation.spec.ts`

**Steps:**
  1. Click the pronunciation button on a word entry
    - expect: Audio playback is triggered (visual feedback of button interaction)
    - expect: No error messages are displayed
    - expect: Button remains functional for repeated clicks

### 4. Test Modes

**Seed:** `tests/seed.spec.ts`

#### 4.1. Test mode selection interface

**File:** `tests/testing/test-mode-selection.spec.ts`

**Steps:**
  1. Navigate to the Test section
    - expect: Test mode selection screen is displayed
    - expect: Heading 'Choose Test Mode' is visible
    - expect: Description 'Select how you want to practice' is shown
    - expect: Three test mode options are available with icons and descriptions
  2. Verify all test mode options are present
    - expect: 'EN → ES Typing' option with description 'See English, type the Spanish translation'
    - expect: 'Cloze Deletion' option with description 'Fill in the missing word in the sentence'
    - expect: 'Multiple Choice (by Group)' option with description 'Pick the right answer from similar difficulty words'

#### 4.2. EN → ES Typing test functionality

**File:** `tests/testing/typing-test.spec.ts`

**Steps:**
  1. Select 'EN → ES Typing' test mode
    - expect: Test interface loads with question counter (e.g., 'Question 1 of 106')
    - expect: Score tracker shows 'Score: 0'
    - expect: '← Change Mode' button is available for navigation
    - expect: English phrase to translate is displayed
    - expect: Input textbox for Spanish translation is present
    - expect: 'Check Answer' button is initially disabled
  2. Type a Spanish translation in the input field
    - expect: 'Check Answer' button becomes enabled
    - expect: Text input is properly captured
  3. Click 'Check Answer' with correct answer
    - expect: Score increases appropriately
    - expect: Feedback is provided with example sentence
    - expect: Input field becomes disabled showing the entered answer
    - expect: 'Next Question' button appears
  4. Click 'Next Question' to continue
    - expect: Question counter advances
    - expect: New English phrase is displayed
    - expect: Input field is cleared and re-enabled
    - expect: 'Check Answer' button returns to disabled state

#### 4.3. Cloze Deletion test functionality

**File:** `tests/testing/cloze-deletion-test.spec.ts`

**Steps:**
  1. Return to test selection and choose 'Cloze Deletion' mode
    - expect: Test interface loads with 'Fill in the blank' instruction
    - expect: Spanish sentence with blank is displayed
    - expect: English translation is provided for context
    - expect: Hint in parentheses indicates the type of word needed
    - expect: Input textbox for missing word is present
  2. Enter the missing word and check answer
    - expect: Correct answer is revealed even if input was partially correct
    - expect: Example shows complete correct answer
    - expect: Input field becomes disabled
    - expect: 'Next Question' button appears

#### 4.4. Multiple Choice test functionality

**File:** `tests/testing/multiple-choice-test.spec.ts`

**Steps:**
  1. Select 'Multiple Choice (by Group)' test mode
    - expect: Spanish word to identify is displayed
    - expect: Difficulty level is indicated
    - expect: Four answer choices are presented as buttons
    - expect: All answer options are clearly readable
  2. Select the correct answer
    - expect: Score increases when correct answer is selected
    - expect: Correct answer is highlighted with checkmark or visual indicator
    - expect: All answer buttons become disabled
    - expect: Usage example sentence is provided
    - expect: 'Next Question' button appears

#### 4.5. Test navigation and mode switching

**File:** `tests/testing/test-navigation.spec.ts`

**Steps:**
  1. Start any test mode and click '← Change Mode'
    - expect: User returns to test mode selection screen
    - expect: All test options are available again
    - expect: No progress is lost during navigation
  2. Switch between different test modes
    - expect: Each test mode loads with fresh questions
    - expect: Score tracking is independent for each mode
    - expect: Interface adapts correctly to each test type

### 5. Error Handling and Edge Cases

**Seed:** `tests/seed.spec.ts`

#### 5.1. Network connectivity and loading states

**File:** `tests/edge-cases/network-handling.spec.ts`

**Steps:**
  1. Navigate to the application with slow network conditions
    - expect: Loading state is displayed appropriately
    - expect: Application eventually loads successfully
    - expect: No broken functionality due to loading delays

#### 5.2. Empty search and invalid inputs

**File:** `tests/edge-cases/invalid-inputs.spec.ts`

**Steps:**
  1. Search for a non-existent word in the Words section
    - expect: Appropriate 'no results' feedback is shown
    - expect: Search functionality remains stable
    - expect: User can clear search and return to full word list
  2. Submit empty answers in test modes
    - expect: 'Check Answer' buttons remain disabled with empty input
    - expect: Tests handle empty submissions gracefully

#### 5.3. Browser compatibility and responsive behavior

**File:** `tests/edge-cases/browser-compatibility.spec.ts`

**Steps:**
  1. Test application in different viewport sizes
    - expect: Interface adapts appropriately to different screen sizes
    - expect: All buttons and text remain accessible
    - expect: Navigation remains functional on smaller screens
  2. Test keyboard navigation and accessibility
    - expect: Tab navigation works through interactive elements
    - expect: Enter key can activate buttons where appropriate
    - expect: Focus indicators are visible and logical
