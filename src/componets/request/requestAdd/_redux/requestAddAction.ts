import { UserExtraModel } from "../../../../core/models/UserExtramodel";

export enum RequestAddActionType {
  UPLOAD_REQUEST_ACTION = "requestAddReducer/uploadAction",
  RESET_ACTION = "requestAddReducer/resetAction",
}

const requestAddActions = {
  uploadRequestAction: (newRequest: UserExtraModel) => ({
    type: RequestAddActionType.UPLOAD_REQUEST_ACTION,
    payload: { newRequest },
  }),
  resetAction: () => ({
    type: RequestAddActionType.RESET_ACTION,
    payload: null,
  }),
};

export const { uploadRequestAction, resetAction } = requestAddActions;
