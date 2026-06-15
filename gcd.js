/**
 * @param {string} str1
 * @param {string} str2
 * @return {string}
 */


// var isValid = function (str1, str2, i) {
//     const length1 = str1.length;
//     const length2 = str2.length;
//     if (length1 % i > 0 || length2 % i > 0) {
//         return false
//     }

//     const subStr = str1.slice(0, i);
//     const is = str1.replaceAll(subStr, "") === "" && str2.replaceAll(subStr, "") === ""
//     console.log({
//         is, str1, str2
//     })
//     return is;


// }
// var gcdOfStrings = function (str1, str2) {

//     for (let i = Math.min(str1.length, str2.length); i >= 1; i--) {
//         if (isValid(str1, str2, i)) {
//             return str1.slice(0, i)
//         }
//     }

//     return ""

// };



/**
 * @param {string} str1
 * @param {string} str2
 * @return {string}
 */
var gcdOfStrings = function (str1, str2) {
    if (str1 + str2 !== str2 + str1) {
        return "";
    }

    function gcd(length1, length2) {
        while (length2 !== 0) {
            [length1, length2] = [length2, length1 % length2];
        }

        return length1;
    }

    return str1.slice(0, gcd(str1.length, str2.length));
};


console.log(gcdOfStrings("ABCABCABC", "ABCABCABCABC"))