export class Stack<T> {
     private items: T[];
   
     constructor(initialItems: T[] = []) {
       this.items = [...initialItems];
     }
   
     push(item: T): void { // use stack operation push to add new item
       this.items.push(item);
     }
   
     pop(): T | undefined { // use pop to remove the last item in 
       return this.items.pop();
     }
   
     peek(): T | undefined { // use peek to view the last item in the stack without removing it
       return this.items[this.items.length - 1];
     }
   
     isEmpty(): boolean { // use isEmpty to check if the stack is empty
       return this.items.length === 0;
     }
   
     size(): number { // use size to get the number of items in the stack
       return this.items.length;
     }
   
     clear(): void { // use clear to remove all items from the stack
       this.items = [];
     }
   
     toArray(): T[] { // use toArray to get a copy of the items 
       return [...this.items];
     }
   
     clone(): Stack<T> { // use clone to create a new stack with the same items
       return new Stack<T>(this.items);
     }

   }

export default Stack;
