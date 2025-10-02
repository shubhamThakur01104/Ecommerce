export const LocalStorageKey = {
    Token: "shubEcommerce"
}

export function GetValueFromLocalStorage(key) {
    if (typeof window !== "undefined") {
        const storedToken = window.localStorage.getItem(key)
        if (storedToken !== null) {
            try {

                return storedToken
            }
            catch (error) {
                throw error
            }
        }
    }
    return null
}

export function saveUserToken(token) {
    window.localStorage.setItem(LocalStorageKey.Token, token)
    document.cookie = `shubEcommerce=${token}; path=/;max-age=31536000`

}

export function getUserToken() {
    const localStorageValue = GetValueFromLocalStorage(LocalStorageKey.Token)
    return localStorageValue
}

export function logOut() {
    window.localStorage.removeItem(LocalStorageKey.Token)
    document.cookie = `shubEcommerce=; path=/ ; max-age=0`
}