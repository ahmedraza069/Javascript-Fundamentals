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

// ---------- বদলানো ও পরিষ্কার ----------
console.log(word.replace("Java", "Type"));
console.log(word.replace("a", "A"));
console.log(word.replaceAll("a", "A"));
console.log(" hi ".trim());
console.log("ha".repeat(3));
console.log("5".padStart(3, 0));


// ---------- ভাঙা ও জোড়া ----------
console.log("a,b,c".split(" "))
console.log("hello world".split(" "));
console.log("abc".split(""));
console.log(word.split("").reverse().join(""));

// ---------- তুলনা ----------
console.log("a" === "A");
console.log("apple" < "banana");

// ---------- template string: backtick ` ` ----------
const user = "Rakibul";
const point =  90;
console.log(`Hello, ${user}!`);
console.log(`Your Score, ${point}`);
console.log(`Next: ${point + 10}`);
console.log(`Name: ${user.toUpperCase()}`);
console.log
(`Line 1
Line 2`);

// ---------- বিশেষ চিহ্ন (escape) ----------
console.log("Line1\nLine2");
console.log("Tab\there");
console.log("She said \"hi\"");
console.log('It\'s fine');
console.log("C:\\folder");































