export function saveData(key,data){
    localStorage.setItem(key,JSON.stringify(data))
}

export function getData(key){
    let data = localStorage.getItem(key)

    if(data === null || data === undefined){
        return null;
    }
    return JSON.parse(data)
}

export function removeData(key){
    localStorage.removeItem(key)
}