function check<T extends number>(arr:T[]): T|undefined {
    let num= arr.find(val=>val%2===0)
    return num
}
console.log(check([1,2,3,4,5]))
console.log(check([1,3,5,7]))