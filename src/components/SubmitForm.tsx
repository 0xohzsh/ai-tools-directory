"use client";

import { useState } from "react";

interface SubmitFormProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

export default function SubmitForm({ isOpen, onClose }: SubmitFormProps) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const url = data.get("url") as string;
    const description = data.get("description") as string;
    const category = data.get("category") as string;

    // Open mailto with pre-filled content
    const subject = encodeURIComponent(`Tool Submission: ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nURL: ${url}\nCategory: ${category}\nDescription: ${description}`
    );
    window.open(`mailto:submit@example.com?subject=${subject}&body=${body}`);
    setSubmitted(true);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Submit a tool
          </h2>
          <button
            onClick={() => {
              onClose();
              setSubmitted(false);
            }}
            className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {submitted ? (
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              Thanks for your submission! We&apos;ll review it shortly.
            </p>
            <button
              onClick={() => {
                onClose();
                setSubmitted(false);
              }}
              className="mt-4 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Tool name
              </label>
              <input
                id="name"
                name="name"
                required
                className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="url" className="block text-sm font-medium text-gray-700">
                URL (GitHub, website, etc.)
              </label>
              <input
                id="url"
                name="url"
                type="url"
                required
                className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">
                Category
              </label>
              <select
                id="category"
                name="category"
                required
                className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
              >
                <option value="">Select...</option>
                <option value="skill">Claude Skill</option>
                <option value="mcp">MCP Server</option>
                <option value="repo">GitHub Repo</option>
                <option value="resource">Resource / Collection</option>
              </select>
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Short description
              </label>
              <textarea
                id="description"
                name="description"
                rows={2}
                required
                className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-gray-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-700"
            >
              Submit
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
