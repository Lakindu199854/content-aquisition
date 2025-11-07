import * as schemas from './schemas';

/**
 * APIInfo
 */
export type ApiInfo = {
  [key: string]: unknown;
  /**
   * Name
   */
  name: string;
  /**
   * Version
   */
  version: string;
  /**
   * Description
   */
  description: string;

  environment?: string | null;

  timestamp?: string | null;
};

/**
 * AuthUrl
 */
export type AuthUrl = {
  [key: string]: unknown;
  /**
   * Url
   */
  url: string;
};

/**
 * AuthUser
 */
export type AuthUser = {
  [key: string]: unknown;
  /**
   * Id
   */
  id: number;
  /**
   * Username
   */
  username: string;
  /**
   * Email
   */
  email: string;
};

/**
 * BootResponse
 */
export type BootResponse = {
  [key: string]: unknown;

  system: schemas.SystemStatus;
  /**
   * Message
   */
  message: string;
};

/**
 * CreateDailySchedule
 * Pydantic model for creating a daily schedule.
 */
export type CreateDailySchedule = {
  [key: string]: unknown;
  /**
   * Scriptid
   * @format uuid
   */
  scriptId: string;
  /**
   * Ownerid
   * @format uuid
   */
  ownerId: string;
  /**
   * Startedfrom
   * @format date-time
   */
  startedFrom: string;

  status: schemas.ScheduleStatusEnum;
  /**
   * Recurrence
   * @default daily
   */
  recurrence?: unknown;
  /**
   * Time
   */
  time: Array<string>;

  remark?: string | null;
};

/**
 * CreateMonthlySchedule
 * Pydantic model for creating a monthly schedule.
 */
export type CreateMonthlySchedule = {
  [key: string]: unknown;
  /**
   * Scriptid
   * @format uuid
   */
  scriptId: string;
  /**
   * Ownerid
   * @format uuid
   */
  ownerId: string;
  /**
   * Startedfrom
   * @format date-time
   */
  startedFrom: string;

  status: schemas.ScheduleStatusEnum;
  /**
   * Recurrence
   * @default monthly
   */
  recurrence?: unknown;
  /**
   * Time
   */
  time: Array<string>;

  remark?: string | null;
  /**
   * Daysofmonth
   */
  daysOfMonth: Array<schemas.MonthsOfYearEnum>;
};

/**
 * CreateScript
 * Pydantic model for creating a new script.
 */
export type CreateScript = {
  [key: string]: unknown;
  /**
   * Url
   * @format uri
   * @maxLength 2083
   * @minLength 1
   */
  url: string;
  /**
   * Countryname
   */
  countryName: string;
  /**
   * Category
   */
  category: string;
  /**
   * Targetscriptname
   */
  targetScriptName: string;
  /**
   * Maindomain
   */
  mainDomain: string;
  /**
   * Isscheduled
   */
  isScheduled: boolean;

  status: schemas.ScriptStatusEnum;
  /**
   * Ownerid
   * @format uuid
   */
  ownerId: string;
  /**
   * Lastupdatedby
   */
  lastUpdatedBy: string;
};

/**
 * CreateUser
 * Pydantic model for creating a new user.
 */
export type CreateUser = {
  [key: string]: unknown;
  /**
   * Username
   */
  username: string;
  /**
   * Email
   */
  email: string;
  /**
   * Name
   */
  name: string;
  /**
   * Isactive
   * @default true
   */
  isActive?: boolean;
  /**
   * Isadmin
   */
  isAdmin?: boolean;

  profileData?: string | null;
};

/**
 * CreateWeeklySchedule
 * Pydantic model for creating a weekly schedule.
 */
export type CreateWeeklySchedule = {
  [key: string]: unknown;
  /**
   * Scriptid
   * @format uuid
   */
  scriptId: string;
  /**
   * Ownerid
   * @format uuid
   */
  ownerId: string;
  /**
   * Startedfrom
   * @format date-time
   */
  startedFrom: string;

  status: schemas.ScheduleStatusEnum;
  /**
   * Recurrence
   * @default weekly
   */
  recurrence?: unknown;
  /**
   * Time
   */
  time: Array<string>;

  remark?: string | null;
  /**
   * Daysofweek
   */
  daysOfWeek: Array<schemas.DaysOfWeekEnum>;
};

/**
 * DailyScheduleResponse
 * Pydantic model for daily schedule responses.
 */
export type DailyScheduleResponse = {
  [key: string]: unknown;
  /**
   * Scriptid
   * @format uuid
   */
  scriptId: string;
  /**
   * Ownerid
   * @format uuid
   */
  ownerId: string;
  /**
   * Startedfrom
   * @format date-time
   */
  startedFrom: string;

  status: schemas.ScheduleStatusEnum;
  /**
   * Recurrence
   * @default daily
   */
  recurrence?: unknown;
  /**
   * Time
   */
  time: Array<string>;

  remark?: string | null;
  /**
   * Id
   * @format uuid
   */
  id: string;
  /**
   * Createdat
   * @format date-time
   */
  createdAt: string;
  /**
   * Updatedat
   * @format date-time
   */
  updatedAt: string;
};

/**
 * DailyScheduleWithOwnerResponse
 * Daily schedule response with owner information.
 */
export type DailyScheduleWithOwnerResponse = {
  [key: string]: unknown;
  /**
   * Id
   * @format uuid
   */
  id: string;
  /**
   * Script Id
   * @format uuid
   */
  script_id: string;
  /**
   * Owner Id
   * @format uuid
   */
  owner_id: string;
  /**
   * Started From
   * @format date-time
   */
  started_from: string;

  status: schemas.ScheduleStatusEnum;
  /**
   * Recurrence
   * @default daily
   */
  recurrence?: string;
  /**
   * Time
   */
  time: Array<string>;

  remark: string | null;
  /**
   * Created At
   * @format date-time
   */
  created_at: string;
  /**
   * Updated At
   * @format date-time
   */
  updated_at: string;

  owner: schemas.UserResponse;
};

/**
 * DaysOfWeekEnum
 * Enumeration for days of the week.
 */
export type DaysOfWeekEnum = 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY';

/**
 * FeatureInfo
 */
export type FeatureInfo = {
  [key: string]: unknown;
  /**
   * Name
   */
  name: string;
  /**
   * Enabled
   */
  enabled: boolean;

  description?: string | null;
};

/**
 * HTTPValidationError
 */
export type HttpValidationError = {
  [key: string]: unknown;
  /**
   * Detail
   */
  detail?: Array<schemas.ValidationError>;
};

/**
 * HealthStatus
 */
export type HealthStatus = {
  [key: string]: unknown;
  /**
   * Status
   */
  status: string;
  /**
   * Timestamp
   * @format date-time
   */
  timestamp: string;
  /**
   * Version
   */
  version: string;
  /**
   * Environment
   */
  environment: string;
};

/**
 * LogOut
 */
export type LogOut = {
  [key: string]: unknown;
  /**
   * Message
   */
  message: string;
};

/**
 * MonthlyScheduleResponse
 * Pydantic model for monthly schedule responses.
 */
export type MonthlyScheduleResponse = {
  [key: string]: unknown;
  /**
   * Scriptid
   * @format uuid
   */
  scriptId: string;
  /**
   * Ownerid
   * @format uuid
   */
  ownerId: string;
  /**
   * Startedfrom
   * @format date-time
   */
  startedFrom: string;

  status: schemas.ScheduleStatusEnum;
  /**
   * Recurrence
   * @default monthly
   */
  recurrence?: unknown;
  /**
   * Time
   */
  time: Array<string>;

  remark?: string | null;
  /**
   * Daysofmonth
   */
  daysOfMonth: Array<schemas.MonthsOfYearEnum>;
  /**
   * Id
   * @format uuid
   */
  id: string;
  /**
   * Createdat
   * @format date-time
   */
  createdAt: string;
  /**
   * Updatedat
   * @format date-time
   */
  updatedAt: string;
};

/**
 * MonthlyScheduleWithOwnerResponse
 * Monthly schedule response with owner information.
 */
export type MonthlyScheduleWithOwnerResponse = {
  [key: string]: unknown;
  /**
   * Id
   * @format uuid
   */
  id: string;
  /**
   * Script Id
   * @format uuid
   */
  script_id: string;
  /**
   * Owner Id
   * @format uuid
   */
  owner_id: string;
  /**
   * Started From
   * @format date-time
   */
  started_from: string;

  status: schemas.ScheduleStatusEnum;
  /**
   * Recurrence
   * @default monthly
   */
  recurrence?: string;
  /**
   * Time
   */
  time: Array<string>;

  remark: string | null;
  /**
   * Created At
   * @format date-time
   */
  created_at: string;
  /**
   * Updated At
   * @format date-time
   */
  updated_at: string;

  owner: schemas.UserResponse;
  /**
   * Days Of Month
   */
  days_of_month: Array<schemas.MonthsOfYearEnum>;
};

/**
 * MonthsOfYearEnum
 * Enumeration for months of the year.
 */
export type MonthsOfYearEnum =
  | 'JANUARY'
  | 'FEBRUARY'
  | 'MARCH'
  | 'APRIL'
  | 'MAY'
  | 'JUNE'
  | 'JULY'
  | 'AUGUST'
  | 'SEPTEMBER'
  | 'OCTOBER'
  | 'NOVEMBER'
  | 'DECEMBER';

/**
 * OAuthCallbackResponse
 */
export type OAuthCallbackResponse = {
  [key: string]: unknown;
  /**
   * Access Token
   */
  access_token: string;
  /**
   * Refresh Token
   */
  refresh_token: string;

  user: schemas.AuthUser;
  /**
   * Expires In
   */
  expires_in: number;
};

/**
 * ScheduleList
 * Pydantic model for paginated schedule lists.
 */
export type ScheduleList = {
  [key: string]: unknown;
  /**
   * Items
   */
  items: Array<schemas.DailyScheduleResponse | schemas.WeeklyScheduleResponse | schemas.MonthlyScheduleResponse>;
  /**
   * Total
   */
  total: number;
  /**
   * Page
   */
  page: number;
  /**
   * Size
   */
  size: number;
  /**
   * Pages
   */
  pages: number;
};

/**
 * ScheduleStatusEnum
 * Enumeration for schedule status values.
 */
export type ScheduleStatusEnum = 'STOPPED' | 'NEW' | 'RUNNING';

/**
 * ScriptList
 * Pydantic model for paginated script lists.
 */
export type ScriptList = {
  [key: string]: unknown;
  /**
   * Items
   */
  items: Array<schemas.ScriptResponse>;
  /**
   * Total
   */
  total: number;
  /**
   * Page
   */
  page: number;
  /**
   * Size
   */
  size: number;
  /**
   * Pages
   */
  pages: number;
};

/**
 * ScriptResponse
 * Pydantic model for script responses.
 */
export type ScriptResponse = {
  [key: string]: unknown;
  /**
   * Url
   * @format uri
   * @maxLength 2083
   * @minLength 1
   */
  url: string;
  /**
   * Countryname
   */
  countryName: string;
  /**
   * Category
   */
  category: string;
  /**
   * Targetscriptname
   */
  targetScriptName: string;
  /**
   * Maindomain
   */
  mainDomain: string;
  /**
   * Isscheduled
   */
  isScheduled: boolean;

  status: schemas.ScriptStatusEnum;
  /**
   * Ownerid
   * @format uuid
   */
  ownerId: string;
  /**
   * Lastupdatedby
   */
  lastUpdatedBy: string;
  /**
   * Id
   * @format uuid
   */
  id: string;
  /**
   * Createdat
   * @format date-time
   */
  createdAt: string;
  /**
   * Updatedat
   * @format date-time
   */
  updatedAt: string;
};

/**
 * ScriptStatusEnum
 * Enumeration for script status values.
 */
export type ScriptStatusEnum = 'NOT_SCHEDULED' | 'SCHEDULED' | 'HOLD' | 'ACTIVE' | 'DEACTIVATED' | 'INACTIVE';

/**
 * ScriptWithOwnerResponse
 * Script response with owner information.
 */
export type ScriptWithOwnerResponse = {
  [key: string]: unknown;
  /**
   * Id
   * @format uuid
   */
  id: string;
  /**
   * Url
   * @format uri
   * @maxLength 2083
   * @minLength 1
   */
  url: string;
  /**
   * Country Name
   */
  country_name: string;
  /**
   * Category
   */
  category: string;
  /**
   * Target Script Name
   */
  target_script_name: string;
  /**
   * Main Domain
   */
  main_domain: string;
  /**
   * Is Scheduled
   */
  is_scheduled: boolean;

  status: schemas.ScriptStatusEnum;
  /**
   * Owner Id
   * @format uuid
   */
  owner_id: string;
  /**
   * Last Updated By
   */
  last_updated_by: string;
  /**
   * Created At
   * @format date-time
   */
  created_at: string;
  /**
   * Updated At
   * @format date-time
   */
  updated_at: string;

  owner: schemas.UserResponse;
};

/**
 * SystemInfo
 */
export type SystemInfo = {
  [key: string]: unknown;

  api: schemas.ApiInfo;
  /**
   * Features
   */
  features: Array<schemas.FeatureInfo>;

  health: schemas.HealthStatus;
};

/**
 * SystemStatus
 */
export type SystemStatus = {
  [key: string]: unknown;
  /**
   * Name
   */
  name: string;
  /**
   * Version
   */
  version: string;
  /**
   * Status
   */
  status: string;
  /**
   * Timestamp
   * @format date-time
   */
  timestamp: string;
};

/**
 * UpdateSchedule
 * Pydantic model for updating an existing schedule.
 */
export type UpdateSchedule = {
  [key: string]: unknown;

  scriptId?: string | null;

  ownerId?: string | null;

  startedFrom?: string | null;

  status?: schemas.ScheduleStatusEnum | null;

  recurrence?: string | null;

  time?: Array<string> | null;

  remark?: string | null;

  daysOfWeek?: Array<schemas.DaysOfWeekEnum> | null;

  daysOfMonth?: Array<schemas.MonthsOfYearEnum> | null;
};

/**
 * UpdateScript
 * Pydantic model for updating an existing script.
 */
export type UpdateScript = {
  [key: string]: unknown;

  url?: string | null;

  countryName?: string | null;

  category?: string | null;

  targetScriptName?: string | null;

  mainDomain?: string | null;

  isScheduled?: boolean | null;

  status?: schemas.ScriptStatusEnum | null;

  ownerId?: string | null;

  lastUpdatedBy?: string | null;
};

/**
 * UpdateUser
 * Pydantic model for updating an existing user.
 */
export type UpdateUser = {
  [key: string]: unknown;

  username?: string | null;

  email?: string | null;

  name?: string | null;

  isActive?: boolean | null;

  isAdmin?: boolean | null;

  profileData?: string | null;
};

/**
 * UserList
 * Pydantic model for paginated user lists.
 */
export type UserList = {
  [key: string]: unknown;
  /**
   * Items
   */
  items: Array<schemas.UserResponse>;
  /**
   * Total
   */
  total: number;
  /**
   * Page
   */
  page: number;
  /**
   * Size
   */
  size: number;
  /**
   * Pages
   */
  pages: number;
};

/**
 * UserResponse
 * Pydantic model for user responses.
 */
export type UserResponse = {
  [key: string]: unknown;
  /**
   * Username
   */
  username: string;
  /**
   * Email
   */
  email: string;
  /**
   * Name
   */
  name: string;
  /**
   * Isactive
   * @default true
   */
  isActive?: boolean;
  /**
   * Isadmin
   */
  isAdmin?: boolean;

  profileData?: string | null;
  /**
   * Id
   * @format uuid
   */
  id: string;
  /**
   * Createdat
   * @format date-time
   */
  createdAt: string;
  /**
   * Updatedat
   * @format date-time
   */
  updatedAt: string;
};

/**
 * ValidationError
 */
export type ValidationError = {
  [key: string]: unknown;
  /**
   * Location
   */
  loc: Array<string | number>;
  /**
   * Message
   */
  msg: string;
  /**
   * Error Type
   */
  type: string;
};

/**
 * WeeklyScheduleResponse
 * Pydantic model for weekly schedule responses.
 */
export type WeeklyScheduleResponse = {
  [key: string]: unknown;
  /**
   * Scriptid
   * @format uuid
   */
  scriptId: string;
  /**
   * Ownerid
   * @format uuid
   */
  ownerId: string;
  /**
   * Startedfrom
   * @format date-time
   */
  startedFrom: string;

  status: schemas.ScheduleStatusEnum;
  /**
   * Recurrence
   * @default weekly
   */
  recurrence?: unknown;
  /**
   * Time
   */
  time: Array<string>;

  remark?: string | null;
  /**
   * Daysofweek
   */
  daysOfWeek: Array<schemas.DaysOfWeekEnum>;
  /**
   * Id
   * @format uuid
   */
  id: string;
  /**
   * Createdat
   * @format date-time
   */
  createdAt: string;
  /**
   * Updatedat
   * @format date-time
   */
  updatedAt: string;
};

/**
 * WeeklyScheduleWithOwnerResponse
 * Weekly schedule response with owner information.
 */
export type WeeklyScheduleWithOwnerResponse = {
  [key: string]: unknown;
  /**
   * Id
   * @format uuid
   */
  id: string;
  /**
   * Script Id
   * @format uuid
   */
  script_id: string;
  /**
   * Owner Id
   * @format uuid
   */
  owner_id: string;
  /**
   * Started From
   * @format date-time
   */
  started_from: string;

  status: schemas.ScheduleStatusEnum;
  /**
   * Recurrence
   * @default weekly
   */
  recurrence?: string;
  /**
   * Time
   */
  time: Array<string>;

  remark: string | null;
  /**
   * Created At
   * @format date-time
   */
  created_at: string;
  /**
   * Updated At
   * @format date-time
   */
  updated_at: string;

  owner: schemas.UserResponse;
  /**
   * Days Of Week
   */
  days_of_week: Array<schemas.DaysOfWeekEnum>;
};

/**
 * CreateScriptSchedule
 * Schema for creating a script with schedule configuration
 */
export type CreateScriptSchedule = {
  [key: string]: unknown;

  script: schemas.ScriptPayload;

  schedule: schemas.SchedulePayload;
};

/**
 * ScriptPayload
 * Script configuration payload
 */
