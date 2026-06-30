import { Usuario } from './usuario';

export class Admin extends Usuario {
    constructor(id: number, name: string, email: string, public adminLevel: string) {
        super(id, name, email, 'Admin');
    }

    override getDetails(): string {
        return `${super.getDetails()} | Nivel: ${this.adminLevel}`;
    }
}