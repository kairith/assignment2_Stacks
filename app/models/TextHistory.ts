import Stack from "./Stack";

export class TextHistory { // create a class TextHistory to manage the text history with undo and redo functionality
  private undoStack: Stack<string>;
  private redoStack: Stack<string>;
  private currentText: string;

  constructor(
    currentText: string = "",
    undoStack: Stack<string> = new Stack<string>(), // call the Stack class to create a new stack for undo 
    redoStack: Stack<string> = new Stack<string>() // call the Stack class to create a new stack for redo
  ) {
    this.currentText = currentText;  // define construtor to the current text, undo stack, and redo stack
    this.undoStack = undoStack;
    this.redoStack = redoStack;
  }

  write(newText: string): void { // create method ( write ) to allow stack in input 
    if (newText === this.currentText) return;
    this.undoStack.push(this.currentText);
    this.currentText = newText;
    this.redoStack.clear();
  }

  undo(): void { // create method ( undo ) 
    if (this.undoStack.isEmpty()) return; 
    this.redoStack.push(this.currentText); // push the current text to the redo stack before undoing
    this.currentText = this.undoStack.pop()!;
  }

  redo(): void { // create method ( redo )
    if (this.redoStack.isEmpty()) return; 
    this.undoStack.push(this.currentText); // posh the current text to the undo stack before redoing
    this.currentText = this.redoStack.pop()!;
  }

  getText(): string { // get the text after both method run 
    return this.currentText;
  }

  canUndo(): boolean { 
    return !this.undoStack.isEmpty();
  }

  canRedo(): boolean {
    return !this.redoStack.isEmpty();
  }

  getUndoCount(): number {
    return this.undoStack.size();
  }

  getRedoCount(): number {
    return this.redoStack.size();
  }

  clone(): TextHistory {
    return new TextHistory(
      this.currentText,
      this.undoStack.clone(),
      this.redoStack.clone()
    );
  }
}