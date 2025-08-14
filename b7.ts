function flatten<T>(arr: T[][]): T[] {
    return arr.reduce((acc, curr) => acc.concat(curr), [])
}

console.log(flatten([[1, 2], [3, 4], [5]]))

console.log(flatten([["a", "b"], ["c"], ["d", "e"]]))