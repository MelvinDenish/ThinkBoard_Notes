import {PenSquareIcon, Trash2Icon, TrashIcon } from 'lucide-react'
import { Link , useNavigate } from "react-router"
import { formatDate } from '../lib/utils'
import api from '../lib/axios';
import toast from 'react-hot-toast';
const NoteCard = ({note , setNotes}) => {
  const handleDelete = async(e , id) =>
  {
     e.preventDefault();
     if(!window.confirm("Are you sure to delete this node ? ")){return;}
     else{
      try {
        await api.delete(`/notes/${id}`)
        setNotes((oldNotes) => (
          oldNotes.filter(note=>(
            note._id !== id
          ))
        ))
        toast.success("Deleted Successfully");
      } catch (error) {
        console.log(error)
        toast.error("Failed to delete");
      }
     }
  };
  return <Link to={`/note/${note._id}`}
   className='card bg-base-100 hover:shadow-lg  transition-all duration-200 border-t-4 border-solid border-[#00FF9D]
   hover:border-2'
   >
      <div className='card-body'>
        <h3 className='card-title text-base-content'>{note.title}</h3>
        <p className='text-base-content/70 line-clamp-3'>{note.content}</p>     
        <div className='card-actions justify-between items-center mt-4'>
            <span className='text-base-content/60 text-xs'>{formatDate(new Date(note.createdAt))}</span>
            <div className='flex items-center gap-1'>
                <PenSquareIcon className='size-4'/>
                <button className='btn btn-ghost btn-xs text-error'>
                    <Trash2Icon className='size-4' onClick={e=>{handleDelete(e , note._id)}}/>
                </button>
            </div>
        </div> 
        </div>
      </Link>
  
}

export default NoteCard
