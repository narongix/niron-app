import { UserDAO } from "./user/user.dao";

//set roles for user with id 7 to admin and moderator

UserDAO.setRoles(7, ['admin', 'moderator'])