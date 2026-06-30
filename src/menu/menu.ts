import { question, rl } from '../utils/readLine';
import { Cliente } from '../models/cliente';
import { Admin } from '../models/admin';
import { UserService } from '../service/UserService';

const service = new UserService();

export async function iniciarMenu() {
    let loop = true;
    while (loop) {
        console.clear();
        console.log("=== MENU PRINCIPAL ===");
        console.log("1. Registrar Usuario (Cliente/Admin)");
        console.log("2. Buscar Usuario");
        console.log("3. Editar Usuario");
        console.log("4. Eliminar Usuario");
        console.log("5. Mostrar Todos");
        console.log("6. Salir");
        
        const option = await question("Seleccione una opción: ");
        
        if (option === "1") {
            console.clear();
            console.log("--- REGISTRAR ---");
            console.log("1. Registrar Cliente");
            console.log("2. Registrar Admin");
            const subOption = await question("Seleccione tipo: ");
            
            if (subOption === "1" || subOption === "2") {
                const id = parseInt(await question("ID: "));
                const name = await question("Nombre: ");
                const email = await question("Email: ");
                
                if (subOption === "1") {
                    const phone = await question("Teléfono: ");
                    service.registerUser(new Cliente(id, name, email, phone));
                } else {
                    const level = await question("Nivel de Acceso: ");
                    service.registerUser(new Admin(id, name, email, level));
                }
            } else {
                console.log("Opción no válida.");
            }
            await question("\nPresione Enter para continuar...");
        } else if (option === "2") {
            const id = parseInt(await question("ID a buscar: "));
            const user = service.findUserById(id);
            console.log(user ? user.getDetails() : "Usuario no encontrado.");
            await question("\nPresione Enter para continuar...");
        } else if (option === "3") {
            const id = parseInt(await question("ID del usuario a editar: "));
            const user = service.findUserById(id);
            if (user) {
                const name = await question("Nuevo Nombre (vacío para no cambiar): ");
                const email = await question("Nuevo Email (vacío para no cambiar): ");
                let extraData: any = {};
                
                if (user.rol === 'Cliente') {
                    const phone = await question("Nuevo Teléfono (vacío para no cambiar): ");
                    if (phone) extraData.phone = phone;
                } else {
                    const level = await question("Nuevo Nivel (vacío para no cambiar): ");
                    if (level) extraData.adminLevel = level;
                }
                
                if (name) extraData.name = name;
                if (email) extraData.email = email;
                
                service.updateUser(id, extraData);
                console.log("Usuario editado con éxito.");
            } else {
                console.log("Usuario no encontrado.");
            }
            await question("\nPresione Enter para continuar...");
        } else if (option === "4") {
            const id = parseInt(await question("ID del usuario a eliminar: "));
            console.log(service.deleteUser(id) ? "Usuario eliminado con éxito." : "Usuario no encontrado.");
            await question("\nPresione Enter para continuar...");
        } else if (option === "5") {
            service.showAllUsers();
            await question("\nPresione Enter para continuar...");
        } else if (option === "6") {
            loop = false;
            rl.close();
        } else {
            console.log("Opción no válida.");
            await question("\nPresione Enter para continuar...");
        }
    }
}