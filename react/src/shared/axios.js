import axios from "axios";
import { encrypt } from "./global.js";
import moment from 'moment';

let headers = axios.defaults.headers;

export const axiosGet = (urlExt, onSuccess, onFail) => {
	let now = moment().format('DD-MM-YYYY HH:mm:ss');
	headers.common['x-encrypted-header'] = encrypt(now);

    try {
        
        axios.get(`${process.env.REACT_APP_MIX_API_URL}${urlExt}`, {headers})
            .then(response => {
    
                // console.log(response);
                // console.log("login");
                // response.data.data.source = LOGIN_SOURCES_TRIQLO;
                // localStorage.setItem('Auth', JSON.stringify(response.data.data))
                // setUser(response.data.data)
                onSuccess(response);
            })
            .catch(error => {
    
                // console.log(error);
                onFail(error);
            });
    } 
    catch (cError) {

        if (cError.response) {
            // Request made but the server responded with an error
            // console.log(error.response.data);
            // console.log(error.response.status);
        } 
        else if (cError.request) {
            // Request made but no response is received from the server.
            // console.log(cError.request);
        } 
        else {
            // Error occurred while setting up the request
            // console.log('Error', cError.message);
        }

        onFail(cError);
    }

}

export const axiosPost = (urlExt, params, onSuccess, onFail) => {
	let now = moment().format('DD-MM-YYYY HH:mm:ss');
	headers.common['x-encrypted-header'] = encrypt(now);
    try {
        
        axios.post(`${process.env.REACT_APP_MIX_API_URL}${urlExt}`, params, {headers})
            .then(response => {
    
                onSuccess(response);
            })
            .catch(error => {
    
                onFail(error);
            });
    } 
    catch (cError) {

        onFail(cError);
    }
}

export const axiosPut = (urlExt, params, onSuccess, onFail) => {
	let now = moment().format('DD-MM-YYYY HH:mm:ss');
	headers.common['x-encrypted-header'] = encrypt(now);

    try {
        
        axios.put(`${process.env.REACT_APP_MIX_API_URL}${urlExt}`, params, {headers})
            .then(response => {
    
                onSuccess(response);
            })
            .catch(error => {
    
                onFail(error);
            });
    } 
    catch (cError) {
        
        onFail(cError);
    }
}

export const axiosDelete = (urlExt, onSuccess, onFail) => {
	let now = moment().format('DD-MM-YYYY HH:mm:ss');
	headers.common['x-encrypted-header'] = encrypt(now);

    try {
        
        axios.delete(`${process.env.REACT_APP_MIX_API_URL}${urlExt}`, {headers})
            .then(response => {
    
                onSuccess(response);
            })
            .catch(error => {
    
                onFail(error);
            });
    } 
    catch (cError) {
        
        onFail(cError);
    }
}