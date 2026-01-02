import {ArrowLeftIcon } from "lucide-react";
import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { useState } from "react";
import toast from "react-hot-toast";
import api from "../lib/AxiosApi.js";

const Createnotes = () => {
    const [title, settitle] = useState("");
    const [content, setcontent] = useState("");
    const [Loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e)=>{
        e.preventDefault();

        if(!title.trim() || !content.trim()){
            toast.error("All fields are required.");
            return;
        }
        setLoading(true);
        try {
            await api.post("/notes",{
                title,
                content
            })
            toast.success("Note created successfully....")
            navigate("/")
        } catch (error) {
            if(error.response.status === 429){
                toast.error("Slow down! Notes created to fast..",{
                    duration:4000,
                })
            }else{
            console.log("Error creatingg notes",error)
            toast.error("failed to create Note....")
            }
            
        }finally{
            setLoading(false)
        }

    };

  return (
    <div className="min-h-screen bg-base-200">
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-2xl mx-auto">
                <Link to={"/"} className="btn btn-ghost mb-6" >
                <ArrowLeftIcon className="size-5" />
                Back to Notes
                </Link>
                <div className="card bg-base-100">
                    <div className="card-body">
                        <h2 className="card-title text-2xl mb-4">Create a New Note</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-control mb-4">
                                <label htmlFor="" className="label">
                                    <span className="label-text">Title</span>
                                </label>
                                <input type="text" className="input input-bordered" placeholder="Note Title" value={title} onChange={(e) => settitle(e.target.value)}  />
                            </div>
                            <div className="form-control mb-4">
                                <label htmlFor="" className="label">
                                    <span className="label-text">Content</span>
                                </label>
                                <textarea className="textarea textarea-bordered h-40" placeholder="Write Note Content....." value={content} onChange={(e) => setcontent(e.target.value)} />
                            </div>
                            <div className="card-actions justify-end">
                                <button type="submit" className="btn btn-primary" disabled={Loading}>
                                    {Loading ? "Creating..." : "Create Note"}
                                </button>
                            </div> 
                        </form>
                    </div>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Createnotes