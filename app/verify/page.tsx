"use client";
import { useState } from "react";
import { data, CandidateData } from "@/dummy_data/resume_data";

type Status = "approved" | "rejected" | "pending";

type OnStatusChange = (candidateName: string, newStatus: Status) => void;

interface CandidateCardProps extends CandidateData {
  onStatusChange: OnStatusChange;
}

type EducationLevel = Exclude<keyof CandidateData, "name" | "status">;

const LEVELS: EducationLevel[] = ["tenth", "twelfth", "graduation"];

export default function AdminPanel() {
  const [candidates, setCandidates] = useState<CandidateData[]>(data);
  const [statusFilter, setStatusFilter] = useState<Status | "All">("All");

  const handleStatusChange = (
    name: string,
    newStatus: CandidateData["status"],
  ) => {
    setCandidates((prev) =>
      prev.map((candidate) =>
        candidate.name === name
          ? { ...candidate, status: newStatus }
          : candidate,
      ),
    );
  };

  const listFilteredByStatus = (status: Status | "All") => {
    if (status === "All") return candidates;
    return candidates.filter((candidate) => candidate.status === status);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div>Candiates and approval status. Click on a card to expand.</div>
      <div>
        <span>Filter by status: </span>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as Status | "All")}
        >
          <option value="All">All</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejeted</option>
          <option value="pending">Pending</option>
        </select>
      </div>
      {listFilteredByStatus(statusFilter).map((candidate) => (
        <CandidateCard
          key={candidate.name}
          {...candidate}
          onStatusChange={handleStatusChange}
        />
      ))}
    </div>
  );
}

function CandidateCard(props: CandidateCardProps) {
  const { name, status, onStatusChange } = props;

  const [expandCard, setExpandCard] = useState<boolean>(false);
  const [tempStatus, setTempStatus] = useState<Status>(status);

  const getMatchStatusCount = (status: "match" | "unmatch" | "ambiguous") => {
    return LEVELS.filter((level) => props[level].matchStatus === status).length;
  };

  return (
    <div
      className="w-175 border border-gray-300 rounded-lg shadow-sm p-4 cursor-pointer bg-white"
      onClick={() => {
        setTempStatus(status);
        setExpandCard((prev) => !prev);
      }}
    >
      <div className="flex flex-row gap-8">
        <span>Name: {name}</span>
        <span>Status: {status}</span>
        <span>Submitted at: </span>
      </div>

      <div className="flex flex-row gap-8">
        <span>Matching fields: {getMatchStatusCount("match")}/3</span>
        <span>Non matching fields: {getMatchStatusCount("unmatch")}/3</span>
        <span>Ambiguous fields: {getMatchStatusCount("ambiguous")}/3</span>
      </div>

      {expandCard && (
        <div>
          <div className="p-6 bg-white">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-300">
                  <th className="text-left font-semibold text-gray-700 px-4 py-2 border border-gray-300">
                    Education level
                  </th>
                  <th className="text-left font-semibold text-gray-700 px-4 py-2 border border-gray-300">
                    Score from resume
                  </th>
                  <th className="text-left font-semibold text-gray-700 px-4 py-2 border border-gray-300">
                    Score extracted from document
                  </th>
                  <th className="text-left font-semibold text-gray-700 px-4 py-2 border border-gray-300">
                    Match status
                  </th>
                </tr>
              </thead>
              <tbody>
                {LEVELS.map((level) => {
                  const levelData = props[level];

                  return (
                    <tr key={level}>
                      <td className="px-4 py-2 border border-gray-300 text-gray-800 capitalize">
                        {level}
                      </td>
                      <td className="px-4 py-2 border border-gray-300 text-gray-800">
                        {levelData.from_resume}
                      </td>
                      <td className="px-4 py-2 border border-gray-300 text-gray-800">
                        {levelData.from_document}
                      </td>
                      <td className="px-4 py-2 border border-gray-300 text-gray-800">
                        {levelData.matchStatus}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <fieldset
            className="flex flex-col items-center gap-3 border border-gray-300 rounded p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <label>
              <input
                type="radio"
                name="approve"
                value="approve"
                checked={tempStatus === "approved"}
                onChange={() => setTempStatus("approved")}
              />
              Approve application
            </label>
            <label>
              <input
                type="radio"
                name="reject"
                value="reject"
                checked={tempStatus === "rejected"}
                onChange={() => setTempStatus("rejected")}
              />
              Reject application
            </label>
            <div className="flex flex-row gap-8">
              <button
                onClick={() => setTempStatus("pending")}
                className="border border-gray-400 rounded px-3 py-1 hover:bg-gray-100"
              >
                Clear status
              </button>
              <button
                onClick={() => onStatusChange(name, tempStatus)}
                className="border border-gray-400 rounded px-3 py-1 hover:bg-gray-100"
              >
                Save status
              </button>
            </div>
          </fieldset>
        </div>
      )}
    </div>
  );
}
