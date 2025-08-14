function test<T,U>(val1: T, val2:U): T&U{
    return {...val1,...val2}
}
let user={name: 'Nguyen Van A', age: 20}
let adress={city: 'Ha Noi'}
let check=test(user,adress)
console.log(check)