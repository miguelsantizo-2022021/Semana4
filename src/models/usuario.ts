export class Usuario {
    constructor(
        public id: number,
        public nombre: string,
        public email: string,
        public rol: 'Cliente' | 'Admin'
    ) {}

    getDetails(): string {
        return `[${this.rol}] ID: ${this.id} | Nombre: ${this.nombre} | Email: ${this.email}`;
    }
}