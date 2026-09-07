export interface ImportedLog {
  id: string;
  languageCode: string;
  attributedDate: string;
  durationMs: number;
  startTime: string;
  activityName: string;
  nickname: string;
  note: string;
  activityTypes?: string[];
  // We added 'Sentence Mining' to the allowed list below!
  activityMode?: 'Active' | 'Freeflow' | 'Passive' | 'Sentence Mining';
}

export const importedLogs: ImportedLog[] = [
  {
    "id": "10102-2025-06-12-0",
    "languageCode": "pt",
    "attributedDate": "2025-06-12",
    "durationMs": 5400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-06-12 - film",
    "note": ""
  },
  {
    "id": "10102-2025-06-13-1",
    "languageCode": "pt",
    "attributedDate": "2025-06-13",
    "durationMs": 4200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-06-13 - film",
    "note": ""
  },
  {
    "id": "10102-2025-06-14-2",
    "languageCode": "pt",
    "attributedDate": "2025-06-14",
    "durationMs": 5400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-06-14 - film",
    "note": ""
  },
  {
    "id": "10102-2025-06-19-3",
    "languageCode": "pt",
    "attributedDate": "2025-06-19",
    "durationMs": 4800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-06-19 - film",
    "note": ""
  },
  {
    "id": "10102-2025-06-21-4",
    "languageCode": "pt",
    "attributedDate": "2025-06-21",
    "durationMs": 5400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-06-21 - film",
    "note": ""
  },
  {
    "id": "10102-2025-06-24-5",
    "languageCode": "pt",
    "attributedDate": "2025-06-24",
    "durationMs": 5400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-06-24 - film",
    "note": ""
  },
  {
    "id": "60203-2025-06-25-6",
    "languageCode": "pt",
    "attributedDate": "2025-06-25",
    "durationMs": 5100000,
    "startTime": "00:00:00",
    "activityName": "Grammar Study",
    "nickname": "2025-06-25 - study",
    "note": ""
  },
  {
    "id": "10102-2025-06-25-7",
    "languageCode": "pt",
    "attributedDate": "2025-06-25",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-06-25 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-06-26-8",
    "languageCode": "pt",
    "attributedDate": "2025-06-26",
    "durationMs": 3480000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-06-26 - reading",
    "note": ""
  },
  {
    "id": "30104-2025-06-26-9",
    "languageCode": "pt",
    "attributedDate": "2025-06-26",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-06-26 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-06-26-10",
    "languageCode": "pt",
    "attributedDate": "2025-06-26",
    "durationMs": 3480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-06-26 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-06-27-11",
    "languageCode": "pt",
    "attributedDate": "2025-06-27",
    "durationMs": 5400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-06-27 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-06-27-12",
    "languageCode": "pt",
    "attributedDate": "2025-06-27",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-06-27 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-06-28-13",
    "languageCode": "pt",
    "attributedDate": "2025-06-28",
    "durationMs": 3600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-06-28 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-06-29-14",
    "languageCode": "pt",
    "attributedDate": "2025-06-29",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-06-29 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-06-29-15",
    "languageCode": "pt",
    "attributedDate": "2025-06-29",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-06-29 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-06-29-16",
    "languageCode": "pt",
    "attributedDate": "2025-06-29",
    "durationMs": 2160000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-06-29 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-06-30-17",
    "languageCode": "pt",
    "attributedDate": "2025-06-30",
    "durationMs": 2760000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-06-30 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-07-01-18",
    "languageCode": "pt",
    "attributedDate": "2025-07-01",
    "durationMs": 2700000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-01 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-07-02-19",
    "languageCode": "pt",
    "attributedDate": "2025-07-02",
    "durationMs": 2700000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-02 - YT",
    "note": ""
  },
  {
    "id": "10102-2025-07-02-20",
    "languageCode": "pt",
    "attributedDate": "2025-07-02",
    "durationMs": 7200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-02 - Bluey",
    "note": ""
  },
  {
    "id": "60203-2025-07-02-21",
    "languageCode": "pt",
    "attributedDate": "2025-07-02",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Grammar Study",
    "nickname": "2025-07-02 - study",
    "note": ""
  },
  {
    "id": "10102-2025-07-03-22",
    "languageCode": "pt",
    "attributedDate": "2025-07-03",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-03 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-07-03-23",
    "languageCode": "pt",
    "attributedDate": "2025-07-03",
    "durationMs": 3420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-03 - Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-07-03-24",
    "languageCode": "pt",
    "attributedDate": "2025-07-03",
    "durationMs": 1620000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-07-03 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-07-04-25",
    "languageCode": "pt",
    "attributedDate": "2025-07-04",
    "durationMs": 3600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-04 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-07-04-26",
    "languageCode": "pt",
    "attributedDate": "2025-07-04",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-04 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-04-27",
    "languageCode": "pt",
    "attributedDate": "2025-07-04",
    "durationMs": 2820000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-04 - film",
    "note": ""
  },
  {
    "id": "10102-2025-07-05-28",
    "languageCode": "pt",
    "attributedDate": "2025-07-05",
    "durationMs": 3240000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-05 - film",
    "note": ""
  },
  {
    "id": "10102-2025-07-05-29",
    "languageCode": "pt",
    "attributedDate": "2025-07-05",
    "durationMs": 3600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-05 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-07-05-30",
    "languageCode": "pt",
    "attributedDate": "2025-07-05",
    "durationMs": 1620000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-05 - YT",
    "note": ""
  },
  {
    "id": "60203-2025-07-05-31",
    "languageCode": "pt",
    "attributedDate": "2025-07-05",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Grammar Study",
    "nickname": "2025-07-05 - study",
    "note": ""
  },
  {
    "id": "20101-2025-07-05-32",
    "languageCode": "pt",
    "attributedDate": "2025-07-05",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-05 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-05-33",
    "languageCode": "pt",
    "attributedDate": "2025-07-05",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-05 - YT",
    "note": ""
  },
  {
    "id": "10102-2025-07-06-34",
    "languageCode": "pt",
    "attributedDate": "2025-07-06",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-06 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-07-06-35",
    "languageCode": "pt",
    "attributedDate": "2025-07-06",
    "durationMs": 5040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-06 - film",
    "note": ""
  },
  {
    "id": "20101-2025-07-06-36",
    "languageCode": "pt",
    "attributedDate": "2025-07-06",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-06 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-07-37",
    "languageCode": "pt",
    "attributedDate": "2025-07-07",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-07 - YT",
    "note": ""
  },
  {
    "id": "10102-2025-07-07-38",
    "languageCode": "pt",
    "attributedDate": "2025-07-07",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-07 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-07-07-39",
    "languageCode": "pt",
    "attributedDate": "2025-07-07",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-07 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-09-40",
    "languageCode": "pt",
    "attributedDate": "2025-07-09",
    "durationMs": 5640000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-09 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-07-09-41",
    "languageCode": "pt",
    "attributedDate": "2025-07-09",
    "durationMs": 5820000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-09 - film",
    "note": ""
  },
  {
    "id": "10102-2025-07-09-42",
    "languageCode": "pt",
    "attributedDate": "2025-07-09",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-09 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-07-10-43",
    "languageCode": "pt",
    "attributedDate": "2025-07-10",
    "durationMs": 10200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-10 - film",
    "note": ""
  },
  {
    "id": "10102-2025-07-11-44",
    "languageCode": "pt",
    "attributedDate": "2025-07-11",
    "durationMs": 3840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-11 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-07-11-45",
    "languageCode": "pt",
    "attributedDate": "2025-07-11",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-11 - TV",
    "note": ""
  },
  {
    "id": "20101-2025-07-11-46",
    "languageCode": "pt",
    "attributedDate": "2025-07-11",
    "durationMs": 3180000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-11 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-11-47",
    "languageCode": "pt",
    "attributedDate": "2025-07-11",
    "durationMs": 5400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-11 - film",
    "note": ""
  },
  {
    "id": "10102-2025-07-12-48",
    "languageCode": "pt",
    "attributedDate": "2025-07-12",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-12 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-07-12-49",
    "languageCode": "pt",
    "attributedDate": "2025-07-12",
    "durationMs": 4800000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-12 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-12-50",
    "languageCode": "pt",
    "attributedDate": "2025-07-12",
    "durationMs": 6300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-12 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-07-13-51",
    "languageCode": "pt",
    "attributedDate": "2025-07-13",
    "durationMs": 2280000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-13 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-07-13-52",
    "languageCode": "pt",
    "attributedDate": "2025-07-13",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-13 - reading",
    "note": ""
  },
  {
    "id": "20101-2025-07-14-53",
    "languageCode": "pt",
    "attributedDate": "2025-07-14",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-14 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-14-54",
    "languageCode": "pt",
    "attributedDate": "2025-07-14",
    "durationMs": 3600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-14 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-07-15-55",
    "languageCode": "pt",
    "attributedDate": "2025-07-15",
    "durationMs": 3600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-15 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-07-15-56",
    "languageCode": "pt",
    "attributedDate": "2025-07-15",
    "durationMs": 3120000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-15 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-15-57",
    "languageCode": "pt",
    "attributedDate": "2025-07-15",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-15 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-07-16-58",
    "languageCode": "pt",
    "attributedDate": "2025-07-16",
    "durationMs": 3600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-16 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-07-16-59",
    "languageCode": "pt",
    "attributedDate": "2025-07-16",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-16 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-17-60",
    "languageCode": "pt",
    "attributedDate": "2025-07-17",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-17 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-07-18-61",
    "languageCode": "pt",
    "attributedDate": "2025-07-18",
    "durationMs": 660000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-18 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-07-19-62",
    "languageCode": "pt",
    "attributedDate": "2025-07-19",
    "durationMs": 2880000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-19 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-07-19-63",
    "languageCode": "pt",
    "attributedDate": "2025-07-19",
    "durationMs": 6300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-19 - film",
    "note": ""
  },
  {
    "id": "10102-2025-07-19-64",
    "languageCode": "pt",
    "attributedDate": "2025-07-19",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-19 - TV",
    "note": ""
  },
  {
    "id": "20101-2025-07-19-65",
    "languageCode": "pt",
    "attributedDate": "2025-07-19",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-19 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-20-66",
    "languageCode": "pt",
    "attributedDate": "2025-07-20",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-20 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-07-20-67",
    "languageCode": "pt",
    "attributedDate": "2025-07-20",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-20 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-20-68",
    "languageCode": "pt",
    "attributedDate": "2025-07-20",
    "durationMs": 5400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-20 - film",
    "note": ""
  },
  {
    "id": "10102-2025-07-21-69",
    "languageCode": "pt",
    "attributedDate": "2025-07-21",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-21 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-07-21-70",
    "languageCode": "pt",
    "attributedDate": "2025-07-21",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-21 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-21-71",
    "languageCode": "pt",
    "attributedDate": "2025-07-21",
    "durationMs": 4800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-21 - film",
    "note": ""
  },
  {
    "id": "10102-2025-07-23-72",
    "languageCode": "pt",
    "attributedDate": "2025-07-23",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-23 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-07-23-73",
    "languageCode": "pt",
    "attributedDate": "2025-07-23",
    "durationMs": 3300000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-23 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-23-74",
    "languageCode": "pt",
    "attributedDate": "2025-07-23",
    "durationMs": 4500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-23 - film",
    "note": ""
  },
  {
    "id": "10102-2025-07-24-75",
    "languageCode": "pt",
    "attributedDate": "2025-07-24",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-24 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-07-24-76",
    "languageCode": "pt",
    "attributedDate": "2025-07-24",
    "durationMs": 5400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-24 - film",
    "note": ""
  },
  {
    "id": "10102-2025-07-25-77",
    "languageCode": "pt",
    "attributedDate": "2025-07-25",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-25 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-07-25-78",
    "languageCode": "pt",
    "attributedDate": "2025-07-25",
    "durationMs": 5520000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-25 - film",
    "note": ""
  },
  {
    "id": "10102-2025-07-26-79",
    "languageCode": "pt",
    "attributedDate": "2025-07-26",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-26 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-07-26-80",
    "languageCode": "pt",
    "attributedDate": "2025-07-26",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-26 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-26-81",
    "languageCode": "pt",
    "attributedDate": "2025-07-26",
    "durationMs": 4800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-26 - film",
    "note": ""
  },
  {
    "id": "10102-2025-07-27-82",
    "languageCode": "pt",
    "attributedDate": "2025-07-27",
    "durationMs": 12900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-27 - film",
    "note": ""
  },
  {
    "id": "10102-2025-07-27-83",
    "languageCode": "pt",
    "attributedDate": "2025-07-27",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-27 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-07-28-84",
    "languageCode": "pt",
    "attributedDate": "2025-07-28",
    "durationMs": 9900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-28 - film",
    "note": ""
  },
  {
    "id": "10102-2025-07-29-85",
    "languageCode": "pt",
    "attributedDate": "2025-07-29",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-29 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-07-29-86",
    "languageCode": "pt",
    "attributedDate": "2025-07-29",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-29 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-30-87",
    "languageCode": "pt",
    "attributedDate": "2025-07-30",
    "durationMs": 3060000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-30 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-07-30-88",
    "languageCode": "pt",
    "attributedDate": "2025-07-30",
    "durationMs": 3480000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-30 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-31-89",
    "languageCode": "pt",
    "attributedDate": "2025-07-31",
    "durationMs": 5400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-31 - film",
    "note": ""
  },
  {
    "id": "20101-2025-07-31-90",
    "languageCode": "pt",
    "attributedDate": "2025-07-31",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-07-31 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-07-31-91",
    "languageCode": "pt",
    "attributedDate": "2025-07-31",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-07-31 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-08-01-92",
    "languageCode": "pt",
    "attributedDate": "2025-08-01",
    "durationMs": 4980000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-08-01 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-08-01-93",
    "languageCode": "pt",
    "attributedDate": "2025-08-01",
    "durationMs": 5100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-01 - film",
    "note": ""
  },
  {
    "id": "30104-2025-08-01-94",
    "languageCode": "pt",
    "attributedDate": "2025-08-01",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-01 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-08-01-95",
    "languageCode": "pt",
    "attributedDate": "2025-08-01",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-01 - TV",
    "note": ""
  },
  {
    "id": "20101-2025-08-02-96",
    "languageCode": "pt",
    "attributedDate": "2025-08-02",
    "durationMs": 3000000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-08-02 - reading",
    "note": ""
  },
  {
    "id": "30104-2025-08-02-97",
    "languageCode": "pt",
    "attributedDate": "2025-08-02",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-02 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-08-02-98",
    "languageCode": "pt",
    "attributedDate": "2025-08-02",
    "durationMs": 1980000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-02 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-08-02-99",
    "languageCode": "pt",
    "attributedDate": "2025-08-02",
    "durationMs": 5100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-02 - film",
    "note": ""
  },
  {
    "id": "10102-2025-08-03-100",
    "languageCode": "pt",
    "attributedDate": "2025-08-03",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-03 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-08-03-101",
    "languageCode": "pt",
    "attributedDate": "2025-08-03",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-08-03 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-08-03-102",
    "languageCode": "pt",
    "attributedDate": "2025-08-03",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-03 - TV",
    "note": ""
  },
  {
    "id": "30104-2025-08-04-103",
    "languageCode": "pt",
    "attributedDate": "2025-08-04",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-04 - podcast",
    "note": ""
  },
  {
    "id": "20101-2025-08-04-104",
    "languageCode": "pt",
    "attributedDate": "2025-08-04",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-08-04 - reading",
    "note": ""
  },
  {
    "id": "20101-2025-08-05-105",
    "languageCode": "pt",
    "attributedDate": "2025-08-05",
    "durationMs": 2520000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-08-05 - reading",
    "note": ""
  },
  {
    "id": "30104-2025-08-05-106",
    "languageCode": "pt",
    "attributedDate": "2025-08-05",
    "durationMs": 2220000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-05 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-08-05-107",
    "languageCode": "pt",
    "attributedDate": "2025-08-05",
    "durationMs": 5400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-05 - film",
    "note": ""
  },
  {
    "id": "30104-2025-08-06-108",
    "languageCode": "pt",
    "attributedDate": "2025-08-06",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-06 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-08-06-109",
    "languageCode": "pt",
    "attributedDate": "2025-08-06",
    "durationMs": 10200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-06 - film",
    "note": ""
  },
  {
    "id": "30104-2025-08-07-110",
    "languageCode": "pt",
    "attributedDate": "2025-08-07",
    "durationMs": 2760000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-07 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-08-07-111",
    "languageCode": "pt",
    "attributedDate": "2025-08-07",
    "durationMs": 2760000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-07 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-08-07-112",
    "languageCode": "pt",
    "attributedDate": "2025-08-07",
    "durationMs": 2220000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-08-07 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-08-08-113",
    "languageCode": "pt",
    "attributedDate": "2025-08-08",
    "durationMs": 4200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-08 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-08-08-114",
    "languageCode": "pt",
    "attributedDate": "2025-08-08",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-08 - audiobook",
    "note": ""
  },
  {
    "id": "10102-2025-08-09-115",
    "languageCode": "pt",
    "attributedDate": "2025-08-09",
    "durationMs": 1620000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-09 - audiobook",
    "note": ""
  },
  {
    "id": "10102-2025-08-09-116",
    "languageCode": "pt",
    "attributedDate": "2025-08-09",
    "durationMs": 3480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-09 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-08-10-117",
    "languageCode": "pt",
    "attributedDate": "2025-08-10",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-10 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-08-10-118",
    "languageCode": "pt",
    "attributedDate": "2025-08-10",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-08-10 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-08-11-119",
    "languageCode": "pt",
    "attributedDate": "2025-08-11",
    "durationMs": 4500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-11 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-08-11-120",
    "languageCode": "pt",
    "attributedDate": "2025-08-11",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-11 - audiobook",
    "note": ""
  },
  {
    "id": "20101-2025-08-11-121",
    "languageCode": "pt",
    "attributedDate": "2025-08-11",
    "durationMs": 2160000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-08-11 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-08-12-122",
    "languageCode": "pt",
    "attributedDate": "2025-08-12",
    "durationMs": 3900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-12 - Bluey",
    "note": ""
  },
  {
    "id": "20101-2025-08-12-123",
    "languageCode": "pt",
    "attributedDate": "2025-08-12",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-08-12 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-08-13-124",
    "languageCode": "pt",
    "attributedDate": "2025-08-13",
    "durationMs": 5520000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-13 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-08-13-125",
    "languageCode": "pt",
    "attributedDate": "2025-08-13",
    "durationMs": 5400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-13 - film",
    "note": ""
  },
  {
    "id": "20101-2025-08-13-126",
    "languageCode": "pt",
    "attributedDate": "2025-08-13",
    "durationMs": 3000000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "2025-08-13 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-08-13-127",
    "languageCode": "pt",
    "attributedDate": "2025-08-13",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-13 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-08-14-128",
    "languageCode": "pt",
    "attributedDate": "2025-08-14",
    "durationMs": 5400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-14 - Bluey",
    "note": ""
  },
  {
    "id": "20103-2025-08-14-129",
    "languageCode": "pt",
    "attributedDate": "2025-08-14",
    "durationMs": 4140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-08-14 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-08-15-130",
    "languageCode": "pt",
    "attributedDate": "2025-08-15",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-15 - Bluey",
    "note": ""
  },
  {
    "id": "20103-2025-08-15-131",
    "languageCode": "pt",
    "attributedDate": "2025-08-15",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-08-15 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-08-15-132",
    "languageCode": "pt",
    "attributedDate": "2025-08-15",
    "durationMs": 4800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-15 - film",
    "note": ""
  },
  {
    "id": "30104-2025-08-16-133",
    "languageCode": "pt",
    "attributedDate": "2025-08-16",
    "durationMs": 10800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-16 - LR",
    "note": ""
  },
  {
    "id": "20103-2025-08-16-134",
    "languageCode": "pt",
    "attributedDate": "2025-08-16",
    "durationMs": 2700000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-08-16 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-08-16-135",
    "languageCode": "pt",
    "attributedDate": "2025-08-16",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-16 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-08-16-136",
    "languageCode": "pt",
    "attributedDate": "2025-08-16",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-16 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-08-17-137",
    "languageCode": "pt",
    "attributedDate": "2025-08-17",
    "durationMs": 2880000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-17 - Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-08-17-138",
    "languageCode": "pt",
    "attributedDate": "2025-08-17",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-17 - podcast",
    "note": ""
  },
  {
    "id": "20103-2025-08-17-139",
    "languageCode": "pt",
    "attributedDate": "2025-08-17",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-08-17 - reading",
    "note": ""
  },
  {
    "id": "30104-2025-08-17-140",
    "languageCode": "pt",
    "attributedDate": "2025-08-17",
    "durationMs": 2460000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-17 - LR",
    "note": ""
  },
  {
    "id": "10102-2025-08-18-141",
    "languageCode": "pt",
    "attributedDate": "2025-08-18",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-18 - TV",
    "note": ""
  },
  {
    "id": "30104-2025-08-18-142",
    "languageCode": "pt",
    "attributedDate": "2025-08-18",
    "durationMs": 660000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-18 - podcast",
    "note": ""
  },
  {
    "id": "30104-2025-08-18-143",
    "languageCode": "pt",
    "attributedDate": "2025-08-18",
    "durationMs": 1380000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-18 - LR",
    "note": ""
  },
  {
    "id": "10102-2025-08-18-144",
    "languageCode": "pt",
    "attributedDate": "2025-08-18",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-18 - Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-08-19-145",
    "languageCode": "pt",
    "attributedDate": "2025-08-19",
    "durationMs": 660000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-19 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-08-19-146",
    "languageCode": "pt",
    "attributedDate": "2025-08-19",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-19 - Bluey",
    "note": ""
  },
  {
    "id": "20103-2025-08-19-147",
    "languageCode": "pt",
    "attributedDate": "2025-08-19",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-08-19 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-08-20-148",
    "languageCode": "pt",
    "attributedDate": "2025-08-20",
    "durationMs": 4500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-20 - film",
    "note": ""
  },
  {
    "id": "10102-2025-08-20-149",
    "languageCode": "pt",
    "attributedDate": "2025-08-20",
    "durationMs": 3060000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-20 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-08-20-150",
    "languageCode": "pt",
    "attributedDate": "2025-08-20",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-20 - TV",
    "note": ""
  },
  {
    "id": "30104-2025-08-20-151",
    "languageCode": "pt",
    "attributedDate": "2025-08-20",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-20 - podcast",
    "note": ""
  },
  {
    "id": "20103-2025-08-20-152",
    "languageCode": "pt",
    "attributedDate": "2025-08-20",
    "durationMs": 3780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-08-20 - reading",
    "note": ""
  },
  {
    "id": "30104-2025-08-20-153",
    "languageCode": "pt",
    "attributedDate": "2025-08-20",
    "durationMs": 3360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-20 - LR",
    "note": ""
  },
  {
    "id": "10102-2025-08-21-154",
    "languageCode": "pt",
    "attributedDate": "2025-08-21",
    "durationMs": 3600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-21 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-08-21-155",
    "languageCode": "pt",
    "attributedDate": "2025-08-21",
    "durationMs": 1620000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-21 - TV",
    "note": ""
  },
  {
    "id": "30104-2025-08-21-156",
    "languageCode": "pt",
    "attributedDate": "2025-08-21",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-21 - LR",
    "note": ""
  },
  {
    "id": "10102-2025-08-22-157",
    "languageCode": "pt",
    "attributedDate": "2025-08-22",
    "durationMs": 2460000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-22 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-08-23-158",
    "languageCode": "pt",
    "attributedDate": "2025-08-23",
    "durationMs": 6300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-23 - Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-08-23-159",
    "languageCode": "pt",
    "attributedDate": "2025-08-23",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-23 - LR",
    "note": ""
  },
  {
    "id": "20103-2025-08-23-160",
    "languageCode": "pt",
    "attributedDate": "2025-08-23",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-08-23 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-08-24-161",
    "languageCode": "pt",
    "attributedDate": "2025-08-24",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-24 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-08-25-162",
    "languageCode": "pt",
    "attributedDate": "2025-08-25",
    "durationMs": 7500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-25 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-08-25-163",
    "languageCode": "pt",
    "attributedDate": "2025-08-25",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-25 - TV",
    "note": ""
  },
  {
    "id": "20103-2025-08-25-164",
    "languageCode": "pt",
    "attributedDate": "2025-08-25",
    "durationMs": 1380000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-08-25 - reading",
    "note": ""
  },
  {
    "id": "30104-2025-08-25-165",
    "languageCode": "pt",
    "attributedDate": "2025-08-25",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-25 - LR",
    "note": ""
  },
  {
    "id": "10102-2025-08-26-166",
    "languageCode": "pt",
    "attributedDate": "2025-08-26",
    "durationMs": 6420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-26 - Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-08-26-167",
    "languageCode": "pt",
    "attributedDate": "2025-08-26",
    "durationMs": 4380000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-26 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-08-26-168",
    "languageCode": "pt",
    "attributedDate": "2025-08-26",
    "durationMs": 4800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-26 - film",
    "note": ""
  },
  {
    "id": "10102-2025-08-27-169",
    "languageCode": "pt",
    "attributedDate": "2025-08-27",
    "durationMs": 3960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-27 - Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-08-27-170",
    "languageCode": "pt",
    "attributedDate": "2025-08-27",
    "durationMs": 3900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-08-27 - podcast",
    "note": ""
  },
  {
    "id": "20103-2025-08-27-171",
    "languageCode": "pt",
    "attributedDate": "2025-08-27",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-08-27 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-08-27-172",
    "languageCode": "pt",
    "attributedDate": "2025-08-27",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-27 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-08-27-173",
    "languageCode": "pt",
    "attributedDate": "2025-08-27",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-27 - YT",
    "note": ""
  },
  {
    "id": "10102-2025-08-28-174",
    "languageCode": "pt",
    "attributedDate": "2025-08-28",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-28 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-08-28-175",
    "languageCode": "pt",
    "attributedDate": "2025-08-28",
    "durationMs": 11400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-28 - film",
    "note": ""
  },
  {
    "id": "10102-2025-08-28-176",
    "languageCode": "pt",
    "attributedDate": "2025-08-28",
    "durationMs": 3600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-28 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-08-29-177",
    "languageCode": "pt",
    "attributedDate": "2025-08-29",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-29 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-08-29-178",
    "languageCode": "pt",
    "attributedDate": "2025-08-29",
    "durationMs": 5100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-29 - TV",
    "note": ""
  },
  {
    "id": "20103-2025-08-29-179",
    "languageCode": "pt",
    "attributedDate": "2025-08-29",
    "durationMs": 2940000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-08-29 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-08-30-180",
    "languageCode": "pt",
    "attributedDate": "2025-08-30",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-30 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-08-30-181",
    "languageCode": "pt",
    "attributedDate": "2025-08-30",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-30 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-08-30-182",
    "languageCode": "pt",
    "attributedDate": "2025-08-30",
    "durationMs": 5400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-30 - film",
    "note": ""
  },
  {
    "id": "10102-2025-08-31-183",
    "languageCode": "pt",
    "attributedDate": "2025-08-31",
    "durationMs": 3120000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-31 - audiobook",
    "note": ""
  },
  {
    "id": "10102-2025-08-31-184",
    "languageCode": "pt",
    "attributedDate": "2025-08-31",
    "durationMs": 4800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-31 - film",
    "note": ""
  },
  {
    "id": "10102-2025-08-31-185",
    "languageCode": "pt",
    "attributedDate": "2025-08-31",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-31 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-08-31-186",
    "languageCode": "pt",
    "attributedDate": "2025-08-31",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-08-31 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-09-01-187",
    "languageCode": "pt",
    "attributedDate": "2025-09-01",
    "durationMs": 4920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-01 - audiobook",
    "note": ""
  },
  {
    "id": "10102-2025-09-01-188",
    "languageCode": "pt",
    "attributedDate": "2025-09-01",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-01 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-09-02-189",
    "languageCode": "pt",
    "attributedDate": "2025-09-02",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-02 - audiobook",
    "note": ""
  },
  {
    "id": "10102-2025-09-02-190",
    "languageCode": "pt",
    "attributedDate": "2025-09-02",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-02 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-09-02-191",
    "languageCode": "pt",
    "attributedDate": "2025-09-02",
    "durationMs": 4500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-02 - film",
    "note": ""
  },
  {
    "id": "30104-2025-09-03-192",
    "languageCode": "pt",
    "attributedDate": "2025-09-03",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-09-03 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-09-03-193",
    "languageCode": "pt",
    "attributedDate": "2025-09-03",
    "durationMs": 10200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-03 - film",
    "note": ""
  },
  {
    "id": "10102-2025-09-03-194",
    "languageCode": "pt",
    "attributedDate": "2025-09-03",
    "durationMs": 1380000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-03 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-09-04-195",
    "languageCode": "pt",
    "attributedDate": "2025-09-04",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-04 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-09-04-196",
    "languageCode": "pt",
    "attributedDate": "2025-09-04",
    "durationMs": 6000000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-04 - film",
    "note": ""
  },
  {
    "id": "10102-2025-09-05-197",
    "languageCode": "pt",
    "attributedDate": "2025-09-05",
    "durationMs": 10200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-05 - film",
    "note": ""
  },
  {
    "id": "10102-2025-09-05-198",
    "languageCode": "pt",
    "attributedDate": "2025-09-05",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-05 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-09-05-199",
    "languageCode": "pt",
    "attributedDate": "2025-09-05",
    "durationMs": 4800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-05 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-09-06-200",
    "languageCode": "pt",
    "attributedDate": "2025-09-06",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-06 - Bluey",
    "note": ""
  },
  {
    "id": "20103-2025-09-06-201",
    "languageCode": "pt",
    "attributedDate": "2025-09-06",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-06 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-09-06-202",
    "languageCode": "pt",
    "attributedDate": "2025-09-06",
    "durationMs": 15300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-06 - film",
    "note": ""
  },
  {
    "id": "10102-2025-09-06-203",
    "languageCode": "pt",
    "attributedDate": "2025-09-06",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-06 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-09-07-204",
    "languageCode": "pt",
    "attributedDate": "2025-09-07",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-07 - film",
    "note": ""
  },
  {
    "id": "10102-2025-09-07-205",
    "languageCode": "pt",
    "attributedDate": "2025-09-07",
    "durationMs": 7200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-07 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-09-07-206",
    "languageCode": "pt",
    "attributedDate": "2025-09-07",
    "durationMs": 1560000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-07 - Bluey",
    "note": ""
  },
  {
    "id": "20103-2025-09-08-207",
    "languageCode": "pt",
    "attributedDate": "2025-09-08",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-08 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-09-08-208",
    "languageCode": "pt",
    "attributedDate": "2025-09-08",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-08 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-09-08-209",
    "languageCode": "pt",
    "attributedDate": "2025-09-08",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-08 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-09-08-210",
    "languageCode": "pt",
    "attributedDate": "2025-09-08",
    "durationMs": 4800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-08 - film",
    "note": ""
  },
  {
    "id": "10102-2025-09-09-211",
    "languageCode": "pt",
    "attributedDate": "2025-09-09",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-09 - audiobook",
    "note": ""
  },
  {
    "id": "30104-2025-09-09-212",
    "languageCode": "pt",
    "attributedDate": "2025-09-09",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-09-09 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-09-09-213",
    "languageCode": "pt",
    "attributedDate": "2025-09-09",
    "durationMs": 13080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-09 - TV",
    "note": ""
  },
  {
    "id": "20103-2025-09-09-214",
    "languageCode": "pt",
    "attributedDate": "2025-09-09",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-09 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-09-09-215",
    "languageCode": "pt",
    "attributedDate": "2025-09-09",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-09 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-09-10-216",
    "languageCode": "pt",
    "attributedDate": "2025-09-10",
    "durationMs": 5220000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-10 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-09-10-217",
    "languageCode": "pt",
    "attributedDate": "2025-09-10",
    "durationMs": 10800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-10 - film",
    "note": ""
  },
  {
    "id": "10102-2025-09-10-218",
    "languageCode": "pt",
    "attributedDate": "2025-09-10",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-10 - Bluey",
    "note": ""
  },
  {
    "id": "20103-2025-09-10-219",
    "languageCode": "pt",
    "attributedDate": "2025-09-10",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-10 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-09-10-220",
    "languageCode": "pt",
    "attributedDate": "2025-09-10",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-10 - YT",
    "note": ""
  },
  {
    "id": "10102-2025-09-11-221",
    "languageCode": "pt",
    "attributedDate": "2025-09-11",
    "durationMs": 7320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-11 - YT",
    "note": ""
  },
  {
    "id": "10102-2025-09-11-222",
    "languageCode": "pt",
    "attributedDate": "2025-09-11",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-11 - Bluey",
    "note": ""
  },
  {
    "id": "20103-2025-09-11-223",
    "languageCode": "pt",
    "attributedDate": "2025-09-11",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-11 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-09-12-224",
    "languageCode": "pt",
    "attributedDate": "2025-09-12",
    "durationMs": 3360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-12 - YT",
    "note": ""
  },
  {
    "id": "10102-2025-09-12-225",
    "languageCode": "pt",
    "attributedDate": "2025-09-12",
    "durationMs": 4800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-12 - film",
    "note": ""
  },
  {
    "id": "10102-2025-09-12-226",
    "languageCode": "pt",
    "attributedDate": "2025-09-12",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-12 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-09-13-227",
    "languageCode": "pt",
    "attributedDate": "2025-09-13",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-13 - YT",
    "note": ""
  },
  {
    "id": "10102-2025-09-13-228",
    "languageCode": "pt",
    "attributedDate": "2025-09-13",
    "durationMs": 3480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-13 - film",
    "note": ""
  },
  {
    "id": "10102-2025-09-13-229",
    "languageCode": "pt",
    "attributedDate": "2025-09-13",
    "durationMs": 3840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-13 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-09-13-230",
    "languageCode": "pt",
    "attributedDate": "2025-09-13",
    "durationMs": 2880000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-13 - film",
    "note": ""
  },
  {
    "id": "10102-2025-09-14-231",
    "languageCode": "pt",
    "attributedDate": "2025-09-14",
    "durationMs": 5640000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-14 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-09-14-232",
    "languageCode": "pt",
    "attributedDate": "2025-09-14",
    "durationMs": 1560000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-14 - YT",
    "note": ""
  },
  {
    "id": "10102-2025-09-14-233",
    "languageCode": "pt",
    "attributedDate": "2025-09-14",
    "durationMs": 2520000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-14 - film",
    "note": ""
  },
  {
    "id": "20103-2025-09-14-234",
    "languageCode": "pt",
    "attributedDate": "2025-09-14",
    "durationMs": 2220000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-14 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-09-14-235",
    "languageCode": "pt",
    "attributedDate": "2025-09-14",
    "durationMs": 3480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-14 - film",
    "note": ""
  },
  {
    "id": "30104-2025-09-14-236",
    "languageCode": "pt",
    "attributedDate": "2025-09-14",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-09-14 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-09-15-237",
    "languageCode": "pt",
    "attributedDate": "2025-09-15",
    "durationMs": 4800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-15 - film",
    "note": ""
  },
  {
    "id": "10102-2025-09-15-238",
    "languageCode": "pt",
    "attributedDate": "2025-09-15",
    "durationMs": 4800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-15 - film",
    "note": ""
  },
  {
    "id": "10102-2025-09-15-239",
    "languageCode": "pt",
    "attributedDate": "2025-09-15",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-15 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-09-15-240",
    "languageCode": "pt",
    "attributedDate": "2025-09-15",
    "durationMs": 1560000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-15 - Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-09-15-241",
    "languageCode": "pt",
    "attributedDate": "2025-09-15",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-09-15 - podcast",
    "note": ""
  },
  {
    "id": "20103-2025-09-15-242",
    "languageCode": "pt",
    "attributedDate": "2025-09-15",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-15 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-09-15-243",
    "languageCode": "pt",
    "attributedDate": "2025-09-15",
    "durationMs": 3480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-15 - film",
    "note": ""
  },
  {
    "id": "10102-2025-09-16-244",
    "languageCode": "pt",
    "attributedDate": "2025-09-16",
    "durationMs": 1380000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-16 - YT",
    "note": ""
  },
  {
    "id": "10102-2025-09-16-245",
    "languageCode": "pt",
    "attributedDate": "2025-09-16",
    "durationMs": 9600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-16 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-09-16-246",
    "languageCode": "pt",
    "attributedDate": "2025-09-16",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-16 - Bluey",
    "note": ""
  },
  {
    "id": "20103-2025-09-16-247",
    "languageCode": "pt",
    "attributedDate": "2025-09-16",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-16 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-09-17-248",
    "languageCode": "pt",
    "attributedDate": "2025-09-17",
    "durationMs": 4500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-17 - film",
    "note": ""
  },
  {
    "id": "20103-2025-09-17-249",
    "languageCode": "pt",
    "attributedDate": "2025-09-17",
    "durationMs": 4560000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-17 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-09-17-250",
    "languageCode": "pt",
    "attributedDate": "2025-09-17",
    "durationMs": 7980000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-17 - TV",
    "note": ""
  },
  {
    "id": "30104-2025-09-17-251",
    "languageCode": "pt",
    "attributedDate": "2025-09-17",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-09-17 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-09-17-252",
    "languageCode": "pt",
    "attributedDate": "2025-09-17",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-17 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-09-18-253",
    "languageCode": "pt",
    "attributedDate": "2025-09-18",
    "durationMs": 7200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-18 - TV",
    "note": ""
  },
  {
    "id": "30104-2025-09-18-254",
    "languageCode": "pt",
    "attributedDate": "2025-09-18",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-09-18 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-09-18-255",
    "languageCode": "pt",
    "attributedDate": "2025-09-18",
    "durationMs": 8340000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-18 - film",
    "note": ""
  },
  {
    "id": "20103-2025-09-18-256",
    "languageCode": "pt",
    "attributedDate": "2025-09-18",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-18 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-09-19-257",
    "languageCode": "pt",
    "attributedDate": "2025-09-19",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-19 - Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-09-19-258",
    "languageCode": "pt",
    "attributedDate": "2025-09-19",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-09-19 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-09-19-259",
    "languageCode": "pt",
    "attributedDate": "2025-09-19",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-19 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-09-20-260",
    "languageCode": "pt",
    "attributedDate": "2025-09-20",
    "durationMs": 15000000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-20 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-09-20-261",
    "languageCode": "pt",
    "attributedDate": "2025-09-20",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-20 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-09-21-262",
    "languageCode": "pt",
    "attributedDate": "2025-09-21",
    "durationMs": 10200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-21 - TV",
    "note": ""
  },
  {
    "id": "30104-2025-09-21-263",
    "languageCode": "pt",
    "attributedDate": "2025-09-21",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-09-21 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-09-21-264",
    "languageCode": "pt",
    "attributedDate": "2025-09-21",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-21 - YT",
    "note": ""
  },
  {
    "id": "20103-2025-09-21-265",
    "languageCode": "pt",
    "attributedDate": "2025-09-21",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-21 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-09-21-266",
    "languageCode": "pt",
    "attributedDate": "2025-09-21",
    "durationMs": 2820000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-21 - film",
    "note": ""
  },
  {
    "id": "10102-2025-09-22-267",
    "languageCode": "pt",
    "attributedDate": "2025-09-22",
    "durationMs": 11520000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-22 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-09-22-268",
    "languageCode": "pt",
    "attributedDate": "2025-09-22",
    "durationMs": 2460000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-22 - YT",
    "note": ""
  },
  {
    "id": "10102-2025-09-22-269",
    "languageCode": "pt",
    "attributedDate": "2025-09-22",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-22 - Bluey",
    "note": ""
  },
  {
    "id": "20103-2025-09-22-270",
    "languageCode": "pt",
    "attributedDate": "2025-09-22",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-22 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-09-22-271",
    "languageCode": "pt",
    "attributedDate": "2025-09-22",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-22 - film",
    "note": ""
  },
  {
    "id": "10102-2025-09-23-272",
    "languageCode": "pt",
    "attributedDate": "2025-09-23",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-23 - YT",
    "note": ""
  },
  {
    "id": "10102-2025-09-23-273",
    "languageCode": "pt",
    "attributedDate": "2025-09-23",
    "durationMs": 6300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-23 - TV",
    "note": ""
  },
  {
    "id": "30104-2025-09-23-274",
    "languageCode": "pt",
    "attributedDate": "2025-09-23",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-09-23 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-09-23-275",
    "languageCode": "pt",
    "attributedDate": "2025-09-23",
    "durationMs": 2580000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-23 - film",
    "note": ""
  },
  {
    "id": "20103-2025-09-23-276",
    "languageCode": "pt",
    "attributedDate": "2025-09-23",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-23 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-09-24-277",
    "languageCode": "pt",
    "attributedDate": "2025-09-24",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-24 - film",
    "note": ""
  },
  {
    "id": "10102-2025-09-24-278",
    "languageCode": "pt",
    "attributedDate": "2025-09-24",
    "durationMs": 3480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-24 - TV",
    "note": ""
  },
  {
    "id": "10102-2025-09-24-279",
    "languageCode": "pt",
    "attributedDate": "2025-09-24",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-24 - YT",
    "note": ""
  },
  {
    "id": "20103-2025-09-24-280",
    "languageCode": "pt",
    "attributedDate": "2025-09-24",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-24 - reading",
    "note": ""
  },
  {
    "id": "20103-2025-09-24-281",
    "languageCode": "pt",
    "attributedDate": "2025-09-24",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-24 - webtoon",
    "note": ""
  },
  {
    "id": "10102-2025-09-25-282",
    "languageCode": "pt",
    "attributedDate": "2025-09-25",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-25 - TV",
    "note": ""
  },
  {
    "id": "20103-2025-09-25-283",
    "languageCode": "pt",
    "attributedDate": "2025-09-25",
    "durationMs": 2340000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-25 - reading",
    "note": ""
  },
  {
    "id": "10102-2025-09-25-284",
    "languageCode": "pt",
    "attributedDate": "2025-09-25",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-25 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-09-25-285",
    "languageCode": "pt",
    "attributedDate": "2025-09-25",
    "durationMs": 2280000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-25 - film",
    "note": ""
  },
  {
    "id": "30104-2025-09-25-286",
    "languageCode": "pt",
    "attributedDate": "2025-09-25",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-09-25 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-09-26-287",
    "languageCode": "pt",
    "attributedDate": "2025-09-26",
    "durationMs": 1560000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-26 - film",
    "note": ""
  },
  {
    "id": "30104-2025-09-26-288",
    "languageCode": "pt",
    "attributedDate": "2025-09-26",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-09-26 - podcast",
    "note": ""
  },
  {
    "id": "10102-2025-09-26-289",
    "languageCode": "pt",
    "attributedDate": "2025-09-26",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-26 - Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-09-26-290",
    "languageCode": "pt",
    "attributedDate": "2025-09-26",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "2025-09-26 - TV",
    "note": ""
  },
  {
    "id": "20103-2025-09-26-291",
    "languageCode": "pt",
    "attributedDate": "2025-09-26",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "2025-09-26 - webtoon",
    "note": ""
  },
  {
    "id": "30104-2025-09-04-292",
    "languageCode": "pt",
    "attributedDate": "2025-09-04",
    "durationMs": 20280000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-06-04Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-09-27-293",
    "languageCode": "pt",
    "attributedDate": "2025-09-27",
    "durationMs": 1156000,
    "startTime": "12:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "2025-09-27 - Bluey",
    "note": ""
  },
  {
    "id": "20103-2025-09-27-294",
    "languageCode": "pt",
    "attributedDate": "2025-09-27",
    "durationMs": 405000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Webtoon",
    "note": ""
  },
  {
    "id": "30105-2025-09-27-295",
    "languageCode": "pt",
    "attributedDate": "2025-09-27",
    "durationMs": 556000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-09-27-296",
    "languageCode": "pt",
    "attributedDate": "2025-09-27",
    "durationMs": 788000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30105-2025-09-27-297",
    "languageCode": "pt",
    "attributedDate": "2025-09-27",
    "durationMs": 669000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "20103-2025-09-27-298",
    "languageCode": "pt",
    "attributedDate": "2025-09-27",
    "durationMs": 4750000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Webtoon",
    "note": ""
  },
  {
    "id": "30105-2025-09-27-299",
    "languageCode": "pt",
    "attributedDate": "2025-09-27",
    "durationMs": 446000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-09-27-300",
    "languageCode": "pt",
    "attributedDate": "2025-09-27",
    "durationMs": 768000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "20103-2025-09-27-301",
    "languageCode": "pt",
    "attributedDate": "2025-09-27",
    "durationMs": 1682000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Webtoon",
    "note": ""
  },
  {
    "id": "30104-2025-09-27-302",
    "languageCode": "pt",
    "attributedDate": "2025-09-27",
    "durationMs": 660000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "20103-2025-09-27-303",
    "languageCode": "pt",
    "attributedDate": "2025-09-27",
    "durationMs": 1321000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Webtoon",
    "note": ""
  },
  {
    "id": "30104-2025-09-28-304",
    "languageCode": "pt",
    "attributedDate": "2025-09-28",
    "durationMs": 1560000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-09-28-305",
    "languageCode": "pt",
    "attributedDate": "2025-09-28",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30104-2025-09-29-306",
    "languageCode": "pt",
    "attributedDate": "2025-09-29",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-09-29-307",
    "languageCode": "pt",
    "attributedDate": "2025-09-29",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "20103-2025-09-29-308",
    "languageCode": "pt",
    "attributedDate": "2025-09-29",
    "durationMs": 321000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Webtoon",
    "note": ""
  },
  {
    "id": "30105-2025-09-29-309",
    "languageCode": "pt",
    "attributedDate": "2025-09-29",
    "durationMs": 3000000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-09-30-310",
    "languageCode": "pt",
    "attributedDate": "2025-09-30",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-09-30-311",
    "languageCode": "pt",
    "attributedDate": "2025-09-30",
    "durationMs": 1560000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV",
    "note": ""
  },
  {
    "id": "30104-2025-09-30-312",
    "languageCode": "pt",
    "attributedDate": "2025-09-30",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-09-30-313",
    "languageCode": "pt",
    "attributedDate": "2025-09-30",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2025-09-30-314",
    "languageCode": "pt",
    "attributedDate": "2025-09-30",
    "durationMs": 5700000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Business Proposal)",
    "note": ""
  },
  {
    "id": "10102-2025-10-01-315",
    "languageCode": "pt",
    "attributedDate": "2025-10-01",
    "durationMs": 3120000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Business Proposal)",
    "note": ""
  },
  {
    "id": "10102-2025-10-01-316",
    "languageCode": "pt",
    "attributedDate": "2025-10-01",
    "durationMs": 2520000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Business Proposal)",
    "note": ""
  },
  {
    "id": "30104-2025-10-01-317",
    "languageCode": "pt",
    "attributedDate": "2025-10-01",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-10-01-318",
    "languageCode": "pt",
    "attributedDate": "2025-10-01",
    "durationMs": 5100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Business Proposal)",
    "note": ""
  },
  {
    "id": "30104-2025-10-02-319",
    "languageCode": "pt",
    "attributedDate": "2025-10-02",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Business Proposal)",
    "note": ""
  },
  {
    "id": "30104-2025-10-02-320",
    "languageCode": "pt",
    "attributedDate": "2025-10-02",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Business Proposal)",
    "note": ""
  },
  {
    "id": "30105-2025-10-02-321",
    "languageCode": "pt",
    "attributedDate": "2025-10-02",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-10-03-322",
    "languageCode": "pt",
    "attributedDate": "2025-10-03",
    "durationMs": 4140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Business Proposal)",
    "note": ""
  },
  {
    "id": "30104-2025-10-03-323",
    "languageCode": "pt",
    "attributedDate": "2025-10-03",
    "durationMs": 2640000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Business Proposal)",
    "note": ""
  },
  {
    "id": "30104-2025-10-04-324",
    "languageCode": "pt",
    "attributedDate": "2025-10-04",
    "durationMs": 3900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Business Proposal)",
    "note": ""
  },
  {
    "id": "30105-2025-10-04-325",
    "languageCode": "pt",
    "attributedDate": "2025-10-04",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-10-04-326",
    "languageCode": "pt",
    "attributedDate": "2025-10-04",
    "durationMs": 3000000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Business Proposal)",
    "note": ""
  },
  {
    "id": "30104-2025-10-05-327",
    "languageCode": "pt",
    "attributedDate": "2025-10-05",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Business Proposal)",
    "note": ""
  },
  {
    "id": "30104-2025-10-05-328",
    "languageCode": "pt",
    "attributedDate": "2025-10-05",
    "durationMs": 2940000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Business Proposal)",
    "note": ""
  },
  {
    "id": "30105-2025-10-05-329",
    "languageCode": "pt",
    "attributedDate": "2025-10-05",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-10-06-330",
    "languageCode": "pt",
    "attributedDate": "2025-10-06",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-10-06-331",
    "languageCode": "pt",
    "attributedDate": "2025-10-06",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "LR",
    "note": ""
  },
  {
    "id": "30105-2025-10-06-332",
    "languageCode": "pt",
    "attributedDate": "2025-10-06",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-10-06-333",
    "languageCode": "pt",
    "attributedDate": "2025-10-06",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Voicenote",
    "note": ""
  },
  {
    "id": "30104-2025-10-06-334",
    "languageCode": "pt",
    "attributedDate": "2025-10-06",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Voicenote",
    "note": ""
  },
  {
    "id": "30104-2025-10-07-335",
    "languageCode": "pt",
    "attributedDate": "2025-10-07",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "LR",
    "note": ""
  },
  {
    "id": "30104-2025-10-07-336",
    "languageCode": "pt",
    "attributedDate": "2025-10-07",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Voicenote",
    "note": ""
  },
  {
    "id": "30104-2025-10-07-337",
    "languageCode": "pt",
    "attributedDate": "2025-10-07",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "LR",
    "note": ""
  },
  {
    "id": "30104-2025-10-07-338",
    "languageCode": "pt",
    "attributedDate": "2025-10-07",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-10-07-339",
    "languageCode": "pt",
    "attributedDate": "2025-10-07",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30105-2025-10-08-340",
    "languageCode": "pt",
    "attributedDate": "2025-10-08",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-10-09-341",
    "languageCode": "pt",
    "attributedDate": "2025-10-09",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30105-2025-10-09-342",
    "languageCode": "pt",
    "attributedDate": "2025-10-09",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-10-09-343",
    "languageCode": "pt",
    "attributedDate": "2025-10-09",
    "durationMs": 180000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-10-09-344",
    "languageCode": "pt",
    "attributedDate": "2025-10-09",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-10-10-345",
    "languageCode": "pt",
    "attributedDate": "2025-10-10",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "20104-2025-10-10-346",
    "languageCode": "pt",
    "attributedDate": "2025-10-10",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (While Reading)",
    "nickname": "Reading",
    "note": ""
  },
  {
    "id": "20103-2025-10-10-347",
    "languageCode": "pt",
    "attributedDate": "2025-10-10",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading",
    "note": ""
  },
  {
    "id": "30105-2025-10-10-348",
    "languageCode": "pt",
    "attributedDate": "2025-10-10",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-10-10-349",
    "languageCode": "pt",
    "attributedDate": "2025-10-10",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-10-10-350",
    "languageCode": "pt",
    "attributedDate": "2025-10-10",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-10-10-351",
    "languageCode": "pt",
    "attributedDate": "2025-10-10",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-10-10-352",
    "languageCode": "pt",
    "attributedDate": "2025-10-10",
    "durationMs": 3000000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "30105-2025-10-10-353",
    "languageCode": "pt",
    "attributedDate": "2025-10-10",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-10-11-354",
    "languageCode": "pt",
    "attributedDate": "2025-10-11",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "30105-2025-10-11-355",
    "languageCode": "pt",
    "attributedDate": "2025-10-11",
    "durationMs": 1740000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-10-11-356",
    "languageCode": "pt",
    "attributedDate": "2025-10-11",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Voicenote",
    "note": ""
  },
  {
    "id": "50102-2025-10-11-357",
    "languageCode": "pt",
    "attributedDate": "2025-10-11",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Speaking with partner",
    "nickname": "Video call (Vovó)",
    "note": ""
  },
  {
    "id": "30105-2025-10-11-358",
    "languageCode": "pt",
    "attributedDate": "2025-10-11",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-10-11-359",
    "languageCode": "pt",
    "attributedDate": "2025-10-11",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-10-11-360",
    "languageCode": "pt",
    "attributedDate": "2025-10-11",
    "durationMs": 3180000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Spy x Family)",
    "note": ""
  },
  {
    "id": "20103-2025-10-12-361",
    "languageCode": "pt",
    "attributedDate": "2025-10-12",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Webtoon",
    "note": ""
  },
  {
    "id": "30104-2025-10-12-362",
    "languageCode": "pt",
    "attributedDate": "2025-10-12",
    "durationMs": 2460000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Spy x Family)",
    "note": ""
  },
  {
    "id": "30104-2025-10-12-363",
    "languageCode": "pt",
    "attributedDate": "2025-10-12",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30105-2025-10-12-364",
    "languageCode": "pt",
    "attributedDate": "2025-10-12",
    "durationMs": 1620000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-10-12-365",
    "languageCode": "pt",
    "attributedDate": "2025-10-12",
    "durationMs": 2460000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Spy x Family)",
    "note": ""
  },
  {
    "id": "20103-2025-10-12-366",
    "languageCode": "pt",
    "attributedDate": "2025-10-12",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-10-12-367",
    "languageCode": "pt",
    "attributedDate": "2025-10-12",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2025-10-12-368",
    "languageCode": "pt",
    "attributedDate": "2025-10-12",
    "durationMs": 2880000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-br)",
    "note": ""
  },
  {
    "id": "30105-2025-10-12-369",
    "languageCode": "pt",
    "attributedDate": "2025-10-12",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-10-12-370",
    "languageCode": "pt",
    "attributedDate": "2025-10-12",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Voicenote",
    "note": ""
  },
  {
    "id": "30104-2025-10-12-371",
    "languageCode": "pt",
    "attributedDate": "2025-10-12",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Spy x Family)",
    "note": ""
  },
  {
    "id": "30104-2025-10-12-372",
    "languageCode": "pt",
    "attributedDate": "2025-10-12",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "20103-2025-10-12-373",
    "languageCode": "pt",
    "attributedDate": "2025-10-12",
    "durationMs": 3540000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "30104-2025-10-13-374",
    "languageCode": "pt",
    "attributedDate": "2025-10-13",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Spy x Family)",
    "note": ""
  },
  {
    "id": "30105-2025-10-13-375",
    "languageCode": "pt",
    "attributedDate": "2025-10-13",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-10-13-376",
    "languageCode": "pt",
    "attributedDate": "2025-10-13",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-10-13-377",
    "languageCode": "pt",
    "attributedDate": "2025-10-13",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-10-13-378",
    "languageCode": "pt",
    "attributedDate": "2025-10-13",
    "durationMs": 1380000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Spy x Family)",
    "note": ""
  },
  {
    "id": "30104-2025-10-14-379",
    "languageCode": "pt",
    "attributedDate": "2025-10-14",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Spy x Family)",
    "note": ""
  },
  {
    "id": "30104-2025-10-14-380",
    "languageCode": "pt",
    "attributedDate": "2025-10-14",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-10-14-381",
    "languageCode": "pt",
    "attributedDate": "2025-10-14",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-10-14-382",
    "languageCode": "pt",
    "attributedDate": "2025-10-14",
    "durationMs": 3120000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2025-10-14-383",
    "languageCode": "pt",
    "attributedDate": "2025-10-14",
    "durationMs": 3360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2025-10-14-384",
    "languageCode": "pt",
    "attributedDate": "2025-10-14",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2025-10-15-385",
    "languageCode": "pt",
    "attributedDate": "2025-10-15",
    "durationMs": 2280000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30105-2025-10-15-386",
    "languageCode": "pt",
    "attributedDate": "2025-10-15",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2025-10-15-387",
    "languageCode": "pt",
    "attributedDate": "2025-10-15",
    "durationMs": 2520000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "20103-2025-10-15-388",
    "languageCode": "pt",
    "attributedDate": "2025-10-15",
    "durationMs": 3180000,
    "startTime": "17:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "30105-2025-10-15-389",
    "languageCode": "pt",
    "attributedDate": "2025-10-15",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2025-10-15-390",
    "languageCode": "pt",
    "attributedDate": "2025-10-15",
    "durationMs": 720000,
    "startTime": "20:30:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2025-10-15-391",
    "languageCode": "pt",
    "attributedDate": "2025-10-15",
    "durationMs": 2760000,
    "startTime": "23:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2025-10-16-392",
    "languageCode": "pt",
    "attributedDate": "2025-10-16",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-br)",
    "note": ""
  },
  {
    "id": "10102-2025-10-16-393",
    "languageCode": "pt",
    "attributedDate": "2025-10-16",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30105-2025-10-16-394",
    "languageCode": "pt",
    "attributedDate": "2025-10-16",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-10-16-395",
    "languageCode": "pt",
    "attributedDate": "2025-10-16",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2025-10-16-396",
    "languageCode": "pt",
    "attributedDate": "2025-10-16",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10101-2025-10-16-397",
    "languageCode": "pt",
    "attributedDate": "2025-10-16",
    "durationMs": 3480000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30105-2025-10-16-398",
    "languageCode": "pt",
    "attributedDate": "2025-10-16",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2025-10-17-399",
    "languageCode": "pt",
    "attributedDate": "2025-10-17",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2025-10-17-400",
    "languageCode": "pt",
    "attributedDate": "2025-10-17",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30105-2025-10-17-401",
    "languageCode": "pt",
    "attributedDate": "2025-10-17",
    "durationMs": 1560000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-10-17-402",
    "languageCode": "pt",
    "attributedDate": "2025-10-17",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10101-2025-10-17-403",
    "languageCode": "pt",
    "attributedDate": "2025-10-17",
    "durationMs": 3720000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10101-2025-10-18-404",
    "languageCode": "pt",
    "attributedDate": "2025-10-18",
    "durationMs": 4920000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "30105-2025-10-18-405",
    "languageCode": "pt",
    "attributedDate": "2025-10-18",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Audiobook (HP)",
    "note": ""
  },
  {
    "id": "30105-2025-10-18-406",
    "languageCode": "pt",
    "attributedDate": "2025-10-18",
    "durationMs": 3000000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30105-2025-10-18-407",
    "languageCode": "pt",
    "attributedDate": "2025-10-18",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-10-18-408",
    "languageCode": "pt",
    "attributedDate": "2025-10-18",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-10-18-409",
    "languageCode": "pt",
    "attributedDate": "2025-10-18",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-10-18-410",
    "languageCode": "pt",
    "attributedDate": "2025-10-18",
    "durationMs": 3360000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10101-2025-10-18-411",
    "languageCode": "pt",
    "attributedDate": "2025-10-18",
    "durationMs": 458000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "60202-2025-10-18-412",
    "languageCode": "pt",
    "attributedDate": "2025-10-18",
    "durationMs": 660000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "30105-2025-10-19-413",
    "languageCode": "pt",
    "attributedDate": "2025-10-19",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10101-2025-10-19-414",
    "languageCode": "pt",
    "attributedDate": "2025-10-19",
    "durationMs": 4800000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "30104-2025-10-20-415",
    "languageCode": "pt",
    "attributedDate": "2025-10-20",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Spy x Family)",
    "note": ""
  },
  {
    "id": "30105-2025-10-20-416",
    "languageCode": "pt",
    "attributedDate": "2025-10-20",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-10-20-417",
    "languageCode": "pt",
    "attributedDate": "2025-10-20",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "20103-2025-10-20-418",
    "languageCode": "pt",
    "attributedDate": "2025-10-20",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "30104-2025-10-20-419",
    "languageCode": "pt",
    "attributedDate": "2025-10-20",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Voicenote",
    "note": ""
  },
  {
    "id": "10103-2025-10-20-420",
    "languageCode": "pt",
    "attributedDate": "2025-10-20",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "20103-2025-10-20-421",
    "languageCode": "pt",
    "attributedDate": "2025-10-20",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10103-2025-10-21-422",
    "languageCode": "pt",
    "attributedDate": "2025-10-21",
    "durationMs": 3600000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "30105-2025-10-21-423",
    "languageCode": "pt",
    "attributedDate": "2025-10-21",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "20103-2025-10-21-424",
    "languageCode": "pt",
    "attributedDate": "2025-10-21",
    "durationMs": 2460000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-10-22-425",
    "languageCode": "pt",
    "attributedDate": "2025-10-22",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30105-2025-10-22-426",
    "languageCode": "pt",
    "attributedDate": "2025-10-22",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10103-2025-10-22-427",
    "languageCode": "pt",
    "attributedDate": "2025-10-22",
    "durationMs": 1740000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (RdP)",
    "note": ""
  },
  {
    "id": "30105-2025-10-22-428",
    "languageCode": "pt",
    "attributedDate": "2025-10-22",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10103-2025-10-22-429",
    "languageCode": "pt",
    "attributedDate": "2025-10-22",
    "durationMs": 3420000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (RdP)",
    "note": ""
  },
  {
    "id": "10102-2025-10-23-430",
    "languageCode": "pt",
    "attributedDate": "2025-10-23",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "20103-2025-10-23-431",
    "languageCode": "pt",
    "attributedDate": "2025-10-23",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "20103-2025-10-24-432",
    "languageCode": "pt",
    "attributedDate": "2025-10-24",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "30105-2025-10-24-433",
    "languageCode": "pt",
    "attributedDate": "2025-10-24",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2025-10-24-434",
    "languageCode": "pt",
    "attributedDate": "2025-10-24",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30105-2025-10-25-435",
    "languageCode": "pt",
    "attributedDate": "2025-10-25",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "20103-2025-10-25-436",
    "languageCode": "pt",
    "attributedDate": "2025-10-25",
    "durationMs": 2520000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-10-25-437",
    "languageCode": "pt",
    "attributedDate": "2025-10-25",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2025-10-25-438",
    "languageCode": "pt",
    "attributedDate": "2025-10-25",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (RdP)",
    "note": ""
  },
  {
    "id": "30104-2025-10-26-439",
    "languageCode": "pt",
    "attributedDate": "2025-10-26",
    "durationMs": 3300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "30105-2025-10-26-440",
    "languageCode": "pt",
    "attributedDate": "2025-10-26",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "60202-2025-10-26-441",
    "languageCode": "pt",
    "attributedDate": "2025-10-26",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "20103-2025-10-26-442",
    "languageCode": "pt",
    "attributedDate": "2025-10-26",
    "durationMs": 3360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "30104-2025-10-26-443",
    "languageCode": "pt",
    "attributedDate": "2025-10-26",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "30104-2025-10-26-444",
    "languageCode": "pt",
    "attributedDate": "2025-10-26",
    "durationMs": 1800000,
    "startTime": "22:15:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "30104-2025-10-27-445",
    "languageCode": "pt",
    "attributedDate": "2025-10-27",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-10-27-446",
    "languageCode": "pt",
    "attributedDate": "2025-10-27",
    "durationMs": 3660000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "30105-2025-10-27-447",
    "languageCode": "pt",
    "attributedDate": "2025-10-27",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2025-10-27-448",
    "languageCode": "pt",
    "attributedDate": "2025-10-27",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "30105-2025-10-27-449",
    "languageCode": "pt",
    "attributedDate": "2025-10-27",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10101-2025-10-27-450",
    "languageCode": "pt",
    "attributedDate": "2025-10-27",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading w/ Audio",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "30105-2025-10-27-451",
    "languageCode": "pt",
    "attributedDate": "2025-10-27",
    "durationMs": 4200000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10101-2025-10-27-452",
    "languageCode": "pt",
    "attributedDate": "2025-10-27",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2025-10-27-453",
    "languageCode": "pt",
    "attributedDate": "2025-10-27",
    "durationMs": 660000,
    "startTime": "11:45:00",
    "activityName": "Freeflow Listening",
    "nickname": "Voicenote",
    "note": ""
  },
  {
    "id": "30104-2025-10-28-454",
    "languageCode": "pt",
    "attributedDate": "2025-10-28",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "30105-2025-10-28-455",
    "languageCode": "pt",
    "attributedDate": "2025-10-28",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10103-2025-10-28-456",
    "languageCode": "pt",
    "attributedDate": "2025-10-28",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "60202-2025-10-28-457",
    "languageCode": "pt",
    "attributedDate": "2025-10-28",
    "durationMs": 120000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "30105-2025-10-28-458",
    "languageCode": "pt",
    "attributedDate": "2025-10-28",
    "durationMs": 2520000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10103-2025-10-28-459",
    "languageCode": "pt",
    "attributedDate": "2025-10-28",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "10102-2025-10-29-460",
    "languageCode": "pt",
    "attributedDate": "2025-10-29",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "30105-2025-10-29-461",
    "languageCode": "pt",
    "attributedDate": "2025-10-29",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-10-29-462",
    "languageCode": "pt",
    "attributedDate": "2025-10-29",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "30104-2025-10-30-463",
    "languageCode": "pt",
    "attributedDate": "2025-10-30",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "20103-2025-10-30-464",
    "languageCode": "pt",
    "attributedDate": "2025-10-30",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-10-31-465",
    "languageCode": "pt",
    "attributedDate": "2025-10-31",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "60202-2025-10-31-466",
    "languageCode": "pt",
    "attributedDate": "2025-10-31",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2025-10-31-467",
    "languageCode": "pt",
    "attributedDate": "2025-10-31",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "30105-2025-10-31-468",
    "languageCode": "pt",
    "attributedDate": "2025-10-31",
    "durationMs": 4080000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2025-11-01-469",
    "languageCode": "pt",
    "attributedDate": "2025-11-01",
    "durationMs": 120000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "20103-2025-11-01-470",
    "languageCode": "pt",
    "attributedDate": "2025-11-01",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "30105-2025-11-01-471",
    "languageCode": "pt",
    "attributedDate": "2025-11-01",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-11-01-472",
    "languageCode": "pt",
    "attributedDate": "2025-11-01",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-11-01-473",
    "languageCode": "pt",
    "attributedDate": "2025-11-01",
    "durationMs": 180000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2025-11-01-474",
    "languageCode": "pt",
    "attributedDate": "2025-11-01",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Voicenote",
    "note": ""
  },
  {
    "id": "30105-2025-11-01-475",
    "languageCode": "pt",
    "attributedDate": "2025-11-01",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Voicenote",
    "note": ""
  },
  {
    "id": "20103-2025-11-01-476",
    "languageCode": "pt",
    "attributedDate": "2025-11-01",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "30105-2025-11-01-477",
    "languageCode": "pt",
    "attributedDate": "2025-11-01",
    "durationMs": 660000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2025-11-01-478",
    "languageCode": "pt",
    "attributedDate": "2025-11-01",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "30105-2025-11-01-479",
    "languageCode": "pt",
    "attributedDate": "2025-11-01",
    "durationMs": 2160000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Voicenote",
    "note": ""
  },
  {
    "id": "10102-2025-11-02-480",
    "languageCode": "pt",
    "attributedDate": "2025-11-02",
    "durationMs": 3960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "30105-2025-11-02-481",
    "languageCode": "pt",
    "attributedDate": "2025-11-02",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2025-11-02-482",
    "languageCode": "pt",
    "attributedDate": "2025-11-02",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "30104-2025-11-03-483",
    "languageCode": "pt",
    "attributedDate": "2025-11-03",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "20103-2025-11-03-484",
    "languageCode": "pt",
    "attributedDate": "2025-11-03",
    "durationMs": 2460000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "30105-2025-11-03-485",
    "languageCode": "pt",
    "attributedDate": "2025-11-03",
    "durationMs": 1620000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "60202-2025-11-03-486",
    "languageCode": "pt",
    "attributedDate": "2025-11-03",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "20103-2025-11-03-487",
    "languageCode": "pt",
    "attributedDate": "2025-11-03",
    "durationMs": 2400000,
    "startTime": "17:38:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "30104-2025-11-03-488",
    "languageCode": "pt",
    "attributedDate": "2025-11-03",
    "durationMs": 1260000,
    "startTime": "20:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "30104-2025-11-04-489",
    "languageCode": "pt",
    "attributedDate": "2025-11-04",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "10102-2025-11-04-490",
    "languageCode": "pt",
    "attributedDate": "2025-11-04",
    "durationMs": 1740000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2025-11-04-491",
    "languageCode": "pt",
    "attributedDate": "2025-11-04",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2025-11-05-492",
    "languageCode": "pt",
    "attributedDate": "2025-11-05",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-11-05-493",
    "languageCode": "pt",
    "attributedDate": "2025-11-05",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2025-11-05-494",
    "languageCode": "pt",
    "attributedDate": "2025-11-05",
    "durationMs": 1860000,
    "startTime": "20:40:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2025-11-06-495",
    "languageCode": "pt",
    "attributedDate": "2025-11-06",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "60202-2025-11-06-496",
    "languageCode": "pt",
    "attributedDate": "2025-11-06",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "30104-2025-11-06-497",
    "languageCode": "pt",
    "attributedDate": "2025-11-06",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2025-11-06-498",
    "languageCode": "pt",
    "attributedDate": "2025-11-06",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2025-11-07-499",
    "languageCode": "pt",
    "attributedDate": "2025-11-07",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "10102-2025-11-07-500",
    "languageCode": "pt",
    "attributedDate": "2025-11-07",
    "durationMs": 180000,
    "startTime": "23:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "10102-2025-11-08-501",
    "languageCode": "pt",
    "attributedDate": "2025-11-08",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-11-08-502",
    "languageCode": "pt",
    "attributedDate": "2025-11-08",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Audiobook (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-11-08-503",
    "languageCode": "pt",
    "attributedDate": "2025-11-08",
    "durationMs": 3600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Audiobook (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-11-09-504",
    "languageCode": "pt",
    "attributedDate": "2025-11-09",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Audiobook (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-11-09-505",
    "languageCode": "pt",
    "attributedDate": "2025-11-09",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Audiobook (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-11-09-506",
    "languageCode": "pt",
    "attributedDate": "2025-11-09",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Audiobook (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-11-10-507",
    "languageCode": "pt",
    "attributedDate": "2025-11-10",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Audiobook (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-11-10-508",
    "languageCode": "pt",
    "attributedDate": "2025-11-10",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30104-2025-11-10-509",
    "languageCode": "pt",
    "attributedDate": "2025-11-10",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (GravF)",
    "note": ""
  },
  {
    "id": "30104-2025-11-11-510",
    "languageCode": "pt",
    "attributedDate": "2025-11-11",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (GravF)",
    "note": ""
  },
  {
    "id": "10102-2025-11-11-511",
    "languageCode": "pt",
    "attributedDate": "2025-11-11",
    "durationMs": 2820000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2025-11-11-512",
    "languageCode": "pt",
    "attributedDate": "2025-11-11",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10103-2025-11-12-513",
    "languageCode": "pt",
    "attributedDate": "2025-11-12",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (SU)",
    "note": ""
  },
  {
    "id": "10102-2025-11-12-514",
    "languageCode": "pt",
    "attributedDate": "2025-11-12",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30105-2025-11-12-515",
    "languageCode": "pt",
    "attributedDate": "2025-11-12",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10103-2025-11-12-516",
    "languageCode": "pt",
    "attributedDate": "2025-11-12",
    "durationMs": 3000000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "10103-2025-11-13-517",
    "languageCode": "pt",
    "attributedDate": "2025-11-13",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "30105-2025-11-13-518",
    "languageCode": "pt",
    "attributedDate": "2025-11-13",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10103-2025-11-13-519",
    "languageCode": "pt",
    "attributedDate": "2025-11-13",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "10103-2025-11-13-520",
    "languageCode": "pt",
    "attributedDate": "2025-11-13",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "10103-2025-11-14-521",
    "languageCode": "pt",
    "attributedDate": "2025-11-14",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "10102-2025-11-14-522",
    "languageCode": "pt",
    "attributedDate": "2025-11-14",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "10102-2025-11-14-523",
    "languageCode": "pt",
    "attributedDate": "2025-11-14",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "20103-2025-11-14-524",
    "languageCode": "pt",
    "attributedDate": "2025-11-14",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10103-2025-11-14-525",
    "languageCode": "pt",
    "attributedDate": "2025-11-14",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "10102-2025-11-11-526",
    "languageCode": "pt",
    "attributedDate": "2025-11-11",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2025-11-15-527",
    "languageCode": "pt",
    "attributedDate": "2025-11-15",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "10103-2025-11-15-528",
    "languageCode": "pt",
    "attributedDate": "2025-11-15",
    "durationMs": 2640000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "60202-2025-11-15-529",
    "languageCode": "pt",
    "attributedDate": "2025-11-15",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2025-11-15-530",
    "languageCode": "pt",
    "attributedDate": "2025-11-15",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-br)",
    "note": ""
  },
  {
    "id": "10103-2025-11-15-531",
    "languageCode": "pt",
    "attributedDate": "2025-11-15",
    "durationMs": 1620000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10103-2025-11-15-532",
    "languageCode": "pt",
    "attributedDate": "2025-11-15",
    "durationMs": 1740000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "10103-2025-11-16-533",
    "languageCode": "pt",
    "attributedDate": "2025-11-16",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "60202-2025-11-17-534",
    "languageCode": "pt",
    "attributedDate": "2025-11-17",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10103-2025-11-17-535",
    "languageCode": "pt",
    "attributedDate": "2025-11-17",
    "durationMs": 3060000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2025-11-17-536",
    "languageCode": "pt",
    "attributedDate": "2025-11-17",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV",
    "note": ""
  },
  {
    "id": "10103-2025-11-18-537",
    "languageCode": "pt",
    "attributedDate": "2025-11-18",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV",
    "note": ""
  },
  {
    "id": "10102-2025-11-18-538",
    "languageCode": "pt",
    "attributedDate": "2025-11-18",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (HK)",
    "note": ""
  },
  {
    "id": "10103-2025-11-18-539",
    "languageCode": "pt",
    "attributedDate": "2025-11-18",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "60202-2025-11-18-540",
    "languageCode": "pt",
    "attributedDate": "2025-11-18",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10103-2025-11-18-541",
    "languageCode": "pt",
    "attributedDate": "2025-11-18",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10103-2025-11-18-542",
    "languageCode": "pt",
    "attributedDate": "2025-11-18",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "10103-2025-11-18-543",
    "languageCode": "pt",
    "attributedDate": "2025-11-18",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "10103-2025-11-18-544",
    "languageCode": "pt",
    "attributedDate": "2025-11-18",
    "durationMs": 2700000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "10103-2025-11-18-545",
    "languageCode": "pt",
    "attributedDate": "2025-11-18",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10103-2025-11-19-546",
    "languageCode": "pt",
    "attributedDate": "2025-11-19",
    "durationMs": 1380000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "60202-2025-11-19-547",
    "languageCode": "pt",
    "attributedDate": "2025-11-19",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10103-2025-11-19-548",
    "languageCode": "pt",
    "attributedDate": "2025-11-19",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "10103-2025-11-19-549",
    "languageCode": "pt",
    "attributedDate": "2025-11-19",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2025-11-20-550",
    "languageCode": "pt",
    "attributedDate": "2025-11-20",
    "durationMs": 4080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2025-11-20-551",
    "languageCode": "pt",
    "attributedDate": "2025-11-20",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2025-11-21-552",
    "languageCode": "pt",
    "attributedDate": "2025-11-21",
    "durationMs": 4740000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2025-11-22-553",
    "languageCode": "pt",
    "attributedDate": "2025-11-22",
    "durationMs": 660000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "60202-2025-11-22-554",
    "languageCode": "pt",
    "attributedDate": "2025-11-22",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "60202-2025-11-23-555",
    "languageCode": "pt",
    "attributedDate": "2025-11-23",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2025-11-23-556",
    "languageCode": "pt",
    "attributedDate": "2025-11-23",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "60202-2025-11-24-557",
    "languageCode": "pt",
    "attributedDate": "2025-11-24",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2025-11-25-558",
    "languageCode": "pt",
    "attributedDate": "2025-11-25",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-11-27-559",
    "languageCode": "pt",
    "attributedDate": "2025-11-27",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2025-11-28-560",
    "languageCode": "pt",
    "attributedDate": "2025-11-28",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-11-28-561",
    "languageCode": "pt",
    "attributedDate": "2025-11-28",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "30104-2025-11-28-562",
    "languageCode": "pt",
    "attributedDate": "2025-11-28",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2025-11-28-563",
    "languageCode": "pt",
    "attributedDate": "2025-11-28",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10103-2025-11-29-564",
    "languageCode": "pt",
    "attributedDate": "2025-11-29",
    "durationMs": 1560000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "60202-2025-11-29-565",
    "languageCode": "pt",
    "attributedDate": "2025-11-29",
    "durationMs": 180000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "20103-2025-11-29-566",
    "languageCode": "pt",
    "attributedDate": "2025-11-29",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "30104-2025-11-30-567",
    "languageCode": "pt",
    "attributedDate": "2025-11-30",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "20104-2025-11-30-568",
    "languageCode": "pt",
    "attributedDate": "2025-11-30",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (While Reading)",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10103-2025-11-30-569",
    "languageCode": "pt",
    "attributedDate": "2025-11-30",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "30105-2025-12-02-570",
    "languageCode": "pt",
    "attributedDate": "2025-12-02",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "60202-2025-12-04-571",
    "languageCode": "pt",
    "attributedDate": "2025-12-04",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10101-2025-12-04-572",
    "languageCode": "pt",
    "attributedDate": "2025-12-04",
    "durationMs": 2160000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading w/ Audio",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2025-12-05-573",
    "languageCode": "pt",
    "attributedDate": "2025-12-05",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "RTP TV",
    "note": ""
  },
  {
    "id": "30104-2025-12-05-574",
    "languageCode": "pt",
    "attributedDate": "2025-12-05",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "RTP TV show",
    "note": ""
  },
  {
    "id": "10102-2025-12-05-575",
    "languageCode": "pt",
    "attributedDate": "2025-12-05",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TM",
    "note": ""
  },
  {
    "id": "10102-2025-12-05-576",
    "languageCode": "pt",
    "attributedDate": "2025-12-05",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TM",
    "note": ""
  },
  {
    "id": "10102-2025-12-06-577",
    "languageCode": "pt",
    "attributedDate": "2025-12-06",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TM",
    "note": ""
  },
  {
    "id": "30104-2025-12-06-578",
    "languageCode": "pt",
    "attributedDate": "2025-12-06",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TM",
    "note": ""
  },
  {
    "id": "30104-2025-12-06-579",
    "languageCode": "pt",
    "attributedDate": "2025-12-06",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "20103-2025-12-08-580",
    "languageCode": "pt",
    "attributedDate": "2025-12-08",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-12-08-581",
    "languageCode": "pt",
    "attributedDate": "2025-12-08",
    "durationMs": 3720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TM",
    "note": ""
  },
  {
    "id": "10102-2025-12-09-582",
    "languageCode": "pt",
    "attributedDate": "2025-12-09",
    "durationMs": 1740000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TM",
    "note": ""
  },
  {
    "id": "10102-2025-12-09-583",
    "languageCode": "pt",
    "attributedDate": "2025-12-09",
    "durationMs": 5400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TM",
    "note": ""
  },
  {
    "id": "60202-2025-12-10-584",
    "languageCode": "pt",
    "attributedDate": "2025-12-10",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2025-12-11-585",
    "languageCode": "pt",
    "attributedDate": "2025-12-11",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2025-12-11-586",
    "languageCode": "pt",
    "attributedDate": "2025-12-11",
    "durationMs": 2700000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2025-12-11-587",
    "languageCode": "pt",
    "attributedDate": "2025-12-11",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10103-2025-12-12-588",
    "languageCode": "pt",
    "attributedDate": "2025-12-12",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (Gloria)",
    "note": ""
  },
  {
    "id": "10103-2025-12-12-589",
    "languageCode": "pt",
    "attributedDate": "2025-12-12",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "10102-2025-12-13-590",
    "languageCode": "pt",
    "attributedDate": "2025-12-13",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "60202-2025-12-13-591",
    "languageCode": "pt",
    "attributedDate": "2025-12-13",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2025-12-13-592",
    "languageCode": "pt",
    "attributedDate": "2025-12-13",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "10102-2025-12-13-593",
    "languageCode": "pt",
    "attributedDate": "2025-12-13",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "10102-2025-12-13-594",
    "languageCode": "pt",
    "attributedDate": "2025-12-13",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "10102-2025-12-13-595",
    "languageCode": "pt",
    "attributedDate": "2025-12-13",
    "durationMs": 2580000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TM",
    "note": ""
  },
  {
    "id": "60202-2025-12-14-596",
    "languageCode": "pt",
    "attributedDate": "2025-12-14",
    "durationMs": 180000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2025-12-14-597",
    "languageCode": "pt",
    "attributedDate": "2025-12-14",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "10102-2025-12-14-598",
    "languageCode": "pt",
    "attributedDate": "2025-12-14",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Hilda)",
    "note": ""
  },
  {
    "id": "10102-2025-12-14-599",
    "languageCode": "pt",
    "attributedDate": "2025-12-14",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (SU)",
    "note": ""
  },
  {
    "id": "10102-2025-12-15-600",
    "languageCode": "pt",
    "attributedDate": "2025-12-15",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (RttE)",
    "note": ""
  },
  {
    "id": "60202-2025-12-15-601",
    "languageCode": "pt",
    "attributedDate": "2025-12-15",
    "durationMs": 120000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2025-12-15-602",
    "languageCode": "pt",
    "attributedDate": "2025-12-15",
    "durationMs": 3120000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2025-12-15-603",
    "languageCode": "pt",
    "attributedDate": "2025-12-15",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2025-12-15-604",
    "languageCode": "pt",
    "attributedDate": "2025-12-15",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2025-12-15-605",
    "languageCode": "pt",
    "attributedDate": "2025-12-15",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (TLPrince)",
    "note": ""
  },
  {
    "id": "10102-2025-12-15-606",
    "languageCode": "pt",
    "attributedDate": "2025-12-15",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "60202-2025-12-16-607",
    "languageCode": "pt",
    "attributedDate": "2025-12-16",
    "durationMs": 120000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2025-12-16-608",
    "languageCode": "pt",
    "attributedDate": "2025-12-16",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2025-12-16-609",
    "languageCode": "pt",
    "attributedDate": "2025-12-16",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Google Translate AI",
    "note": ""
  },
  {
    "id": "10102-2025-12-16-610",
    "languageCode": "pt",
    "attributedDate": "2025-12-16",
    "durationMs": 2820000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "20103-2025-12-16-611",
    "languageCode": "pt",
    "attributedDate": "2025-12-16",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading",
    "note": ""
  },
  {
    "id": "10102-2025-12-16-612",
    "languageCode": "pt",
    "attributedDate": "2025-12-16",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "30104-2025-12-16-613",
    "languageCode": "pt",
    "attributedDate": "2025-12-16",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2025-12-16-614",
    "languageCode": "pt",
    "attributedDate": "2025-12-16",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2025-12-17-615",
    "languageCode": "pt",
    "attributedDate": "2025-12-17",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2025-12-17-616",
    "languageCode": "pt",
    "attributedDate": "2025-12-17",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (WK)",
    "note": ""
  },
  {
    "id": "10102-2025-12-17-617",
    "languageCode": "pt",
    "attributedDate": "2025-12-17",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "60202-2025-12-17-618",
    "languageCode": "pt",
    "attributedDate": "2025-12-17",
    "durationMs": 120000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2025-12-17-619",
    "languageCode": "pt",
    "attributedDate": "2025-12-17",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Google Translate AI",
    "note": ""
  },
  {
    "id": "10102-2025-12-17-620",
    "languageCode": "pt",
    "attributedDate": "2025-12-17",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-12-18-621",
    "languageCode": "pt",
    "attributedDate": "2025-12-18",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (WK)",
    "note": ""
  },
  {
    "id": "10102-2025-12-18-622",
    "languageCode": "pt",
    "attributedDate": "2025-12-18",
    "durationMs": 1560000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-12-18-623",
    "languageCode": "pt",
    "attributedDate": "2025-12-18",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (WK)",
    "note": ""
  },
  {
    "id": "10102-2025-12-18-624",
    "languageCode": "pt",
    "attributedDate": "2025-12-18",
    "durationMs": 3600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Home)",
    "note": ""
  },
  {
    "id": "60202-2025-12-19-625",
    "languageCode": "pt",
    "attributedDate": "2025-12-19",
    "durationMs": 120000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2025-12-19-626",
    "languageCode": "pt",
    "attributedDate": "2025-12-19",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Google Translate AI",
    "note": ""
  },
  {
    "id": "10102-2025-12-19-627",
    "languageCode": "pt",
    "attributedDate": "2025-12-19",
    "durationMs": 3780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (WK)",
    "note": ""
  },
  {
    "id": "10102-2025-12-19-628",
    "languageCode": "pt",
    "attributedDate": "2025-12-19",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (WK)",
    "note": ""
  },
  {
    "id": "30105-2025-12-19-629",
    "languageCode": "pt",
    "attributedDate": "2025-12-19",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2025-12-19-630",
    "languageCode": "pt",
    "attributedDate": "2025-12-19",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (WK)",
    "note": ""
  },
  {
    "id": "10102-2025-12-19-631",
    "languageCode": "pt",
    "attributedDate": "2025-12-19",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "20103-2025-12-20-632",
    "languageCode": "pt",
    "attributedDate": "2025-12-20",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-12-20-633",
    "languageCode": "pt",
    "attributedDate": "2025-12-20",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (WK)",
    "note": ""
  },
  {
    "id": "60202-2025-12-21-634",
    "languageCode": "pt",
    "attributedDate": "2025-12-21",
    "durationMs": 60000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2025-12-21-635",
    "languageCode": "pt",
    "attributedDate": "2025-12-21",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (WK)",
    "note": ""
  },
  {
    "id": "10102-2025-12-21-636",
    "languageCode": "pt",
    "attributedDate": "2025-12-21",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "30105-2025-12-21-637",
    "languageCode": "pt",
    "attributedDate": "2025-12-21",
    "durationMs": 3120000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2025-12-21-638",
    "languageCode": "pt",
    "attributedDate": "2025-12-21",
    "durationMs": 1620000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (WK)",
    "note": ""
  },
  {
    "id": "60202-2025-12-22-639",
    "languageCode": "pt",
    "attributedDate": "2025-12-22",
    "durationMs": 60000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2025-12-22-640",
    "languageCode": "pt",
    "attributedDate": "2025-12-22",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (WK)",
    "note": ""
  },
  {
    "id": "30105-2025-12-22-641",
    "languageCode": "pt",
    "attributedDate": "2025-12-22",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Audiobook (LP)",
    "note": ""
  },
  {
    "id": "10102-2025-12-23-642",
    "languageCode": "pt",
    "attributedDate": "2025-12-23",
    "durationMs": 1380000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (CH)",
    "note": ""
  },
  {
    "id": "30105-2025-12-23-643",
    "languageCode": "pt",
    "attributedDate": "2025-12-23",
    "durationMs": 2520000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-12-23-644",
    "languageCode": "pt",
    "attributedDate": "2025-12-23",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2025-12-23-645",
    "languageCode": "pt",
    "attributedDate": "2025-12-23",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (CH)",
    "note": ""
  },
  {
    "id": "60202-2025-12-24-646",
    "languageCode": "pt",
    "attributedDate": "2025-12-24",
    "durationMs": 60000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2025-12-24-647",
    "languageCode": "pt",
    "attributedDate": "2025-12-24",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "10102-2025-12-24-648",
    "languageCode": "pt",
    "attributedDate": "2025-12-24",
    "durationMs": 2640000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "30105-2025-12-24-649",
    "languageCode": "pt",
    "attributedDate": "2025-12-24",
    "durationMs": 4560000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2025-12-25-650",
    "languageCode": "pt",
    "attributedDate": "2025-12-25",
    "durationMs": 3000000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "10102-2025-12-25-651",
    "languageCode": "pt",
    "attributedDate": "2025-12-25",
    "durationMs": 2520000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "10102-2025-12-26-652",
    "languageCode": "pt",
    "attributedDate": "2025-12-26",
    "durationMs": 3180000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "10102-2025-12-26-653",
    "languageCode": "pt",
    "attributedDate": "2025-12-26",
    "durationMs": 2280000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Katie)",
    "note": ""
  },
  {
    "id": "10102-2025-12-26-654",
    "languageCode": "pt",
    "attributedDate": "2025-12-26",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "10102-2025-12-26-655",
    "languageCode": "pt",
    "attributedDate": "2025-12-26",
    "durationMs": 660000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Katie)",
    "note": ""
  },
  {
    "id": "10102-2025-12-26-656",
    "languageCode": "pt",
    "attributedDate": "2025-12-26",
    "durationMs": 2580000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Katie)",
    "note": ""
  },
  {
    "id": "10102-2025-12-26-657",
    "languageCode": "pt",
    "attributedDate": "2025-12-26",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Katie)",
    "note": ""
  },
  {
    "id": "10102-2025-12-27-658",
    "languageCode": "pt",
    "attributedDate": "2025-12-27",
    "durationMs": 3600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Katie)",
    "note": ""
  },
  {
    "id": "30105-2025-12-27-659",
    "languageCode": "pt",
    "attributedDate": "2025-12-27",
    "durationMs": 2880000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-12-28-660",
    "languageCode": "pt",
    "attributedDate": "2025-12-28",
    "durationMs": 4320000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2025-12-28-661",
    "languageCode": "pt",
    "attributedDate": "2025-12-28",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "10102-2025-12-28-662",
    "languageCode": "pt",
    "attributedDate": "2025-12-28",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "60202-2025-12-29-663",
    "languageCode": "pt",
    "attributedDate": "2025-12-29",
    "durationMs": 60000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "30105-2025-12-29-664",
    "languageCode": "pt",
    "attributedDate": "2025-12-29",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2025-12-29-665",
    "languageCode": "pt",
    "attributedDate": "2025-12-29",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "20103-2025-12-29-666",
    "languageCode": "pt",
    "attributedDate": "2025-12-29",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10102-2025-12-30-667",
    "languageCode": "pt",
    "attributedDate": "2025-12-30",
    "durationMs": 1620000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Katie)",
    "note": ""
  },
  {
    "id": "30105-2025-12-31-668",
    "languageCode": "pt",
    "attributedDate": "2025-12-31",
    "durationMs": 3660000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "60202-2026-01-02-669",
    "languageCode": "pt",
    "attributedDate": "2026-01-02",
    "durationMs": 120000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "20103-2026-01-02-670",
    "languageCode": "pt",
    "attributedDate": "2026-01-02",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "30104-2026-01-02-671",
    "languageCode": "pt",
    "attributedDate": "2026-01-02",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Voicenote",
    "note": ""
  },
  {
    "id": "30105-2026-01-03-672",
    "languageCode": "pt",
    "attributedDate": "2026-01-03",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2026-01-04-673",
    "languageCode": "pt",
    "attributedDate": "2026-01-04",
    "durationMs": 2220000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2026-01-05-674",
    "languageCode": "pt",
    "attributedDate": "2026-01-05",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "10102-2026-01-05-675",
    "languageCode": "pt",
    "attributedDate": "2026-01-05",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2026-01-05-676",
    "languageCode": "pt",
    "attributedDate": "2026-01-05",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2026-01-05-677",
    "languageCode": "pt",
    "attributedDate": "2026-01-05",
    "durationMs": 3240000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2026-01-05-678",
    "languageCode": "pt",
    "attributedDate": "2026-01-05",
    "durationMs": 1620000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "20103-2026-01-05-679",
    "languageCode": "pt",
    "attributedDate": "2026-01-05",
    "durationMs": 1740000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10102-2026-01-06-680",
    "languageCode": "pt",
    "attributedDate": "2026-01-06",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (WK)",
    "note": ""
  },
  {
    "id": "10102-2026-01-06-681",
    "languageCode": "pt",
    "attributedDate": "2026-01-06",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2026-01-06-682",
    "languageCode": "pt",
    "attributedDate": "2026-01-06",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2026-01-06-683",
    "languageCode": "pt",
    "attributedDate": "2026-01-06",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (A&K)",
    "note": ""
  },
  {
    "id": "30105-2026-01-07-684",
    "languageCode": "pt",
    "attributedDate": "2026-01-07",
    "durationMs": 3840000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "20103-2026-01-08-685",
    "languageCode": "pt",
    "attributedDate": "2026-01-08",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "20103-2026-01-08-686",
    "languageCode": "pt",
    "attributedDate": "2026-01-08",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10102-2026-01-08-687",
    "languageCode": "pt",
    "attributedDate": "2026-01-08",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "10102-2026-01-08-688",
    "languageCode": "pt",
    "attributedDate": "2026-01-08",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV",
    "note": ""
  },
  {
    "id": "30104-2026-01-09-689",
    "languageCode": "pt",
    "attributedDate": "2026-01-09",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Business Proposal)",
    "note": ""
  },
  {
    "id": "10102-2026-01-10-690",
    "languageCode": "pt",
    "attributedDate": "2026-01-10",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "10102-2026-01-10-691",
    "languageCode": "pt",
    "attributedDate": "2026-01-10",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "10102-2026-01-11-692",
    "languageCode": "pt",
    "attributedDate": "2026-01-11",
    "durationMs": 2220000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "10103-2026-01-11-693",
    "languageCode": "pt",
    "attributedDate": "2026-01-11",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (Bluey)",
    "note": ""
  },
  {
    "id": "10102-2026-01-11-694",
    "languageCode": "pt",
    "attributedDate": "2026-01-11",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "10103-2026-01-11-695",
    "languageCode": "pt",
    "attributedDate": "2026-01-11",
    "durationMs": 180000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "30105-2026-01-12-696",
    "languageCode": "pt",
    "attributedDate": "2026-01-12",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "60202-2026-01-12-697",
    "languageCode": "pt",
    "attributedDate": "2026-01-12",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2026-01-12-698",
    "languageCode": "pt",
    "attributedDate": "2026-01-12",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "30105-2026-01-12-699",
    "languageCode": "pt",
    "attributedDate": "2026-01-12",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2026-01-12-700",
    "languageCode": "pt",
    "attributedDate": "2026-01-12",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Bluey)",
    "note": ""
  },
  {
    "id": "10103-2026-01-12-701",
    "languageCode": "pt",
    "attributedDate": "2026-01-12",
    "durationMs": 2520000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2026-01-13-702",
    "languageCode": "pt",
    "attributedDate": "2026-01-13",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10103-2026-01-13-703",
    "languageCode": "pt",
    "attributedDate": "2026-01-13",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10103-2026-01-13-704",
    "languageCode": "pt",
    "attributedDate": "2026-01-13",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10103-2026-01-14-705",
    "languageCode": "pt",
    "attributedDate": "2026-01-14",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "60202-2026-01-14-706",
    "languageCode": "pt",
    "attributedDate": "2026-01-14",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10103-2026-01-14-707",
    "languageCode": "pt",
    "attributedDate": "2026-01-14",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "Film",
    "note": ""
  },
  {
    "id": "10102-2026-01-15-708",
    "languageCode": "pt",
    "attributedDate": "2026-01-15",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV(Maya)",
    "note": ""
  },
  {
    "id": "10102-2026-01-15-709",
    "languageCode": "pt",
    "attributedDate": "2026-01-15",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV(Maya)",
    "note": ""
  },
  {
    "id": "10102-2026-01-16-710",
    "languageCode": "pt",
    "attributedDate": "2026-01-16",
    "durationMs": 1560000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV(Maya)",
    "note": ""
  },
  {
    "id": "60202-2026-01-17-711",
    "languageCode": "pt",
    "attributedDate": "2026-01-17",
    "durationMs": 180000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2026-01-17-712",
    "languageCode": "pt",
    "attributedDate": "2026-01-17",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV(Maya)",
    "note": ""
  },
  {
    "id": "10102-2026-01-18-713",
    "languageCode": "pt",
    "attributedDate": "2026-01-18",
    "durationMs": 4860000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV(Maya)",
    "note": ""
  },
  {
    "id": "10102-2026-01-18-714",
    "languageCode": "pt",
    "attributedDate": "2026-01-18",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (OP)",
    "note": ""
  },
  {
    "id": "20103-2026-01-18-715",
    "languageCode": "pt",
    "attributedDate": "2026-01-18",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10102-2026-01-19-716",
    "languageCode": "pt",
    "attributedDate": "2026-01-19",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (OP)",
    "note": ""
  },
  {
    "id": "10102-2026-01-19-717",
    "languageCode": "pt",
    "attributedDate": "2026-01-19",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (OP)",
    "note": ""
  },
  {
    "id": "30105-2026-01-19-718",
    "languageCode": "pt",
    "attributedDate": "2026-01-19",
    "durationMs": 3000000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2026-01-20-719",
    "languageCode": "pt",
    "attributedDate": "2026-01-20",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "10102-2026-01-20-720",
    "languageCode": "pt",
    "attributedDate": "2026-01-20",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "20103-2026-01-20-721",
    "languageCode": "pt",
    "attributedDate": "2026-01-20",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "10102-2026-01-20-722",
    "languageCode": "pt",
    "attributedDate": "2026-01-20",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "10102-2026-01-20-723",
    "languageCode": "pt",
    "attributedDate": "2026-01-20",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "10102-2026-01-21-724",
    "languageCode": "pt",
    "attributedDate": "2026-01-21",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2026-01-21-725",
    "languageCode": "pt",
    "attributedDate": "2026-01-21",
    "durationMs": 1560000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "10102-2026-01-21-726",
    "languageCode": "pt",
    "attributedDate": "2026-01-21",
    "durationMs": 3180000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "20103-2026-01-21-727",
    "languageCode": "pt",
    "attributedDate": "2026-01-21",
    "durationMs": 2580000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "30105-2026-01-21-728",
    "languageCode": "pt",
    "attributedDate": "2026-01-21",
    "durationMs": 3360000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2026-01-22-729",
    "languageCode": "pt",
    "attributedDate": "2026-01-22",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "20103-2026-01-22-730",
    "languageCode": "pt",
    "attributedDate": "2026-01-22",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "30105-2026-01-23-731",
    "languageCode": "pt",
    "attributedDate": "2026-01-23",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2026-01-23-732",
    "languageCode": "pt",
    "attributedDate": "2026-01-23",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kipo)",
    "note": ""
  },
  {
    "id": "10103-2026-01-24-733",
    "languageCode": "pt",
    "attributedDate": "2026-01-24",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (Gloria)",
    "note": ""
  },
  {
    "id": "10103-2026-01-24-734",
    "languageCode": "pt",
    "attributedDate": "2026-01-24",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "TV (TTG)",
    "note": ""
  },
  {
    "id": "60202-2026-01-24-735",
    "languageCode": "pt",
    "attributedDate": "2026-01-24",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2026-01-25-736",
    "languageCode": "pt",
    "attributedDate": "2026-01-25",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Gloria)",
    "note": ""
  },
  {
    "id": "10102-2026-01-26-737",
    "languageCode": "pt",
    "attributedDate": "2026-01-26",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Gloria)",
    "note": ""
  },
  {
    "id": "10102-2026-01-26-738",
    "languageCode": "pt",
    "attributedDate": "2026-01-26",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Gloria)",
    "note": ""
  },
  {
    "id": "60202-2026-01-27-739",
    "languageCode": "pt",
    "attributedDate": "2026-01-27",
    "durationMs": 180000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2026-01-27-740",
    "languageCode": "pt",
    "attributedDate": "2026-01-27",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Gloria)",
    "note": ""
  },
  {
    "id": "30105-2026-01-27-741",
    "languageCode": "pt",
    "attributedDate": "2026-01-27",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30105-2026-01-27-742",
    "languageCode": "pt",
    "attributedDate": "2026-01-27",
    "durationMs": 660000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2026-01-27-743",
    "languageCode": "pt",
    "attributedDate": "2026-01-27",
    "durationMs": 2280000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Gloria)",
    "note": ""
  },
  {
    "id": "10102-2026-01-27-744",
    "languageCode": "pt",
    "attributedDate": "2026-01-27",
    "durationMs": 1740000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (OP)",
    "note": ""
  },
  {
    "id": "10102-2026-01-28-745",
    "languageCode": "pt",
    "attributedDate": "2026-01-28",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (OP)",
    "note": ""
  },
  {
    "id": "60202-2026-01-28-746",
    "languageCode": "pt",
    "attributedDate": "2026-01-28",
    "durationMs": 60000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "20104-2026-01-30-747",
    "languageCode": "pt",
    "attributedDate": "2026-01-30",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (While Reading)",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "20104-2026-01-30-748",
    "languageCode": "pt",
    "attributedDate": "2026-01-30",
    "durationMs": 1980000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (While Reading)",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "20104-2026-01-30-749",
    "languageCode": "pt",
    "attributedDate": "2026-01-30",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (While Reading)",
    "nickname": "Reading (MR)",
    "note": ""
  },
  {
    "id": "20104-2026-01-31-750",
    "languageCode": "pt",
    "attributedDate": "2026-01-31",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (While Reading)",
    "nickname": "Reading (HP)",
    "note": ""
  },
  {
    "id": "30105-2026-01-31-751",
    "languageCode": "pt",
    "attributedDate": "2026-01-31",
    "durationMs": 2700000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2026-01-31-752",
    "languageCode": "pt",
    "attributedDate": "2026-01-31",
    "durationMs": 2340000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2026-01-31-753",
    "languageCode": "pt",
    "attributedDate": "2026-01-31",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (OP)",
    "note": ""
  },
  {
    "id": "10102-2026-02-02-754",
    "languageCode": "pt",
    "attributedDate": "2026-02-02",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "10102-2026-02-02-755",
    "languageCode": "pt",
    "attributedDate": "2026-02-02",
    "durationMs": 3960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "60202-2026-02-02-756",
    "languageCode": "pt",
    "attributedDate": "2026-02-02",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "20104-2026-02-03-757",
    "languageCode": "pt",
    "attributedDate": "2026-02-03",
    "durationMs": 2760000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (While Reading)",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "60202-2026-02-03-758",
    "languageCode": "pt",
    "attributedDate": "2026-02-03",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "20104-2026-02-03-759",
    "languageCode": "pt",
    "attributedDate": "2026-02-03",
    "durationMs": 1380000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (While Reading)",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "10102-2026-02-03-760",
    "languageCode": "pt",
    "attributedDate": "2026-02-03",
    "durationMs": 4740000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "20104-2026-02-03-761",
    "languageCode": "pt",
    "attributedDate": "2026-02-03",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (While Reading)",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "20103-2026-02-04-762",
    "languageCode": "pt",
    "attributedDate": "2026-02-04",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "20103-2026-02-04-763",
    "languageCode": "pt",
    "attributedDate": "2026-02-04",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "10102-2026-02-04-764",
    "languageCode": "pt",
    "attributedDate": "2026-02-04",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "60202-2026-02-04-765",
    "languageCode": "pt",
    "attributedDate": "2026-02-04",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2026-02-04-766",
    "languageCode": "pt",
    "attributedDate": "2026-02-04",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "20103-2026-02-05-767",
    "languageCode": "pt",
    "attributedDate": "2026-02-05",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "10102-2026-02-05-768",
    "languageCode": "pt",
    "attributedDate": "2026-02-05",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "20103-2026-02-05-769",
    "languageCode": "pt",
    "attributedDate": "2026-02-05",
    "durationMs": 660000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "60202-2026-02-06-770",
    "languageCode": "pt",
    "attributedDate": "2026-02-06",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2026-02-06-771",
    "languageCode": "pt",
    "attributedDate": "2026-02-06",
    "durationMs": 3000000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "10102-2026-02-06-772",
    "languageCode": "pt",
    "attributedDate": "2026-02-06",
    "durationMs": 5760000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "60202-2026-02-07-773",
    "languageCode": "pt",
    "attributedDate": "2026-02-07",
    "durationMs": 120000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2026-02-07-774",
    "languageCode": "pt",
    "attributedDate": "2026-02-07",
    "durationMs": 4020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Joker Portugal)",
    "note": ""
  },
  {
    "id": "20104-2026-02-07-775",
    "languageCode": "pt",
    "attributedDate": "2026-02-07",
    "durationMs": 2460000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (While Reading)",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "10102-2026-02-07-776",
    "languageCode": "pt",
    "attributedDate": "2026-02-07",
    "durationMs": 5160000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "10102-2026-02-08-777",
    "languageCode": "pt",
    "attributedDate": "2026-02-08",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "10102-2026-02-08-778",
    "languageCode": "pt",
    "attributedDate": "2026-02-08",
    "durationMs": 4620000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "10102-2026-02-08-779",
    "languageCode": "pt",
    "attributedDate": "2026-02-08",
    "durationMs": 3060000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "60202-2026-02-09-780",
    "languageCode": "pt",
    "attributedDate": "2026-02-09",
    "durationMs": 120000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2026-02-09-781",
    "languageCode": "pt",
    "attributedDate": "2026-02-09",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "10102-2026-02-09-782",
    "languageCode": "pt",
    "attributedDate": "2026-02-09",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "20103-2026-02-09-783",
    "languageCode": "pt",
    "attributedDate": "2026-02-09",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "20103-2026-02-09-784",
    "languageCode": "pt",
    "attributedDate": "2026-02-09",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "10102-2026-02-10-785",
    "languageCode": "pt",
    "attributedDate": "2026-02-10",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "30104-2026-02-10-786",
    "languageCode": "pt",
    "attributedDate": "2026-02-10",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (AT)",
    "note": ""
  },
  {
    "id": "30105-2026-02-10-787",
    "languageCode": "pt",
    "attributedDate": "2026-02-10",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2026-02-10-788",
    "languageCode": "pt",
    "attributedDate": "2026-02-10",
    "durationMs": 2520000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "10102-2026-02-11-789",
    "languageCode": "pt",
    "attributedDate": "2026-02-11",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "30105-2026-02-11-790",
    "languageCode": "pt",
    "attributedDate": "2026-02-11",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2026-02-11-791",
    "languageCode": "pt",
    "attributedDate": "2026-02-11",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "30105-2026-02-11-792",
    "languageCode": "pt",
    "attributedDate": "2026-02-11",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "20103-2026-02-12-793",
    "languageCode": "pt",
    "attributedDate": "2026-02-12",
    "durationMs": 60000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "60202-2026-02-12-794",
    "languageCode": "pt",
    "attributedDate": "2026-02-12",
    "durationMs": 60000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "60202-2026-02-13-795",
    "languageCode": "pt",
    "attributedDate": "2026-02-13",
    "durationMs": 120000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2026-02-14-796",
    "languageCode": "pt",
    "attributedDate": "2026-02-14",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "60202-2026-02-14-797",
    "languageCode": "pt",
    "attributedDate": "2026-02-14",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2026-02-14-798",
    "languageCode": "pt",
    "attributedDate": "2026-02-14",
    "durationMs": 1380000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30105-2026-02-14-799",
    "languageCode": "pt",
    "attributedDate": "2026-02-14",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2026-02-14-800",
    "languageCode": "pt",
    "attributedDate": "2026-02-14",
    "durationMs": 2160000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "10102-2026-02-14-801",
    "languageCode": "pt",
    "attributedDate": "2026-02-14",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "60202-2026-02-15-802",
    "languageCode": "pt",
    "attributedDate": "2026-02-15",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "20103-2026-02-15-803",
    "languageCode": "pt",
    "attributedDate": "2026-02-15",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "10102-2026-02-15-804",
    "languageCode": "pt",
    "attributedDate": "2026-02-15",
    "durationMs": 4080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "60202-2026-02-16-805",
    "languageCode": "pt",
    "attributedDate": "2026-02-16",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2026-02-16-806",
    "languageCode": "pt",
    "attributedDate": "2026-02-16",
    "durationMs": 1380000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "10102-2026-02-16-807",
    "languageCode": "pt",
    "attributedDate": "2026-02-16",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "10102-2026-02-16-808",
    "languageCode": "pt",
    "attributedDate": "2026-02-16",
    "durationMs": 2460000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "60202-2026-02-17-809",
    "languageCode": "pt",
    "attributedDate": "2026-02-17",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2026-02-17-810",
    "languageCode": "pt",
    "attributedDate": "2026-02-17",
    "durationMs": 3420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "10102-2026-02-17-811",
    "languageCode": "pt",
    "attributedDate": "2026-02-17",
    "durationMs": 3060000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "10102-2026-02-18-812",
    "languageCode": "pt",
    "attributedDate": "2026-02-18",
    "durationMs": 2700000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "10102-2026-02-18-813",
    "languageCode": "pt",
    "attributedDate": "2026-02-18",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30105-2026-02-18-814",
    "languageCode": "pt",
    "attributedDate": "2026-02-18",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2026-02-18-815",
    "languageCode": "pt",
    "attributedDate": "2026-02-18",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "60202-2026-02-18-816",
    "languageCode": "pt",
    "attributedDate": "2026-02-18",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2026-02-19-817",
    "languageCode": "pt",
    "attributedDate": "2026-02-19",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "60202-2026-02-19-818",
    "languageCode": "pt",
    "attributedDate": "2026-02-19",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "10102-2026-02-20-819",
    "languageCode": "pt",
    "attributedDate": "2026-02-20",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "30104-2026-02-21-820",
    "languageCode": "pt",
    "attributedDate": "2026-02-21",
    "durationMs": 2580000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "60202-2026-02-21-821",
    "languageCode": "pt",
    "attributedDate": "2026-02-21",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "30104-2026-02-21-822",
    "languageCode": "pt",
    "attributedDate": "2026-02-21",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "30104-2026-02-21-823",
    "languageCode": "pt",
    "attributedDate": "2026-02-21",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (RC)",
    "note": ""
  },
  {
    "id": "30104-2026-02-22-824",
    "languageCode": "pt",
    "attributedDate": "2026-02-22",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "30104-2026-02-23-825",
    "languageCode": "pt",
    "attributedDate": "2026-02-23",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "30104-2026-02-23-826",
    "languageCode": "pt",
    "attributedDate": "2026-02-23",
    "durationMs": 2220000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (RC)",
    "note": ""
  },
  {
    "id": "60202-2026-02-23-827",
    "languageCode": "pt",
    "attributedDate": "2026-02-23",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "30104-2026-02-24-828",
    "languageCode": "pt",
    "attributedDate": "2026-02-24",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (RC)",
    "note": ""
  },
  {
    "id": "30104-2026-02-24-829",
    "languageCode": "pt",
    "attributedDate": "2026-02-24",
    "durationMs": 1380000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (RC)",
    "note": ""
  },
  {
    "id": "60202-2026-02-24-830",
    "languageCode": "pt",
    "attributedDate": "2026-02-24",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "30104-2026-02-24-831",
    "languageCode": "pt",
    "attributedDate": "2026-02-24",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (RC)",
    "note": ""
  },
  {
    "id": "30104-2026-02-24-832",
    "languageCode": "pt",
    "attributedDate": "2026-02-24",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (RC)",
    "note": ""
  },
  {
    "id": "30104-2026-02-24-833",
    "languageCode": "pt",
    "attributedDate": "2026-02-24",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (DisneyC)",
    "note": ""
  },
  {
    "id": "30104-2026-02-25-834",
    "languageCode": "pt",
    "attributedDate": "2026-02-25",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30104-2026-02-25-835",
    "languageCode": "pt",
    "attributedDate": "2026-02-25",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "30104-2026-02-25-836",
    "languageCode": "pt",
    "attributedDate": "2026-02-25",
    "durationMs": 2460000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (TM)",
    "note": ""
  },
  {
    "id": "30104-2026-02-26-837",
    "languageCode": "pt",
    "attributedDate": "2026-02-26",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30104-2026-02-26-838",
    "languageCode": "pt",
    "attributedDate": "2026-02-26",
    "durationMs": 1500000,
    "startTime": "11:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30104-2026-02-27-839",
    "languageCode": "pt",
    "attributedDate": "2026-02-27",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30104-2026-02-27-840",
    "languageCode": "pt",
    "attributedDate": "2026-02-27",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30105-2026-02-28-841",
    "languageCode": "pt",
    "attributedDate": "2026-02-28",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30104-2026-02-28-842",
    "languageCode": "pt",
    "attributedDate": "2026-02-28",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30104-2026-02-28-843",
    "languageCode": "pt",
    "attributedDate": "2026-02-28",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30104-2026-03-01-844",
    "languageCode": "pt",
    "attributedDate": "2026-03-01",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30104-2026-03-01-845",
    "languageCode": "pt",
    "attributedDate": "2026-03-01",
    "durationMs": 2280000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "60202-2026-03-01-846",
    "languageCode": "pt",
    "attributedDate": "2026-03-01",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "30104-2026-03-02-847",
    "languageCode": "pt",
    "attributedDate": "2026-03-02",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30104-2026-03-02-848",
    "languageCode": "pt",
    "attributedDate": "2026-03-02",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30104-2026-03-02-849",
    "languageCode": "pt",
    "attributedDate": "2026-03-02",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (MC)",
    "note": ""
  },
  {
    "id": "30104-2026-03-02-850",
    "languageCode": "pt",
    "attributedDate": "2026-03-02",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30104-2026-03-02-851",
    "languageCode": "pt",
    "attributedDate": "2026-03-02",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30104-2026-03-03-852",
    "languageCode": "pt",
    "attributedDate": "2026-03-03",
    "durationMs": 660000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30104-2026-03-03-853",
    "languageCode": "pt",
    "attributedDate": "2026-03-03",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30105-2026-03-03-854",
    "languageCode": "pt",
    "attributedDate": "2026-03-03",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2026-03-03-855",
    "languageCode": "pt",
    "attributedDate": "2026-03-03",
    "durationMs": 2160000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (SS)",
    "note": ""
  },
  {
    "id": "10102-2026-03-03-856",
    "languageCode": "pt",
    "attributedDate": "2026-03-03",
    "durationMs": 2520000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30104-2026-03-05-857",
    "languageCode": "pt",
    "attributedDate": "2026-03-05",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (SS)",
    "note": ""
  },
  {
    "id": "30105-2026-03-05-858",
    "languageCode": "pt",
    "attributedDate": "2026-03-05",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2026-03-05-859",
    "languageCode": "pt",
    "attributedDate": "2026-03-05",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (SS)",
    "note": ""
  },
  {
    "id": "30105-2026-03-05-860",
    "languageCode": "pt",
    "attributedDate": "2026-03-05",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2026-03-05-861",
    "languageCode": "pt",
    "attributedDate": "2026-03-05",
    "durationMs": 3000000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "60202-2026-03-06-862",
    "languageCode": "pt",
    "attributedDate": "2026-03-06",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "30104-2026-03-06-863",
    "languageCode": "pt",
    "attributedDate": "2026-03-06",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30105-2026-03-06-864",
    "languageCode": "pt",
    "attributedDate": "2026-03-06",
    "durationMs": 2820000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2026-03-06-865",
    "languageCode": "pt",
    "attributedDate": "2026-03-06",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (SS)",
    "note": ""
  },
  {
    "id": "10102-2026-03-06-866",
    "languageCode": "pt",
    "attributedDate": "2026-03-06",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30104-2026-03-07-867",
    "languageCode": "pt",
    "attributedDate": "2026-03-07",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT",
    "note": ""
  },
  {
    "id": "30105-2026-03-07-868",
    "languageCode": "pt",
    "attributedDate": "2026-03-07",
    "durationMs": 2400000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "60202-2026-03-07-869",
    "languageCode": "pt",
    "attributedDate": "2026-03-07",
    "durationMs": 180000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "20103-2026-03-07-870",
    "languageCode": "pt",
    "attributedDate": "2026-03-07",
    "durationMs": 660000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30104-2026-03-08-871",
    "languageCode": "pt",
    "attributedDate": "2026-03-08",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Podcast (C de M)",
    "note": ""
  },
  {
    "id": "30105-2026-03-08-872",
    "languageCode": "pt",
    "attributedDate": "2026-03-08",
    "durationMs": 2460000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Voicenote",
    "note": ""
  },
  {
    "id": "30105-2026-03-08-873",
    "languageCode": "pt",
    "attributedDate": "2026-03-08",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Voicenote",
    "note": ""
  },
  {
    "id": "30105-2026-03-08-874",
    "languageCode": "pt",
    "attributedDate": "2026-03-08",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast (C de M)",
    "note": ""
  },
  {
    "id": "30104-2026-03-08-875",
    "languageCode": "pt",
    "attributedDate": "2026-03-08",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Podcast YT",
    "note": ""
  },
  {
    "id": "30104-2026-03-09-876",
    "languageCode": "pt",
    "attributedDate": "2026-03-09",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30104-2026-03-09-877",
    "languageCode": "pt",
    "attributedDate": "2026-03-09",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (LR)",
    "note": ""
  },
  {
    "id": "30104-2026-03-09-878",
    "languageCode": "pt",
    "attributedDate": "2026-03-09",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30104-2026-03-09-879",
    "languageCode": "pt",
    "attributedDate": "2026-03-09",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (LR)",
    "note": ""
  },
  {
    "id": "30104-2026-03-09-880",
    "languageCode": "pt",
    "attributedDate": "2026-03-09",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30104-2026-03-09-881",
    "languageCode": "pt",
    "attributedDate": "2026-03-09",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Podcast YT",
    "note": ""
  },
  {
    "id": "60202-2026-03-10-882",
    "languageCode": "pt",
    "attributedDate": "2026-03-10",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "30104-2026-03-10-883",
    "languageCode": "pt",
    "attributedDate": "2026-03-10",
    "durationMs": 1920000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "20103-2026-03-10-884",
    "languageCode": "pt",
    "attributedDate": "2026-03-10",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "20103-2026-03-10-885",
    "languageCode": "pt",
    "attributedDate": "2026-03-10",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30105-2026-03-10-886",
    "languageCode": "pt",
    "attributedDate": "2026-03-10",
    "durationMs": 2520000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast YT",
    "note": ""
  },
  {
    "id": "30104-2026-03-10-887",
    "languageCode": "pt",
    "attributedDate": "2026-03-10",
    "durationMs": 1560000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30105-2026-03-10-888",
    "languageCode": "pt",
    "attributedDate": "2026-03-10",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast YT",
    "note": ""
  },
  {
    "id": "30104-2026-03-10-889",
    "languageCode": "pt",
    "attributedDate": "2026-03-10",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Film (Hercules)",
    "note": ""
  },
  {
    "id": "30104-2026-03-11-890",
    "languageCode": "pt",
    "attributedDate": "2026-03-11",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "20103-2026-03-11-891",
    "languageCode": "pt",
    "attributedDate": "2026-03-11",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "20103-2026-03-11-892",
    "languageCode": "pt",
    "attributedDate": "2026-03-11",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30104-2026-03-11-893",
    "languageCode": "pt",
    "attributedDate": "2026-03-11",
    "durationMs": 1800000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (W or L)",
    "note": ""
  },
  {
    "id": "30105-2026-03-11-894",
    "languageCode": "pt",
    "attributedDate": "2026-03-11",
    "durationMs": 4140000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast YT",
    "note": ""
  },
  {
    "id": "30104-2026-03-12-895",
    "languageCode": "pt",
    "attributedDate": "2026-03-12",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (W or L)",
    "note": ""
  },
  {
    "id": "20101-2026-03-12-896",
    "languageCode": "pt",
    "attributedDate": "2026-03-12",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Interactive Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "20103-2026-03-12-897",
    "languageCode": "pt",
    "attributedDate": "2026-03-12",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30105-2026-03-12-898",
    "languageCode": "pt",
    "attributedDate": "2026-03-12",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast YT",
    "note": ""
  },
  {
    "id": "30104-2026-03-12-899",
    "languageCode": "pt",
    "attributedDate": "2026-03-12",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (W or L)",
    "note": ""
  },
  {
    "id": "20103-2026-03-12-900",
    "languageCode": "pt",
    "attributedDate": "2026-03-12",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30104-2026-03-12-901",
    "languageCode": "pt",
    "attributedDate": "2026-03-12",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (W or L)",
    "note": ""
  },
  {
    "id": "30104-2026-03-13-902",
    "languageCode": "pt",
    "attributedDate": "2026-03-13",
    "durationMs": 1740000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (W or L)",
    "note": ""
  },
  {
    "id": "20103-2026-03-13-903",
    "languageCode": "pt",
    "attributedDate": "2026-03-13",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30104-2026-03-13-904",
    "languageCode": "pt",
    "attributedDate": "2026-03-13",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (W or L)",
    "note": ""
  },
  {
    "id": "30104-2026-03-14-905",
    "languageCode": "pt",
    "attributedDate": "2026-03-14",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (LR)",
    "note": ""
  },
  {
    "id": "60202-2026-03-14-906",
    "languageCode": "pt",
    "attributedDate": "2026-03-14",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "30104-2026-03-14-907",
    "languageCode": "pt",
    "attributedDate": "2026-03-14",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (LR)",
    "note": ""
  },
  {
    "id": "60202-2026-03-15-908",
    "languageCode": "pt",
    "attributedDate": "2026-03-15",
    "durationMs": 180000,
    "startTime": "00:00:00",
    "activityName": "Vocab Study",
    "nickname": "Anki",
    "note": ""
  },
  {
    "id": "20104-2026-03-17-909",
    "languageCode": "pt",
    "attributedDate": "2026-03-17",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (While Reading)",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "20104-2026-03-17-910",
    "languageCode": "pt",
    "attributedDate": "2026-03-17",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (While Reading)",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30105-2026-03-17-911",
    "languageCode": "pt",
    "attributedDate": "2026-03-17",
    "durationMs": 660000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2026-03-17-912",
    "languageCode": "pt",
    "attributedDate": "2026-03-17",
    "durationMs": 1560000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30105-2026-03-17-913",
    "languageCode": "pt",
    "attributedDate": "2026-03-17",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "20103-2026-03-21-914",
    "languageCode": "pt",
    "attributedDate": "2026-03-21",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "20103-2026-03-21-915",
    "languageCode": "pt",
    "attributedDate": "2026-03-21",
    "durationMs": 1560000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30104-2026-03-21-916",
    "languageCode": "pt",
    "attributedDate": "2026-03-21",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Rapunzel)",
    "note": ""
  },
  {
    "id": "20103-2026-03-21-917",
    "languageCode": "pt",
    "attributedDate": "2026-03-21",
    "durationMs": 2220000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30105-2026-03-21-918",
    "languageCode": "pt",
    "attributedDate": "2026-03-21",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2026-03-22-919",
    "languageCode": "pt",
    "attributedDate": "2026-03-22",
    "durationMs": 1380000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Rapunzel)",
    "note": ""
  },
  {
    "id": "30105-2026-03-22-920",
    "languageCode": "pt",
    "attributedDate": "2026-03-22",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "20104-2026-03-23-921",
    "languageCode": "pt",
    "attributedDate": "2026-03-23",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (While Reading)",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30105-2026-03-23-922",
    "languageCode": "pt",
    "attributedDate": "2026-03-23",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "20103-2026-03-23-923",
    "languageCode": "pt",
    "attributedDate": "2026-03-23",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30104-2026-03-24-924",
    "languageCode": "pt",
    "attributedDate": "2026-03-24",
    "durationMs": 1560000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Film (Zootopia 2)",
    "note": ""
  },
  {
    "id": "30105-2026-03-24-925",
    "languageCode": "pt",
    "attributedDate": "2026-03-24",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2026-03-25-926",
    "languageCode": "pt",
    "attributedDate": "2026-03-25",
    "durationMs": 3120000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Film (Zootopia 2)",
    "note": ""
  },
  {
    "id": "30105-2026-03-25-927",
    "languageCode": "pt",
    "attributedDate": "2026-03-25",
    "durationMs": 1620000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "10102-2026-03-28-928",
    "languageCode": "pt",
    "attributedDate": "2026-03-28",
    "durationMs": 2760000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Zootopia)",
    "note": ""
  },
  {
    "id": "10102-2026-03-28-929",
    "languageCode": "pt",
    "attributedDate": "2026-03-28",
    "durationMs": 2280000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Zootopia)",
    "note": ""
  },
  {
    "id": "30105-2026-03-29-930",
    "languageCode": "pt",
    "attributedDate": "2026-03-29",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2026-03-31-931",
    "languageCode": "pt",
    "attributedDate": "2026-03-31",
    "durationMs": 120000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "10102-2026-04-08-932",
    "languageCode": "pt",
    "attributedDate": "2026-04-08",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "10102-2026-04-09-933",
    "languageCode": "pt",
    "attributedDate": "2026-04-09",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "10102-2026-04-09-934",
    "languageCode": "pt",
    "attributedDate": "2026-04-09",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30104-2026-04-11-935",
    "languageCode": "pt",
    "attributedDate": "2026-04-11",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "30104-2026-04-12-936",
    "languageCode": "pt",
    "attributedDate": "2026-04-12",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Bluey",
    "note": ""
  },
  {
    "id": "20104-2026-04-13-937",
    "languageCode": "pt",
    "attributedDate": "2026-04-13",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (While Reading)",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "20103-2026-05-01-938",
    "languageCode": "pt",
    "attributedDate": "2026-05-01",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "10103-2026-05-05-939",
    "languageCode": "pt",
    "attributedDate": "2026-05-05",
    "durationMs": 1620000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "20103-2026-05-05-940",
    "languageCode": "pt",
    "attributedDate": "2026-05-05",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30104-2026-05-07-941",
    "languageCode": "pt",
    "attributedDate": "2026-05-07",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-br)",
    "note": ""
  },
  {
    "id": "30104-2026-05-09-942",
    "languageCode": "pt",
    "attributedDate": "2026-05-09",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10103-2026-05-09-943",
    "languageCode": "pt",
    "attributedDate": "2026-05-09",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (Read+Listen)",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30105-2026-05-09-944",
    "languageCode": "pt",
    "attributedDate": "2026-05-09",
    "durationMs": 2220000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2026-05-10-945",
    "languageCode": "pt",
    "attributedDate": "2026-05-10",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30105-2026-05-10-946",
    "languageCode": "pt",
    "attributedDate": "2026-05-10",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "30104-2026-05-11-947",
    "languageCode": "pt",
    "attributedDate": "2026-05-11",
    "durationMs": 3000000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-05-11-948",
    "languageCode": "pt",
    "attributedDate": "2026-05-11",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-05-11-949",
    "languageCode": "pt",
    "attributedDate": "2026-05-11",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-05-11-950",
    "languageCode": "pt",
    "attributedDate": "2026-05-11",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-05-12-951",
    "languageCode": "pt",
    "attributedDate": "2026-05-12",
    "durationMs": 2460000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "20103-2026-05-13-952",
    "languageCode": "pt",
    "attributedDate": "2026-05-13",
    "durationMs": 1221834,
    "startTime": "15:48:45",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30104-2026-05-14-953",
    "languageCode": "pt",
    "attributedDate": "2026-05-14",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-05-15-954",
    "languageCode": "pt",
    "attributedDate": "2026-05-15",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-05-17-955",
    "languageCode": "pt",
    "attributedDate": "2026-05-17",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-05-18-956",
    "languageCode": "pt",
    "attributedDate": "2026-05-18",
    "durationMs": 660000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "20103-2026-05-19-957",
    "languageCode": "pt",
    "attributedDate": "2026-05-19",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30104-2026-05-19-958",
    "languageCode": "pt",
    "attributedDate": "2026-05-19",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Bluey)",
    "note": ""
  },
  {
    "id": "20104-2026-05-19-959",
    "languageCode": "pt",
    "attributedDate": "2026-05-19",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Sentence Mining (While Reading)",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30105-2026-05-20-960",
    "languageCode": "pt",
    "attributedDate": "2026-05-20",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "20103-2026-05-20-961",
    "languageCode": "pt",
    "attributedDate": "2026-05-20",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "30105-2026-05-21-962",
    "languageCode": "pt",
    "attributedDate": "2026-05-21",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Podcast",
    "note": ""
  },
  {
    "id": "20103-2026-05-22-963",
    "languageCode": "pt",
    "attributedDate": "2026-05-22",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (HG)",
    "note": ""
  },
  {
    "id": "20103-2026-05-26-964",
    "languageCode": "pt",
    "attributedDate": "2026-05-26",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (Bio)",
    "note": ""
  },
  {
    "id": "30104-2026-05-28-965",
    "languageCode": "pt",
    "attributedDate": "2026-05-28",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-06-09-966",
    "languageCode": "pt",
    "attributedDate": "2026-06-09",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT cartoon",
    "note": ""
  },
  {
    "id": "30104-2026-06-09-967",
    "languageCode": "pt",
    "attributedDate": "2026-06-09",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Bluey)",
    "note": ""
  },
  {
    "id": "30104-2026-06-09-968",
    "languageCode": "pt",
    "attributedDate": "2026-06-09",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "LR",
    "note": ""
  },
  {
    "id": "30104-2026-06-09-969",
    "languageCode": "pt",
    "attributedDate": "2026-06-09",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30105-2026-06-11-970",
    "languageCode": "pt",
    "attributedDate": "2026-06-11",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-06-11-971",
    "languageCode": "pt",
    "attributedDate": "2026-06-11",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30105-2026-06-12-972",
    "languageCode": "pt",
    "attributedDate": "2026-06-12",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "Audiobook (LP)",
    "note": ""
  },
  {
    "id": "30104-2026-06-12-973",
    "languageCode": "pt",
    "attributedDate": "2026-06-12",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-06-16-974",
    "languageCode": "pt",
    "attributedDate": "2026-06-16",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Bluey)",
    "note": ""
  },
  {
    "id": "30104-2026-06-16-975",
    "languageCode": "pt",
    "attributedDate": "2026-06-16",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Yozakura (br)",
    "note": ""
  },
  {
    "id": "10102-2026-06-18-976",
    "languageCode": "pt",
    "attributedDate": "2026-06-18",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-06-19-977",
    "languageCode": "pt",
    "attributedDate": "2026-06-19",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (SpongeBob)",
    "note": ""
  },
  {
    "id": "30104-2026-06-19-978",
    "languageCode": "pt",
    "attributedDate": "2026-06-19",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (H&Gretel)",
    "note": ""
  },
  {
    "id": "30104-2026-06-20-979",
    "languageCode": "pt",
    "attributedDate": "2026-06-20",
    "durationMs": 1380000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (H&Gretel)",
    "note": ""
  },
  {
    "id": "30104-2026-06-21-980",
    "languageCode": "pt",
    "attributedDate": "2026-06-21",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (H&Gretel)",
    "note": ""
  },
  {
    "id": "30104-2026-06-22-981",
    "languageCode": "pt",
    "attributedDate": "2026-06-22",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Wed)",
    "note": ""
  },
  {
    "id": "30104-2026-06-22-982",
    "languageCode": "pt",
    "attributedDate": "2026-06-22",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "20103-2026-06-24-983",
    "languageCode": "pt",
    "attributedDate": "2026-06-24",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (TLPrince)",
    "note": ""
  },
  {
    "id": "30104-2026-06-24-984",
    "languageCode": "pt",
    "attributedDate": "2026-06-24",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Film (DM4)",
    "note": ""
  },
  {
    "id": "20103-2026-06-25-985",
    "languageCode": "pt",
    "attributedDate": "2026-06-25",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (TLPrince)",
    "note": ""
  },
  {
    "id": "30104-2026-06-25-986",
    "languageCode": "pt",
    "attributedDate": "2026-06-25",
    "durationMs": 1860000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Maya)",
    "note": ""
  },
  {
    "id": "30104-2026-06-26-987",
    "languageCode": "pt",
    "attributedDate": "2026-06-26",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Maya)",
    "note": ""
  },
  {
    "id": "10102-2026-06-26-988",
    "languageCode": "pt",
    "attributedDate": "2026-06-26",
    "durationMs": 2520000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-06-27-989",
    "languageCode": "pt",
    "attributedDate": "2026-06-27",
    "durationMs": 8340000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Maya)",
    "note": ""
  },
  {
    "id": "30104-2026-06-28-990",
    "languageCode": "pt",
    "attributedDate": "2026-06-28",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Maya)",
    "note": ""
  },
  {
    "id": "30104-2026-06-28-991",
    "languageCode": "pt",
    "attributedDate": "2026-06-28",
    "durationMs": 2220000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Maya)",
    "note": ""
  },
  {
    "id": "30104-2026-06-28-992",
    "languageCode": "pt",
    "attributedDate": "2026-06-28",
    "durationMs": 39000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-06-28-993",
    "languageCode": "pt",
    "attributedDate": "2026-06-28",
    "durationMs": 1080000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Film (Hoppers)",
    "note": ""
  },
  {
    "id": "30104-2026-06-28-994",
    "languageCode": "pt",
    "attributedDate": "2026-06-28",
    "durationMs": 1740000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-06-29-995",
    "languageCode": "pt",
    "attributedDate": "2026-06-29",
    "durationMs": 3060000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Wed)",
    "note": ""
  },
  {
    "id": "30104-2026-06-30-996",
    "languageCode": "pt",
    "attributedDate": "2026-06-30",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YouTube (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-07-01-997",
    "languageCode": "pt",
    "attributedDate": "2026-07-01",
    "durationMs": 3720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Wed)",
    "note": ""
  },
  {
    "id": "30104-2026-07-01-998",
    "languageCode": "pt",
    "attributedDate": "2026-07-01",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Wed)",
    "note": ""
  },
  {
    "id": "30105-2026-07-04-999",
    "languageCode": "pt",
    "attributedDate": "2026-07-04",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Half-attention Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-07-05-1000",
    "languageCode": "pt",
    "attributedDate": "2026-07-05",
    "durationMs": 2700000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Film (Puss in boots)",
    "note": ""
  },
  {
    "id": "10102-2026-07-06-1001",
    "languageCode": "pt",
    "attributedDate": "2026-07-06",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (RdP)",
    "note": ""
  },
  {
    "id": "20103-2026-07-06-1002",
    "languageCode": "pt",
    "attributedDate": "2026-07-06",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (TLPrince)",
    "note": ""
  },
  {
    "id": "10102-2026-07-07-1003",
    "languageCode": "pt",
    "attributedDate": "2026-07-07",
    "durationMs": 4200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Hoppers)",
    "note": ""
  },
  {
    "id": "20103-2026-07-08-1004",
    "languageCode": "pt",
    "attributedDate": "2026-07-08",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (TLPrince)",
    "note": ""
  },
  {
    "id": "30104-2026-07-08-1005",
    "languageCode": "pt",
    "attributedDate": "2026-07-08",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (LR)",
    "note": ""
  },
  {
    "id": "10102-2026-07-08-1006",
    "languageCode": "pt",
    "attributedDate": "2026-07-08",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Cursed)",
    "note": ""
  },
  {
    "id": "30104-2026-07-08-1007",
    "languageCode": "pt",
    "attributedDate": "2026-07-08",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2026-07-08-1008",
    "languageCode": "pt",
    "attributedDate": "2026-07-08",
    "durationMs": 2160000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Wed)",
    "note": ""
  },
  {
    "id": "20103-2026-07-08-1009",
    "languageCode": "pt",
    "attributedDate": "2026-07-08",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (3BP)",
    "note": ""
  },
  {
    "id": "20103-2026-07-09-1010",
    "languageCode": "pt",
    "attributedDate": "2026-07-09",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (3BP)",
    "note": ""
  },
  {
    "id": "30104-2026-07-11-1011",
    "languageCode": "pt",
    "attributedDate": "2026-07-11",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2026-07-12-1012",
    "languageCode": "pt",
    "attributedDate": "2026-07-12",
    "durationMs": 2280000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Doc)",
    "note": ""
  },
  {
    "id": "10102-2026-07-12-1013",
    "languageCode": "pt",
    "attributedDate": "2026-07-12",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Doc)",
    "note": ""
  },
  {
    "id": "30104-2026-07-12-1014",
    "languageCode": "pt",
    "attributedDate": "2026-07-12",
    "durationMs": 1620000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Doc)",
    "note": ""
  },
  {
    "id": "10102-2026-07-13-1015",
    "languageCode": "pt",
    "attributedDate": "2026-07-13",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (BL br)",
    "note": ""
  },
  {
    "id": "10102-2026-07-13-1016",
    "languageCode": "pt",
    "attributedDate": "2026-07-13",
    "durationMs": 2700000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Alice)",
    "note": ""
  },
  {
    "id": "10102-2026-07-13-1017",
    "languageCode": "pt",
    "attributedDate": "2026-07-13",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Alice)",
    "note": ""
  },
  {
    "id": "10102-2026-07-13-1018",
    "languageCode": "pt",
    "attributedDate": "2026-07-13",
    "durationMs": 3900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Shrek4)",
    "note": ""
  },
  {
    "id": "10102-2026-07-14-1019",
    "languageCode": "pt",
    "attributedDate": "2026-07-14",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (BL br)",
    "note": ""
  },
  {
    "id": "10102-2026-07-14-1020",
    "languageCode": "pt",
    "attributedDate": "2026-07-14",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Gloria)",
    "note": ""
  },
  {
    "id": "30104-2026-07-14-1021",
    "languageCode": "pt",
    "attributedDate": "2026-07-14",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2026-07-15-1022",
    "languageCode": "pt",
    "attributedDate": "2026-07-15",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Gloria)",
    "note": ""
  },
  {
    "id": "10102-2026-07-15-1023",
    "languageCode": "pt",
    "attributedDate": "2026-07-15",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Avatar(br))",
    "note": ""
  },
  {
    "id": "30104-2026-07-16-1024",
    "languageCode": "pt",
    "attributedDate": "2026-07-16",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "20103-2026-07-16-1025",
    "languageCode": "pt",
    "attributedDate": "2026-07-16",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (TLPrince)",
    "note": ""
  },
  {
    "id": "30104-2026-07-16-1026",
    "languageCode": "pt",
    "attributedDate": "2026-07-16",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV (Bluey)",
    "note": ""
  },
  {
    "id": "10102-2026-07-17-1027",
    "languageCode": "pt",
    "attributedDate": "2026-07-17",
    "durationMs": 1380000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (BL br)",
    "note": ""
  },
  {
    "id": "20103-2026-07-18-1028",
    "languageCode": "pt",
    "attributedDate": "2026-07-18",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (TLPrince)",
    "note": ""
  },
  {
    "id": "10102-2026-07-18-1029",
    "languageCode": "pt",
    "attributedDate": "2026-07-18",
    "durationMs": 3420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (BL br)",
    "note": ""
  },
  {
    "id": "10102-2026-07-18-1030",
    "languageCode": "pt",
    "attributedDate": "2026-07-18",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Doc)",
    "note": ""
  },
  {
    "id": "10102-2026-07-18-1031",
    "languageCode": "pt",
    "attributedDate": "2026-07-18",
    "durationMs": 1440000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Gloria)",
    "note": ""
  },
  {
    "id": "10102-2026-07-18-1032",
    "languageCode": "pt",
    "attributedDate": "2026-07-18",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-07-19-1033",
    "languageCode": "pt",
    "attributedDate": "2026-07-19",
    "durationMs": 780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "20103-2026-07-19-1034",
    "languageCode": "pt",
    "attributedDate": "2026-07-19",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (TLPrince)",
    "note": ""
  },
  {
    "id": "30104-2026-07-19-1035",
    "languageCode": "pt",
    "attributedDate": "2026-07-19",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2026-07-19-1036",
    "languageCode": "pt",
    "attributedDate": "2026-07-19",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Gloria)",
    "note": ""
  },
  {
    "id": "30104-2026-07-20-1037",
    "languageCode": "pt",
    "attributedDate": "2026-07-20",
    "durationMs": 2880000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2026-07-20-1038",
    "languageCode": "pt",
    "attributedDate": "2026-07-20",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Gloria)",
    "note": ""
  },
  {
    "id": "10102-2026-07-20-1039",
    "languageCode": "pt",
    "attributedDate": "2026-07-20",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Gloria)",
    "note": ""
  },
  {
    "id": "30104-2026-07-21-1040",
    "languageCode": "pt",
    "attributedDate": "2026-07-21",
    "durationMs": 1380000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-07-21-1041",
    "languageCode": "pt",
    "attributedDate": "2026-07-21",
    "durationMs": 300000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "20103-2026-07-21-1042",
    "languageCode": "pt",
    "attributedDate": "2026-07-21",
    "durationMs": 1320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (TLPrince)",
    "note": ""
  },
  {
    "id": "30104-2026-07-22-1043",
    "languageCode": "pt",
    "attributedDate": "2026-07-22",
    "durationMs": 2580000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2026-07-22-1044",
    "languageCode": "pt",
    "attributedDate": "2026-07-22",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (BL br)",
    "note": ""
  },
  {
    "id": "10102-2026-07-24-1045",
    "languageCode": "pt",
    "attributedDate": "2026-07-24",
    "durationMs": 2700000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Shrek3)",
    "note": ""
  },
  {
    "id": "30104-2026-07-24-1046",
    "languageCode": "pt",
    "attributedDate": "2026-07-24",
    "durationMs": 2700000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "20103-2026-07-24-1047",
    "languageCode": "pt",
    "attributedDate": "2026-07-24",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (TLPrince)",
    "note": ""
  },
  {
    "id": "10102-2026-07-25-1048",
    "languageCode": "pt",
    "attributedDate": "2026-07-25",
    "durationMs": 2880000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Kitty br)",
    "note": ""
  },
  {
    "id": "30104-2026-07-25-1049",
    "languageCode": "pt",
    "attributedDate": "2026-07-25",
    "durationMs": 540000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-07-26-1050",
    "languageCode": "pt",
    "attributedDate": "2026-07-26",
    "durationMs": 600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "20103-2026-07-27-1051",
    "languageCode": "pt",
    "attributedDate": "2026-07-27",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (Red Rising)",
    "note": ""
  },
  {
    "id": "30104-2026-07-29-1052",
    "languageCode": "pt",
    "attributedDate": "2026-07-29",
    "durationMs": 480000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2026-07-30-1053",
    "languageCode": "pt",
    "attributedDate": "2026-07-30",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Lego Batman)",
    "note": ""
  },
  {
    "id": "10102-2026-07-30-1054",
    "languageCode": "pt",
    "attributedDate": "2026-07-30",
    "durationMs": 960000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Lego Batman)",
    "note": ""
  },
  {
    "id": "10102-2026-07-30-1055",
    "languageCode": "pt",
    "attributedDate": "2026-07-30",
    "durationMs": 1620000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Lego Batman)",
    "note": ""
  },
  {
    "id": "10102-2026-07-31-1056",
    "languageCode": "pt",
    "attributedDate": "2026-07-31",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2026-08-01-1057",
    "languageCode": "pt",
    "attributedDate": "2026-08-01",
    "durationMs": 3000000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (KungFu Panda 1)",
    "note": ""
  },
  {
    "id": "10102-2026-08-01-1058",
    "languageCode": "pt",
    "attributedDate": "2026-08-01",
    "durationMs": 2460000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (KungFu Panda 2)",
    "note": ""
  },
  {
    "id": "10102-2026-08-02-1059",
    "languageCode": "pt",
    "attributedDate": "2026-08-02",
    "durationMs": 3780000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (KungFu Panda 3)",
    "note": ""
  },
  {
    "id": "10102-2026-08-05-1060",
    "languageCode": "pt",
    "attributedDate": "2026-08-05",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Rio1)",
    "note": ""
  },
  {
    "id": "10102-2026-08-05-1061",
    "languageCode": "pt",
    "attributedDate": "2026-08-05",
    "durationMs": 1560000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Rio1)",
    "note": ""
  },
  {
    "id": "20103-2026-08-05-1062",
    "languageCode": "pt",
    "attributedDate": "2026-08-05",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading",
    "nickname": "Reading (TLPrince)",
    "note": ""
  },
  {
    "id": "10102-2026-08-06-1063",
    "languageCode": "pt",
    "attributedDate": "2026-08-06",
    "durationMs": 2280000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "TV (Doc)",
    "note": ""
  },
  {
    "id": "30104-2026-08-09-1064",
    "languageCode": "pt",
    "attributedDate": "2026-08-09",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-10-1065",
    "languageCode": "pt",
    "attributedDate": "2026-08-10",
    "durationMs": 1140000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "TV",
    "note": ""
  },
  {
    "id": "30104-2026-08-10-1066",
    "languageCode": "pt",
    "attributedDate": "2026-08-10",
    "durationMs": 2820000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Film (SNOOPIE)",
    "note": ""
  },
  {
    "id": "10102-2026-08-11-1067",
    "languageCode": "pt",
    "attributedDate": "2026-08-11",
    "durationMs": 3000000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Winnie the Pooh)",
    "note": ""
  },
  {
    "id": "30104-2026-08-12-1068",
    "languageCode": "pt",
    "attributedDate": "2026-08-12",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-13-1069",
    "languageCode": "pt",
    "attributedDate": "2026-08-13",
    "durationMs": 2520000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-13-1070",
    "languageCode": "pt",
    "attributedDate": "2026-08-13",
    "durationMs": 2640000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-13-1071",
    "languageCode": "pt",
    "attributedDate": "2026-08-13",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-13-1072",
    "languageCode": "pt",
    "attributedDate": "2026-08-13",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-13-1073",
    "languageCode": "pt",
    "attributedDate": "2026-08-13",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-14-1074",
    "languageCode": "pt",
    "attributedDate": "2026-08-14",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-14-1075",
    "languageCode": "pt",
    "attributedDate": "2026-08-14",
    "durationMs": 4200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-14-1076",
    "languageCode": "pt",
    "attributedDate": "2026-08-14",
    "durationMs": 4500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-14-1077",
    "languageCode": "pt",
    "attributedDate": "2026-08-14",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-14-1078",
    "languageCode": "pt",
    "attributedDate": "2026-08-14",
    "durationMs": 3600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-14-1079",
    "languageCode": "pt",
    "attributedDate": "2026-08-14",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-15-1080",
    "languageCode": "pt",
    "attributedDate": "2026-08-15",
    "durationMs": 3240000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-15-1081",
    "languageCode": "pt",
    "attributedDate": "2026-08-15",
    "durationMs": 1260000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-15-1082",
    "languageCode": "pt",
    "attributedDate": "2026-08-15",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-16-1083",
    "languageCode": "pt",
    "attributedDate": "2026-08-16",
    "durationMs": 2220000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2026-08-16-1084",
    "languageCode": "pt",
    "attributedDate": "2026-08-16",
    "durationMs": 660000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-17-1085",
    "languageCode": "pt",
    "attributedDate": "2026-08-17",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-17-1086",
    "languageCode": "pt",
    "attributedDate": "2026-08-17",
    "durationMs": 5220000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-17-1087",
    "languageCode": "pt",
    "attributedDate": "2026-08-17",
    "durationMs": 3060000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-17-1088",
    "languageCode": "pt",
    "attributedDate": "2026-08-17",
    "durationMs": 2160000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-18-1089",
    "languageCode": "pt",
    "attributedDate": "2026-08-18",
    "durationMs": 5100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-18-1090",
    "languageCode": "pt",
    "attributedDate": "2026-08-18",
    "durationMs": 2100000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2026-08-18-1091",
    "languageCode": "pt",
    "attributedDate": "2026-08-18",
    "durationMs": 360000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-18-1092",
    "languageCode": "pt",
    "attributedDate": "2026-08-18",
    "durationMs": 2280000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-19-1093",
    "languageCode": "pt",
    "attributedDate": "2026-08-19",
    "durationMs": 900000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-20-1094",
    "languageCode": "pt",
    "attributedDate": "2026-08-20",
    "durationMs": 5400000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-21-1095",
    "languageCode": "pt",
    "attributedDate": "2026-08-21",
    "durationMs": 3600000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-22-1096",
    "languageCode": "pt",
    "attributedDate": "2026-08-22",
    "durationMs": 4500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-22-1097",
    "languageCode": "pt",
    "attributedDate": "2026-08-22",
    "durationMs": 1380000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2026-08-23-1098",
    "languageCode": "pt",
    "attributedDate": "2026-08-23",
    "durationMs": 4500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (M v M)",
    "note": ""
  },
  {
    "id": "30104-2026-08-23-1099",
    "languageCode": "pt",
    "attributedDate": "2026-08-23",
    "durationMs": 4320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-23-1100",
    "languageCode": "pt",
    "attributedDate": "2026-08-23",
    "durationMs": 240000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-24-1101",
    "languageCode": "pt",
    "attributedDate": "2026-08-24",
    "durationMs": 840000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-24-1102",
    "languageCode": "pt",
    "attributedDate": "2026-08-24",
    "durationMs": 1500000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-24-1103",
    "languageCode": "pt",
    "attributedDate": "2026-08-24",
    "durationMs": 1020000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-24-1104",
    "languageCode": "pt",
    "attributedDate": "2026-08-24",
    "durationMs": 1620000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "10102-2026-08-25-1105",
    "languageCode": "pt",
    "attributedDate": "2026-08-25",
    "durationMs": 1020000,
    "startTime": "13:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Despicable Me 4)",
    "note": ""
  },
  {
    "id": "30104-2026-08-30-1106",
    "languageCode": "pt",
    "attributedDate": "2026-08-30",
    "durationMs": 1680000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-31-1107",
    "languageCode": "pt",
    "attributedDate": "2026-08-31",
    "durationMs": 2760000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-08-31-1108",
    "languageCode": "pt",
    "attributedDate": "2026-08-31",
    "durationMs": 4320000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-09-01-1109",
    "languageCode": "pt",
    "attributedDate": "2026-09-01",
    "durationMs": 420000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-09-02-1110",
    "languageCode": "pt",
    "attributedDate": "2026-09-02",
    "durationMs": 720000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-09-02-1111",
    "languageCode": "pt",
    "attributedDate": "2026-09-02",
    "durationMs": 2520000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-09-02-1112",
    "languageCode": "pt",
    "attributedDate": "2026-09-02",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "YT (pt-pt)",
    "note": ""
  },
  {
    "id": "30104-2026-09-03-1113",
    "languageCode": "pt",
    "attributedDate": "2026-09-03",
    "durationMs": 2460000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Film (Big Hero 6)",
    "note": ""
  },
  {
    "id": "30104-2026-09-03-1114",
    "languageCode": "pt",
    "attributedDate": "2026-09-03",
    "durationMs": 1200000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Listening",
    "nickname": "Film (Big Hero 6)",
    "note": ""
  },
  {
    "id": "10102-2026-09-03-1115",
    "languageCode": "pt",
    "attributedDate": "2026-09-03",
    "durationMs": 2040000,
    "startTime": "00:00:00",
    "activityName": "Freeflow Reading w/ Audio",
    "nickname": "Film (Lion King)",
    "note": ""
  }
];