export type ScriptPayload = {
  [key: string]: unknown;
  /**
   * Project ID
   */
  project_id: number;
  /**
   * Script Name
   */
  scriptName: string;
  /**
   * Script Description
   */
  scriptDescription: string;
  /**
   * URL
   */
  url: string;
  /**
   * Script File Content (Base64)
   */
  scriptFileContent: string;

  targetScriptFile: schemas.TargetScriptFile;

  scriptMetadata: schemas.ScriptMetadata;
};

/**
 * TargetScriptFile
 * Target script file information
 */
export type TargetScriptFile = {
  [key: string]: unknown;
  /**
   * File Name
   */
  name: string;
};

/**
 * ScriptMetadata
 * Script metadata configuration
 */
export type ScriptMetadata = {
  [key: string]: unknown;
  /**
   * Version
   */
  version: string;
  /**
   * Author
   */
  author: string;
  /**
   * Description
   */
  description: string;
  /**
   * Requirements
   */
  requirements: Array<string>;
  /**
   * Entry Point
   */
  entry_point: string;

  configuration: schemas.ScriptConfiguration;
};

/**
 * ScriptConfiguration
 * Script execution configuration
 */
export type ScriptConfiguration = {
  [key: string]: unknown;
  /**
   * Timeout
   */
  timeout: number;
  /**
   * Retry Count
   */
  retry_count: number;
  /**
   * Output Format
   */
  output_format: string;
};

/**
 * SchedulePayload
 * Schedule configuration payload
 */
export type SchedulePayload = {
  [key: string]: unknown;
  /**
   * Started From
   * @format date-time
   */
  startedFrom: string;
  /**
   * Timezone
   */
  timezone: string;
  /**
   * Recurrence
   */
  recurrence: 'daily' | 'weekly' | 'monthly';
  /**
   * Time Slots
   */
  time: Array<string>;
  /**
   * Remark
   */
  remark?: string;
};

/**
 * ScriptScheduleResponse
 * Response for script schedule creation
 */
export type ScriptScheduleResponse = {
  [key: string]: unknown;
  /**
   * ID
   */
  id: string;
  /**
   * Script ID
   */
  script_id: string;
  /**
   * Schedule ID
   */
  schedule_id: string;
  /**
   * Message
   */
  message: string;
};

/**
 * MetaDataField
 * Project metadata field configuration
 */
export type MetaDataField = {
  [key: string]: unknown;
  /**
   * Name
   * Internal field name
   * @minLength 1
   */
  name: string;
  /**
   * Label
   * Display label for the field
   * @minLength 1
   */
  label: string;
  /**
   * Type
   * Field data type
   */
  type: 'numerical' | 'text' | 'boolean' | 'date' | 'datetime' | 'dropdown';

  description?: string | null;

  options?: Array<string> | null;
};

/**
 * CreateProject
 * Schema for creating a new project
 */
export type CreateProject = {
  [key: string]: unknown;
  /**
   * Name
   * Project name
   * @minLength 3
   */
  name: string;

  description?: string | null;
  /**
   * Project Code
   * Unique project identifier code
   * @minLength 1
   */
  project_code: string;
  /**
   * Is Active
   * Whether the project is active
   * @default true
   */
  is_active?: boolean;
  /**
   * Meta Data
   * Project metadata fields configuration
   * @minItems 1
   */
  meta_data: Array<schemas.MetaDataField>;
};

/**
 * ProjectResponse
 * Project response schema
 */
export type ProjectResponse = {
  [key: string]: unknown;
  /**
   * ID
   * Project unique identifier
   */
  id: number;
  /**
   * Name
   * Project name
   */
  name: string;

  description?: string | null;

  project_code?: string | null;
  /**
   * Is Active
   * Whether the project is active
   */
  is_active: boolean;
  /**
   * Created By
   * User ID who created the project
   */
  created_by: number;
  /**
   * Updated By
   * User ID who last updated the project
   */
  updated_by: number;
  /**
   * Meta Data
   * Project metadata fields configuration
   */
  meta_data: Array<schemas.MetaDataField>;
  /**
   * Created At
   * Project creation timestamp
   * @format date-time
   */
  created_at: string;
  /**
   * Updated At
   * Project last update timestamp
   * @format date-time
   */
  updated_at: string;
};

/**
 * PaginationLink
 * Pagination link information
 */
export type PaginationLink = {
  [key: string]: unknown;

  url: string | null;
  /**
   * Label
   * Link label
   */
  label: string;

  page?: number | null;
  /**
   * Active
   * Whether this is the active page
   */
  active: boolean;
};

/**
 * ProjectList
 * Laravel-style paginated list of projects
 */
export type ProjectList = {
  [key: string]: unknown;
  /**
   * Current Page
   * Current page number
   */
  current_page: number;
  /**
   * Data
   * List of projects
   */
  data: Array<schemas.ProjectResponse>;
  /**
   * First Page URL
   * URL for the first page
   */
  first_page_url: string;

  from: number | null;
  /**
   * Last Page
   * Last page number
   */
  last_page: number;
  /**
   * Last Page URL
   * URL for the last page
   */
  last_page_url: string;
  /**
   * Links
   * Pagination links
   */
  links: Array<schemas.PaginationLink>;

  next_page_url: string | null;
  /**
   * Path
   * Base path for pagination
   */
  path: string;
  /**
   * Per Page
   * Number of items per page
   */
  per_page: number;

  prev_page_url: string | null;

  to: number | null;
  /**
   * Total
   * Total number of records
   */
  total: number;
};

export const SCHEDULE_PAYLOAD_RECURRENCE_0 = 'daily';
export const SCHEDULE_PAYLOAD_RECURRENCE_1 = 'weekly';
export const SCHEDULE_PAYLOAD_RECURRENCE_2 = 'monthly';
export const SCHEDULE_PAYLOAD_RECURRENCE = [
  SCHEDULE_PAYLOAD_RECURRENCE_0,
  SCHEDULE_PAYLOAD_RECURRENCE_1,
  SCHEDULE_PAYLOAD_RECURRENCE_2,
];
export const META_DATA_FIELD_TYPE_0 = 'numerical';
export const META_DATA_FIELD_TYPE_1 = 'text';
export const META_DATA_FIELD_TYPE_2 = 'boolean';
export const META_DATA_FIELD_TYPE_3 = 'date';
export const META_DATA_FIELD_TYPE_4 = 'datetime';
export const META_DATA_FIELD_TYPE_5 = 'dropdown';
export const META_DATA_FIELD_TYPE = [
  META_DATA_FIELD_TYPE_0,
  META_DATA_FIELD_TYPE_1,
  META_DATA_FIELD_TYPE_2,
  META_DATA_FIELD_TYPE_3,
  META_DATA_FIELD_TYPE_4,
  META_DATA_FIELD_TYPE_5,
];

function getLength(value: string) {
  return value.length;
}

function isZero(value: number) {
  return value === 0;
}

export function getApiInfoName(apiInfo: ApiInfo) {
  return apiInfo['name'];
}

export function isEqualToApiInfoName(apiInfo: ApiInfo, target: string) {
  return getApiInfoName(apiInfo) === target;
}

export function getApiInfoNameLength(apiInfo: ApiInfo) {
  const value = getApiInfoName(apiInfo);

  return getLength(value);
}

export function isApiInfoNameEmpty(apiInfo: ApiInfo) {
  const value = getApiInfoNameLength(apiInfo);

  return isZero(value);
}

export function getApiInfoVersion(apiInfo: ApiInfo) {
  return apiInfo['version'];
}

export function isEqualToApiInfoVersion(apiInfo: ApiInfo, target: string) {
  return getApiInfoVersion(apiInfo) === target;
}

export function getApiInfoVersionLength(apiInfo: ApiInfo) {
  const value = getApiInfoVersion(apiInfo);

  return getLength(value);
}

export function isApiInfoVersionEmpty(apiInfo: ApiInfo) {
  const value = getApiInfoVersionLength(apiInfo);

  return isZero(value);
}

export function getApiInfoDescription(apiInfo: ApiInfo) {
  return apiInfo['description'];
}

export function isEqualToApiInfoDescription(apiInfo: ApiInfo, target: string) {
  return getApiInfoDescription(apiInfo) === target;
}

export function getApiInfoDescriptionLength(apiInfo: ApiInfo) {
  const value = getApiInfoDescription(apiInfo);

  return getLength(value);
}

export function isApiInfoDescriptionEmpty(apiInfo: ApiInfo) {
  const value = getApiInfoDescriptionLength(apiInfo);

  return isZero(value);
}

export function getApiInfoEnvironment(apiInfo: ApiInfo) {
  return apiInfo['environment'];
}

export function getApiInfoTimestamp(apiInfo: ApiInfo) {
  return apiInfo['timestamp'];
}

export function getAuthUrlUrl(authUrl: AuthUrl) {
  return authUrl['url'];
}

export function isEqualToAuthUrlUrl(authUrl: AuthUrl, target: string) {
  return getAuthUrlUrl(authUrl) === target;
}

export function getAuthUrlUrlLength(authUrl: AuthUrl) {
  const value = getAuthUrlUrl(authUrl);

  return getLength(value);
}

export function isAuthUrlUrlEmpty(authUrl: AuthUrl) {
  const value = getAuthUrlUrlLength(authUrl);

  return isZero(value);
}

export function getAuthUserId(authUser: AuthUser) {
  return authUser['id'];
}

export function isEqualToAuthUserId(authUser: AuthUser, target: number) {
  return getAuthUserId(authUser) === target;
}

export function getAuthUserUsername(authUser: AuthUser) {
  return authUser['username'];
}

export function isEqualToAuthUserUsername(authUser: AuthUser, target: string) {
  return getAuthUserUsername(authUser) === target;
}

export function getAuthUserUsernameLength(authUser: AuthUser) {
  const value = getAuthUserUsername(authUser);

  return getLength(value);
}

export function isAuthUserUsernameEmpty(authUser: AuthUser) {
  const value = getAuthUserUsernameLength(authUser);

  return isZero(value);
}

export function getAuthUserEmail(authUser: AuthUser) {
  return authUser['email'];
}

export function isEqualToAuthUserEmail(authUser: AuthUser, target: string) {
  return getAuthUserEmail(authUser) === target;
}

export function getAuthUserEmailLength(authUser: AuthUser) {
  const value = getAuthUserEmail(authUser);

  return getLength(value);
}

export function isAuthUserEmailEmpty(authUser: AuthUser) {
  const value = getAuthUserEmailLength(authUser);

  return isZero(value);
}

export function getBootResponseMessage(bootResponse: BootResponse) {
  return bootResponse['message'];
}

export function isEqualToBootResponseMessage(bootResponse: BootResponse, target: string) {
  return getBootResponseMessage(bootResponse) === target;
}

export function getBootResponseMessageLength(bootResponse: BootResponse) {
  const value = getBootResponseMessage(bootResponse);

  return getLength(value);
}

export function isBootResponseMessageEmpty(bootResponse: BootResponse) {
  const value = getBootResponseMessageLength(bootResponse);

  return isZero(value);
}

export function getCreateDailyScheduleScriptId(createDailySchedule: CreateDailySchedule) {
  return createDailySchedule['scriptId'];
}

export function isEqualToCreateDailyScheduleScriptId(createDailySchedule: CreateDailySchedule, target: string) {
  return getCreateDailyScheduleScriptId(createDailySchedule) === target;
}

export function getCreateDailyScheduleScriptIdLength(createDailySchedule: CreateDailySchedule) {
  const value = getCreateDailyScheduleScriptId(createDailySchedule);

  return getLength(value);
}

export function isCreateDailyScheduleScriptIdEmpty(createDailySchedule: CreateDailySchedule) {
  const value = getCreateDailyScheduleScriptIdLength(createDailySchedule);

  return isZero(value);
}

export function getCreateDailyScheduleOwnerId(createDailySchedule: CreateDailySchedule) {
  return createDailySchedule['ownerId'];
}

export function isEqualToCreateDailyScheduleOwnerId(createDailySchedule: CreateDailySchedule, target: string) {
  return getCreateDailyScheduleOwnerId(createDailySchedule) === target;
}

export function getCreateDailyScheduleOwnerIdLength(createDailySchedule: CreateDailySchedule) {
  const value = getCreateDailyScheduleOwnerId(createDailySchedule);

  return getLength(value);
}

export function isCreateDailyScheduleOwnerIdEmpty(createDailySchedule: CreateDailySchedule) {
  const value = getCreateDailyScheduleOwnerIdLength(createDailySchedule);

  return isZero(value);
}

export function getCreateDailyScheduleStartedFrom(createDailySchedule: CreateDailySchedule) {
  return createDailySchedule['startedFrom'];
}

export function isEqualToCreateDailyScheduleStartedFrom(createDailySchedule: CreateDailySchedule, target: string) {
  return getCreateDailyScheduleStartedFrom(createDailySchedule) === target;
}

export function getCreateDailyScheduleStartedFromLength(createDailySchedule: CreateDailySchedule) {
  const value = getCreateDailyScheduleStartedFrom(createDailySchedule);

  return getLength(value);
}

export function isCreateDailyScheduleStartedFromEmpty(createDailySchedule: CreateDailySchedule) {
  const value = getCreateDailyScheduleStartedFromLength(createDailySchedule);

  return isZero(value);
}

export function getCreateDailyScheduleRecurrence(createDailySchedule: CreateDailySchedule) {
  return createDailySchedule['recurrence'];
}

export function getCreateDailyScheduleTime(createDailySchedule: CreateDailySchedule) {
  return createDailySchedule['time'];
}

export function getCreateDailyScheduleRemark(createDailySchedule: CreateDailySchedule) {
  return createDailySchedule['remark'];
}

export function getCreateMonthlyScheduleScriptId(createMonthlySchedule: CreateMonthlySchedule) {
  return createMonthlySchedule['scriptId'];
}

export function isEqualToCreateMonthlyScheduleScriptId(createMonthlySchedule: CreateMonthlySchedule, target: string) {
  return getCreateMonthlyScheduleScriptId(createMonthlySchedule) === target;
}

export function getCreateMonthlyScheduleScriptIdLength(createMonthlySchedule: CreateMonthlySchedule) {
  const value = getCreateMonthlyScheduleScriptId(createMonthlySchedule);

  return getLength(value);
}

export function isCreateMonthlyScheduleScriptIdEmpty(createMonthlySchedule: CreateMonthlySchedule) {
  const value = getCreateMonthlyScheduleScriptIdLength(createMonthlySchedule);

  return isZero(value);
}

export function getCreateMonthlyScheduleOwnerId(createMonthlySchedule: CreateMonthlySchedule) {
  return createMonthlySchedule['ownerId'];
}

export function isEqualToCreateMonthlyScheduleOwnerId(createMonthlySchedule: CreateMonthlySchedule, target: string) {
  return getCreateMonthlyScheduleOwnerId(createMonthlySchedule) === target;
}

export function getCreateMonthlyScheduleOwnerIdLength(createMonthlySchedule: CreateMonthlySchedule) {
  const value = getCreateMonthlyScheduleOwnerId(createMonthlySchedule);

  return getLength(value);
}

export function isCreateMonthlyScheduleOwnerIdEmpty(createMonthlySchedule: CreateMonthlySchedule) {
  const value = getCreateMonthlyScheduleOwnerIdLength(createMonthlySchedule);

  return isZero(value);
}

export function getCreateMonthlyScheduleStartedFrom(createMonthlySchedule: CreateMonthlySchedule) {
  return createMonthlySchedule['startedFrom'];
}

export function isEqualToCreateMonthlyScheduleStartedFrom(
  createMonthlySchedule: CreateMonthlySchedule,
  target: string,
) {
  return getCreateMonthlyScheduleStartedFrom(createMonthlySchedule) === target;
}

export function getCreateMonthlyScheduleStartedFromLength(createMonthlySchedule: CreateMonthlySchedule) {
  const value = getCreateMonthlyScheduleStartedFrom(createMonthlySchedule);

  return getLength(value);
}

export function isCreateMonthlyScheduleStartedFromEmpty(createMonthlySchedule: CreateMonthlySchedule) {
  const value = getCreateMonthlyScheduleStartedFromLength(createMonthlySchedule);

  return isZero(value);
}

export function getCreateMonthlyScheduleRecurrence(createMonthlySchedule: CreateMonthlySchedule) {
  return createMonthlySchedule['recurrence'];
}

export function getCreateMonthlyScheduleTime(createMonthlySchedule: CreateMonthlySchedule) {
  return createMonthlySchedule['time'];
}

export function getCreateMonthlyScheduleRemark(createMonthlySchedule: CreateMonthlySchedule) {
  return createMonthlySchedule['remark'];
}

export function getCreateMonthlyScheduleDaysOfMonth(createMonthlySchedule: CreateMonthlySchedule) {
  return createMonthlySchedule['daysOfMonth'];
}

export function getCreateScriptUrl(createScript: CreateScript) {
  return createScript['url'];
}

export function isEqualToCreateScriptUrl(createScript: CreateScript, target: string) {
  return getCreateScriptUrl(createScript) === target;
}

export function getCreateScriptUrlLength(createScript: CreateScript) {
  const value = getCreateScriptUrl(createScript);

  return getLength(value);
}

export function isCreateScriptUrlEmpty(createScript: CreateScript) {
  const value = getCreateScriptUrlLength(createScript);

  return isZero(value);
}

export function getCreateScriptCountryName(createScript: CreateScript) {
  return createScript['countryName'];
}

export function isEqualToCreateScriptCountryName(createScript: CreateScript, target: string) {
  return getCreateScriptCountryName(createScript) === target;
}

export function getCreateScriptCountryNameLength(createScript: CreateScript) {
  const value = getCreateScriptCountryName(createScript);

  return getLength(value);
}

export function isCreateScriptCountryNameEmpty(createScript: CreateScript) {
  const value = getCreateScriptCountryNameLength(createScript);

  return isZero(value);
}

export function getCreateScriptCategory(createScript: CreateScript) {
  return createScript['category'];
}

export function isEqualToCreateScriptCategory(createScript: CreateScript, target: string) {
  return getCreateScriptCategory(createScript) === target;
}

export function getCreateScriptCategoryLength(createScript: CreateScript) {
  const value = getCreateScriptCategory(createScript);

  return getLength(value);
}

