import { use, useState } from "react";

const Notes = () => {
  const [heading, setHeading] = useState("")
  const [description, setDescription] = useState("")
  const [notes, setNotes] = useState([])
  const [editIndex, setEditIndex] = useState(null)

  const addOrUpdateNotes = () => {
    if (editIndex !== null) {
      const updatedNotes = [...notes]
      updatedNotes[editIndex] = { heading, description }
      setNotes(updatedNotes)
      setEditIndex(null)
    } else {
      setNotes([...notes, { heading, description }])
    }
  }

  const editNotes = (idx) => {
    setHeading(notes[idx].heading)
    setDescription(notes[idx].description)
    setEditIndex(idx)
  }

  const deleteNotes = (idx) => {
    const deletedNotes = [...notes]
    deletedNotes.splice(idx, 1)
    setNotes(deletedNotes)
  }

  const submitHandler = (e) => {
    e.preventDefault()
    setHeading("")
    setDescription("")
  }

  return (
    <div className="w-2/3 mx-auto mt-10 bg-white shadow-md rounded-xl p-6">
      <h2 className="text-xl font-semibold mb-4">Make Notes</h2>

      <form className="flex flex-col gap-4" onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Enter Note Heading"
          value={heading}
          className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-black"
          onChange={(e) => setHeading(e.target.value)}
        />

        <textarea
          placeholder="Enter Note Description"
          value={description}
          className="border border-gray-300 rounded-lg p-2 h-32 resize-none focus:outline-none focus:border-black"
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <button
          type="submit"
          className="bg-black text-white py-2 rounded-lg hover:opacity-80 hover:cursor-pointer"
          onClick={addOrUpdateNotes}
        >
          {editIndex !== null ? "Update Note" : "Add Note"}
        </button>
      </form>

      <div className="flex flex-col">
        <h2 className="text-xl font-semibold mb-4 mt-5">Notes:</h2>

        {notes.map((elem, idx) => (
          <div key={idx} className="mb-3 flex justify-between">
            <div className="flex w-1/2">
              <p>{`${idx + 1}.`}</p>
              <p className="font-semibold mx-2">{`${elem.heading}:`}</p>
              <p className="text-gray-600 wrap-break-words">
                {elem.description}
              </p>
            </div>

            <div className="flex">
              <button
                className="bg-blue-500 text-white font-semibold px-2 rounded-xl cursor-pointer"
                onClick={() => editNotes(idx)}
              >
                Edit
              </button>
              <button
                className="mx-2 bg-red-500 text-white font-semibold px-2 rounded-xl cursor-pointer"
                onClick={() => deleteNotes(idx)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notes;
