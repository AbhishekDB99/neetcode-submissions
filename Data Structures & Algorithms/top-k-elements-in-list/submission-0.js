class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const numArr = new Map()

        nums= nums.sort((a,b)=>a-b)
        for(let i= 0; i< nums.length; i++){
            if(numArr.has(nums[i])){
                numArr.set(nums[i],numArr.get(nums[i])+1)
            }else{
                numArr.set(nums[i],1)
            }
        }
        if(numArr.size){
            let newarray =Array.from(numArr.entries()).sort((a,b)=>b[1]-a[1])
            const larray=newarray.map((a)=>a[0])
            return larray.slice(0,k)
        }
    }
}
