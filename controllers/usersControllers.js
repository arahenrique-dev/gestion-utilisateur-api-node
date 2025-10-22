import { v4 as uuidv4 } from 'uuid';

let users = [];

export const getAllUsers = (req, res) => {
    console.log(users)
    res.send(users);
}

export const createUser = (req, res) => {
    const postUser = req.body;
    const userWithId = { ... postUser, id:  uuidv4()};
    users.push(userWithId);
    res.send(`${userWithId.name} added to the database.`);
}

export const getUser = (req, res) => {
    const {id} = req.params;
    const foundUser = users.find((user) => user.id == id);
    res.send(foundUser);
}

export const deleteUser = (req, res) => {
    const {id} = req.params;
    users = users.filter((user) => user.id != id);
    res.send(`${users.find((user) => user.id == id)} was deleted`);
}

export const updateUser = (req, res) => {
    const {id} = req.params;
    const {name, lastName, age} = req.body;

    const user = users.find((user) => user.id == id);

    if (name)  user.name = name;
    if (lastName) user.name = lastName;
    if (age) user.age = age;

    res.send(`${user.name} was updated`);
}

