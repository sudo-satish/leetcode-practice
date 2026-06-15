/**
 * @param {character[]} chars
 * @return {number}
 */
var compress = function (chars) {
    const result = [];
    let current = ''
    let count = 1;
    for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        if (current === ch) {
            count++
        }

        if (current !== ch) {
            current = ch;
            if (count !== 1) {
                result.push(...`${count}`.split(''));
            }
            result.push(ch);

            count = 1;
        } else {
            if (i == chars.length - 1) {
                result.push(...`${count}`.split(''));
            }
        }
    }

    console.log(result)

    return result.length;
};