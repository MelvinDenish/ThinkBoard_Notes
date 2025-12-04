import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { Link, useNavigate, useParams } from 'react-router';
import api from '../lib/axios';
import { ArrowLeftIcon, LoaderIcon , Trash2Icon } from 'lucide-react';


const NoteDetailPage = () => {
    const [note,setNote] = useState(null);
    const [loading,setLoading] = useState(true);
    const [saving,setSaving] = useState(false);
    const navigate = useNavigate();
    const handleDelete = async() =>
    {
        if(!window.confirm("Are you sure to delete this node ? ")){return;}
        
        try {
            await api.delete(`/notes/${id}`)
            toast.success("Deleted Successfully");
            navigate("/");        
        } 
        catch (error) {
                console.log(error)
                toast.error("Failed to delete");
        }
        
    }
    const {id} = useParams();
    console.log({id});
    useEffect(() => {
        const fetchNote = async ()=>{
            try {
            const note = await api.get(`/notes/${id}`);
            setNote(note.data);
            setLoading(false);
            } catch (error) {
            toast.error("Failed to Fetch Notes")
            }
        }
        fetchNote();
    } , [id])


    //console.log({note});

    const handleSave = async () => {
        if(!note.title || !note.title.trim() || !note.content.trim())
        {
            toast.error("Please add a title or content to update")
            return;
        }
        setSaving(true);
        try {
            await api.put(`/notes/${id}` , note)
            toast.success("Note updated successfully")
            navigate("/");
        } catch (error) {
            console.log("Error saving" , error);
            toast.error("Failed to Update")
        }
        finally{
            setSaving(false);
        }
        
    }

    if(loading)
    {
        return (
            <div className='min-h-screen bg-base-200 flex items-center justify-center'>
                <LoaderIcon className='animate-spin size-10'/>
            </div>
        )
    }
    
    return (
        <div className='min-h-screen bg-primary/10'>
            <div className='container mx-auto px-4 py-8'>
                <div className="max-w-2xl mx-auto">
                <div className='flex flex-row justify-between mb-5'>
                <Link to={"/"} className="btn btn-ghost mb-6 ">
                <ArrowLeftIcon className="size-5"/>
                Back to Notes
                </Link>
                <button className='btn btn-error btn-outline'>
                    <Trash2Icon className='size-4' onClick={handleDelete}/>
                    Delete Me

                </button>
            
                </div>

                <div className='card bg-base-100'>
                    <div className='card-body'>
                        <div className='form-control mb-4'>
                            <label className='label'>
                                <span className='label-text'>Title</span>
                            </label>
                            <input type="text" 
                            placeholder='Title'
                            className='input input-bordered'
                            value={note.title}
                            onChange={e=>{
                                setNote({...note , title:e.target.value})
                            }}
                            />
                        </div>


                        <div className='form-control mb-4'>
                            <label className='label'>
                                <span className='label-text'>Content</span>
                            </label>

                            <textarea value={note.content}
                            className='textarea textarea-bordered h-22'
                            placeholder='write your note here'
                            onChange={e=>{
                                setNote({...note , content:e.target.value})
                            }}
                            >

                            </textarea>

                            <div className='justify-center mt-4'>
                                <button className='btn btn-primary' disabled={saving} onClick={handleSave}>
                                    {saving ? "Saving.." : "Save Changes"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                
            </div>
            </div>
        </div>
    )
}

export default NoteDetailPage;
