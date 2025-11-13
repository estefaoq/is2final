import { createSlice } from "@reduxjs/toolkit";
import { ResultModel } from "../../../../core/redux/resultModel";
import { UserExtraModel } from "../../../../core/models/UserExtramodel";

export const REQUEST_NEW_REDUCER_NAME = "requestNewReducer";

export interface NewRequestReducerModel {
  newRequest: UserExtraModel;
  result: ResultModel;
}

export const requestAddSlice = createSlice({
  name: REQUEST_NEW_REDUCER_NAME,
  initialState: {
    newRequest: {},
    result: {},
  } as NewRequestReducerModel,
  reducers: {
    resetResultReducer: (state, action) =>
      ({
        ...state,
        newRequest: {},
        result: {
          action,
          error: false,
        },
      }) as NewRequestReducerModel,
    uploadRequestReducer: (state, action) =>
      ({
        ...state,
        result: {
          action,
          error: false,
        },
      }) as NewRequestReducerModel,
    uploadRequestSuccessReducer: (state, action) =>
      ({
        ...state,
        result: {
          action,
          error: false,
          messageUser: "El usuario se guardó correctamente",
        },
      }) as NewRequestReducerModel,
    uploadRequestErrorReducer: (state, action) =>
      (console.log("ESTE ES EL REDUCER", action.payload)
        , {
        ...state,
        result: {
          action,
          error: true,
          messageUser: action.payload.messageUser,
        },
      }) as NewRequestReducerModel,
  },
});

export const {
  resetResultReducer,
  uploadRequestErrorReducer,
  uploadRequestReducer,
  uploadRequestSuccessReducer,
} = requestAddSlice.actions;

export default requestAddSlice.reducer;
