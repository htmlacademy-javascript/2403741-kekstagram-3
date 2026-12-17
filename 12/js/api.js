import { BASE_URL, Route, Method } from './configs.js';

const request = (route, errorText, method = Method.GET, body = null) =>
  fetch(`${BASE_URL}${route}`, { method, body })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Bad request: ${response.statusText} ${response.status} ${errorText}`);
      }

      return response.json();
    });

const getPicturesData = () => request(Route.GET_DATA, 'Ошибка получения данных');

const uploadNewPicture = (body) => request(Route.SEND_DATA, 'Ошибка отправки данных', Method.POST, body);

export { getPicturesData, uploadNewPicture };
