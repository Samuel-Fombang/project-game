const input = process.argv.slice(2).join(" ");
const words = input.split(" ");
const vowels = ["a", "e", "i", "o", "u"];

const result = words.map(word => {
  const first = word[0].toLowerCase();
  const second = word[1]?.toLowerCase();

  if (vowels.includes(first)) {
    return word + "way";
  }

  if (!vowels.includes(first) && !vowels.includes(second)) {
    return word.slice(2) + word.slice(0, 2) + "ay";
  }

  return word.slice(1) + first + "ay";
});

console.log(result.join(" "));
