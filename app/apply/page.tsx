"use client";
import { useRef, useState } from "react";
import { useFormik, FormikProps } from "formik";
import * as Yup from "yup";

interface UploadFileProps {
  onFileSelect: (file: File | null) => void;
  filePurpose: string;
  accept: string;
}

interface EducationForm {
  tenth: {
    board: string;
    score: number | null;
  };
  twelfth: {
    board: string;
    score: number | null;
  };
  graduation: {
    board: string;
    score: number | null;
  };
}

interface ApplyFormValues {
  name: string;
  resumeType: "uploadResume" | "fillDigitalResume" | "";
  resumeFile: File | null;
  tenthMarksheet: File | null;
  twelfthMarksheet: File | null;
  graduationMarksheet: File | null;
  education: EducationForm;
}

type Level = "tenth" | "twelfth" | "graduation";

export default function ApplyForm() {
  const formik = useFormik<ApplyFormValues>({
    initialValues: {
      name: "",
      resumeType: "",
      resumeFile: null,
      tenthMarksheet: null,
      twelfthMarksheet: null,
      graduationMarksheet: null,
      education: {
        tenth: {
          board: "",
          score: null,
        },
        twelfth: {
          board: "",
          score: null,
        },
        graduation: {
          board: "",
          score: null,
        },
      },
    },
    // validationSchema: Yup.object({
    //   name: Yup.string().required("Name is required"),
    //   resumeFile: Yup.mixed<File>()
    //     .nullable()
    //     .when("resumeType", {
    //       is: "uploadResume",
    //       then: (schema) => schema.required("Resume is required"),
    //     }),
    // }),
    onSubmit: async (values) => {
      try {
        const formData = createResumeFormData(values);

        const res = await fetch("http://127.0.0.1:5000/apply-form", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          throw new Error("Failed to submit resume");
        }

        const data = await res.json();
        console.log("Submission successful:", data);
      } catch (error) {
        console.error("Submission failed:", error);
      }
    },
  });
  return (
    <div className="flex justify-center">
      <form onSubmit={formik.handleSubmit}>
        <div className="flex flex-col">
          <label htmlFor="name">Enter your name:</label>
          <input
            id="name"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="border border-gray-400 rounded px-2 py-1"
          />
        </div>

        {formik.touched.name && formik.errors.name && (
          <div style={{ color: "red" }}>{formik.errors.name}</div>
        )}

        <h3>Resume section</h3>

        <fieldset className="flex flex-row gap-3 border border-gray-300 rounded p-4">
          <label>
            <input
              type="radio"
              name="resumeType"
              value="uploadResume"
              checked={formik.values.resumeType === "uploadResume"}
              onChange={formik.handleChange}
            />
            Upload resume
          </label>
          <label>
            <input
              type="radio"
              name="resumeType"
              value="fillDigitalResume"
              checked={formik.values.resumeType === "fillDigitalResume"}
              onChange={formik.handleChange}
            />
            Fill digital resume
          </label>
        </fieldset>

        {formik.values.resumeType === "uploadResume" && (
          <div className="border border-gray-400 rounded px-4 py-1 mt-2">
            <UploadFile
              onFileSelect={(file) => formik.setFieldValue("resumeFile", file)}
              filePurpose="resume"
              accept=".pdf, .png, .jpg, .jpeg"
            />
          </div>
        )}
        {formik.values.resumeType === "fillDigitalResume" && (
          <ResumeDigitalForm formik={formik} />
        )}

        <h3>Supporting documents:</h3>
        <div className="border border-gray-400 rounded px-4 py-1 mt-2">
          <UploadFile
            onFileSelect={(file) =>
              formik.setFieldValue("tenthMarksheet", file)
            }
            filePurpose="tenth marksheet"
            accept=".pdf, .png, .jpg, .jpeg"
          />
          {formik.touched.resumeType && formik.errors.resumeType && (
            <div style={{ color: "red" }}>{formik.errors.resumeType}</div>
          )}

          <UploadFile
            onFileSelect={(file) =>
              formik.setFieldValue("twelfthMarksheet", file)
            }
            filePurpose="twelfth marksheet"
            accept=".pdf, .png, .jpg, .jpeg"
          />

          <UploadFile
            onFileSelect={(file) =>
              formik.setFieldValue("graduationMarksheet", file)
            }
            filePurpose="graduation marksheet"
            accept=".pdf, .png, .jpg, .jpeg"
          />
        </div>

        <button
          type="submit"
          className="border border-gray-400 rounded px-4 py-1 mt-2"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

function ResumeDigitalForm({
  formik,
}: {
  formik: FormikProps<ApplyFormValues>;
}) {
  return (
    <div className="border border-gray-400 rounded px-4 py-1 mt-2">
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 p-2">Level</th>
            <th className="border border-gray-300 p-2">Board/ institute</th>
            <th className="border border-gray-300 p-2">Score %</th>
          </tr>
        </thead>
        <tbody>
          <DigitalResumeRow level="tenth" formik={formik} />
          <DigitalResumeRow level="twelfth" formik={formik} />
          <DigitalResumeRow level="graduation" formik={formik} />
        </tbody>
      </table>
    </div>
  );
}

function UploadFile({ onFileSelect, filePurpose, accept }: UploadFileProps) {
  const [fileName, setFileName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setFileName(file?.name ?? null);
    onFileSelect(file);
  };

  const handleUnselect = () => {
    setFileName(null);
    onFileSelect(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="resumeFile">Upload {filePurpose}:</label>
      <input
        ref={inputRef}
        id={filePurpose}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="border border-gray-400 rounded px-2 py-1"
      />
      {fileName && (
        <div className="flex flex-row gap-10">
          <p className="text-sm text-gray-600">Selected: {fileName}</p>
          <button
            type="button"
            className="border border-gray-400 rounded px-4 py-1 mt-2"
            onClick={handleUnselect}
          >
            Unselect {filePurpose}
          </button>
        </div>
      )}
    </div>
  );
}

function DigitalResumeRow({
  level,
  formik,
}: {
  level: Level;
  formik: FormikProps<ApplyFormValues>;
}) {
  return (
    <tr>
      <td className="border border-gray-300 p-2">{level}</td>
      <td className="border border-gray-300 p-2">
        <input
          type="text"
          className="w-full rounded border border-gray-300 px-2 py-1"
          name={`education.${level}.board`}
          value={formik.values.education[level].board}
          onChange={formik.handleChange}
        />
      </td>
      <td className="border border-gray-300 p-2">
        <input
          type="number"
          className="w-full rounded border border-gray-300 px-2 py-1"
          name={`education.${level}.score`}
          value={formik.values.education[level].score ?? ""}
          onChange={formik.handleChange}
        />
      </td>
    </tr>
  );
}

function createResumeFormData(values: ApplyFormValues): FormData {
  const formData = new FormData();

  formData.append(
    "payload",
    JSON.stringify({
      name: values.name,
      resumeType: values.resumeType,
      education: values.education,
    }),
  );

  const files = {
    resumeFile: values.resumeFile,
    tenthMarksheet: values.tenthMarksheet,
    twelfthMarksheet: values.twelfthMarksheet,
    graduationMarksheet: values.graduationMarksheet,
  };

  for (const [key, file] of Object.entries(files)) {
    if (file) {
      formData.append(key, file);
    }
  }

  return formData;
}
