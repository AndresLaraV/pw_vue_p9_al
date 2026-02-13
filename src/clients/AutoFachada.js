import { crearAuto, consultarAutos, eliminarAuto } from './AutoCliente'

const guardarAutoFachada = async (auto) => {
    const { data } = await crearAuto(auto)
    return data
}

const crearAutoFachada = async (auto) => {
    return guardarAutoFachada(auto)
}

const consultarAutosFachada = async () => {
    const { data } = await consultarAutos()
    return data
}

const eliminarAutoFachada = async (id, token) => {
    const { data } = await eliminarAuto(id, token)
    return data
}

export {
    crearAutoFachada,
    guardarAutoFachada,
    consultarAutosFachada,
    eliminarAutoFachada
}
