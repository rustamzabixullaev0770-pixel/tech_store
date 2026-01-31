import axios from "axios" ;

const getData = axios.create({
    baseURL: 'https://696bc121624d7ddccaa1f830.mockapi.io',
    headers: {
        'Content-Type': 'application/json'
    }
}) ;

export default getData ;