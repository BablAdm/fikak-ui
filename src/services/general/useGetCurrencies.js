import frappeClient from '../frappeClient';



export const getCurrencyList = async () => {
    try {
        const response = await frappeClient.get('/api/resource/Currency');
        return response.data;
    } catch (error) {
        throw new Error('Logout failed');
    }
}
