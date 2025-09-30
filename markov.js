/** Textual markov chain generator */

class MarkovMachine {
  /** build markov machine; read in text.*/

  constructor(text) {
    let words = text.split(/[ \r\n]+/);
    this.words = words.filter((c) => c !== "");
    this.makeChains();
  }

  /** set markov chains:
   *
   *  for text of "the cat in the hat", chains will be
   *  {"the": ["cat", "hat"], "cat": ["in"], "in": ["the"], "hat": [null]} */

  makeChains() {
    const chain = {};

    for (let i = 0; i < this.words.length; i++) {
      const nextWords = [];
      for (let j = 0; j < this.words.length; j++) {
        if (this.words[j] === this.words[i]) {
          this.words[j + 1] === undefined
            ? nextWords.push(null)
            : nextWords.push(this.words[j + 1]);
        }
      }
      let word = this.words[i];
      chain[word] = nextWords;
    }
    return chain;
  }

  /** return random text from chains */

  makeText(numWords = 100) {
    let chain = mm.makeChains();
    let chainLength = mm.words.length;
    let start = Math.floor(Math.random() * chainLength);
    let currWord = mm.words[start];
    let sentence = currWord;

    for (let i = 0; i < numWords; i++) {
      let nextWords = chain[currWord];
      let length = nextWords.length;
      let rand = Math.floor(Math.random() * length);
      currWord = nextWords[rand];
      if (currWord === null) {
        return sentence;
      } else {
        sentence += " " + currWord;
      }
    }
  }
}

let mm = new MarkovMachine("the cat in the hat is in the hat");
let test = mm.makeText();
console.log(test);
