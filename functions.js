export function sum(a, b) {
  return a + b;
}

export function capitalize(str) {
  const firstChar = str.charAt(0);
  const firstUpperCaseChar = firstChar.toUpperCase();
  const restOfStr = str.slice(1);
  const concatenated = firstUpperCaseChar.concat(restOfStr);

  return concatenated;
}

export function reverseStr(str) {
  return str.split("").reverse().join("");
}

export const calculator = {
  add(num1, num2) {
    return num1 + num2;
  },

  subtract(num1, num2) {
    return num1 - num2;
  },

  divide(num1, num2) {
    return num1 / num2;
  },

  multiply(num1, num2) {
    return num1 * num2;
  },
};

export function caesarCipher(str, shift) {
  return transformLetters(str, shift);  
}

function transformLetters(str, shift) {
  const lettersArr = str.split("");
  const shiftedArrNumCodes = lettersArr.map(ch => {
    let currCharCode = ch.codePointAt(0);
    if (((currCharCode >= 65) && (currCharCode <= 90)) || ((currCharCode >= 97) && (currCharCode <= 122))) {
      let wrapped = calcWrapShift(currCharCode, shift);
      return wrapped;
    } else {
      return currCharCode;
    }
  });
  const switchedCharsArr = shiftedArrNumCodes.map((chCode) => String.fromCharCode(chCode));

  return switchedCharsArr.join("");
}  

function calcWrapShift(num, shift) {
  const BTM_CAP_LIMIT = 65;
  const TOP_CAP_LIMIT = 90;
  const BTM_LOW_LIMIT = 97;
  const TOP_LOW_LIMIT = 122;

  let shifted;
  if (num >= BTM_CAP_LIMIT && num <= TOP_CAP_LIMIT) {
    shifted = checkShift(num, shift, TOP_CAP_LIMIT, BTM_CAP_LIMIT);
  } else if (num >= BTM_LOW_LIMIT && num <= TOP_LOW_LIMIT) {
    shifted = checkShift(num, shift, TOP_LOW_LIMIT, BTM_LOW_LIMIT);
  } 

  return shifted;
}

function checkShift(num, shift, topLimit, btmLimit) {
  let shiftedNum = num + shift;

  if (shiftedNum > topLimit) {
    return (shiftedNum - topLimit) + btmLimit - 1;
  } else {
    return shiftedNum;
  }
}

export function analyzeArray(arr) {
  const length = arr.length;
  let arrSum = arr.reduce((acc, curr) => acc + curr, 0);
  const average = arrSum / length;

  const min = Math.min(...arr);
  const max = Math.max(...arr);

  return {
    average,
    min,
    max,
    length,
  }
}
