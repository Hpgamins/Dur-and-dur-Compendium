#### Keyboard
SPACE - Pause game

M - to move along measured lines

C - Character sheet

Tab - Cycle Through characters 
Shift + Tab - Reverse cycle

Alt - Highlight Token

#### Mouse (& keyboard)
Left click - Select
Shift + Left Click - Add/remove selection

Left drag - Use tool
Right Click - Cancel drag

Ctrl + Left drag - Measure distance
Ctrl + Left click - Measure WP

Ctrl + Wheel - Rotate Characters

Double right click - Set target
Hover mouse + T - Select target

Alt + long click - A


### Foundry VTT, Keybindings

If you are using macOS, any reference to Ctrl in this document should be assumed to mean Command.

1.  **Bold** CTRL + B

2.  **Italics** CTRL + I

3.  **Underline** CTRL + U

4.  **Code** CTRL + `

5.  **Bulleted List** CTRL + SHIFT + 8

6.  **Ordered List** CTRL + SHIFT + 9

7.  **Indent List Item** Tab

8.  **Unindent List Item** SHIFT + Tab

9.  **Blockquote** CTRL + SHIFT + >

10. **Horizontal Rule** CTRL + SHIFT + _

11. **Headings 1-6** CTRL + SHIFT + 1-6

12. **Undo** CTRL + Z

13. **Redo** CTRL + SHIFT + Z

### Creating a Dynamic Link Manually

In addition to creating dymanic links by dragging and dropping content into an open editor, it is possible to create a manual link to a specific document if you know the ID or the name of the document. Wherever possible, it is best to use the ID of a document rather than the name, as the ID is a more reliable point of reference.

Getting the ID of a document:

1.      Open a Document (such as an Actor) you wish to reference.

2.      Click the  icon located next to the Document's name in the header bar to copy the ID to your clipboard.

3.      This ID can now be pasted wherever you like using Ctrl+V (CMD+V for macOS)

4.       

### The syntax to create a dynamic link is as follows:

@DocumentType[Document Name]

@DocumentType[Document ID]{Custom Text Label}

For example:

@Actor[Locke]

@Actor[Pt1jPTgVWdJ6QYIA]{Locke}

**UUIDs**

A more robust link can be created by using the UUID format which is commonly used when dragging and dropping entries. The format below can be used, providing even more reliable linking.

@UUID[DocumentType.ID]{Custom Text Label}

For example:

@UUID[Actor.VXbvLWzJkGYkMc63]{Akra (Dragonborn Cleric)}