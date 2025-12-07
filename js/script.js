"use strict";
function generateKey(length) {
  let generated = "";
  const letters = "abcdefghijklmnopqrstuvwxyz0123456789";

  for (let i = 0; i < length; i++) {
    generated += letters.charAt(Math.random() * letters.length);
  }
  return generated;
}
const generated = generateKey(16);
console.log(generated);
