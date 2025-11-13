import { all, put, takeEvery } from "redux-saga/effects";
import { RequestModel } from "../../../../core/models/RequestModel";
import { RequestService } from "../../../../core/service/RequestService";
import {
  resetResultReducer,
  uploadRequestErrorReducer,
  uploadRequestReducer,
  uploadRequestSuccessReducer,
} from "./requestAddReducer";
import { AxiosResponse } from "axios";
import { RequestAddActionType } from "./requestAddAction";
import { UserExtraModel } from "../../../../core/models/UserExtramodel";

const requestService = RequestService.getInstance();

type RequestAddAction = {
  type: string;
  payload: {
    newRequest: UserExtraModel;
  };
};

export function* resetRequestSaga(action: any) {
  yield put(resetResultReducer(action));
}
export function* uploadRequestNewSaga(action: RequestAddAction) {
  yield put(uploadRequestReducer(action.payload));
  try {
    const response: AxiosResponse<any> =
      yield requestService.saveRequest(action.payload.newRequest);
    console.log(response);

    yield put(uploadRequestSuccessReducer(response.data));
  } catch (ex: any) {
    let message = "Ha ocurrido un error inesperado";
    if (ex.response && ex.response.data && ex.response.data.error) {
      message = ex.response.data.error; // El mensaje del backend directo
    } else if (ex.message) {
      message = ex.message;
    }
    yield put(uploadRequestErrorReducer({ error: true, messageUser: message }));
  }
}

export function* watchRequestNewAsync() {
  yield all([
    takeEvery(RequestAddActionType.RESET_ACTION, resetRequestSaga),
    takeEvery(RequestAddActionType.UPLOAD_REQUEST_ACTION, uploadRequestNewSaga),
  ]);
}