export function isCreateScriptCategoryEmpty(createScript: CreateScript) {
  const value = getCreateScriptCategoryLength(createScript);

  return isZero(value);
}

export function getCreateScriptTargetScriptName(createScript: CreateScript) {
  return createScript['targetScriptName'];
}

export function isEqualToCreateScriptTargetScriptName(createScript: CreateScript, target: string) {
  return getCreateScriptTargetScriptName(createScript) === target;
}

export function getCreateScriptTargetScriptNameLength(createScript: CreateScript) {
  const value = getCreateScriptTargetScriptName(createScript);

  return getLength(value);
}

export function isCreateScriptTargetScriptNameEmpty(createScript: CreateScript) {
  const value = getCreateScriptTargetScriptNameLength(createScript);

  return isZero(value);
}

export function getCreateScriptMainDomain(createScript: CreateScript) {
  return createScript['mainDomain'];
}

export function isEqualToCreateScriptMainDomain(createScript: CreateScript, target: string) {
  return getCreateScriptMainDomain(createScript) === target;
}

export function getCreateScriptMainDomainLength(createScript: CreateScript) {
  const value = getCreateScriptMainDomain(createScript);

  return getLength(value);
}

export function isCreateScriptMainDomainEmpty(createScript: CreateScript) {
  const value = getCreateScriptMainDomainLength(createScript);

  return isZero(value);
}

export function getCreateScriptIsScheduled(createScript: CreateScript) {
  return createScript['isScheduled'];
}

export function isCreateScriptIsScheduled(createScript: CreateScript) {
  return getCreateScriptIsScheduled(createScript) === true;
}

export function isNotCreateScriptIsScheduled(createScript: CreateScript) {
  return getCreateScriptIsScheduled(createScript) === false;
}

export function isEqualToCreateScriptIsScheduled(createScript: CreateScript, target: boolean) {
  return getCreateScriptIsScheduled(createScript) === target;
}

export function getCreateScriptOwnerId(createScript: CreateScript) {
  return createScript['ownerId'];
}

export function isEqualToCreateScriptOwnerId(createScript: CreateScript, target: string) {
  return getCreateScriptOwnerId(createScript) === target;
}

export function getCreateScriptOwnerIdLength(createScript: CreateScript) {
  const value = getCreateScriptOwnerId(createScript);

  return getLength(value);
}

export function isCreateScriptOwnerIdEmpty(createScript: CreateScript) {
  const value = getCreateScriptOwnerIdLength(createScript);

  return isZero(value);
}

export function getCreateScriptLastUpdatedBy(createScript: CreateScript) {
  return createScript['lastUpdatedBy'];
}

export function isEqualToCreateScriptLastUpdatedBy(createScript: CreateScript, target: string) {
  return getCreateScriptLastUpdatedBy(createScript) === target;
}

export function getCreateScriptLastUpdatedByLength(createScript: CreateScript) {
  const value = getCreateScriptLastUpdatedBy(createScript);

  return getLength(value);
}

export function isCreateScriptLastUpdatedByEmpty(createScript: CreateScript) {
  const value = getCreateScriptLastUpdatedByLength(createScript);

  return isZero(value);
}

export function getCreateUserUsername(createUser: CreateUser) {
  return createUser['username'];
}

export function isEqualToCreateUserUsername(createUser: CreateUser, target: string) {
  return getCreateUserUsername(createUser) === target;
}

export function getCreateUserUsernameLength(createUser: CreateUser) {
  const value = getCreateUserUsername(createUser);

  return getLength(value);
}

export function isCreateUserUsernameEmpty(createUser: CreateUser) {
  const value = getCreateUserUsernameLength(createUser);

  return isZero(value);
}

export function getCreateUserEmail(createUser: CreateUser) {
  return createUser['email'];
}

export function isEqualToCreateUserEmail(createUser: CreateUser, target: string) {
  return getCreateUserEmail(createUser) === target;
}

export function getCreateUserEmailLength(createUser: CreateUser) {
  const value = getCreateUserEmail(createUser);

  return getLength(value);
}

export function isCreateUserEmailEmpty(createUser: CreateUser) {
  const value = getCreateUserEmailLength(createUser);

  return isZero(value);
}

export function getCreateUserName(createUser: CreateUser) {
  return createUser['name'];
}

export function isEqualToCreateUserName(createUser: CreateUser, target: string) {
  return getCreateUserName(createUser) === target;
}

export function getCreateUserNameLength(createUser: CreateUser) {
  const value = getCreateUserName(createUser);

  return getLength(value);
}

export function isCreateUserNameEmpty(createUser: CreateUser) {
  const value = getCreateUserNameLength(createUser);

  return isZero(value);
}

export function getCreateUserIsActive(createUser: CreateUser) {
  return createUser['isActive'];
}

export function isCreateUserIsActive(createUser: CreateUser) {
  return getCreateUserIsActive(createUser) === true;
}

export function isNotCreateUserIsActive(createUser: CreateUser) {
  return getCreateUserIsActive(createUser) === false;
}

export function isEqualToCreateUserIsActive(createUser: CreateUser, target: boolean) {
  return getCreateUserIsActive(createUser) === target;
}

export function getCreateUserIsAdmin(createUser: CreateUser) {
  return createUser['isAdmin'];
}

export function isCreateUserIsAdmin(createUser: CreateUser) {
  return getCreateUserIsAdmin(createUser) === true;
}

export function isNotCreateUserIsAdmin(createUser: CreateUser) {
  return getCreateUserIsAdmin(createUser) === false;
}

export function isEqualToCreateUserIsAdmin(createUser: CreateUser, target: boolean) {
  return getCreateUserIsAdmin(createUser) === target;
}

export function getCreateUserProfileData(createUser: CreateUser) {
  return createUser['profileData'];
}

export function getCreateWeeklyScheduleScriptId(createWeeklySchedule: CreateWeeklySchedule) {
  return createWeeklySchedule['scriptId'];
}

export function isEqualToCreateWeeklyScheduleScriptId(createWeeklySchedule: CreateWeeklySchedule, target: string) {
  return getCreateWeeklyScheduleScriptId(createWeeklySchedule) === target;
}

export function getCreateWeeklyScheduleScriptIdLength(createWeeklySchedule: CreateWeeklySchedule) {
  const value = getCreateWeeklyScheduleScriptId(createWeeklySchedule);

  return getLength(value);
}

export function isCreateWeeklyScheduleScriptIdEmpty(createWeeklySchedule: CreateWeeklySchedule) {
  const value = getCreateWeeklyScheduleScriptIdLength(createWeeklySchedule);

  return isZero(value);
}

export function getCreateWeeklyScheduleOwnerId(createWeeklySchedule: CreateWeeklySchedule) {
  return createWeeklySchedule['ownerId'];
}

export function isEqualToCreateWeeklyScheduleOwnerId(createWeeklySchedule: CreateWeeklySchedule, target: string) {
  return getCreateWeeklyScheduleOwnerId(createWeeklySchedule) === target;
}

export function getCreateWeeklyScheduleOwnerIdLength(createWeeklySchedule: CreateWeeklySchedule) {
  const value = getCreateWeeklyScheduleOwnerId(createWeeklySchedule);

  return getLength(value);
}

export function isCreateWeeklyScheduleOwnerIdEmpty(createWeeklySchedule: CreateWeeklySchedule) {
  const value = getCreateWeeklyScheduleOwnerIdLength(createWeeklySchedule);

  return isZero(value);
}

export function getCreateWeeklyScheduleStartedFrom(createWeeklySchedule: CreateWeeklySchedule) {
  return createWeeklySchedule['startedFrom'];
}

export function isEqualToCreateWeeklyScheduleStartedFrom(createWeeklySchedule: CreateWeeklySchedule, target: string) {
  return getCreateWeeklyScheduleStartedFrom(createWeeklySchedule) === target;
}

export function getCreateWeeklyScheduleStartedFromLength(createWeeklySchedule: CreateWeeklySchedule) {
  const value = getCreateWeeklyScheduleStartedFrom(createWeeklySchedule);

  return getLength(value);
}

export function isCreateWeeklyScheduleStartedFromEmpty(createWeeklySchedule: CreateWeeklySchedule) {
  const value = getCreateWeeklyScheduleStartedFromLength(createWeeklySchedule);

  return isZero(value);
}

export function getCreateWeeklyScheduleRecurrence(createWeeklySchedule: CreateWeeklySchedule) {
  return createWeeklySchedule['recurrence'];
}

export function getCreateWeeklyScheduleTime(createWeeklySchedule: CreateWeeklySchedule) {
  return createWeeklySchedule['time'];
}

export function getCreateWeeklyScheduleRemark(createWeeklySchedule: CreateWeeklySchedule) {
  return createWeeklySchedule['remark'];
}

export function getCreateWeeklyScheduleDaysOfWeek(createWeeklySchedule: CreateWeeklySchedule) {
  return createWeeklySchedule['daysOfWeek'];
}

export function getDailyScheduleResponseScriptId(dailyScheduleResponse: DailyScheduleResponse) {
  return dailyScheduleResponse['scriptId'];
}

export function isEqualToDailyScheduleResponseScriptId(dailyScheduleResponse: DailyScheduleResponse, target: string) {
  return getDailyScheduleResponseScriptId(dailyScheduleResponse) === target;
}

export function getDailyScheduleResponseScriptIdLength(dailyScheduleResponse: DailyScheduleResponse) {
  const value = getDailyScheduleResponseScriptId(dailyScheduleResponse);

  return getLength(value);
}

export function isDailyScheduleResponseScriptIdEmpty(dailyScheduleResponse: DailyScheduleResponse) {
  const value = getDailyScheduleResponseScriptIdLength(dailyScheduleResponse);

  return isZero(value);
}

export function getDailyScheduleResponseOwnerId(dailyScheduleResponse: DailyScheduleResponse) {
  return dailyScheduleResponse['ownerId'];
}

export function isEqualToDailyScheduleResponseOwnerId(dailyScheduleResponse: DailyScheduleResponse, target: string) {
  return getDailyScheduleResponseOwnerId(dailyScheduleResponse) === target;
}

export function getDailyScheduleResponseOwnerIdLength(dailyScheduleResponse: DailyScheduleResponse) {
  const value = getDailyScheduleResponseOwnerId(dailyScheduleResponse);

  return getLength(value);
}

export function isDailyScheduleResponseOwnerIdEmpty(dailyScheduleResponse: DailyScheduleResponse) {
  const value = getDailyScheduleResponseOwnerIdLength(dailyScheduleResponse);

  return isZero(value);
}

export function getDailyScheduleResponseStartedFrom(dailyScheduleResponse: DailyScheduleResponse) {
  return dailyScheduleResponse['startedFrom'];
}

export function isEqualToDailyScheduleResponseStartedFrom(
  dailyScheduleResponse: DailyScheduleResponse,
  target: string,
) {
  return getDailyScheduleResponseStartedFrom(dailyScheduleResponse) === target;
}

export function getDailyScheduleResponseStartedFromLength(dailyScheduleResponse: DailyScheduleResponse) {
  const value = getDailyScheduleResponseStartedFrom(dailyScheduleResponse);

  return getLength(value);
}

export function isDailyScheduleResponseStartedFromEmpty(dailyScheduleResponse: DailyScheduleResponse) {
  const value = getDailyScheduleResponseStartedFromLength(dailyScheduleResponse);

  return isZero(value);
}

export function getDailyScheduleResponseRecurrence(dailyScheduleResponse: DailyScheduleResponse) {
  return dailyScheduleResponse['recurrence'];
}

export function getDailyScheduleResponseTime(dailyScheduleResponse: DailyScheduleResponse) {
  return dailyScheduleResponse['time'];
}

export function getDailyScheduleResponseRemark(dailyScheduleResponse: DailyScheduleResponse) {
  return dailyScheduleResponse['remark'];
}

export function getDailyScheduleResponseId(dailyScheduleResponse: DailyScheduleResponse) {
  return dailyScheduleResponse['id'];
}

export function isEqualToDailyScheduleResponseId(dailyScheduleResponse: DailyScheduleResponse, target: string) {
  return getDailyScheduleResponseId(dailyScheduleResponse) === target;
}

export function getDailyScheduleResponseIdLength(dailyScheduleResponse: DailyScheduleResponse) {
  const value = getDailyScheduleResponseId(dailyScheduleResponse);

  return getLength(value);
}

export function isDailyScheduleResponseIdEmpty(dailyScheduleResponse: DailyScheduleResponse) {
  const value = getDailyScheduleResponseIdLength(dailyScheduleResponse);

  return isZero(value);
}

export function getDailyScheduleResponseCreatedAt(dailyScheduleResponse: DailyScheduleResponse) {
  return dailyScheduleResponse['createdAt'];
}

export function isEqualToDailyScheduleResponseCreatedAt(dailyScheduleResponse: DailyScheduleResponse, target: string) {
  return getDailyScheduleResponseCreatedAt(dailyScheduleResponse) === target;
}

export function getDailyScheduleResponseCreatedAtLength(dailyScheduleResponse: DailyScheduleResponse) {
  const value = getDailyScheduleResponseCreatedAt(dailyScheduleResponse);

  return getLength(value);
}

export function isDailyScheduleResponseCreatedAtEmpty(dailyScheduleResponse: DailyScheduleResponse) {
  const value = getDailyScheduleResponseCreatedAtLength(dailyScheduleResponse);

  return isZero(value);
}

export function getDailyScheduleResponseUpdatedAt(dailyScheduleResponse: DailyScheduleResponse) {
  return dailyScheduleResponse['updatedAt'];
}

export function isEqualToDailyScheduleResponseUpdatedAt(dailyScheduleResponse: DailyScheduleResponse, target: string) {
  return getDailyScheduleResponseUpdatedAt(dailyScheduleResponse) === target;
}

export function getDailyScheduleResponseUpdatedAtLength(dailyScheduleResponse: DailyScheduleResponse) {
  const value = getDailyScheduleResponseUpdatedAt(dailyScheduleResponse);

  return getLength(value);
}

export function isDailyScheduleResponseUpdatedAtEmpty(dailyScheduleResponse: DailyScheduleResponse) {
  const value = getDailyScheduleResponseUpdatedAtLength(dailyScheduleResponse);

  return isZero(value);
}

export function getDailyScheduleWithOwnerResponseId(dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse) {
  return dailyScheduleWithOwnerResponse['id'];
}

export function isEqualToDailyScheduleWithOwnerResponseId(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
  target: string,
) {
  return getDailyScheduleWithOwnerResponseId(dailyScheduleWithOwnerResponse) === target;
}

