/**
 * @param {string} s
 * @return {string}
 */
var reverseVowels = function (s) {
    const length = s.length;
    let left = 0;
    let right = length - 1;
    const voweles = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
    const str = s.split('');

    while (left < right) {
        while (left < right && !voweles.includes(s[left])) left++
        while (left < right && !voweles.includes(s[right])) right--
        [str[left], str[right]] = [str[right], str[left]]

        left++;
        right--;

    }

    return str.join('');
};

// const testCases = [
//     'IceCreAm',
//     '.a'
// ]

// testCases.forEach((t) => {
//     console.log(reverseVowels(t), 'AceCreIm', reverseVowels('IceCreAm') === 'AceCreIm')
// })
console.log(reverseVowels('IceCreAm'), 'AceCreIm', reverseVowels('IceCreAm') === 'AceCreIm')
console.log(reverseVowels('.a'), '.a', reverseVowels('.a') === '.a')
// console.log(reverseVowels('.a') === '.a')