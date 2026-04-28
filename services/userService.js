// ==== Services ====
let users = [];

export function getUserById(index) {
    return users[index];
}

export function getAllUsers() {
    return {
        total: users.length,
        data: users            
    }
}

export function addUser(user) {
    users.push(user);
    return user;
} 

export function removeUser(index) {
    return users.splice(index, 1)[0];
}
