const word = "JavaScript";

// ---------- দৈর্ঘ্য ও নির্দিষ্ট অক্ষর ----------

console.log(word.length);
console.log(word[0]);
console.log(word[4]);
console.log(word[word.length - 1]);
console.log(word.at(-1));
console.log(word.charAt(1));

// ---------- বড়/ছোট হাতের ----------

console.log(word.toUpperCase());
console.log(word.toLowerCase());


// ---------- অংশ কাটা ----------

console.log(word.slice(0, 4));
console.log(word.slice(4));
console.log(word.slice(-6));
console.log(word.slice(2, 5));

// ---------- খোঁজা ----------

console.log(word.indexOf("J"));
console.log(word.lastIndexOf("a"));
console.log(word.indexOf("S"));
console.log(word.indexOf("z"));
console.log(word.includes("Script"));
console.log(word.startsWith("Java"));
console.log(word.endsWith("pt"));

















