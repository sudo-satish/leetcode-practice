/**
 * @param {number[]} nums
 * @return {number[]}
 */
var productExceptSelf = function (nums) {
    const prefix = new Array(nums.length);
    const newNum = new Array(nums.length);
    let pre = 1
    for (let i = 0; i < nums.length; i++) {
        prefix[i] = pre;
        pre *= nums[i];
    }

    let post = 1;
    for (let i = nums.length - 1; i >= 0; i--) {
        newNum[i] = prefix[i] * post;
        post *= nums[i];
    }

    return newNum;
};

const testcase1 = [1, 2, 3, 4];
const testcase2 = [-1, 1, 0, -3, 3];
console.log(productExceptSelf(testcase1), [])