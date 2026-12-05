export class Stack<T> {
     private items: T[];
   
     constructor(initialItems: T[] = []) {
       this.items = [...initialItems];
     }
   
     // Push a new item onto the top of the stack (LIFO)
     push(item: T): void {
       this.items.push(item);
     }
   
     // Pop (remove and return) the top item from the stack
     pop(): T | undefined {
       return this.items.pop();
     }
   
     // Peek at the top item without removing it
     peek(): T | undefined {
       return this.items[this.items.length - 1];
     }
   
     // Check whether the stack has no items
     isEmpty(): boolean {
       return this.items.length === 0;
     }
   
     // Return the number of items currently in the stack
     size(): number {
       return this.items.length;
     }
   
     // Remove all items from the stack
     clear(): void {
       this.items = [];
     }
   
     // Return a shallow copy of the stack items as an array
     toArray(): T[] {
       return [...this.items];
     }
   
     // Create a new Stack instance with the same items (for immutable React state updates)
     clone(): Stack<T> {
       return new Stack<T>(this.items);
     }

   }

export default Stack;
