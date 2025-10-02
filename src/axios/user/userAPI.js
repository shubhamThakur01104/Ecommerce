import ApiHelper from "../apiHelper";

export async function createUser(data) {
    try {
        const response = await ApiHelper.post("http://localhost:8000/user/signup", data);
        return response;
    } catch (error) {
        throw error;
    }
}
