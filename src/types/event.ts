import {ApiResponse} from '../utils/types';

export interface EventData {
  id: string;
  displayOrder: string;
  isActive: boolean;
  createdAt: string;
  eventName: string;
  eventImage: string;
  eventDate: string;
  eventEnd: string;
  eventStart: string;
}

export type RGetUpcomingEvent = Pick<
  ApiResponse,
  'statusCode' | 'message' | 'count'
> & {
  upcomingEvents: EventData[];
};

export type RGetPastEvent = Pick<
  ApiResponse,
  'statusCode' | 'message' | 'count'
> & {
  pastEvents: EventData[];
};

export type TendorData = {
  id: string;
  tenderTitle?: string;
  tenderDescription?: string;
  endDate?: Date;
  tenderFile?: string;
  isActive: boolean;
  softDelete: boolean;
  createdAt?: Date;
  createdBy?: string;
  updatedAt?: Date;
  updatedBy?: string;
};
export type RGetTendor = Pick<ApiResponse, 'statusCode' | 'message'> & {
  data: TendorData[];
};
