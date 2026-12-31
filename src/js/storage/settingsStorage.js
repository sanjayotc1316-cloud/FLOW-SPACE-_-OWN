export function saveSettings(key,data){
    localStorage.setItem(key,JSON.stringify(data))
}

export function loadSettings(key){
    let data = JSON.parse(localStorage.getItem(key))

    if(data === null || data === undefined){
        return getDefaultSettings()
    }
    else{
        return data
    }
}

export function getDefaultSettings(){
   return {
        displayName: "",
        theme: "light",
        notifications: true,
        upcomingReminders: true,
        dueTodayReminders: true,
        overdueReminders: true
    }
}

export function resetSettings(){
    saveSettings("flowSpaceSettings",getDefaultSettings())
}