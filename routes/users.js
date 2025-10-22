import express from 'express';
import {getAllUsers, createUser, getUser, deleteUser, updateUser} from '../controllers/usersControllers.js' 

const router = express.Router();

//Displaying all users
router.get('/', getAllUsers);

//Creating users
router.post('/', createUser);

//Finding user details
router.get('/:id', getUser)

//Deleting user
router.delete('/:id', deleteUser);

//Update users
router.patch('/:id', updateUser);

export default router;