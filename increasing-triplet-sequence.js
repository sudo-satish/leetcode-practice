
// https://leetcode.com/problems/increasing-triplet-subsequence/?envType=study-plan-v2&envId=leetcode-75

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var increasingTriplet = function (nums) {
    let smallest1 = Number.MAX_VALUE;
    let smallest2 = Number.MAX_VALUE;

    for (num of nums) {
        if (num <= smallest1) {
            smallest1 = num;
        } else if (num <= smallest2) {
            smallest2 = num;
        } else {
            return true
        }
    }
    return false
};