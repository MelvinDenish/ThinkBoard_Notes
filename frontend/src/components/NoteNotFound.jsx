import { NotebookIcon } from "lucide-react";
import { Link } from "react-router-dom";

const NoteNotFound = () => {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="flex flex-col items-center gap-6 text-center bg-base-100 p-10 rounded-2xl shadow-lg border border-base-300 max-w-md w-full">
        
        {/* Icon */}
        <div className="bg-primary/15 rounded-full p-6 flex items-center justify-center">
          <NotebookIcon className="size-12 text-primary" />
        </div>

        {/* Title */}
        <h3 className="text-2xl font-semibold text-base-content">
          No notes yet
        </h3>

        {/* Subtitle */}
        <p className="text-base-content/70 text-sm leading-relaxed">
          You haven't created any notes yet.  
          Start writing your first note and keep your ideas organized.
        </p>

        {/* CTA */}
        <Link
          to="/create"
          className="btn btn-primary btn-wide shadow-md hover:shadow-xl transition-all"
        >
          Create your first note
        </Link>
      </div>
    </div>
  );
};

export default NoteNotFound;
