class Stack {
  constructor() {
    this.items = [];
  }

  push(value) {
    this.items.push(value);
  }

  pop() {
    return this.items.pop();
  }

  peek() {
    return this.items[this.items.length - 1];
  }

  get size() {
    return this.items.length;
  }
}

function hasBalancedParentheses(text) {
  const opening = [];
  for (const character of text) {
    if (character === "(") {
      opening.push(character);
    } else if (character === ")") {
      if (opening.length === 0) return false;
      opening.pop();
    }
  }
  return opening.length === 0;
}

const stack = new Stack();
stack.push(3);
stack.push(5);
stack.push(2);
console.log("Popped:", stack.pop());
console.log("Stack contents:", stack.items);
console.log("Balanced:", hasBalancedParentheses("(a + b) * (c - d)"));
