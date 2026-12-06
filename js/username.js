const typedFirst = prompt("სახელი (ლათინური ასოებით):");
console.log(`შეყვანილი: [${typedFirst}]`);

const lowerFirst = typedFirst.trim().toLowerCase();
console.log(`გასუფთავებული: [${lowerFirst}]`);

const niceFirst = lowerFirst[0].toUpperCase() + lowerFirst.slice(1);
console.log(`სახელი: ${niceFirst}`);

const typedLast = prompt("გვარი (ლათინური ასოებით):");
const lowerLast = typedLast.trim().toLowerCase();
const niceLast = lowerLast[0].toUpperCase() + lowerLast.slice(1);
const fullName = `${niceFirst} ${niceLast}`;
console.log(`სრული სახელი: ${fullName}`);

const userHandle = `${lowerFirst}.${lowerLast}`;
const letters = `${niceFirst[0]}.${niceLast[0]}.`;
console.log(`მომხმარებელი: ${userHandle} (${userHandle.length} სიმბოლო)`);
console.log(`ინიციალები: ${letters}`);

alert(`გამარჯობა, ${fullName}!
შენი მომხმარებლის სახელია: ${userHandle}`);