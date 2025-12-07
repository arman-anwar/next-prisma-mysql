import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <div className="p-4 my-2 rounded-md borber-b leading-8 ">
        <h1 className="text-4xl font-bold mb-4"> Welcome to Tech Styles </h1>
        <p className="text-lg text-slate-700">
          This is a simple Next.js application using Appwrite as the backend.
          You can add, view, and manage your tech styles here.
        </p>
        <div className="flex  gap-4 mt-4 justify-end">
          <Link
            href="/edit"
            className="bg-slate-200 px-4 py-2 rounded-md  uppercase  text-sm font-bold tracking-widest  "
          >
            Edit
          </Link>
          <button className="bg-red-500 text-white px-4 py-2 rounded-md   uppercase text-sm font-bold tracking-widest ">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
