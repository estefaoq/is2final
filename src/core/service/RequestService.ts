import { RequestModel } from "../models/RequestModel";
import axios, { AxiosResponse } from "axios";
import Cookies from "js-cookie";
import { UserExtraModel } from "../models/UserExtramodel";

export class RequestService {
  private PAHT_URI = "http://localhost:8081/uco-challenge/api/v1/users";

  private static _instance: RequestService;

  private constructor() { }
  public static getInstance() {
    if (!RequestService._instance) {
      RequestService._instance = new RequestService();
    }
    return this._instance;
  }
  private saveRequestEndPoint = `${this.PAHT_URI}`;
  private getRequestEndPoint = `${this.PAHT_URI}/filter/0/20`;
  private deletRequestEndPoint = `${this.PAHT_URI}`;
  private editRequestEndPoint = `${this.PAHT_URI}`;

  public saveRequest(
    request: UserExtraModel
  ): Promise<AxiosResponse<UserExtraModel>> {
    try {

      return axios.post<UserExtraModel>(this.saveRequestEndPoint, request, {
      });
    } catch (error: any) {
      console.error(error);
      return Promise.reject(error.response?.data || error.message || error);
    }
  }

  public getRequestS(): Promise<AxiosResponse<UserExtraModel>> {
    try {
      const token = Cookies.get("token");
      return axios.get<UserExtraModel>(this.getRequestEndPoint, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  public deleteRequest(id: string): Promise<AxiosResponse<any>> {
    try {
      const token = Cookies.get("token");
      console.log(id);
      return axios.delete<RequestModel>(`${this.deletRequestEndPoint}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  public editRequest(
    request: UserExtraModel, id: string
  ): Promise<AxiosResponse<any>> {
    try {
      const token = Cookies.get("token");

      return axios.put<any>(`${this.editRequestEndPoint}/${id}`, request, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error: any) {
      console.error(error);
      return Promise.reject(error.response?.data || error.message || error);
    }
  }
}
