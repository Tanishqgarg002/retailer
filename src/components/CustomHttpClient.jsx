import { useContext } from 'react';
import { MyContext } from './ContextState';

const useApi = () => {
  const { authToken, storeId } = useContext(MyContext);

  const makeRequest = async (url, method = 'GET', data = null, headers = {}) => {
    const defaultHeaders = {
      'Content-Type': 'application/json',
      ...(authToken && { Authorization: `Bearer ${authToken}` }),
      ...(storeId && { 'Store-ID': storeId }), // Custom header for store_id
      headers,
    };

    const config = {
      method,
      headers: defaultHeaders,
      body: data ? JSON.stringify(data) : null,
    };

    const response = await fetch(url, config);
    if (!response.ok) {
      const error = await response.json();
      throw error;
    }
    return response;
  };

  return {
    get: (url, headers) => makeRequest(url, 'GET', null, headers),
    post: (url, data, headers) => makeRequest(url, 'POST', data, headers),
    put: (url, data, headers) => makeRequest(url, 'PUT', data, headers),
    delete: (url, headers) => makeRequest(url, 'DELETE', null, headers),
    patch:(url,data,headers)=> makeRequest(url,'PATCH',data,headers)
  };
};

export default useApi;
