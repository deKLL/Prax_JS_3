let users = [
    {
        name: "Ivan",
        isAdmin: true,
    },
    {
        name: "Denys",
        isAdmin: false,
    },
    {
        name: "Jack",
        isAdmin: false,
    }
]
function inv(arr) {
    let result = arr.map((el) => el.isAdmin = !isAdmin)
    return result
}
console.log(inv(users));