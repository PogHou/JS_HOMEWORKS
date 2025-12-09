"use strict";
function padString(str, length, symbol, addRight = true) {
  if (typeof str !== "string") {
    return "Error: first argument must be a string";
  }
  if (str.trim().length === 0) {
    return "Error: length must be a non-negative finite number";
  }
  if (typeof length !== "number") {
    return "Error; second argument must be a positive integer";
  }
  if (Number.isNaN(length)) {
    return "Error: second argument cannot be NaN";
  }
  if (!Number.isFinite(length) || length < 0) {
    return "Error: length must be a non-negative finite number";
  }
  if (typeof symbol !== "string" || symbol.length !== 1) {
    return "Error: symbol must be a string of length 1";
  }
  if (typeof addRight !== "boolean") {
    return "Error: addRight must be boolean";
  }
  if (length <= str.length) {
    return str.substring(0, length);
  }
  const diff = length - str.length;
  const padding = symbol.repeat(diff);
  return addRight ? str + padding : padding + str;
}

//I'd like to ask to share on the next meeting the issue about a balance between:
// 1. duplicating validation in a function and in prompts,
//2. leave minimum code.
//Web says all validation must be in a function, for prompt enough to check cancel, empty value, spaces.
//I realised this case, but I don't feel it's a perfect decision. Thanks.

const baseInput = prompt("Enter string");
if (baseInput === null) {
  alert("Operation cancelled by user");
} else {
  const lengthInput = prompt("Enter length");
  if (lengthInput === null) {
    alert("Operation cancelled by user");
  } else {
    const trimmedLength = lengthInput.trim();
    if (trimmedLength === "") {
      alert("Error: length is empty");
    } else {
      const lengthNumber = Number(trimmedLength);
      if (
        !Number.isFinite(lengthNumber) ||
        Number.isNaN(lengthNumber) ||
        !Number.isInteger(lengthNumber) ||
        lengthNumber < 0
      ) {
        alert("Error: length must be a non-negative integer");
      } else {
        const symbolInput = prompt("Enter one symbol");
        if (symbolInput === null) {
          alert("Operation cancelled by user");
        } else {
          const trimmedSymbol = symbolInput.trim();
          if (trimmedSymbol === "") {
            alert("Error: symbol is empty");
          } else if (trimmedSymbol.length !== 1) {
            alert("Error: symbol must be exactly 1 character");
          } else {
            const symbol = trimmedSymbol;
            const sideInput = prompt(
              'Add padding to the right? Type "yes" / "no".',
            );
            let addRight = true;
            if (sideInput !== null && sideInput.trim() !== "") {
              const normalized = sideInput.trim().toLowerCase();
              if (normalized === "yes" || normalized === "y") {
                addRight = true;
              } else if (normalized === "no" || normalized === "n") {
                addRight = false;
              } else {
                alert("Unknown answer for side, will using default: RIGHT");
              }
            }
            const result = padString(baseInput, lengthNumber, symbol, addRight);
            console.log("Result:", result);
            alert(`Result: "${result}"`);
          }
        }
      }
    }
  }
}
