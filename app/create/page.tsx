export default function CreatePage() {
  return (
    <div>
      <h2 className="text-2xl font-bold my-8">Create a New Tech Style</h2>

      <form className=" flex gap-3 flex-col">
        <input
          className="py-1 px-4 border rounded-md"
          type="text"
          name="term"
          placeholder="term"
        />

        <textarea
          className="py-1 px-4 border rounded-md resize-none"
          name="interpretation"
          placeholder="interpretation"
          rows={4}
        ></textarea>

        <button
          className="bg-black  text-white px-4 py-2 rounded-md    cursor-pointer   "
          type="submit"
        >
          Create
        </button>
      </form>
    </div>
  );
}
