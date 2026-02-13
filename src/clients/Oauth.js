import axios from 'axios';
 const obtenerToken = async (username, password) => {
    const body = {
        username: username,
        password: password
    };
    const response = await axios.post('http://localhost:8081/matricula/api/v1.0/auth/login', body);
    return response.data.token;
}

export async function login(username, password) {
    return await obtenerToken(username, password);
}