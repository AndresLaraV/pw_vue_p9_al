import axios from 'axios'

const API_AUTOS_URL = 'http://localhost:8081/matricula/api/v1.0/autos'

const construirHeaders = (token) => {
	if (!token) {
		return {}
	}

	return {
		headers: {
			Authorization: `Bearer ${token}`
		}
	}
}

const crearAuto = async (body) => {
	const config = construirHeaders(body.token)
	return axios.post(API_AUTOS_URL, body, config)
}

const consultarAutos = async () => {
	return axios.get(API_AUTOS_URL)
}

const eliminarAuto = async (id, token) => {
	const config = construirHeaders(token)
	return axios.delete(`${API_AUTOS_URL}/${id}`, config)
}

export { crearAuto, consultarAutos, eliminarAuto }
