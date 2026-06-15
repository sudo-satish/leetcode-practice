// https://leetcode.com/problems/move-zeroes/?envType=study-plan-v2&envId=leetcode-75

var moveZeroes = function (nums) {
    const x = [];
    const y = [];

    let i = 0;
    let zeroIndex = 0;
    while (i < nums.length) {
        if (nums[i] !== 0) {
            [nums[i], nums[zeroIndex]] = [nums[zeroIndex], nums[i]]
            zeroIndex++
        }
        i++
    }

    return nums;
};

console.log(moveZeroes([0, 1, 0, 3, 12]), [1, 3, 12, 0, 0])