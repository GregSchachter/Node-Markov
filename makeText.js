/** Command-line tool to generate Markov text. */
const fs = require("fs");
const process = require("process");
const axios = require("axios");

function makeArr(text) {
  let words = text.split(/[ \r\n]+/);
  words = words.filter((c) => c !== "");
  return words;
}

function makeChains(arr) {
  const chain = {};

  for (let i = 0; i < arr.length; i++) {
    const nextWords = [];
    for (let j = 0; j < arr.length; j++) {
      if (arr[j] === arr[i]) {
        arr[j + 1] === undefined
          ? nextWords.push(null)
          : nextWords.push(arr[j + 1]);
      }
    }
    let word = arr[i];
    chain[word] = nextWords;
  }
  return chain;
}

function makeText(text, numWords = 100) {
  let arr = makeArr(text);
  let chain = makeChains(arr);
  let chainLength = arr.length;
  let start = Math.floor(Math.random() * chainLength);
  let currWord = arr[start];
  let sentence = currWord;

  for (let i = 0; i < numWords; i++) {
    let nextWords = chain[currWord];
    let length = nextWords.length;
    let rand = Math.floor(Math.random() * length);
    currWord = nextWords[rand];
    if (currWord === null) {
      return sentence;
    } else if (currWord.includes(".")) {
      sentence += " " + currWord;
      return sentence;
    } else {
      sentence += " " + currWord;
    }
  }
}

function cat(path) {
  fs.readFile(path, "utf8", (err, data) => {
    if (err) {
      console.log(`Error reading ${path}`);
    } else {
      let text = makeText(data);
      console.log(`generated text from file ${process.argv[3]}`);
      console.log(text);
    }
  });
}

async function webCat(url) {
  try {
    const res = await axios.get(url);
    let data = makeText(res.data);
    console.log("generated text from that URL");
    console.log(data);
  } catch (err) {
    console.log("Error: Request failed with status code 404");
  }
}

if (process.argv[2].includes("url")) {
  webCat(process.argv[3]);
} else {
  cat(process.argv[3]);
}
