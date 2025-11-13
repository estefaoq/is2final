import { all, put, takeEvery } from "redux-saga/effects";
import {
  resetResultReducer,
  uploadRequestEditErrorReducer,
  uploadRequestEditReducer,
  uploadRequestEditSuccessReducer,
} from "./requestEditReducer";
import { AxiosResponse } from "axios";
import { RequestEditActionType } from "./requestEditAction";
import { RequestService } from "../../../../core/service/RequestService";
import { UserExtraModel } from "../../../../core/models/UserExtramodel";

const RequestEditService = RequestService.getInstance();

type requestEditAction = {
  type: string;
  payload: {
    requestEdit: UserExtraModel;
  };
  id: string
};

export function* resetrequestEditSaga(action: any) {
  yield put(resetResultReducer(action));
}
export function* uploadrequestEditNewSaga(action: requestEditAction) {
  yield put(uploadRequestEditReducer(action.payload.requestEdit));
  try {
    console.log("Saga ID:", action.id);
    const response: AxiosResponse<any> =
      yield RequestEditService.editRequest(action.payload.requestEdit, action.id);
    yield put(uploadRequestEditSuccessReducer(response.data));
  } catch (ex: any) {
    let message = "Ha ocurrido un error inesperado";
    if (ex.response && ex.response.data && ex.response.data.error) {
      message = ex.response.data.error; // El mensaje del backend directo
    } else if (ex.message) {
      message = ex.message;
    }
    yield put(uploadRequestEditErrorReducer({ error: true, messageUser: message }));

  }
}

export function* watchrequestEditAsync() {
  yield all([
    takeEvery(RequestEditActionType.RESET_ACTION, resetrequestEditSaga),
    takeEvery(
      RequestEditActionType.UPLOAD_REQUEST_EDIT_ACTION,
      uploadrequestEditNewSaga
    ),
  ]);
}
