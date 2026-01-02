import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar';
import RateLimitedUI from "../components/RateLimitedUI"
import api from "../lib/AxiosApi.js";
import toast from 'react-hot-toast';
import NoteCard from '../components/NoteCard';
import NoteNotFound from '../components/NoteNotFound.jsx';

const Home = () => {
    const [IsRatelimited, setIsRatelimited] = useState(false);
    const [Notes, setNotes] = useState([]);
    const [Loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const res = await api.get("/notes");
                console.log(res.data)
                setNotes(res.data);
                setIsRatelimited(false);

            } catch (error) {
                console.log("Error fetching notes")
                if (error?.response?.status === 429) {
                    setIsRatelimited(true);
                } else {
                    toast.error("An error occurred while fetching notes.");
                }

            } finally {
                setLoading(false);
            }
        }
        fetchNotes();
    }, [])

    return <div className="min-h-screen">
        <Navbar />
        {IsRatelimited && <RateLimitedUI />}
        <div className="max-w-7xl mx-auto p-4 mt-6">
            {Loading && <div className="text-center text-primary py-10">Loading Notes.....</div>}
        </div>
        {Notes.length == 0 && !IsRatelimited && <NoteNotFound />}
        {Notes.length > 0 && !IsRatelimited && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Notes.map((note) => (
                   <NoteCard key={note._id} note={note} setNotes={setNotes}/>
                ))}
            </div>
        )}
    </div>
}

export default Home;