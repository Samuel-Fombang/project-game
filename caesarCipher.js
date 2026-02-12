const text = process.argv[2];
const shift = Number(process.argv[3]);
const alphabet = "abcdefghijklmnopqrstuvwxyz";

let result = "";

for (let char of text.toLowerCase()) {
  if (alphabet.includes(char)) {
    let index = alphabet.indexOf(char);
    let newIndex = (index + shift) % 26;

    if (newIndex < 0) newIndex += 26;

    result += alphabet[newIndex];
  } else {
    result += char;
  }
}

console.log(result);
