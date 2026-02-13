<template>
    <div class="card">
        <h2>Vehiculo</h2>
        <form @submit.prevent="guardar" class="vehiculo-form">
            <label>Token</label>
            <input v-model="formulario.token" type="text" required />

            <label>Marca</label>
            <input v-model="formulario.marca" type="text" required />

            <label>Modelo</label>
            <input v-model="formulario.modelo" type="text" required />

            <label>Chasis</label>
            <input v-model="formulario.chasis" type="text" required />

            <label>Fecha Fabricacion</label>
            <input v-model="formulario.fechaFabricacion" type="date" required />

            <label>Fecha Matricula</label>
            <input v-model="formulario.fechaMatricula" type="date" required />

            <button type="submit">Guardar</button>
        </form>
    </div>
</template>

<script>
export default {
    name: 'AutoGuardar',
    emits: ['guardar-auto'],
    data() {
        return {
            formulario: {
                token: '',
                marca: '',
                modelo: '',
                chasis: '',
                fechaFabricacion: '',
                fechaMatricula: ''
            }
        }
    },
    methods: {
        guardar() {
            this.$emit('guardar-auto', { ...this.formulario })
            this.formulario = {
                token: '',
                marca: '',
                modelo: '',
                chasis: '',
                fechaFabricacion: '',
                fechaMatricula: ''
            }
        }
    }
}
</script>

<style scoped>
.card {
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 16px;
    text-align: left;
}

.vehiculo-form {
    display: grid;
    gap: 10px;
}

.vehiculo-form input,
.vehiculo-form button {
    padding: 8px;
}
</style>