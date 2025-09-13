// index.js
const args = process.argv.slice(2);
const name = args[0] || "Unknown";
const maybeBirthOrAge = args[1];

function calcAgeFromBirthYear(birthYear) {
  const now = new Date();
  return now.getFullYear() - Number(birthYear);
}

let age;
if (!maybeBirthOrAge) {
  age = "Unknown";
} else if (maybeBirthOrAge.length === 4 && !isNaN(maybeBirthOrAge)) {
  age = calcAgeFromBirthYear(maybeBirthOrAge);
} else {
  age = Number(maybeBirthOrAge);
}

console.log(`${name} is ${age} years old.`);
