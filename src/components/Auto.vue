<template>
    <div class="auto-container">
        <p v-if="mensajeError" class="error">{{ mensajeError }}</p>
        <AutoGuardar @guardar-auto="guardarAuto" />
        <AutoTabla :autos="autos" @eliminar-auto="eliminarAuto" />
    </div>
</template>

<script>
import AutoGuardar from './AutoGuardar.vue'
import AutoTabla from './AutoTabla.vue'
import {
    consultarAutosFachada,
    guardarAutoFachada,
    eliminarAutoFachada
} from '@/clients/AutoFachada'

export default {
    name: 'AutoContainer',
    components: {
        AutoGuardar,
        AutoTabla
    },
    data() {
        return {
            mensajeError: '',
            tokenActual: '',
            autos: [
                {
                    id: 1,
                    marca: 'Toyota',
                    modelo: 'Corolla',
                    chasis: 'CHS-001',
                    fechaFabricacion: '2021-01-10',
                    fechaMatricula: '2021-03-15'
                },
                {
                    id: 2,
                    marca: 'Kia',
                    modelo: 'Rio',
                    chasis: 'CHS-002',
                    fechaFabricacion: '2022-06-20',
                    fechaMatricula: '2022-08-01'
                },
                {
                    id: 3,
                    marca: 'Chevrolet',
                    modelo: 'Onix',
                    chasis: 'CHS-003',
                    fechaFabricacion: '2023-02-11',
                    fechaMatricula: '2023-04-18'
                }
            ]
        }
    },
    async mounted() {
        await this.cargarAutos()
    },
    methods: {
        async cargarAutos() {
            this.mensajeError = ''
            try {
                const respuesta = await consultarAutosFachada()
                if (Array.isArray(respuesta)) {
                    this.autos = respuesta
                }
            } catch (error) {
                this.mensajeError = 'No se pudo consultar la API. Se muestran datos locales.'
            }
        },
        async guardarAuto(auto) {
            this.mensajeError = ''
            this.tokenActual = auto.token || this.tokenActual
            try {
                await guardarAutoFachada(auto)
                await this.cargarAutos()
            } catch (error) {
                this.mensajeError = 'No se pudo guardar en la API. Se guardó localmente.'
                const siguienteId = this.autos.length
                    ? Math.max(...this.autos.map(item => Number(item.id) || 0)) + 1
                    : 1
                this.autos.push({
                    id: siguienteId,
                    marca: auto.marca,
                    modelo: auto.modelo,
                    chasis: auto.chasis,
                    fechaFabricacion: auto.fechaFabricacion,
                    fechaMatricula: auto.fechaMatricula
                })
            }
        },
        async eliminarAuto(id) {
            this.mensajeError = ''
            try {
                await eliminarAutoFachada(id, this.tokenActual)
                await this.cargarAutos()
            } catch (error) {
                this.mensajeError = 'No se pudo eliminar en la API. Se eliminó localmente.'
                this.autos = this.autos.filter(auto => auto.id !== id)
            }
        }
    }
}
</script>

<style scoped>
.auto-container {
    max-width: 900px;
    margin: 0 auto;
}

.error {
    color: #b00020;
    margin-bottom: 10px;
}
</style>
