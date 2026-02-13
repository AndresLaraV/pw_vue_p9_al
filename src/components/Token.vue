<template>
    <div class="token-container">
        <h1>Token</h1>
        <form @submit.prevent="guardarToken" class="token-form">
            <label>Usuario</label>
            <input v-model="formulario.usuario" type="text" required />

            <label>Password</label>
            <input v-model="formulario.password" type="password" required />

            <label>Rol</label>
            <input v-model="formulario.rol" type="text" required />

            <label>Token</label>
            <input v-model="formulario.token" type="text" required />

            <button type="submit">Guardar</button>
        </form>

        <p v-if="guardado" class="ok">Datos guardados (mock)</p>
    </div>
</template>

<script>
export default {
    name: 'TokenForm',
    data() {
        return {
            guardado: false,
            formulario: {
                usuario: '',
                password: '',
                rol: '',
                token: ''
            }
        }
    },
    methods: {
        guardarToken() {
            this.guardado = true
        }
    }
}
</script>

<style>
.token-container {
    max-width: 420px;
    margin: 0 auto;
    text-align: left;
}

.token-form {
    display: grid;
    gap: 10px;
}

.token-form input {
    padding: 8px;
}

.token-form button {
    padding: 10px;
}

.ok {
    margin-top: 10px;
}
</style>