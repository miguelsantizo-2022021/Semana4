import { dbUsers } from '../data/usuariosData';
import { Usuario } from '../models/usuario';

export class UserService {
    registerUser(user: Usuario): void {
        if (dbUsers.some(u => u.id === user.id || u.email === user.email)) {
            console.log("Error: ID o Email ya registrado.");
            return;
        }
        dbUsers.push(user);
        console.log("Usuario registrado con éxito.");
    }

    findUserById(id: number): Usuario | undefined {
        return dbUsers.find(user => user.id === id);
    }

    showAllUsers(): void {
        if (dbUsers.length === 0) return console.log("No hay usuarios en el sistema.");
        dbUsers.forEach(user => console.log(user.getDetails()));
    }

    updateUser(id: number, updatedData: any): boolean {
        const user = this.findUserById(id);
        if (!user) return false;
        Object.assign(user, updatedData);
        return true;
    }

    deleteUser(id: number): boolean {
        const index = dbUsers.findIndex(user => user.id === id);
        if (index === -1) return false;
        dbUsers.splice(index, 1);
        return true;
    }
}