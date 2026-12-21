import { BASE_URL, Route, Method } from './configs.js';

function request(route, errorText, method = Method.GET, body = null) {
  return fetch(`${BASE_URL}${route}`, { method, body })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Bad request: ${response.statusText} ${response.status} ${errorText}`);
      }

      return response.json();
    });
}

function getPicturesData() {
  return request(Route.GET_DATA, 'Ошибка получения данных');
}

function uploadNewPicture(body) {
  return request(Route.SEND_DATA, 'Ошибка отправки данных', Method.POST, body);
}

export { getPicturesData, uploadNewPicture };
