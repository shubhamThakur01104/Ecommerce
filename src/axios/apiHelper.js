import axios from 'axios'
import GetUserToken from 

class ApiHelper {

    constructor() {
        this.instance = axios.create({
            headers: {
                authorization: GetUserToken()
            },
        })
    }

    updateInstanceAfterGettingAuthtoken(authToken) {
        this.instance = axios.create({
            headers: {
                authorization: authToken
            }
        })
    }

    async get(url, config) {
        try {
            const response = await this.instance.get(url, config)
            return response.data
        }
        catch (error) {
            throw error
        }
    }
    async post(url, data) {
        try {
            const response = await this.instance.post(url, data)
            return response.data
        }
        catch (error) {
            throw error
        }
    }
    async put(url, data) {
        try {
            const response = await this.instance.put(url, data)
            return response.data
        }
        catch (error) {
            throw error
        }
    }
    async patch(url) {
        try {
            const response = await this.instance.patch(url)
            return response.data
        }
        catch (error) {
            throw error
        }
    }
    async delete(url) {
        try {
            const response = await this.instance.delete(url)
            return response.data
        }
        catch (error) {
            throw error
        }
    }

}

export default new ApiHelper()