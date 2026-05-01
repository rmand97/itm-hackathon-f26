// Utility functions for the hackathon API

function reverseString(str) {
  return str.split('').reverse().join('');
}

function base64Encode(str) {
  return Buffer.from(str).toString('base64');
}

function base64Decode(str) {
  return Buffer.from(str, 'base64').toString();
}

module.exports = {
  reverseString,
  base64Encode,
  base64Decode
};