export function getDailyScheduleWithOwnerResponseIdLength(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  const value = getDailyScheduleWithOwnerResponseId(dailyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isDailyScheduleWithOwnerResponseIdEmpty(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  const value = getDailyScheduleWithOwnerResponseIdLength(dailyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getDailyScheduleWithOwnerResponseScriptId(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  return dailyScheduleWithOwnerResponse['script_id'];
}

export function isEqualToDailyScheduleWithOwnerResponseScriptId(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
  target: string,
) {
  return getDailyScheduleWithOwnerResponseScriptId(dailyScheduleWithOwnerResponse) === target;
}

export function getDailyScheduleWithOwnerResponseScriptIdLength(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  const value = getDailyScheduleWithOwnerResponseScriptId(dailyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isDailyScheduleWithOwnerResponseScriptIdEmpty(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  const value = getDailyScheduleWithOwnerResponseScriptIdLength(dailyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getDailyScheduleWithOwnerResponseOwnerId(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  return dailyScheduleWithOwnerResponse['owner_id'];
}

export function isEqualToDailyScheduleWithOwnerResponseOwnerId(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
  target: string,
) {
  return getDailyScheduleWithOwnerResponseOwnerId(dailyScheduleWithOwnerResponse) === target;
}

export function getDailyScheduleWithOwnerResponseOwnerIdLength(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  const value = getDailyScheduleWithOwnerResponseOwnerId(dailyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isDailyScheduleWithOwnerResponseOwnerIdEmpty(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  const value = getDailyScheduleWithOwnerResponseOwnerIdLength(dailyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getDailyScheduleWithOwnerResponseStartedFrom(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  return dailyScheduleWithOwnerResponse['started_from'];
}

export function isEqualToDailyScheduleWithOwnerResponseStartedFrom(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
  target: string,
) {
  return getDailyScheduleWithOwnerResponseStartedFrom(dailyScheduleWithOwnerResponse) === target;
}

export function getDailyScheduleWithOwnerResponseStartedFromLength(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  const value = getDailyScheduleWithOwnerResponseStartedFrom(dailyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isDailyScheduleWithOwnerResponseStartedFromEmpty(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  const value = getDailyScheduleWithOwnerResponseStartedFromLength(dailyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getDailyScheduleWithOwnerResponseRecurrence(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  return dailyScheduleWithOwnerResponse['recurrence'];
}

export function isEqualToDailyScheduleWithOwnerResponseRecurrence(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
  target: string,
) {
  return getDailyScheduleWithOwnerResponseRecurrence(dailyScheduleWithOwnerResponse) === target;
}

export function getDailyScheduleWithOwnerResponseRecurrenceLength(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  const value = getDailyScheduleWithOwnerResponseRecurrence(dailyScheduleWithOwnerResponse);
  if (value === undefined) {
    return undefined;
  }
  return getLength(value);
}

export function isDailyScheduleWithOwnerResponseRecurrenceEmpty(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  const value = getDailyScheduleWithOwnerResponseRecurrenceLength(dailyScheduleWithOwnerResponse);
  if (value === undefined) {
    return undefined;
  }
  return isZero(value);
}

export function getDailyScheduleWithOwnerResponseTime(dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse) {
  return dailyScheduleWithOwnerResponse['time'];
}

export function getDailyScheduleWithOwnerResponseRemark(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  return dailyScheduleWithOwnerResponse['remark'];
}

export function getDailyScheduleWithOwnerResponseCreatedAt(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  return dailyScheduleWithOwnerResponse['created_at'];
}

export function isEqualToDailyScheduleWithOwnerResponseCreatedAt(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
  target: string,
) {
  return getDailyScheduleWithOwnerResponseCreatedAt(dailyScheduleWithOwnerResponse) === target;
}

export function getDailyScheduleWithOwnerResponseCreatedAtLength(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  const value = getDailyScheduleWithOwnerResponseCreatedAt(dailyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isDailyScheduleWithOwnerResponseCreatedAtEmpty(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  const value = getDailyScheduleWithOwnerResponseCreatedAtLength(dailyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getDailyScheduleWithOwnerResponseUpdatedAt(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  return dailyScheduleWithOwnerResponse['updated_at'];
}

export function isEqualToDailyScheduleWithOwnerResponseUpdatedAt(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
  target: string,
) {
  return getDailyScheduleWithOwnerResponseUpdatedAt(dailyScheduleWithOwnerResponse) === target;
}

export function getDailyScheduleWithOwnerResponseUpdatedAtLength(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  const value = getDailyScheduleWithOwnerResponseUpdatedAt(dailyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isDailyScheduleWithOwnerResponseUpdatedAtEmpty(
  dailyScheduleWithOwnerResponse: DailyScheduleWithOwnerResponse,
) {
  const value = getDailyScheduleWithOwnerResponseUpdatedAtLength(dailyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getFeatureInfoName(featureInfo: FeatureInfo) {
  return featureInfo['name'];
}

export function isEqualToFeatureInfoName(featureInfo: FeatureInfo, target: string) {
  return getFeatureInfoName(featureInfo) === target;
}

export function getFeatureInfoNameLength(featureInfo: FeatureInfo) {
  const value = getFeatureInfoName(featureInfo);

  return getLength(value);
}

export function isFeatureInfoNameEmpty(featureInfo: FeatureInfo) {
  const value = getFeatureInfoNameLength(featureInfo);

  return isZero(value);
}

export function getFeatureInfoEnabled(featureInfo: FeatureInfo) {
  return featureInfo['enabled'];
}

export function isFeatureInfoEnabled(featureInfo: FeatureInfo) {
  return getFeatureInfoEnabled(featureInfo) === true;
}

export function isNotFeatureInfoEnabled(featureInfo: FeatureInfo) {
  return getFeatureInfoEnabled(featureInfo) === false;
}

export function isEqualToFeatureInfoEnabled(featureInfo: FeatureInfo, target: boolean) {
  return getFeatureInfoEnabled(featureInfo) === target;
}

export function getFeatureInfoDescription(featureInfo: FeatureInfo) {
  return featureInfo['description'];
}

export function getHttpValidationErrorDetail(httpValidationError: HttpValidationError) {
  return httpValidationError['detail'];
}

export function getHealthStatusStatus(healthStatus: HealthStatus) {
  return healthStatus['status'];
}

export function isEqualToHealthStatusStatus(healthStatus: HealthStatus, target: string) {
  return getHealthStatusStatus(healthStatus) === target;
}

export function getHealthStatusStatusLength(healthStatus: HealthStatus) {
  const value = getHealthStatusStatus(healthStatus);

  return getLength(value);
}

export function isHealthStatusStatusEmpty(healthStatus: HealthStatus) {
  const value = getHealthStatusStatusLength(healthStatus);

  return isZero(value);
}

export function getHealthStatusTimestamp(healthStatus: HealthStatus) {
  return healthStatus['timestamp'];
}

export function isEqualToHealthStatusTimestamp(healthStatus: HealthStatus, target: string) {
  return getHealthStatusTimestamp(healthStatus) === target;
}

export function getHealthStatusTimestampLength(healthStatus: HealthStatus) {
  const value = getHealthStatusTimestamp(healthStatus);

  return getLength(value);
}

export function isHealthStatusTimestampEmpty(healthStatus: HealthStatus) {
  const value = getHealthStatusTimestampLength(healthStatus);

  return isZero(value);
}

export function getHealthStatusVersion(healthStatus: HealthStatus) {
  return healthStatus['version'];
}

export function isEqualToHealthStatusVersion(healthStatus: HealthStatus, target: string) {
  return getHealthStatusVersion(healthStatus) === target;
}

export function getHealthStatusVersionLength(healthStatus: HealthStatus) {
  const value = getHealthStatusVersion(healthStatus);

  return getLength(value);
}

export function isHealthStatusVersionEmpty(healthStatus: HealthStatus) {
  const value = getHealthStatusVersionLength(healthStatus);

  return isZero(value);
}

export function getHealthStatusEnvironment(healthStatus: HealthStatus) {
  return healthStatus['environment'];
}

export function isEqualToHealthStatusEnvironment(healthStatus: HealthStatus, target: string) {
  return getHealthStatusEnvironment(healthStatus) === target;
}

export function getHealthStatusEnvironmentLength(healthStatus: HealthStatus) {
  const value = getHealthStatusEnvironment(healthStatus);

  return getLength(value);
}

export function isHealthStatusEnvironmentEmpty(healthStatus: HealthStatus) {
  const value = getHealthStatusEnvironmentLength(healthStatus);

  return isZero(value);
}

export function getLogOutMessage(logOut: LogOut) {
  return logOut['message'];
}

export function isEqualToLogOutMessage(logOut: LogOut, target: string) {
  return getLogOutMessage(logOut) === target;
}

export function getLogOutMessageLength(logOut: LogOut) {
  const value = getLogOutMessage(logOut);

  return getLength(value);
}

export function isLogOutMessageEmpty(logOut: LogOut) {
  const value = getLogOutMessageLength(logOut);

  return isZero(value);
}

export function getMonthlyScheduleResponseScriptId(monthlyScheduleResponse: MonthlyScheduleResponse) {
  return monthlyScheduleResponse['scriptId'];
}

export function isEqualToMonthlyScheduleResponseScriptId(
  monthlyScheduleResponse: MonthlyScheduleResponse,
  target: string,
) {
  return getMonthlyScheduleResponseScriptId(monthlyScheduleResponse) === target;
}

export function getMonthlyScheduleResponseScriptIdLength(monthlyScheduleResponse: MonthlyScheduleResponse) {
  const value = getMonthlyScheduleResponseScriptId(monthlyScheduleResponse);

  return getLength(value);
}

export function isMonthlyScheduleResponseScriptIdEmpty(monthlyScheduleResponse: MonthlyScheduleResponse) {
  const value = getMonthlyScheduleResponseScriptIdLength(monthlyScheduleResponse);

  return isZero(value);
}

export function getMonthlyScheduleResponseOwnerId(monthlyScheduleResponse: MonthlyScheduleResponse) {
  return monthlyScheduleResponse['ownerId'];
}

export function isEqualToMonthlyScheduleResponseOwnerId(
  monthlyScheduleResponse: MonthlyScheduleResponse,
  target: string,
) {
  return getMonthlyScheduleResponseOwnerId(monthlyScheduleResponse) === target;
}

export function getMonthlyScheduleResponseOwnerIdLength(monthlyScheduleResponse: MonthlyScheduleResponse) {
  const value = getMonthlyScheduleResponseOwnerId(monthlyScheduleResponse);

  return getLength(value);
}

export function isMonthlyScheduleResponseOwnerIdEmpty(monthlyScheduleResponse: MonthlyScheduleResponse) {
  const value = getMonthlyScheduleResponseOwnerIdLength(monthlyScheduleResponse);

  return isZero(value);
}

export function getMonthlyScheduleResponseStartedFrom(monthlyScheduleResponse: MonthlyScheduleResponse) {
  return monthlyScheduleResponse['startedFrom'];
}

export function isEqualToMonthlyScheduleResponseStartedFrom(
  monthlyScheduleResponse: MonthlyScheduleResponse,
  target: string,
) {
  return getMonthlyScheduleResponseStartedFrom(monthlyScheduleResponse) === target;
}

export function getMonthlyScheduleResponseStartedFromLength(monthlyScheduleResponse: MonthlyScheduleResponse) {
  const value = getMonthlyScheduleResponseStartedFrom(monthlyScheduleResponse);

  return getLength(value);
}

export function isMonthlyScheduleResponseStartedFromEmpty(monthlyScheduleResponse: MonthlyScheduleResponse) {
  const value = getMonthlyScheduleResponseStartedFromLength(monthlyScheduleResponse);

  return isZero(value);
}

export function getMonthlyScheduleResponseRecurrence(monthlyScheduleResponse: MonthlyScheduleResponse) {
  return monthlyScheduleResponse['recurrence'];
}

export function getMonthlyScheduleResponseTime(monthlyScheduleResponse: MonthlyScheduleResponse) {
  return monthlyScheduleResponse['time'];
}

export function getMonthlyScheduleResponseRemark(monthlyScheduleResponse: MonthlyScheduleResponse) {
  return monthlyScheduleResponse['remark'];
}

export function getMonthlyScheduleResponseDaysOfMonth(monthlyScheduleResponse: MonthlyScheduleResponse) {
  return monthlyScheduleResponse['daysOfMonth'];
}

export function getMonthlyScheduleResponseId(monthlyScheduleResponse: MonthlyScheduleResponse) {
  return monthlyScheduleResponse['id'];
}

export function isEqualToMonthlyScheduleResponseId(monthlyScheduleResponse: MonthlyScheduleResponse, target: string) {
  return getMonthlyScheduleResponseId(monthlyScheduleResponse) === target;
}

export function getMonthlyScheduleResponseIdLength(monthlyScheduleResponse: MonthlyScheduleResponse) {
  const value = getMonthlyScheduleResponseId(monthlyScheduleResponse);

  return getLength(value);
}

export function isMonthlyScheduleResponseIdEmpty(monthlyScheduleResponse: MonthlyScheduleResponse) {
  const value = getMonthlyScheduleResponseIdLength(monthlyScheduleResponse);

  return isZero(value);
}

export function getMonthlyScheduleResponseCreatedAt(monthlyScheduleResponse: MonthlyScheduleResponse) {
  return monthlyScheduleResponse['createdAt'];
}

export function isEqualToMonthlyScheduleResponseCreatedAt(
  monthlyScheduleResponse: MonthlyScheduleResponse,
  target: string,
) {
  return getMonthlyScheduleResponseCreatedAt(monthlyScheduleResponse) === target;
}

export function getMonthlyScheduleResponseCreatedAtLength(monthlyScheduleResponse: MonthlyScheduleResponse) {
  const value = getMonthlyScheduleResponseCreatedAt(monthlyScheduleResponse);

  return getLength(value);
}

export function isMonthlyScheduleResponseCreatedAtEmpty(monthlyScheduleResponse: MonthlyScheduleResponse) {
  const value = getMonthlyScheduleResponseCreatedAtLength(monthlyScheduleResponse);

  return isZero(value);
}

export function getMonthlyScheduleResponseUpdatedAt(monthlyScheduleResponse: MonthlyScheduleResponse) {
  return monthlyScheduleResponse['updatedAt'];
}

export function isEqualToMonthlyScheduleResponseUpdatedAt(
  monthlyScheduleResponse: MonthlyScheduleResponse,
  target: string,
) {
  return getMonthlyScheduleResponseUpdatedAt(monthlyScheduleResponse) === target;
}

export function getMonthlyScheduleResponseUpdatedAtLength(monthlyScheduleResponse: MonthlyScheduleResponse) {
  const value = getMonthlyScheduleResponseUpdatedAt(monthlyScheduleResponse);

  return getLength(value);
}

export function isMonthlyScheduleResponseUpdatedAtEmpty(monthlyScheduleResponse: MonthlyScheduleResponse) {
  const value = getMonthlyScheduleResponseUpdatedAtLength(monthlyScheduleResponse);

  return isZero(value);
}

export function getMonthlyScheduleWithOwnerResponseId(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  return monthlyScheduleWithOwnerResponse['id'];
}

export function isEqualToMonthlyScheduleWithOwnerResponseId(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
  target: string,
) {
  return getMonthlyScheduleWithOwnerResponseId(monthlyScheduleWithOwnerResponse) === target;
}

export function getMonthlyScheduleWithOwnerResponseIdLength(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  const value = getMonthlyScheduleWithOwnerResponseId(monthlyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isMonthlyScheduleWithOwnerResponseIdEmpty(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  const value = getMonthlyScheduleWithOwnerResponseIdLength(monthlyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getMonthlyScheduleWithOwnerResponseScriptId(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  return monthlyScheduleWithOwnerResponse['script_id'];
}

export function isEqualToMonthlyScheduleWithOwnerResponseScriptId(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
  target: string,
) {
  return getMonthlyScheduleWithOwnerResponseScriptId(monthlyScheduleWithOwnerResponse) === target;
}

export function getMonthlyScheduleWithOwnerResponseScriptIdLength(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  const value = getMonthlyScheduleWithOwnerResponseScriptId(monthlyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isMonthlyScheduleWithOwnerResponseScriptIdEmpty(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  const value = getMonthlyScheduleWithOwnerResponseScriptIdLength(monthlyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getMonthlyScheduleWithOwnerResponseOwnerId(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  return monthlyScheduleWithOwnerResponse['owner_id'];
}

export function isEqualToMonthlyScheduleWithOwnerResponseOwnerId(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
  target: string,
) {
  return getMonthlyScheduleWithOwnerResponseOwnerId(monthlyScheduleWithOwnerResponse) === target;
}

export function getMonthlyScheduleWithOwnerResponseOwnerIdLength(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  const value = getMonthlyScheduleWithOwnerResponseOwnerId(monthlyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isMonthlyScheduleWithOwnerResponseOwnerIdEmpty(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  const value = getMonthlyScheduleWithOwnerResponseOwnerIdLength(monthlyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getMonthlyScheduleWithOwnerResponseStartedFrom(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  return monthlyScheduleWithOwnerResponse['started_from'];
}

export function isEqualToMonthlyScheduleWithOwnerResponseStartedFrom(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
  target: string,
) {
  return getMonthlyScheduleWithOwnerResponseStartedFrom(monthlyScheduleWithOwnerResponse) === target;
}

export function getMonthlyScheduleWithOwnerResponseStartedFromLength(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  const value = getMonthlyScheduleWithOwnerResponseStartedFrom(monthlyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isMonthlyScheduleWithOwnerResponseStartedFromEmpty(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  const value = getMonthlyScheduleWithOwnerResponseStartedFromLength(monthlyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getMonthlyScheduleWithOwnerResponseRecurrence(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  return monthlyScheduleWithOwnerResponse['recurrence'];
}

export function isEqualToMonthlyScheduleWithOwnerResponseRecurrence(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
  target: string,
) {
  return getMonthlyScheduleWithOwnerResponseRecurrence(monthlyScheduleWithOwnerResponse) === target;
}

export function getMonthlyScheduleWithOwnerResponseRecurrenceLength(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  const value = getMonthlyScheduleWithOwnerResponseRecurrence(monthlyScheduleWithOwnerResponse);
  if (value === undefined) {
    return undefined;
  }
  return getLength(value);
}

export function isMonthlyScheduleWithOwnerResponseRecurrenceEmpty(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  const value = getMonthlyScheduleWithOwnerResponseRecurrenceLength(monthlyScheduleWithOwnerResponse);
  if (value === undefined) {
    return undefined;
  }
  return isZero(value);
}

export function getMonthlyScheduleWithOwnerResponseTime(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  return monthlyScheduleWithOwnerResponse['time'];
}

export function getMonthlyScheduleWithOwnerResponseRemark(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  return monthlyScheduleWithOwnerResponse['remark'];
}

export function getMonthlyScheduleWithOwnerResponseCreatedAt(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  return monthlyScheduleWithOwnerResponse['created_at'];
}

export function isEqualToMonthlyScheduleWithOwnerResponseCreatedAt(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
  target: string,
) {
  return getMonthlyScheduleWithOwnerResponseCreatedAt(monthlyScheduleWithOwnerResponse) === target;
}

export function getMonthlyScheduleWithOwnerResponseCreatedAtLength(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  const value = getMonthlyScheduleWithOwnerResponseCreatedAt(monthlyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isMonthlyScheduleWithOwnerResponseCreatedAtEmpty(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  const value = getMonthlyScheduleWithOwnerResponseCreatedAtLength(monthlyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getMonthlyScheduleWithOwnerResponseUpdatedAt(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  return monthlyScheduleWithOwnerResponse['updated_at'];
}

export function isEqualToMonthlyScheduleWithOwnerResponseUpdatedAt(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
  target: string,
) {
  return getMonthlyScheduleWithOwnerResponseUpdatedAt(monthlyScheduleWithOwnerResponse) === target;
}

export function getMonthlyScheduleWithOwnerResponseUpdatedAtLength(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  const value = getMonthlyScheduleWithOwnerResponseUpdatedAt(monthlyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isMonthlyScheduleWithOwnerResponseUpdatedAtEmpty(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  const value = getMonthlyScheduleWithOwnerResponseUpdatedAtLength(monthlyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getMonthlyScheduleWithOwnerResponseDaysOfMonth(
  monthlyScheduleWithOwnerResponse: MonthlyScheduleWithOwnerResponse,
) {
  return monthlyScheduleWithOwnerResponse['days_of_month'];
}

export function getOAuthCallbackResponseAccessToken(oAuthCallbackResponse: OAuthCallbackResponse) {
  return oAuthCallbackResponse['access_token'];
}

export function isEqualToOAuthCallbackResponseAccessToken(
  oAuthCallbackResponse: OAuthCallbackResponse,
  target: string,
) {
  return getOAuthCallbackResponseAccessToken(oAuthCallbackResponse) === target;
}

export function getOAuthCallbackResponseAccessTokenLength(oAuthCallbackResponse: OAuthCallbackResponse) {
  const value = getOAuthCallbackResponseAccessToken(oAuthCallbackResponse);

  return getLength(value);
}

export function isOAuthCallbackResponseAccessTokenEmpty(oAuthCallbackResponse: OAuthCallbackResponse) {
  const value = getOAuthCallbackResponseAccessTokenLength(oAuthCallbackResponse);

  return isZero(value);
}

export function getOAuthCallbackResponseRefreshToken(oAuthCallbackResponse: OAuthCallbackResponse) {
  return oAuthCallbackResponse['refresh_token'];
}

export function isEqualToOAuthCallbackResponseRefreshToken(
  oAuthCallbackResponse: OAuthCallbackResponse,
  target: string,
) {
  return getOAuthCallbackResponseRefreshToken(oAuthCallbackResponse) === target;
}

export function getOAuthCallbackResponseRefreshTokenLength(oAuthCallbackResponse: OAuthCallbackResponse) {
  const value = getOAuthCallbackResponseRefreshToken(oAuthCallbackResponse);

  return getLength(value);
}

export function isOAuthCallbackResponseRefreshTokenEmpty(oAuthCallbackResponse: OAuthCallbackResponse) {
  const value = getOAuthCallbackResponseRefreshTokenLength(oAuthCallbackResponse);

  return isZero(value);
}

export function getOAuthCallbackResponseExpiresIn(oAuthCallbackResponse: OAuthCallbackResponse) {
  return oAuthCallbackResponse['expires_in'];
}

export function isEqualToOAuthCallbackResponseExpiresIn(oAuthCallbackResponse: OAuthCallbackResponse, target: number) {
  return getOAuthCallbackResponseExpiresIn(oAuthCallbackResponse) === target;
}

export function getScheduleListItems(scheduleList: ScheduleList) {
  return scheduleList['items'];
}

export function getScheduleListTotal(scheduleList: ScheduleList) {
  return scheduleList['total'];
}

export function isEqualToScheduleListTotal(scheduleList: ScheduleList, target: number) {
  return getScheduleListTotal(scheduleList) === target;
}

export function getScheduleListPage(scheduleList: ScheduleList) {
  return scheduleList['page'];
}

export function isEqualToScheduleListPage(scheduleList: ScheduleList, target: number) {
  return getScheduleListPage(scheduleList) === target;
}

export function getScheduleListSize(scheduleList: ScheduleList) {
  return scheduleList['size'];
}

export function isEqualToScheduleListSize(scheduleList: ScheduleList, target: number) {
  return getScheduleListSize(scheduleList) === target;
}

export function getScheduleListPages(scheduleList: ScheduleList) {
  return scheduleList['pages'];
}

export function isEqualToScheduleListPages(scheduleList: ScheduleList, target: number) {
  return getScheduleListPages(scheduleList) === target;
}

export function getScriptListItems(scriptList: ScriptList) {
  return scriptList['items'];
}

export function getScriptListTotal(scriptList: ScriptList) {
  return scriptList['total'];
}

export function isEqualToScriptListTotal(scriptList: ScriptList, target: number) {
  return getScriptListTotal(scriptList) === target;
}

export function getScriptListPage(scriptList: ScriptList) {
  return scriptList['page'];
}

export function isEqualToScriptListPage(scriptList: ScriptList, target: number) {
  return getScriptListPage(scriptList) === target;
}

export function getScriptListSize(scriptList: ScriptList) {
  return scriptList['size'];
}

export function isEqualToScriptListSize(scriptList: ScriptList, target: number) {
  return getScriptListSize(scriptList) === target;
}

export function getScriptListPages(scriptList: ScriptList) {
  return scriptList['pages'];
}

export function isEqualToScriptListPages(scriptList: ScriptList, target: number) {
  return getScriptListPages(scriptList) === target;
}

export function getScriptResponseUrl(scriptResponse: ScriptResponse) {
  return scriptResponse['url'];
}

export function isEqualToScriptResponseUrl(scriptResponse: ScriptResponse, target: string) {
  return getScriptResponseUrl(scriptResponse) === target;
}

export function getScriptResponseUrlLength(scriptResponse: ScriptResponse) {
  const value = getScriptResponseUrl(scriptResponse);

  return getLength(value);
}

export function isScriptResponseUrlEmpty(scriptResponse: ScriptResponse) {
  const value = getScriptResponseUrlLength(scriptResponse);

  return isZero(value);
}

export function getScriptResponseCountryName(scriptResponse: ScriptResponse) {
  return scriptResponse['countryName'];
}

export function isEqualToScriptResponseCountryName(scriptResponse: ScriptResponse, target: string) {
  return getScriptResponseCountryName(scriptResponse) === target;
}

export function getScriptResponseCountryNameLength(scriptResponse: ScriptResponse) {
  const value = getScriptResponseCountryName(scriptResponse);

  return getLength(value);
}

export function isScriptResponseCountryNameEmpty(scriptResponse: ScriptResponse) {
  const value = getScriptResponseCountryNameLength(scriptResponse);

  return isZero(value);
}

export function getScriptResponseCategory(scriptResponse: ScriptResponse) {
  return scriptResponse['category'];
}

export function isEqualToScriptResponseCategory(scriptResponse: ScriptResponse, target: string) {
  return getScriptResponseCategory(scriptResponse) === target;
}

export function getScriptResponseCategoryLength(scriptResponse: ScriptResponse) {
  const value = getScriptResponseCategory(scriptResponse);

  return getLength(value);
}

export function isScriptResponseCategoryEmpty(scriptResponse: ScriptResponse) {
  const value = getScriptResponseCategoryLength(scriptResponse);

  return isZero(value);
}

export function getScriptResponseTargetScriptName(scriptResponse: ScriptResponse) {
  return scriptResponse['targetScriptName'];
}

export function isEqualToScriptResponseTargetScriptName(scriptResponse: ScriptResponse, target: string) {
  return getScriptResponseTargetScriptName(scriptResponse) === target;
}

export function getScriptResponseTargetScriptNameLength(scriptResponse: ScriptResponse) {
  const value = getScriptResponseTargetScriptName(scriptResponse);

  return getLength(value);
}

export function isScriptResponseTargetScriptNameEmpty(scriptResponse: ScriptResponse) {
  const value = getScriptResponseTargetScriptNameLength(scriptResponse);

  return isZero(value);
}

export function getScriptResponseMainDomain(scriptResponse: ScriptResponse) {
  return scriptResponse['mainDomain'];
}

export function isEqualToScriptResponseMainDomain(scriptResponse: ScriptResponse, target: string) {
  return getScriptResponseMainDomain(scriptResponse) === target;
}

export function getScriptResponseMainDomainLength(scriptResponse: ScriptResponse) {
  const value = getScriptResponseMainDomain(scriptResponse);

  return getLength(value);
}

export function isScriptResponseMainDomainEmpty(scriptResponse: ScriptResponse) {
  const value = getScriptResponseMainDomainLength(scriptResponse);

  return isZero(value);
}

export function getScriptResponseIsScheduled(scriptResponse: ScriptResponse) {
  return scriptResponse['isScheduled'];
}

export function isScriptResponseIsScheduled(scriptResponse: ScriptResponse) {
  return getScriptResponseIsScheduled(scriptResponse) === true;
}

export function isNotScriptResponseIsScheduled(scriptResponse: ScriptResponse) {
  return getScriptResponseIsScheduled(scriptResponse) === false;
}

export function isEqualToScriptResponseIsScheduled(scriptResponse: ScriptResponse, target: boolean) {
  return getScriptResponseIsScheduled(scriptResponse) === target;
}

export function getScriptResponseOwnerId(scriptResponse: ScriptResponse) {
  return scriptResponse['ownerId'];
}

export function isEqualToScriptResponseOwnerId(scriptResponse: ScriptResponse, target: string) {
  return getScriptResponseOwnerId(scriptResponse) === target;
}

export function getScriptResponseOwnerIdLength(scriptResponse: ScriptResponse) {
  const value = getScriptResponseOwnerId(scriptResponse);

  return getLength(value);
}

export function isScriptResponseOwnerIdEmpty(scriptResponse: ScriptResponse) {
  const value = getScriptResponseOwnerIdLength(scriptResponse);

  return isZero(value);
}

export function getScriptResponseLastUpdatedBy(scriptResponse: ScriptResponse) {
  return scriptResponse['lastUpdatedBy'];
}

export function isEqualToScriptResponseLastUpdatedBy(scriptResponse: ScriptResponse, target: string) {
  return getScriptResponseLastUpdatedBy(scriptResponse) === target;
}

export function getScriptResponseLastUpdatedByLength(scriptResponse: ScriptResponse) {
  const value = getScriptResponseLastUpdatedBy(scriptResponse);

  return getLength(value);
}

export function isScriptResponseLastUpdatedByEmpty(scriptResponse: ScriptResponse) {
  const value = getScriptResponseLastUpdatedByLength(scriptResponse);

  return isZero(value);
}

export function getScriptResponseId(scriptResponse: ScriptResponse) {
  return scriptResponse['id'];
}

export function isEqualToScriptResponseId(scriptResponse: ScriptResponse, target: string) {
  return getScriptResponseId(scriptResponse) === target;
}

export function getScriptResponseIdLength(scriptResponse: ScriptResponse) {
  const value = getScriptResponseId(scriptResponse);

  return getLength(value);
}

export function isScriptResponseIdEmpty(scriptResponse: ScriptResponse) {
  const value = getScriptResponseIdLength(scriptResponse);

  return isZero(value);
}

export function getScriptResponseCreatedAt(scriptResponse: ScriptResponse) {
  return scriptResponse['createdAt'];
}

export function isEqualToScriptResponseCreatedAt(scriptResponse: ScriptResponse, target: string) {
  return getScriptResponseCreatedAt(scriptResponse) === target;
}

export function getScriptResponseCreatedAtLength(scriptResponse: ScriptResponse) {
  const value = getScriptResponseCreatedAt(scriptResponse);

  return getLength(value);
}

export function isScriptResponseCreatedAtEmpty(scriptResponse: ScriptResponse) {
  const value = getScriptResponseCreatedAtLength(scriptResponse);

  return isZero(value);
}

export function getScriptResponseUpdatedAt(scriptResponse: ScriptResponse) {
  return scriptResponse['updatedAt'];
}

export function isEqualToScriptResponseUpdatedAt(scriptResponse: ScriptResponse, target: string) {
  return getScriptResponseUpdatedAt(scriptResponse) === target;
}

export function getScriptResponseUpdatedAtLength(scriptResponse: ScriptResponse) {
  const value = getScriptResponseUpdatedAt(scriptResponse);

  return getLength(value);
}

export function isScriptResponseUpdatedAtEmpty(scriptResponse: ScriptResponse) {
  const value = getScriptResponseUpdatedAtLength(scriptResponse);

  return isZero(value);
}

export function getScriptWithOwnerResponseId(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  return scriptWithOwnerResponse['id'];
}

export function isEqualToScriptWithOwnerResponseId(scriptWithOwnerResponse: ScriptWithOwnerResponse, target: string) {
  return getScriptWithOwnerResponseId(scriptWithOwnerResponse) === target;
}

export function getScriptWithOwnerResponseIdLength(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseId(scriptWithOwnerResponse);

  return getLength(value);
}

export function isScriptWithOwnerResponseIdEmpty(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseIdLength(scriptWithOwnerResponse);

  return isZero(value);
}

export function getScriptWithOwnerResponseUrl(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  return scriptWithOwnerResponse['url'];
}

export function isEqualToScriptWithOwnerResponseUrl(scriptWithOwnerResponse: ScriptWithOwnerResponse, target: string) {
  return getScriptWithOwnerResponseUrl(scriptWithOwnerResponse) === target;
}

export function getScriptWithOwnerResponseUrlLength(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseUrl(scriptWithOwnerResponse);

  return getLength(value);
}

export function isScriptWithOwnerResponseUrlEmpty(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseUrlLength(scriptWithOwnerResponse);

  return isZero(value);
}

export function getScriptWithOwnerResponseCountryName(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  return scriptWithOwnerResponse['country_name'];
}

export function isEqualToScriptWithOwnerResponseCountryName(
  scriptWithOwnerResponse: ScriptWithOwnerResponse,
  target: string,
) {
  return getScriptWithOwnerResponseCountryName(scriptWithOwnerResponse) === target;
}

export function getScriptWithOwnerResponseCountryNameLength(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseCountryName(scriptWithOwnerResponse);

  return getLength(value);
}

export function isScriptWithOwnerResponseCountryNameEmpty(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseCountryNameLength(scriptWithOwnerResponse);

  return isZero(value);
}

export function getScriptWithOwnerResponseCategory(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  return scriptWithOwnerResponse['category'];
}

export function isEqualToScriptWithOwnerResponseCategory(
  scriptWithOwnerResponse: ScriptWithOwnerResponse,
  target: string,
) {
  return getScriptWithOwnerResponseCategory(scriptWithOwnerResponse) === target;
}

export function getScriptWithOwnerResponseCategoryLength(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseCategory(scriptWithOwnerResponse);

  return getLength(value);
}

export function isScriptWithOwnerResponseCategoryEmpty(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseCategoryLength(scriptWithOwnerResponse);

  return isZero(value);
}

export function getScriptWithOwnerResponseTargetScriptName(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  return scriptWithOwnerResponse['target_script_name'];
}

export function isEqualToScriptWithOwnerResponseTargetScriptName(
  scriptWithOwnerResponse: ScriptWithOwnerResponse,
  target: string,
) {
  return getScriptWithOwnerResponseTargetScriptName(scriptWithOwnerResponse) === target;
}

export function getScriptWithOwnerResponseTargetScriptNameLength(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseTargetScriptName(scriptWithOwnerResponse);

  return getLength(value);
}

export function isScriptWithOwnerResponseTargetScriptNameEmpty(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseTargetScriptNameLength(scriptWithOwnerResponse);

  return isZero(value);
}

export function getScriptWithOwnerResponseMainDomain(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  return scriptWithOwnerResponse['main_domain'];
}

export function isEqualToScriptWithOwnerResponseMainDomain(
  scriptWithOwnerResponse: ScriptWithOwnerResponse,
  target: string,
) {
  return getScriptWithOwnerResponseMainDomain(scriptWithOwnerResponse) === target;
}

export function getScriptWithOwnerResponseMainDomainLength(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseMainDomain(scriptWithOwnerResponse);

  return getLength(value);
}

export function isScriptWithOwnerResponseMainDomainEmpty(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseMainDomainLength(scriptWithOwnerResponse);

  return isZero(value);
}

export function getScriptWithOwnerResponseIsScheduled(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  return scriptWithOwnerResponse['is_scheduled'];
}

export function isScriptWithOwnerResponseIsScheduled(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  return getScriptWithOwnerResponseIsScheduled(scriptWithOwnerResponse) === true;
}

export function isNotScriptWithOwnerResponseIsScheduled(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  return getScriptWithOwnerResponseIsScheduled(scriptWithOwnerResponse) === false;
}

export function isEqualToScriptWithOwnerResponseIsScheduled(
  scriptWithOwnerResponse: ScriptWithOwnerResponse,
  target: boolean,
) {
  return getScriptWithOwnerResponseIsScheduled(scriptWithOwnerResponse) === target;
}

export function getScriptWithOwnerResponseOwnerId(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  return scriptWithOwnerResponse['owner_id'];
}

export function isEqualToScriptWithOwnerResponseOwnerId(
  scriptWithOwnerResponse: ScriptWithOwnerResponse,
  target: string,
) {
  return getScriptWithOwnerResponseOwnerId(scriptWithOwnerResponse) === target;
}

export function getScriptWithOwnerResponseOwnerIdLength(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseOwnerId(scriptWithOwnerResponse);

  return getLength(value);
}

export function isScriptWithOwnerResponseOwnerIdEmpty(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseOwnerIdLength(scriptWithOwnerResponse);

  return isZero(value);
}

export function getScriptWithOwnerResponseLastUpdatedBy(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  return scriptWithOwnerResponse['last_updated_by'];
}

export function isEqualToScriptWithOwnerResponseLastUpdatedBy(
  scriptWithOwnerResponse: ScriptWithOwnerResponse,
  target: string,
) {
  return getScriptWithOwnerResponseLastUpdatedBy(scriptWithOwnerResponse) === target;
}

export function getScriptWithOwnerResponseLastUpdatedByLength(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseLastUpdatedBy(scriptWithOwnerResponse);

  return getLength(value);
}

export function isScriptWithOwnerResponseLastUpdatedByEmpty(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseLastUpdatedByLength(scriptWithOwnerResponse);

  return isZero(value);
}

export function getScriptWithOwnerResponseCreatedAt(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  return scriptWithOwnerResponse['created_at'];
}

export function isEqualToScriptWithOwnerResponseCreatedAt(
  scriptWithOwnerResponse: ScriptWithOwnerResponse,
  target: string,
) {
  return getScriptWithOwnerResponseCreatedAt(scriptWithOwnerResponse) === target;
}

export function getScriptWithOwnerResponseCreatedAtLength(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseCreatedAt(scriptWithOwnerResponse);

  return getLength(value);
}

export function isScriptWithOwnerResponseCreatedAtEmpty(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseCreatedAtLength(scriptWithOwnerResponse);

  return isZero(value);
}

export function getScriptWithOwnerResponseUpdatedAt(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  return scriptWithOwnerResponse['updated_at'];
}

export function isEqualToScriptWithOwnerResponseUpdatedAt(
  scriptWithOwnerResponse: ScriptWithOwnerResponse,
  target: string,
) {
  return getScriptWithOwnerResponseUpdatedAt(scriptWithOwnerResponse) === target;
}

export function getScriptWithOwnerResponseUpdatedAtLength(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseUpdatedAt(scriptWithOwnerResponse);

  return getLength(value);
}

export function isScriptWithOwnerResponseUpdatedAtEmpty(scriptWithOwnerResponse: ScriptWithOwnerResponse) {
  const value = getScriptWithOwnerResponseUpdatedAtLength(scriptWithOwnerResponse);

  return isZero(value);
}

export function getSystemInfoFeatures(systemInfo: SystemInfo) {
  return systemInfo['features'];
}

export function getSystemStatusName(systemStatus: SystemStatus) {
  return systemStatus['name'];
}

export function isEqualToSystemStatusName(systemStatus: SystemStatus, target: string) {
  return getSystemStatusName(systemStatus) === target;
}

export function getSystemStatusNameLength(systemStatus: SystemStatus) {
  const value = getSystemStatusName(systemStatus);

  return getLength(value);
}

export function isSystemStatusNameEmpty(systemStatus: SystemStatus) {
  const value = getSystemStatusNameLength(systemStatus);

  return isZero(value);
}

export function getSystemStatusVersion(systemStatus: SystemStatus) {
  return systemStatus['version'];
}

export function isEqualToSystemStatusVersion(systemStatus: SystemStatus, target: string) {
  return getSystemStatusVersion(systemStatus) === target;
}

export function getSystemStatusVersionLength(systemStatus: SystemStatus) {
  const value = getSystemStatusVersion(systemStatus);

  return getLength(value);
}

export function isSystemStatusVersionEmpty(systemStatus: SystemStatus) {
  const value = getSystemStatusVersionLength(systemStatus);

  return isZero(value);
}

export function getSystemStatusStatus(systemStatus: SystemStatus) {
  return systemStatus['status'];
}

export function isEqualToSystemStatusStatus(systemStatus: SystemStatus, target: string) {
  return getSystemStatusStatus(systemStatus) === target;
}

export function getSystemStatusStatusLength(systemStatus: SystemStatus) {
  const value = getSystemStatusStatus(systemStatus);

  return getLength(value);
}

export function isSystemStatusStatusEmpty(systemStatus: SystemStatus) {
  const value = getSystemStatusStatusLength(systemStatus);

  return isZero(value);
}

export function getSystemStatusTimestamp(systemStatus: SystemStatus) {
  return systemStatus['timestamp'];
}

export function isEqualToSystemStatusTimestamp(systemStatus: SystemStatus, target: string) {
  return getSystemStatusTimestamp(systemStatus) === target;
}

export function getSystemStatusTimestampLength(systemStatus: SystemStatus) {
  const value = getSystemStatusTimestamp(systemStatus);

  return getLength(value);
}

export function isSystemStatusTimestampEmpty(systemStatus: SystemStatus) {
  const value = getSystemStatusTimestampLength(systemStatus);

  return isZero(value);
}

export function getUpdateScheduleScriptId(updateSchedule: UpdateSchedule) {
  return updateSchedule['scriptId'];
}

export function getUpdateScheduleOwnerId(updateSchedule: UpdateSchedule) {
  return updateSchedule['ownerId'];
}

export function getUpdateScheduleStartedFrom(updateSchedule: UpdateSchedule) {
  return updateSchedule['startedFrom'];
}

export function getUpdateScheduleStatus(updateSchedule: UpdateSchedule) {
  return updateSchedule['status'];
}

export function getUpdateScheduleRecurrence(updateSchedule: UpdateSchedule) {
  return updateSchedule['recurrence'];
}

export function getUpdateScheduleTime(updateSchedule: UpdateSchedule) {
  return updateSchedule['time'];
}

export function getUpdateScheduleRemark(updateSchedule: UpdateSchedule) {
  return updateSchedule['remark'];
}

export function getUpdateScheduleDaysOfWeek(updateSchedule: UpdateSchedule) {
  return updateSchedule['daysOfWeek'];
}

export function getUpdateScheduleDaysOfMonth(updateSchedule: UpdateSchedule) {
  return updateSchedule['daysOfMonth'];
}

export function getUpdateScriptUrl(updateScript: UpdateScript) {
  return updateScript['url'];
}

export function getUpdateScriptCountryName(updateScript: UpdateScript) {
  return updateScript['countryName'];
}

export function getUpdateScriptCategory(updateScript: UpdateScript) {
  return updateScript['category'];
}

export function getUpdateScriptTargetScriptName(updateScript: UpdateScript) {
  return updateScript['targetScriptName'];
}

export function getUpdateScriptMainDomain(updateScript: UpdateScript) {
  return updateScript['mainDomain'];
}

export function getUpdateScriptIsScheduled(updateScript: UpdateScript) {
  return updateScript['isScheduled'];
}

export function getUpdateScriptStatus(updateScript: UpdateScript) {
  return updateScript['status'];
}

export function getUpdateScriptOwnerId(updateScript: UpdateScript) {
  return updateScript['ownerId'];
}

export function getUpdateScriptLastUpdatedBy(updateScript: UpdateScript) {
  return updateScript['lastUpdatedBy'];
}

export function getUpdateUserUsername(updateUser: UpdateUser) {
  return updateUser['username'];
}

export function getUpdateUserEmail(updateUser: UpdateUser) {
  return updateUser['email'];
}

export function getUpdateUserName(updateUser: UpdateUser) {
  return updateUser['name'];
}

export function getUpdateUserIsActive(updateUser: UpdateUser) {
  return updateUser['isActive'];
}

export function getUpdateUserIsAdmin(updateUser: UpdateUser) {
  return updateUser['isAdmin'];
}

export function getUpdateUserProfileData(updateUser: UpdateUser) {
  return updateUser['profileData'];
}

export function getUserListItems(userList: UserList) {
  return userList['items'];
}

export function getUserListTotal(userList: UserList) {
  return userList['total'];
}

export function isEqualToUserListTotal(userList: UserList, target: number) {
  return getUserListTotal(userList) === target;
}

export function getUserListPage(userList: UserList) {
  return userList['page'];
}

export function isEqualToUserListPage(userList: UserList, target: number) {
  return getUserListPage(userList) === target;
}

export function getUserListSize(userList: UserList) {
  return userList['size'];
}

export function isEqualToUserListSize(userList: UserList, target: number) {
  return getUserListSize(userList) === target;
}

export function getUserListPages(userList: UserList) {
  return userList['pages'];
}

export function isEqualToUserListPages(userList: UserList, target: number) {
  return getUserListPages(userList) === target;
}

export function getUserResponseUsername(userResponse: UserResponse) {
  return userResponse['username'];
}

export function isEqualToUserResponseUsername(userResponse: UserResponse, target: string) {
  return getUserResponseUsername(userResponse) === target;
}

export function getUserResponseUsernameLength(userResponse: UserResponse) {
  const value = getUserResponseUsername(userResponse);

  return getLength(value);
}

export function isUserResponseUsernameEmpty(userResponse: UserResponse) {
  const value = getUserResponseUsernameLength(userResponse);

  return isZero(value);
}

export function getUserResponseEmail(userResponse: UserResponse) {
  return userResponse['email'];
}

export function isEqualToUserResponseEmail(userResponse: UserResponse, target: string) {
  return getUserResponseEmail(userResponse) === target;
}

export function getUserResponseEmailLength(userResponse: UserResponse) {
  const value = getUserResponseEmail(userResponse);

  return getLength(value);
}

export function isUserResponseEmailEmpty(userResponse: UserResponse) {
  const value = getUserResponseEmailLength(userResponse);

  return isZero(value);
}

export function getUserResponseName(userResponse: UserResponse) {
  return userResponse['name'];
}

export function isEqualToUserResponseName(userResponse: UserResponse, target: string) {
  return getUserResponseName(userResponse) === target;
}

export function getUserResponseNameLength(userResponse: UserResponse) {
  const value = getUserResponseName(userResponse);

  return getLength(value);
}

export function isUserResponseNameEmpty(userResponse: UserResponse) {
  const value = getUserResponseNameLength(userResponse);

  return isZero(value);
}

export function getUserResponseIsActive(userResponse: UserResponse) {
  return userResponse['isActive'];
}

export function isUserResponseIsActive(userResponse: UserResponse) {
  return getUserResponseIsActive(userResponse) === true;
}

export function isNotUserResponseIsActive(userResponse: UserResponse) {
  return getUserResponseIsActive(userResponse) === false;
}

export function isEqualToUserResponseIsActive(userResponse: UserResponse, target: boolean) {
  return getUserResponseIsActive(userResponse) === target;
}

export function getUserResponseIsAdmin(userResponse: UserResponse) {
  return userResponse['isAdmin'];
}

export function isUserResponseIsAdmin(userResponse: UserResponse) {
  return getUserResponseIsAdmin(userResponse) === true;
}

export function isNotUserResponseIsAdmin(userResponse: UserResponse) {
  return getUserResponseIsAdmin(userResponse) === false;
}

export function isEqualToUserResponseIsAdmin(userResponse: UserResponse, target: boolean) {
  return getUserResponseIsAdmin(userResponse) === target;
}

export function getUserResponseProfileData(userResponse: UserResponse) {
  return userResponse['profileData'];
}

export function getUserResponseId(userResponse: UserResponse) {
  return userResponse['id'];
}

export function isEqualToUserResponseId(userResponse: UserResponse, target: string) {
  return getUserResponseId(userResponse) === target;
}

export function getUserResponseIdLength(userResponse: UserResponse) {
  const value = getUserResponseId(userResponse);

  return getLength(value);
}

export function isUserResponseIdEmpty(userResponse: UserResponse) {
  const value = getUserResponseIdLength(userResponse);

  return isZero(value);
}

export function getUserResponseCreatedAt(userResponse: UserResponse) {
  return userResponse['createdAt'];
}

export function isEqualToUserResponseCreatedAt(userResponse: UserResponse, target: string) {
  return getUserResponseCreatedAt(userResponse) === target;
}

export function getUserResponseCreatedAtLength(userResponse: UserResponse) {
  const value = getUserResponseCreatedAt(userResponse);

  return getLength(value);
}

export function isUserResponseCreatedAtEmpty(userResponse: UserResponse) {
  const value = getUserResponseCreatedAtLength(userResponse);

  return isZero(value);
}

export function getUserResponseUpdatedAt(userResponse: UserResponse) {
  return userResponse['updatedAt'];
}

export function isEqualToUserResponseUpdatedAt(userResponse: UserResponse, target: string) {
  return getUserResponseUpdatedAt(userResponse) === target;
}

export function getUserResponseUpdatedAtLength(userResponse: UserResponse) {
  const value = getUserResponseUpdatedAt(userResponse);

  return getLength(value);
}

export function isUserResponseUpdatedAtEmpty(userResponse: UserResponse) {
  const value = getUserResponseUpdatedAtLength(userResponse);

  return isZero(value);
}

export function getValidationErrorLoc(validationError: ValidationError) {
  return validationError['loc'];
}

export function getValidationErrorMsg(validationError: ValidationError) {
  return validationError['msg'];
}

export function isEqualToValidationErrorMsg(validationError: ValidationError, target: string) {
  return getValidationErrorMsg(validationError) === target;
}

export function getValidationErrorMsgLength(validationError: ValidationError) {
  const value = getValidationErrorMsg(validationError);

  return getLength(value);
}

export function isValidationErrorMsgEmpty(validationError: ValidationError) {
  const value = getValidationErrorMsgLength(validationError);

  return isZero(value);
}

export function getValidationErrorType(validationError: ValidationError) {
  return validationError['type'];
}

export function isEqualToValidationErrorType(validationError: ValidationError, target: string) {
  return getValidationErrorType(validationError) === target;
}

export function getValidationErrorTypeLength(validationError: ValidationError) {
  const value = getValidationErrorType(validationError);

  return getLength(value);
}

export function isValidationErrorTypeEmpty(validationError: ValidationError) {
  const value = getValidationErrorTypeLength(validationError);

  return isZero(value);
}

export function getWeeklyScheduleResponseScriptId(weeklyScheduleResponse: WeeklyScheduleResponse) {
  return weeklyScheduleResponse['scriptId'];
}

export function isEqualToWeeklyScheduleResponseScriptId(
  weeklyScheduleResponse: WeeklyScheduleResponse,
  target: string,
) {
  return getWeeklyScheduleResponseScriptId(weeklyScheduleResponse) === target;
}

export function getWeeklyScheduleResponseScriptIdLength(weeklyScheduleResponse: WeeklyScheduleResponse) {
  const value = getWeeklyScheduleResponseScriptId(weeklyScheduleResponse);

  return getLength(value);
}

export function isWeeklyScheduleResponseScriptIdEmpty(weeklyScheduleResponse: WeeklyScheduleResponse) {
  const value = getWeeklyScheduleResponseScriptIdLength(weeklyScheduleResponse);

  return isZero(value);
}

export function getWeeklyScheduleResponseOwnerId(weeklyScheduleResponse: WeeklyScheduleResponse) {
  return weeklyScheduleResponse['ownerId'];
}

export function isEqualToWeeklyScheduleResponseOwnerId(weeklyScheduleResponse: WeeklyScheduleResponse, target: string) {
  return getWeeklyScheduleResponseOwnerId(weeklyScheduleResponse) === target;
}

export function getWeeklyScheduleResponseOwnerIdLength(weeklyScheduleResponse: WeeklyScheduleResponse) {
  const value = getWeeklyScheduleResponseOwnerId(weeklyScheduleResponse);

  return getLength(value);
}

export function isWeeklyScheduleResponseOwnerIdEmpty(weeklyScheduleResponse: WeeklyScheduleResponse) {
  const value = getWeeklyScheduleResponseOwnerIdLength(weeklyScheduleResponse);

  return isZero(value);
}

export function getWeeklyScheduleResponseStartedFrom(weeklyScheduleResponse: WeeklyScheduleResponse) {
  return weeklyScheduleResponse['startedFrom'];
}

export function isEqualToWeeklyScheduleResponseStartedFrom(
  weeklyScheduleResponse: WeeklyScheduleResponse,
  target: string,
) {
  return getWeeklyScheduleResponseStartedFrom(weeklyScheduleResponse) === target;
}

export function getWeeklyScheduleResponseStartedFromLength(weeklyScheduleResponse: WeeklyScheduleResponse) {
  const value = getWeeklyScheduleResponseStartedFrom(weeklyScheduleResponse);

  return getLength(value);
}

export function isWeeklyScheduleResponseStartedFromEmpty(weeklyScheduleResponse: WeeklyScheduleResponse) {
  const value = getWeeklyScheduleResponseStartedFromLength(weeklyScheduleResponse);

  return isZero(value);
}

export function getWeeklyScheduleResponseRecurrence(weeklyScheduleResponse: WeeklyScheduleResponse) {
  return weeklyScheduleResponse['recurrence'];
}

export function getWeeklyScheduleResponseTime(weeklyScheduleResponse: WeeklyScheduleResponse) {
  return weeklyScheduleResponse['time'];
}

export function getWeeklyScheduleResponseRemark(weeklyScheduleResponse: WeeklyScheduleResponse) {
  return weeklyScheduleResponse['remark'];
}

export function getWeeklyScheduleResponseDaysOfWeek(weeklyScheduleResponse: WeeklyScheduleResponse) {
  return weeklyScheduleResponse['daysOfWeek'];
}

export function getWeeklyScheduleResponseId(weeklyScheduleResponse: WeeklyScheduleResponse) {
  return weeklyScheduleResponse['id'];
}

export function isEqualToWeeklyScheduleResponseId(weeklyScheduleResponse: WeeklyScheduleResponse, target: string) {
  return getWeeklyScheduleResponseId(weeklyScheduleResponse) === target;
}

export function getWeeklyScheduleResponseIdLength(weeklyScheduleResponse: WeeklyScheduleResponse) {
  const value = getWeeklyScheduleResponseId(weeklyScheduleResponse);

  return getLength(value);
}

export function isWeeklyScheduleResponseIdEmpty(weeklyScheduleResponse: WeeklyScheduleResponse) {
  const value = getWeeklyScheduleResponseIdLength(weeklyScheduleResponse);

  return isZero(value);
}

export function getWeeklyScheduleResponseCreatedAt(weeklyScheduleResponse: WeeklyScheduleResponse) {
  return weeklyScheduleResponse['createdAt'];
}

export function isEqualToWeeklyScheduleResponseCreatedAt(
  weeklyScheduleResponse: WeeklyScheduleResponse,
  target: string,
) {
  return getWeeklyScheduleResponseCreatedAt(weeklyScheduleResponse) === target;
}

export function getWeeklyScheduleResponseCreatedAtLength(weeklyScheduleResponse: WeeklyScheduleResponse) {
  const value = getWeeklyScheduleResponseCreatedAt(weeklyScheduleResponse);

  return getLength(value);
}

export function isWeeklyScheduleResponseCreatedAtEmpty(weeklyScheduleResponse: WeeklyScheduleResponse) {
  const value = getWeeklyScheduleResponseCreatedAtLength(weeklyScheduleResponse);

  return isZero(value);
}

export function getWeeklyScheduleResponseUpdatedAt(weeklyScheduleResponse: WeeklyScheduleResponse) {
  return weeklyScheduleResponse['updatedAt'];
}

export function isEqualToWeeklyScheduleResponseUpdatedAt(
  weeklyScheduleResponse: WeeklyScheduleResponse,
  target: string,
) {
  return getWeeklyScheduleResponseUpdatedAt(weeklyScheduleResponse) === target;
}

export function getWeeklyScheduleResponseUpdatedAtLength(weeklyScheduleResponse: WeeklyScheduleResponse) {
  const value = getWeeklyScheduleResponseUpdatedAt(weeklyScheduleResponse);

  return getLength(value);
}

export function isWeeklyScheduleResponseUpdatedAtEmpty(weeklyScheduleResponse: WeeklyScheduleResponse) {
  const value = getWeeklyScheduleResponseUpdatedAtLength(weeklyScheduleResponse);

  return isZero(value);
}

export function getWeeklyScheduleWithOwnerResponseId(weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse) {
  return weeklyScheduleWithOwnerResponse['id'];
}

export function isEqualToWeeklyScheduleWithOwnerResponseId(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
  target: string,
) {
  return getWeeklyScheduleWithOwnerResponseId(weeklyScheduleWithOwnerResponse) === target;
}

export function getWeeklyScheduleWithOwnerResponseIdLength(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  const value = getWeeklyScheduleWithOwnerResponseId(weeklyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isWeeklyScheduleWithOwnerResponseIdEmpty(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  const value = getWeeklyScheduleWithOwnerResponseIdLength(weeklyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getWeeklyScheduleWithOwnerResponseScriptId(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  return weeklyScheduleWithOwnerResponse['script_id'];
}

export function isEqualToWeeklyScheduleWithOwnerResponseScriptId(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
  target: string,
) {
  return getWeeklyScheduleWithOwnerResponseScriptId(weeklyScheduleWithOwnerResponse) === target;
}

export function getWeeklyScheduleWithOwnerResponseScriptIdLength(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  const value = getWeeklyScheduleWithOwnerResponseScriptId(weeklyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isWeeklyScheduleWithOwnerResponseScriptIdEmpty(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  const value = getWeeklyScheduleWithOwnerResponseScriptIdLength(weeklyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getWeeklyScheduleWithOwnerResponseOwnerId(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  return weeklyScheduleWithOwnerResponse['owner_id'];
}

export function isEqualToWeeklyScheduleWithOwnerResponseOwnerId(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
  target: string,
) {
  return getWeeklyScheduleWithOwnerResponseOwnerId(weeklyScheduleWithOwnerResponse) === target;
}

export function getWeeklyScheduleWithOwnerResponseOwnerIdLength(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  const value = getWeeklyScheduleWithOwnerResponseOwnerId(weeklyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isWeeklyScheduleWithOwnerResponseOwnerIdEmpty(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  const value = getWeeklyScheduleWithOwnerResponseOwnerIdLength(weeklyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getWeeklyScheduleWithOwnerResponseStartedFrom(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  return weeklyScheduleWithOwnerResponse['started_from'];
}

export function isEqualToWeeklyScheduleWithOwnerResponseStartedFrom(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
  target: string,
) {
  return getWeeklyScheduleWithOwnerResponseStartedFrom(weeklyScheduleWithOwnerResponse) === target;
}

export function getWeeklyScheduleWithOwnerResponseStartedFromLength(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  const value = getWeeklyScheduleWithOwnerResponseStartedFrom(weeklyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isWeeklyScheduleWithOwnerResponseStartedFromEmpty(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  const value = getWeeklyScheduleWithOwnerResponseStartedFromLength(weeklyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getWeeklyScheduleWithOwnerResponseRecurrence(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  return weeklyScheduleWithOwnerResponse['recurrence'];
}

export function isEqualToWeeklyScheduleWithOwnerResponseRecurrence(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
  target: string,
) {
  return getWeeklyScheduleWithOwnerResponseRecurrence(weeklyScheduleWithOwnerResponse) === target;
}

export function getWeeklyScheduleWithOwnerResponseRecurrenceLength(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  const value = getWeeklyScheduleWithOwnerResponseRecurrence(weeklyScheduleWithOwnerResponse);
  if (value === undefined) {
    return undefined;
  }
  return getLength(value);
}

export function isWeeklyScheduleWithOwnerResponseRecurrenceEmpty(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  const value = getWeeklyScheduleWithOwnerResponseRecurrenceLength(weeklyScheduleWithOwnerResponse);
  if (value === undefined) {
    return undefined;
  }
  return isZero(value);
}

export function getWeeklyScheduleWithOwnerResponseTime(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  return weeklyScheduleWithOwnerResponse['time'];
}

export function getWeeklyScheduleWithOwnerResponseRemark(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  return weeklyScheduleWithOwnerResponse['remark'];
}

export function getWeeklyScheduleWithOwnerResponseCreatedAt(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  return weeklyScheduleWithOwnerResponse['created_at'];
}

export function isEqualToWeeklyScheduleWithOwnerResponseCreatedAt(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
  target: string,
) {
  return getWeeklyScheduleWithOwnerResponseCreatedAt(weeklyScheduleWithOwnerResponse) === target;
}

export function getWeeklyScheduleWithOwnerResponseCreatedAtLength(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  const value = getWeeklyScheduleWithOwnerResponseCreatedAt(weeklyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isWeeklyScheduleWithOwnerResponseCreatedAtEmpty(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  const value = getWeeklyScheduleWithOwnerResponseCreatedAtLength(weeklyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getWeeklyScheduleWithOwnerResponseUpdatedAt(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  return weeklyScheduleWithOwnerResponse['updated_at'];
}

export function isEqualToWeeklyScheduleWithOwnerResponseUpdatedAt(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
  target: string,
) {
  return getWeeklyScheduleWithOwnerResponseUpdatedAt(weeklyScheduleWithOwnerResponse) === target;
}

export function getWeeklyScheduleWithOwnerResponseUpdatedAtLength(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  const value = getWeeklyScheduleWithOwnerResponseUpdatedAt(weeklyScheduleWithOwnerResponse);

  return getLength(value);
}

export function isWeeklyScheduleWithOwnerResponseUpdatedAtEmpty(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  const value = getWeeklyScheduleWithOwnerResponseUpdatedAtLength(weeklyScheduleWithOwnerResponse);

  return isZero(value);
}

export function getWeeklyScheduleWithOwnerResponseDaysOfWeek(
  weeklyScheduleWithOwnerResponse: WeeklyScheduleWithOwnerResponse,
) {
  return weeklyScheduleWithOwnerResponse['days_of_week'];
}

export function getScriptPayloadProjectId(scriptPayload: ScriptPayload) {
  return scriptPayload['project_id'];
}

export function isEqualToScriptPayloadProjectId(scriptPayload: ScriptPayload, target: number) {
  return getScriptPayloadProjectId(scriptPayload) === target;
}

export function getScriptPayloadScriptName(scriptPayload: ScriptPayload) {
  return scriptPayload['scriptName'];
}

export function isEqualToScriptPayloadScriptName(scriptPayload: ScriptPayload, target: string) {
  return getScriptPayloadScriptName(scriptPayload) === target;
}

export function getScriptPayloadScriptNameLength(scriptPayload: ScriptPayload) {
  const value = getScriptPayloadScriptName(scriptPayload);

  return getLength(value);
}

export function isScriptPayloadScriptNameEmpty(scriptPayload: ScriptPayload) {
  const value = getScriptPayloadScriptNameLength(scriptPayload);

  return isZero(value);
}

export function getScriptPayloadScriptDescription(scriptPayload: ScriptPayload) {
  return scriptPayload['scriptDescription'];
}

export function isEqualToScriptPayloadScriptDescription(scriptPayload: ScriptPayload, target: string) {
  return getScriptPayloadScriptDescription(scriptPayload) === target;
}

export function getScriptPayloadScriptDescriptionLength(scriptPayload: ScriptPayload) {
  const value = getScriptPayloadScriptDescription(scriptPayload);

  return getLength(value);
}

export function isScriptPayloadScriptDescriptionEmpty(scriptPayload: ScriptPayload) {
  const value = getScriptPayloadScriptDescriptionLength(scriptPayload);

  return isZero(value);
}

export function getScriptPayloadUrl(scriptPayload: ScriptPayload) {
  return scriptPayload['url'];
}

export function isEqualToScriptPayloadUrl(scriptPayload: ScriptPayload, target: string) {
  return getScriptPayloadUrl(scriptPayload) === target;
}

export function getScriptPayloadUrlLength(scriptPayload: ScriptPayload) {
  const value = getScriptPayloadUrl(scriptPayload);

  return getLength(value);
}

export function isScriptPayloadUrlEmpty(scriptPayload: ScriptPayload) {
  const value = getScriptPayloadUrlLength(scriptPayload);

  return isZero(value);
}

export function getScriptPayloadScriptFileContent(scriptPayload: ScriptPayload) {
  return scriptPayload['scriptFileContent'];
}

export function isEqualToScriptPayloadScriptFileContent(scriptPayload: ScriptPayload, target: string) {
  return getScriptPayloadScriptFileContent(scriptPayload) === target;
}

export function getScriptPayloadScriptFileContentLength(scriptPayload: ScriptPayload) {
  const value = getScriptPayloadScriptFileContent(scriptPayload);

  return getLength(value);
}

export function isScriptPayloadScriptFileContentEmpty(scriptPayload: ScriptPayload) {
  const value = getScriptPayloadScriptFileContentLength(scriptPayload);

  return isZero(value);
}

export function getTargetScriptFileName(targetScriptFile: TargetScriptFile) {
  return targetScriptFile['name'];
}

export function isEqualToTargetScriptFileName(targetScriptFile: TargetScriptFile, target: string) {
  return getTargetScriptFileName(targetScriptFile) === target;
}

export function getTargetScriptFileNameLength(targetScriptFile: TargetScriptFile) {
  const value = getTargetScriptFileName(targetScriptFile);

  return getLength(value);
}

export function isTargetScriptFileNameEmpty(targetScriptFile: TargetScriptFile) {
  const value = getTargetScriptFileNameLength(targetScriptFile);

  return isZero(value);
}

export function getScriptMetadataVersion(scriptMetadata: ScriptMetadata) {
  return scriptMetadata['version'];
}

export function isEqualToScriptMetadataVersion(scriptMetadata: ScriptMetadata, target: string) {
  return getScriptMetadataVersion(scriptMetadata) === target;
}

export function getScriptMetadataVersionLength(scriptMetadata: ScriptMetadata) {
  const value = getScriptMetadataVersion(scriptMetadata);

  return getLength(value);
}

export function isScriptMetadataVersionEmpty(scriptMetadata: ScriptMetadata) {
  const value = getScriptMetadataVersionLength(scriptMetadata);

  return isZero(value);
}

export function getScriptMetadataAuthor(scriptMetadata: ScriptMetadata) {
  return scriptMetadata['author'];
}

export function isEqualToScriptMetadataAuthor(scriptMetadata: ScriptMetadata, target: string) {
  return getScriptMetadataAuthor(scriptMetadata) === target;
}

export function getScriptMetadataAuthorLength(scriptMetadata: ScriptMetadata) {
  const value = getScriptMetadataAuthor(scriptMetadata);

  return getLength(value);
}

export function isScriptMetadataAuthorEmpty(scriptMetadata: ScriptMetadata) {
  const value = getScriptMetadataAuthorLength(scriptMetadata);

  return isZero(value);
}

export function getScriptMetadataDescription(scriptMetadata: ScriptMetadata) {
  return scriptMetadata['description'];
}

export function isEqualToScriptMetadataDescription(scriptMetadata: ScriptMetadata, target: string) {
  return getScriptMetadataDescription(scriptMetadata) === target;
}

export function getScriptMetadataDescriptionLength(scriptMetadata: ScriptMetadata) {
  const value = getScriptMetadataDescription(scriptMetadata);

  return getLength(value);
}

export function isScriptMetadataDescriptionEmpty(scriptMetadata: ScriptMetadata) {
  const value = getScriptMetadataDescriptionLength(scriptMetadata);

  return isZero(value);
}

export function getScriptMetadataRequirements(scriptMetadata: ScriptMetadata) {
  return scriptMetadata['requirements'];
}

export function getScriptMetadataEntryPoint(scriptMetadata: ScriptMetadata) {
  return scriptMetadata['entry_point'];
}

export function isEqualToScriptMetadataEntryPoint(scriptMetadata: ScriptMetadata, target: string) {
  return getScriptMetadataEntryPoint(scriptMetadata) === target;
}

export function getScriptMetadataEntryPointLength(scriptMetadata: ScriptMetadata) {
  const value = getScriptMetadataEntryPoint(scriptMetadata);

  return getLength(value);
}

export function isScriptMetadataEntryPointEmpty(scriptMetadata: ScriptMetadata) {
  const value = getScriptMetadataEntryPointLength(scriptMetadata);

  return isZero(value);
}

export function getScriptConfigurationTimeout(scriptConfiguration: ScriptConfiguration) {
  return scriptConfiguration['timeout'];
}

export function isEqualToScriptConfigurationTimeout(scriptConfiguration: ScriptConfiguration, target: number) {
  return getScriptConfigurationTimeout(scriptConfiguration) === target;
}

export function getScriptConfigurationRetryCount(scriptConfiguration: ScriptConfiguration) {
  return scriptConfiguration['retry_count'];
}

export function isEqualToScriptConfigurationRetryCount(scriptConfiguration: ScriptConfiguration, target: number) {
  return getScriptConfigurationRetryCount(scriptConfiguration) === target;
}

export function getScriptConfigurationOutputFormat(scriptConfiguration: ScriptConfiguration) {
  return scriptConfiguration['output_format'];
}

export function isEqualToScriptConfigurationOutputFormat(scriptConfiguration: ScriptConfiguration, target: string) {
  return getScriptConfigurationOutputFormat(scriptConfiguration) === target;
}

export function getScriptConfigurationOutputFormatLength(scriptConfiguration: ScriptConfiguration) {
  const value = getScriptConfigurationOutputFormat(scriptConfiguration);

  return getLength(value);
}

export function isScriptConfigurationOutputFormatEmpty(scriptConfiguration: ScriptConfiguration) {
  const value = getScriptConfigurationOutputFormatLength(scriptConfiguration);

  return isZero(value);
}

export function getSchedulePayloadStartedFrom(schedulePayload: SchedulePayload) {
  return schedulePayload['startedFrom'];
}

export function isEqualToSchedulePayloadStartedFrom(schedulePayload: SchedulePayload, target: string) {
  return getSchedulePayloadStartedFrom(schedulePayload) === target;
}

export function getSchedulePayloadStartedFromLength(schedulePayload: SchedulePayload) {
  const value = getSchedulePayloadStartedFrom(schedulePayload);

  return getLength(value);
}

export function isSchedulePayloadStartedFromEmpty(schedulePayload: SchedulePayload) {
  const value = getSchedulePayloadStartedFromLength(schedulePayload);

  return isZero(value);
}

export function getSchedulePayloadTimezone(schedulePayload: SchedulePayload) {
  return schedulePayload['timezone'];
}

export function isEqualToSchedulePayloadTimezone(schedulePayload: SchedulePayload, target: string) {
  return getSchedulePayloadTimezone(schedulePayload) === target;
}

export function getSchedulePayloadTimezoneLength(schedulePayload: SchedulePayload) {
  const value = getSchedulePayloadTimezone(schedulePayload);

  return getLength(value);
}

export function isSchedulePayloadTimezoneEmpty(schedulePayload: SchedulePayload) {
  const value = getSchedulePayloadTimezoneLength(schedulePayload);

  return isZero(value);
}

export function getSchedulePayloadRecurrence(schedulePayload: SchedulePayload) {
  return schedulePayload['recurrence'];
}

export function isEqualToSchedulePayloadRecurrence(schedulePayload: SchedulePayload, target: string) {
  return getSchedulePayloadRecurrence(schedulePayload) === target;
}

export function getSchedulePayloadRecurrenceLowerCased(schedulePayload: SchedulePayload) {
  return getSchedulePayloadRecurrence(schedulePayload).toLowerCase();
}

export function getSchedulePayloadRecurrenceUpperCased(schedulePayload: SchedulePayload) {
  return getSchedulePayloadRecurrence(schedulePayload).toUpperCase();
}

export function isSchedulePayloadRecurrence0(value: 'daily' | 'weekly' | 'monthly') {
  return value === SCHEDULE_PAYLOAD_RECURRENCE_0;
}

export function isNotSchedulePayloadRecurrence0(value: 'daily' | 'weekly' | 'monthly') {
  return value !== SCHEDULE_PAYLOAD_RECURRENCE_0;
}

export function isSchedulePayloadWithRecurrence0(schedulePayload: SchedulePayload) {
  return getSchedulePayloadRecurrence(schedulePayload) === SCHEDULE_PAYLOAD_RECURRENCE_0;
}

export function isNotSchedulePayloadWithRecurrence0(schedulePayload: SchedulePayload) {
  return getSchedulePayloadRecurrence(schedulePayload) !== SCHEDULE_PAYLOAD_RECURRENCE_0;
}

export function isSchedulePayloadRecurrence1(value: 'daily' | 'weekly' | 'monthly') {
  return value === SCHEDULE_PAYLOAD_RECURRENCE_1;
}

export function isNotSchedulePayloadRecurrence1(value: 'daily' | 'weekly' | 'monthly') {
  return value !== SCHEDULE_PAYLOAD_RECURRENCE_1;
}

export function isSchedulePayloadWithRecurrence1(schedulePayload: SchedulePayload) {
  return getSchedulePayloadRecurrence(schedulePayload) === SCHEDULE_PAYLOAD_RECURRENCE_1;
}

export function isNotSchedulePayloadWithRecurrence1(schedulePayload: SchedulePayload) {
  return getSchedulePayloadRecurrence(schedulePayload) !== SCHEDULE_PAYLOAD_RECURRENCE_1;
}

export function isSchedulePayloadRecurrence2(value: 'daily' | 'weekly' | 'monthly') {
  return value === SCHEDULE_PAYLOAD_RECURRENCE_2;
}

export function isNotSchedulePayloadRecurrence2(value: 'daily' | 'weekly' | 'monthly') {
  return value !== SCHEDULE_PAYLOAD_RECURRENCE_2;
}

export function isSchedulePayloadWithRecurrence2(schedulePayload: SchedulePayload) {
  return getSchedulePayloadRecurrence(schedulePayload) === SCHEDULE_PAYLOAD_RECURRENCE_2;
}

export function isNotSchedulePayloadWithRecurrence2(schedulePayload: SchedulePayload) {
  return getSchedulePayloadRecurrence(schedulePayload) !== SCHEDULE_PAYLOAD_RECURRENCE_2;
}

export function isSchedulePayloadRecurrence(value: string) {
  return SCHEDULE_PAYLOAD_RECURRENCE.includes(value);
}

export function getSchedulePayloadTime(schedulePayload: SchedulePayload) {
  return schedulePayload['time'];
}

export function getSchedulePayloadRemark(schedulePayload: SchedulePayload) {
  return schedulePayload['remark'];
}

export function isEqualToSchedulePayloadRemark(schedulePayload: SchedulePayload, target: string) {
  return getSchedulePayloadRemark(schedulePayload) === target;
}

export function getSchedulePayloadRemarkLength(schedulePayload: SchedulePayload) {
  const value = getSchedulePayloadRemark(schedulePayload);
  if (value === undefined) {
    return undefined;
  }
  return getLength(value);
}

export function isSchedulePayloadRemarkEmpty(schedulePayload: SchedulePayload) {
  const value = getSchedulePayloadRemarkLength(schedulePayload);
  if (value === undefined) {
    return undefined;
  }
  return isZero(value);
}

export function getScriptScheduleResponseId(scriptScheduleResponse: ScriptScheduleResponse) {
  return scriptScheduleResponse['id'];
}

export function isEqualToScriptScheduleResponseId(scriptScheduleResponse: ScriptScheduleResponse, target: string) {
  return getScriptScheduleResponseId(scriptScheduleResponse) === target;
}

export function getScriptScheduleResponseIdLength(scriptScheduleResponse: ScriptScheduleResponse) {
  const value = getScriptScheduleResponseId(scriptScheduleResponse);

  return getLength(value);
}

export function isScriptScheduleResponseIdEmpty(scriptScheduleResponse: ScriptScheduleResponse) {
  const value = getScriptScheduleResponseIdLength(scriptScheduleResponse);

  return isZero(value);
}

export function getScriptScheduleResponseScriptId(scriptScheduleResponse: ScriptScheduleResponse) {
  return scriptScheduleResponse['script_id'];
}

export function isEqualToScriptScheduleResponseScriptId(
  scriptScheduleResponse: ScriptScheduleResponse,
  target: string,
) {
  return getScriptScheduleResponseScriptId(scriptScheduleResponse) === target;
}

export function getScriptScheduleResponseScriptIdLength(scriptScheduleResponse: ScriptScheduleResponse) {
  const value = getScriptScheduleResponseScriptId(scriptScheduleResponse);

  return getLength(value);
}

export function isScriptScheduleResponseScriptIdEmpty(scriptScheduleResponse: ScriptScheduleResponse) {
  const value = getScriptScheduleResponseScriptIdLength(scriptScheduleResponse);

  return isZero(value);
}

export function getScriptScheduleResponseScheduleId(scriptScheduleResponse: ScriptScheduleResponse) {
  return scriptScheduleResponse['schedule_id'];
}

export function isEqualToScriptScheduleResponseScheduleId(
  scriptScheduleResponse: ScriptScheduleResponse,
  target: string,
) {
  return getScriptScheduleResponseScheduleId(scriptScheduleResponse) === target;
}

export function getScriptScheduleResponseScheduleIdLength(scriptScheduleResponse: ScriptScheduleResponse) {
  const value = getScriptScheduleResponseScheduleId(scriptScheduleResponse);

  return getLength(value);
}

export function isScriptScheduleResponseScheduleIdEmpty(scriptScheduleResponse: ScriptScheduleResponse) {
  const value = getScriptScheduleResponseScheduleIdLength(scriptScheduleResponse);

  return isZero(value);
}

export function getScriptScheduleResponseMessage(scriptScheduleResponse: ScriptScheduleResponse) {
  return scriptScheduleResponse['message'];
}

export function isEqualToScriptScheduleResponseMessage(scriptScheduleResponse: ScriptScheduleResponse, target: string) {
  return getScriptScheduleResponseMessage(scriptScheduleResponse) === target;
}

export function getScriptScheduleResponseMessageLength(scriptScheduleResponse: ScriptScheduleResponse) {
  const value = getScriptScheduleResponseMessage(scriptScheduleResponse);

  return getLength(value);
}

export function isScriptScheduleResponseMessageEmpty(scriptScheduleResponse: ScriptScheduleResponse) {
  const value = getScriptScheduleResponseMessageLength(scriptScheduleResponse);

  return isZero(value);
}

export function getMetaDataFieldName(metaDataField: MetaDataField) {
  return metaDataField['name'];
}

export function isEqualToMetaDataFieldName(metaDataField: MetaDataField, target: string) {
  return getMetaDataFieldName(metaDataField) === target;
}

export function getMetaDataFieldNameLength(metaDataField: MetaDataField) {
  const value = getMetaDataFieldName(metaDataField);

  return getLength(value);
}

export function isMetaDataFieldNameEmpty(metaDataField: MetaDataField) {
  const value = getMetaDataFieldNameLength(metaDataField);

  return isZero(value);
}

export function getMetaDataFieldLabel(metaDataField: MetaDataField) {
  return metaDataField['label'];
}

export function isEqualToMetaDataFieldLabel(metaDataField: MetaDataField, target: string) {
  return getMetaDataFieldLabel(metaDataField) === target;
}

export function getMetaDataFieldLabelLength(metaDataField: MetaDataField) {
  const value = getMetaDataFieldLabel(metaDataField);

  return getLength(value);
}

export function isMetaDataFieldLabelEmpty(metaDataField: MetaDataField) {
  const value = getMetaDataFieldLabelLength(metaDataField);

  return isZero(value);
}

export function getMetaDataFieldType(metaDataField: MetaDataField) {
  return metaDataField['type'];
}

export function isEqualToMetaDataFieldType(metaDataField: MetaDataField, target: string) {
  return getMetaDataFieldType(metaDataField) === target;
}

export function getMetaDataFieldTypeLowerCased(metaDataField: MetaDataField) {
  return getMetaDataFieldType(metaDataField).toLowerCase();
}

export function getMetaDataFieldTypeUpperCased(metaDataField: MetaDataField) {
  return getMetaDataFieldType(metaDataField).toUpperCase();
}

export function isMetaDataFieldType0(value: 'numerical' | 'text' | 'boolean' | 'date' | 'datetime' | 'dropdown') {
  return value === META_DATA_FIELD_TYPE_0;
}

export function isNotMetaDataFieldType0(value: 'numerical' | 'text' | 'boolean' | 'date' | 'datetime' | 'dropdown') {
  return value !== META_DATA_FIELD_TYPE_0;
}

export function isMetaDataFieldWithType0(metaDataField: MetaDataField) {
  return getMetaDataFieldType(metaDataField) === META_DATA_FIELD_TYPE_0;
}

export function isNotMetaDataFieldWithType0(metaDataField: MetaDataField) {
  return getMetaDataFieldType(metaDataField) !== META_DATA_FIELD_TYPE_0;
}

export function isMetaDataFieldType1(value: 'numerical' | 'text' | 'boolean' | 'date' | 'datetime' | 'dropdown') {
  return value === META_DATA_FIELD_TYPE_1;
}

export function isNotMetaDataFieldType1(value: 'numerical' | 'text' | 'boolean' | 'date' | 'datetime' | 'dropdown') {
  return value !== META_DATA_FIELD_TYPE_1;
}

export function isMetaDataFieldWithType1(metaDataField: MetaDataField) {
  return getMetaDataFieldType(metaDataField) === META_DATA_FIELD_TYPE_1;
}

export function isNotMetaDataFieldWithType1(metaDataField: MetaDataField) {
  return getMetaDataFieldType(metaDataField) !== META_DATA_FIELD_TYPE_1;
}

export function isMetaDataFieldType2(value: 'numerical' | 'text' | 'boolean' | 'date' | 'datetime' | 'dropdown') {
  return value === META_DATA_FIELD_TYPE_2;
}

export function isNotMetaDataFieldType2(value: 'numerical' | 'text' | 'boolean' | 'date' | 'datetime' | 'dropdown') {
  return value !== META_DATA_FIELD_TYPE_2;
}

export function isMetaDataFieldWithType2(metaDataField: MetaDataField) {
  return getMetaDataFieldType(metaDataField) === META_DATA_FIELD_TYPE_2;
}

export function isNotMetaDataFieldWithType2(metaDataField: MetaDataField) {
  return getMetaDataFieldType(metaDataField) !== META_DATA_FIELD_TYPE_2;
}

export function isMetaDataFieldType3(value: 'numerical' | 'text' | 'boolean' | 'date' | 'datetime' | 'dropdown') {
  return value === META_DATA_FIELD_TYPE_3;
}

export function isNotMetaDataFieldType3(value: 'numerical' | 'text' | 'boolean' | 'date' | 'datetime' | 'dropdown') {
  return value !== META_DATA_FIELD_TYPE_3;
}

export function isMetaDataFieldWithType3(metaDataField: MetaDataField) {
  return getMetaDataFieldType(metaDataField) === META_DATA_FIELD_TYPE_3;
}

export function isNotMetaDataFieldWithType3(metaDataField: MetaDataField) {
  return getMetaDataFieldType(metaDataField) !== META_DATA_FIELD_TYPE_3;
}

export function isMetaDataFieldType4(value: 'numerical' | 'text' | 'boolean' | 'date' | 'datetime' | 'dropdown') {
  return value === META_DATA_FIELD_TYPE_4;
}

export function isNotMetaDataFieldType4(value: 'numerical' | 'text' | 'boolean' | 'date' | 'datetime' | 'dropdown') {
  return value !== META_DATA_FIELD_TYPE_4;
}

export function isMetaDataFieldWithType4(metaDataField: MetaDataField) {
  return getMetaDataFieldType(metaDataField) === META_DATA_FIELD_TYPE_4;
}

export function isNotMetaDataFieldWithType4(metaDataField: MetaDataField) {
  return getMetaDataFieldType(metaDataField) !== META_DATA_FIELD_TYPE_4;
}

export function isMetaDataFieldType5(value: 'numerical' | 'text' | 'boolean' | 'date' | 'datetime' | 'dropdown') {
  return value === META_DATA_FIELD_TYPE_5;
}

export function isNotMetaDataFieldType5(value: 'numerical' | 'text' | 'boolean' | 'date' | 'datetime' | 'dropdown') {
  return value !== META_DATA_FIELD_TYPE_5;
}

export function isMetaDataFieldWithType5(metaDataField: MetaDataField) {
  return getMetaDataFieldType(metaDataField) === META_DATA_FIELD_TYPE_5;
}

export function isNotMetaDataFieldWithType5(metaDataField: MetaDataField) {
  return getMetaDataFieldType(metaDataField) !== META_DATA_FIELD_TYPE_5;
}

export function isMetaDataFieldType(value: string) {
  return META_DATA_FIELD_TYPE.includes(value);
}

export function getMetaDataFieldDescription(metaDataField: MetaDataField) {
  return metaDataField['description'];
}

export function getMetaDataFieldOptions(metaDataField: MetaDataField) {
  return metaDataField['options'];
}

export function getCreateProjectName(createProject: CreateProject) {
  return createProject['name'];
}

export function isEqualToCreateProjectName(createProject: CreateProject, target: string) {
  return getCreateProjectName(createProject) === target;
}

export function getCreateProjectNameLength(createProject: CreateProject) {
  const value = getCreateProjectName(createProject);

  return getLength(value);
}

export function isCreateProjectNameEmpty(createProject: CreateProject) {
  const value = getCreateProjectNameLength(createProject);

  return isZero(value);
}

export function getCreateProjectDescription(createProject: CreateProject) {
  return createProject['description'];
}

export function getCreateProjectProjectCode(createProject: CreateProject) {
  return createProject['project_code'];
}

export function isEqualToCreateProjectProjectCode(createProject: CreateProject, target: string) {
  return getCreateProjectProjectCode(createProject) === target;
}

export function getCreateProjectProjectCodeLength(createProject: CreateProject) {
  const value = getCreateProjectProjectCode(createProject);

  return getLength(value);
}

export function isCreateProjectProjectCodeEmpty(createProject: CreateProject) {
  const value = getCreateProjectProjectCodeLength(createProject);

  return isZero(value);
}

export function getCreateProjectIsActive(createProject: CreateProject) {
  return createProject['is_active'];
}

export function isCreateProjectIsActive(createProject: CreateProject) {
  return getCreateProjectIsActive(createProject) === true;
}

export function isNotCreateProjectIsActive(createProject: CreateProject) {
  return getCreateProjectIsActive(createProject) === false;
}

export function isEqualToCreateProjectIsActive(createProject: CreateProject, target: boolean) {
  return getCreateProjectIsActive(createProject) === target;
}

export function getCreateProjectMetaData(createProject: CreateProject) {
  return createProject['meta_data'];
}

export function getProjectResponseId(projectResponse: ProjectResponse) {
  return projectResponse['id'];
}

export function isEqualToProjectResponseId(projectResponse: ProjectResponse, target: number) {
  return getProjectResponseId(projectResponse) === target;
}

export function getProjectResponseName(projectResponse: ProjectResponse) {
  return projectResponse['name'];
}

export function isEqualToProjectResponseName(projectResponse: ProjectResponse, target: string) {
  return getProjectResponseName(projectResponse) === target;
}

export function getProjectResponseNameLength(projectResponse: ProjectResponse) {
  const value = getProjectResponseName(projectResponse);

  return getLength(value);
}

export function isProjectResponseNameEmpty(projectResponse: ProjectResponse) {
  const value = getProjectResponseNameLength(projectResponse);

  return isZero(value);
}

export function getProjectResponseDescription(projectResponse: ProjectResponse) {
  return projectResponse['description'];
}

export function getProjectResponseProjectCode(projectResponse: ProjectResponse) {
  return projectResponse['project_code'];
}

export function getProjectResponseIsActive(projectResponse: ProjectResponse) {
  return projectResponse['is_active'];
}

export function isProjectResponseIsActive(projectResponse: ProjectResponse) {
  return getProjectResponseIsActive(projectResponse) === true;
}

export function isNotProjectResponseIsActive(projectResponse: ProjectResponse) {
  return getProjectResponseIsActive(projectResponse) === false;
}

export function isEqualToProjectResponseIsActive(projectResponse: ProjectResponse, target: boolean) {
  return getProjectResponseIsActive(projectResponse) === target;
}

export function getProjectResponseCreatedBy(projectResponse: ProjectResponse) {
  return projectResponse['created_by'];
}

export function isEqualToProjectResponseCreatedBy(projectResponse: ProjectResponse, target: number) {
  return getProjectResponseCreatedBy(projectResponse) === target;
}

export function getProjectResponseUpdatedBy(projectResponse: ProjectResponse) {
  return projectResponse['updated_by'];
}

export function isEqualToProjectResponseUpdatedBy(projectResponse: ProjectResponse, target: number) {
  return getProjectResponseUpdatedBy(projectResponse) === target;
}

export function getProjectResponseMetaData(projectResponse: ProjectResponse) {
  return projectResponse['meta_data'];
}

export function getProjectResponseCreatedAt(projectResponse: ProjectResponse) {
  return projectResponse['created_at'];
}

export function isEqualToProjectResponseCreatedAt(projectResponse: ProjectResponse, target: string) {
  return getProjectResponseCreatedAt(projectResponse) === target;
}

export function getProjectResponseCreatedAtLength(projectResponse: ProjectResponse) {
  const value = getProjectResponseCreatedAt(projectResponse);

  return getLength(value);
}

export function isProjectResponseCreatedAtEmpty(projectResponse: ProjectResponse) {
  const value = getProjectResponseCreatedAtLength(projectResponse);

  return isZero(value);
}

export function getProjectResponseUpdatedAt(projectResponse: ProjectResponse) {
  return projectResponse['updated_at'];
}

export function isEqualToProjectResponseUpdatedAt(projectResponse: ProjectResponse, target: string) {
  return getProjectResponseUpdatedAt(projectResponse) === target;
}

export function getProjectResponseUpdatedAtLength(projectResponse: ProjectResponse) {
  const value = getProjectResponseUpdatedAt(projectResponse);

  return getLength(value);
}

export function isProjectResponseUpdatedAtEmpty(projectResponse: ProjectResponse) {
  const value = getProjectResponseUpdatedAtLength(projectResponse);

  return isZero(value);
}

export function getPaginationLinkUrl(paginationLink: PaginationLink) {
  return paginationLink['url'];
}

export function getPaginationLinkLabel(paginationLink: PaginationLink) {
  return paginationLink['label'];
}

export function isEqualToPaginationLinkLabel(paginationLink: PaginationLink, target: string) {
  return getPaginationLinkLabel(paginationLink) === target;
}

export function getPaginationLinkLabelLength(paginationLink: PaginationLink) {
  const value = getPaginationLinkLabel(paginationLink);

  return getLength(value);
}

export function isPaginationLinkLabelEmpty(paginationLink: PaginationLink) {
  const value = getPaginationLinkLabelLength(paginationLink);

  return isZero(value);
}

export function getPaginationLinkPage(paginationLink: PaginationLink) {
  return paginationLink['page'];
}

export function getPaginationLinkActive(paginationLink: PaginationLink) {
  return paginationLink['active'];
}

export function isPaginationLinkActive(paginationLink: PaginationLink) {
  return getPaginationLinkActive(paginationLink) === true;
}

export function isNotPaginationLinkActive(paginationLink: PaginationLink) {
  return getPaginationLinkActive(paginationLink) === false;
}

export function isEqualToPaginationLinkActive(paginationLink: PaginationLink, target: boolean) {
  return getPaginationLinkActive(paginationLink) === target;
}

export function getProjectListCurrentPage(projectList: ProjectList) {
  return projectList['current_page'];
}

export function isEqualToProjectListCurrentPage(projectList: ProjectList, target: number) {
  return getProjectListCurrentPage(projectList) === target;
}

export function getProjectListData(projectList: ProjectList) {
  return projectList['data'];
}

export function getProjectListFirstPageUrl(projectList: ProjectList) {
  return projectList['first_page_url'];
}

export function isEqualToProjectListFirstPageUrl(projectList: ProjectList, target: string) {
  return getProjectListFirstPageUrl(projectList) === target;
}

export function getProjectListFirstPageUrlLength(projectList: ProjectList) {
  const value = getProjectListFirstPageUrl(projectList);

  return getLength(value);
}

export function isProjectListFirstPageUrlEmpty(projectList: ProjectList) {
  const value = getProjectListFirstPageUrlLength(projectList);

  return isZero(value);
}

export function getProjectListFrom(projectList: ProjectList) {
  return projectList['from'];
}

export function getProjectListLastPage(projectList: ProjectList) {
  return projectList['last_page'];
}

export function isEqualToProjectListLastPage(projectList: ProjectList, target: number) {
  return getProjectListLastPage(projectList) === target;
}

export function getProjectListLastPageUrl(projectList: ProjectList) {
  return projectList['last_page_url'];
}

export function isEqualToProjectListLastPageUrl(projectList: ProjectList, target: string) {
  return getProjectListLastPageUrl(projectList) === target;
}

export function getProjectListLastPageUrlLength(projectList: ProjectList) {
  const value = getProjectListLastPageUrl(projectList);

  return getLength(value);
}

export function isProjectListLastPageUrlEmpty(projectList: ProjectList) {
  const value = getProjectListLastPageUrlLength(projectList);

  return isZero(value);
}

export function getProjectListLinks(projectList: ProjectList) {
  return projectList['links'];
}

export function getProjectListNextPageUrl(projectList: ProjectList) {
  return projectList['next_page_url'];
}

export function getProjectListPath(projectList: ProjectList) {
  return projectList['path'];
}

export function isEqualToProjectListPath(projectList: ProjectList, target: string) {
  return getProjectListPath(projectList) === target;
}

export function getProjectListPathLength(projectList: ProjectList) {
  const value = getProjectListPath(projectList);

  return getLength(value);
}

export function isProjectListPathEmpty(projectList: ProjectList) {
  const value = getProjectListPathLength(projectList);

  return isZero(value);
}

export function getProjectListPerPage(projectList: ProjectList) {
  return projectList['per_page'];
}

export function isEqualToProjectListPerPage(projectList: ProjectList, target: number) {
  return getProjectListPerPage(projectList) === target;
}

export function getProjectListPrevPageUrl(projectList: ProjectList) {
  return projectList['prev_page_url'];
}

export function getProjectListTo(projectList: ProjectList) {
  return projectList['to'];
}

export function getProjectListTotal(projectList: ProjectList) {
  return projectList['total'];
}

export function isEqualToProjectListTotal(projectList: ProjectList, target: number) {
  return getProjectListTotal(projectList) === target;
}
