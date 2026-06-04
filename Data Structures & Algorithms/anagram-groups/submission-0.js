class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
         let array1 = new Map()
    for (let i = 0; i < strs.length; i++) {
        if(array1.has(strs[i].split('').sort().join())){
            array1.set(strs[i].split('').sort().join(),[...array1.get(strs[i].split('').sort().join()),strs[i]])
        }else{
            array1.set(strs[i].split('').sort().join(),[strs[i]])
        }
    }
        return Array.from(array1.values())
    }
}
