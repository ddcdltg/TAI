// ABSTRACCIÓN
class Usuario {
    constructor(nombre, correo) {
        this.nombre = nombre;
        this.correo = correo;
    }

    mostrarInfo() {
        throw new Error("Método abstracto");
    }
}

// HERENCIA
class Administrador extends Usuario {
    constructor(nombre, correo, nivel) {
        super(nombre, correo);
        this.nivel = nivel;
    }

    mostrarInfo() {
        return `Administrador: ${this.nombre} - Nivel: ${this.nivel}`;
    }
}

// ENCAPSULACIÓN
class Cliente extends Usuario {
    constructor(nombre, correo, puntos) {
        super(nombre, correo);
        this._puntos = puntos;
    }

    get puntos() {
        return this._puntos;
    }

    mostrarInfo() {
        return `Cliente: ${this.nombre} - Puntos: ${this.puntos}`;
    }
}

// POLIMORFISMO
function crearUsuarios() {
    const usuarios = [
        new Administrador("Ana", "ana@mail.com", "Alto"),
        new Cliente("Luis", "luis@mail.com", 100),
        new Cliente("María", "maria@mail.com", 200)
    ];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    usuarios.forEach(usuario => {
        const div = document.createElement("div");
        div.textContent = usuario.mostrarInfo();
        resultado.appendChild(div);
    });
}
