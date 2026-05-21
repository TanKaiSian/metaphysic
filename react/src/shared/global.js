import CryptoJS from "crypto-js"

let _obj = {}

export const setGlobal = (obj) => {
    Object.assign(_obj, obj)
}
export const getGlobal = varName => {
    if(_obj[varName] !== undefined){
        return _obj[varName]
    }
    else {
        return null
    }
}
export const encrypt = (val) => {
    return CryptoJS.AES.encrypt(val, process.env.REACT_APP_SESSION_ENCRYPT_KEY).toString();
}
export const decrypt = (val) => {
    return CryptoJS.AES.decrypt(val, process.env.REACT_APP_SESSION_ENCRYPT_KEY).toString(CryptoJS.enc.Utf8);
}