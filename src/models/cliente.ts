import { Usuario } from './usuario';

export class Cliente extends Usuario {
    constructor(id: number, name: string, email: string, public phone: string) {
        super(id, name, email, 'Cliente');
    }

    override getDetails(): string {
        return `${super.getDetails()} | Teléfono: ${this.phone}`;
    }
}