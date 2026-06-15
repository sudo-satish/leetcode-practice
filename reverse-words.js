/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function (s) {
    const trimmed = s.trim();
    const newArr = trimmed.trim().split(' ').filter(v => !!v);

    let left = 0;
    let right = newArr.length - 1;

    while (left < right) {
        [newArr[left], newArr[right]] = [newArr[right], newArr[left]]

        left++;
        right--;
    }

    return newArr.join(' ');
};


const testCase = "the sky is blue"

console.log(reverseWords(testCase))