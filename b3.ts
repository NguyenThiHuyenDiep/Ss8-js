function reverseArray<T>(arr: T[]):T[]{
    let reArr: T[]=[]
    for(let i=arr.length-1; i>=0;i--){
       reArr.push(arr[i]!)
    }
    return reArr
}

console.log(reverseArray([1,2,3]))
console.log(reverseArray(['a','b','c']))