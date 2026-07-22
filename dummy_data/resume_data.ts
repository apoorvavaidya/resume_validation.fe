type LevelData = {
  from_resume: string;
  from_document: string;
  matchStatus: "match" | "no match" | "ambiguous";
};

export type CandidateData = {
  name: string;
  tenth: LevelData;
  twelfth: LevelData;
  graduation: LevelData;
  status: "approved" | "rejected" | "pending";
};

type Data = CandidateData[];

export const data: Data = [
  {
    name: "ABC",
    tenth: { from_resume: "92.8", from_document: "92.8", matchStatus: "match" },
    twelfth: {
      from_resume: "89.33",
      from_document: "89.33",
      matchStatus: "match",
    },
    graduation: {
      from_resume: "6.97",
      from_document: "6.97",
      matchStatus: "match",
    },
    status: "approved",
  },
  {
    name: "XYZ",
    tenth: { from_resume: "91", from_document: "92", matchStatus: "ambiguous" },
    twelfth: {
      from_resume: "8G",
      from_document: "86",
      matchStatus: "ambiguous",
    },
    graduation: {
      from_resume: "8.l",
      from_document: "8.1",
      matchStatus: "ambiguous",
    },
    status: "pending",
  },
  {
    name: "PQR",
    tenth: { from_resume: "95", from_document: "95", matchStatus: "match" },
    twelfth: {
      from_resume: "93.S",
      from_document: "93.5",
      matchStatus: "ambiguous",
    },
    graduation: {
      from_resume: "9.2",
      from_document: "9.15",
      matchStatus: "match",
    },
    status: "approved",
  },
  {
    name: "LMN",
    tenth: { from_resume: "84", from_document: "82", matchStatus: "no match" },
    twelfth: {
      from_resume: "79",
      from_document: "7g",
      matchStatus: "ambiguous",
    },
    graduation: {
      from_resume: "7.S",
      from_document: "7.5",
      matchStatus: "ambiguous",
    },
    status: "pending",
  },
  {
    name: "DEF",
    tenth: { from_resume: "88", from_document: "BB", matchStatus: "no match" },
    twelfth: {
      from_resume: "91",
      from_document: "9I",
      matchStatus: "ambiguous",
    },
    graduation: {
      from_resume: "B.75",
      from_document: "8.75",
      matchStatus: "no match",
    },
    status: "rejected",
  },
  {
    name: "UVW",
    tenth: { from_resume: "7O", from_document: "70", matchStatus: "ambiguous" },
    twelfth: {
      from_resume: "8l",
      from_document: "81",
      matchStatus: "ambiguous",
    },
    graduation: {
      from_resume: "?.8",
      from_document: "7.8",
      matchStatus: "no match",
    },
    status: "rejected",
  },
];
