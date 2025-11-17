let numbers = [4, 16, 14, 18, 23, 41, 56]

function exponentiation(arr) {
    let result = arr.map((el)=> el**2).filter((el) => el => 100)
    return result
}
console.log(exponentiation(numbers))