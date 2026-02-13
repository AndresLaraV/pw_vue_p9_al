<template>
    <div class="card">
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Marca</th>
                    <th>Chasis</th>
                    <th>Fecha Fabricacion</th>
                    <th>Accion</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="auto in autos" :key="auto.id">
                    <td>{{ auto.id }}</td>
                    <td>{{ auto.marca }}</td>
                    <td>{{ auto.chasis }}</td>
                    <td>{{ auto.fechaFabricacion }}</td>
                    <td>
                        <button @click="$emit('eliminar-auto', auto.id)">Eliminar</button>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script>
export default {
    name: 'AutoTabla',
    props: {
        autos: {
            type: Array,
            required: true
        }
    },
    emits: ['eliminar-auto']
}
</script>

<style scoped>
.card {
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 16px;
    margin-top: 16px;
}

table {
    width: 100%;
    border-collapse: collapse;
}

th,
td {
    border: 1px solid #ddd;
    padding: 8px;
    text-align: left;
}

button {
    padding: 6px 10px;
}
</style>