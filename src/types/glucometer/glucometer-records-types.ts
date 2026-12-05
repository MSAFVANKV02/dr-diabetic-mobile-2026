export interface IGlucometerRecord {
  _id: string
  userId: string
  glucoseValue: number
  readingDate: string
  readingTime: string
  period: string
  notes: string
  createdAt: string
  updatedAt: string
  __v: number
  formatted: Formatted
  inputValues: InputValues
}

export interface Formatted {
  date: string
  dateSlash: string
  dateShort: string
  dateLong: string
  time: string
  time24: string
  dateTime: string
}

export interface InputValues {
  date: string
  time: string
}
