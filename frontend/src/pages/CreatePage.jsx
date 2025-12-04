import { ArrowLeftIcon, Axis3DIcon, Icon } from "lucide-react";
import { useState } from "react";
import {Link, Navigate, useNavigate} from "react-router";
import axios from "axios";
import toast from "react-hot-toast";
import api from "../lib/axios";
const CreatePage = () => {
  const [title , setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading , setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!title.trim() || !content.trim())
    {
      toast.error("All fields are required");
      return;
    }
    setLoading(true);   
    try {
      await api.post("notes" ,{title , content});
      toast.success("Note created successfully");
      navigate("/")
    } catch (error) {
      if(error.response.status === 429)
      {
        toast.error(
          "Slow Down Rate Exceeded",
          {
            duration:3000,
            icon:"👨‍🚒"
          }
        )
      }
      else{
      toast.error("Failed To Create Note");}
    }
    finally{
      setLoading(false);
    }

    
  };
  return (
    <div className='min-h-screen bg-base-200'>
      <div className='container mx-auto px-4 py-8'>
        <div className='max-w-2xl mx-auto'>
        <Link to={"/"} className="btn btn-ghost mb-6 ">
        <ArrowLeftIcon className="size-5"/>
        Back to Notes
        </Link>
        <div className="card bg-base-100">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-4">Create new Notes</h2>
            <form onSubmit={handleSubmit}>
              {/*  so this is the thing for the title input*/}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input type="text" className="input input-bordered"
                placeholder="Note Title"
                value={title}
                onChange={e=>setTitle(e.target.value)}
                />
                
              </div>
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Content</span>
                </label>
                <textarea  className="textarea textarea-bordered h-32"
                value={content}
                onChange={(e)=>{setContent(e.target.value)}} 
                placeholder="Write your note here...">  
                </textarea>
                <div className="card-actions justify-end mt-6 ">
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "Creating..." : "Create Note"}</button>
                </div>
              </div>

            </form>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreatePage;
