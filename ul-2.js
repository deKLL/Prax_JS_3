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
function hasAdmin(users){
    return users.some ((adm) => adm.isAdmin === true)
}
console.log(hasAdmin(users))

//2

function allUsersAreAllowed (users) {
    return users.every((adm) => adm.name !== "")
}
console.log(allUsersAreAllowed (users));