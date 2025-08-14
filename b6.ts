function check<T>(arr: T[], val: T): T| undefined{
    return arr.find(item=>item===val)
}

console.log(check([1,2,3,4,5],6))
console.log(check([1,2,3,4,5],4)) 