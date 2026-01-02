import React from 'react'
import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeftIcon, Trash2Icon } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../lib/AxiosApi.js';

const Notedetail = () => {
    const [Note, setNote] = useState([null])
    const [Loading, setLoading] = useState(false);
    const [Save, setSave] = useState(false);

    const Navigate = useNavigate();

    const { id } = useParams();

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const res = await api.get(`/notes/${id}`);
                setNote(res.data);
            } catch (error) {
                console.log("Error ", error)
                toast.error("failed to fetch Note...")
            } finally {
                setLoading(false)
            }
        }
        fetchNotes();
    }, [id]);


    const handledelete = async () => { 
        try {
            if(!window.confirm("Are you sure you want to delete it....")) return;
        await api.delete(`/notes${id}`);
        toast.success("Note deleted successfully...")
        Navigate("/")
        } catch (error) {
            console.log("Error handledelte",error);
            toast.error("failed to delete the note...")
        }
    };

    const handlesave = async() => { 
        if(!Note.title.trim() || !Note.content.trim() ){
            toast.error("Please fill all the required contents....")
            return;
        }
        setSave(true);
        try {
            await api.put(`/notes/${id}`,Note);
            toast.success("Note updated successfully....")
            Navigate("/")
        } catch (error) {
            console.log("Error updating the database..",error);
            toast.error("Failed to save the Note")
        }finally{
            setSave(false)
        }
    };


    if (Loading) {
        return (
            <div className="min-h-screen bg-base-200 flex items-center justify-center">
                <LoaderIcon className="animate-spin size-10" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-base-200">
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-2xl mx-auto">

                    <div className="flex items-center justify-between mb-6">
                        <Link to={"/"} className="btn btn-ghost">
                            <ArrowLeftIcon className="h-5 w-5" />
                            back to Notes
                        </Link>
                        <button onClick={handledelete} className="btn btn-error btn-outline">
                            <Trash2Icon className="h-5 w-5" />
                            Delete Notes
                        </button>
                    </div>
                    <div className="card bg-base-100">
                        <div className="card-body">
                            <div className="form-control mb-4">
                                <label htmlFor="" className="label-text">
                                    <span className="label-text">Title</span>
                                </label>
                                <input type="text" className="input input-bordered" value={Note.title}
                                    onChange={(e) => setNote({ ...Note, title: e.target.value })} />
                            </div>
                            <div className="form-control mb-4">
                                <label htmlFor="" className="label">
                                    <span className="label-text">Content</span>
                                </label>
                                <textarea className="textarea textarea-bordered h-40" placeholder="Write Note Content....." value={Note.content} onChange={(e) => setNote({ ...Note, content: e.target.value })} />
                            </div>
                            <div className="card-actions justify-end">
                                <button type="submit" className="btn btn-primary" disabled={Save} onClick={handlesave}>
                                    {Save ? "Saving..." : "Save Note"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Notedetail