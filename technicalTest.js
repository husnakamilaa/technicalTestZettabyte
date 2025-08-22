/**
 * Direction:
 * Find maximum number of words from given sentences.
 *
 * Expected:
 * 23
 */

const sentences = [
  'Mauris ultricies sed sapien eget malesuada. Suspendisse et aliquet odio, id ultrices erat. Praesent vehicula erat nulla. Aliquam a lorem urna. Donec.',
  'Duis at tellus et ex bibendum pellentesque sed in nibh. Sed aliquet, diam id mollis facilisis, massa metus accumsan elit, at mattis magna.',
  'Sed non nibh quam. Pellentesque eget ultrices diam. Aliquam diam justo, consectetur ac dui lobortis, vestibulum bibendum lorem. Sed porta pulvinar.',
];

function result(sentences) {
  let maximalWord = 0; // make varible maximalWord(result)

  for (const i of sentences) { //looping every sentence in variable sentences
    const countWord = i.split(' ').length // count word in every looping and save in variable 'countWord'

    if (countWord > maximalWord) { // if countWord more then maximalWord
        maximalWord = countWord; //replace maximal word with value in variable countWord
    }
  }
  return maximalWord; // save value in variable maximal word (this is will print maximal number of words)
}

console.log(result(sentences)); //print the result