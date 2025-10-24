//Stack ParamList Type
export type AppStackParamList = {
  SplashScreen:undefined;
  LoginScreen: undefined;
  SignupScreen: undefined;
  Home: undefined;
  HomeScreen: undefined;
  ProductListing:undefined;

};

export type menuType = {
  name: string;
  leftIcon: any;
};
export type DropDownList = {
  label: string;
  value: string;
};

export type ApiResponse = {
  statusCode: number;
  message: string;
  count: number;
};
export type IContactUs = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export interface IHeader {
  id?: string;
  // subTitle: string;
  headerLogo: string;
  headerLink1: string;
  headerLink2: string;
  headerInfo: string;
  pictorialPdf: string;
  createdAt?: Date | any;
  createdBy?: string;
  updatedAt?: Date | any;
  updatedBy?: string;
  isActive?: boolean;
  softDelete?: boolean;
}

export type RHeaderlist = Pick<
  ApiResponse,
  'message' | 'statusCode' | 'count'
> & {
  data: IHeader;
};
