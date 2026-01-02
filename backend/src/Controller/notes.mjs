import Note from "../Models/Note.mjs";

export const getAllNotes = async (req,res)=>{
    try {
        const notes = await Note.find().lean().sort({createdAt:-1});
        res.status(200).json(notes)
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Internal Server error..."})
    }
}

export const createNote = async (req,res)=>{
    try {
        const {title,content} = req.body
        const newNote =  new Note({title,content});
        
        await newNote.save()
        res.status(201).json({message:"Note created sucessfully..."})
    } catch (error) {
        console.log(error)
        res.json({message:"Internal server error..."})
    }
}
export const deleteNotes = async (req,res)=>{
   try {
    const notes = await Note.findByIdAndDelete(req.params.id)
    if(!notes) return res.status(404).json({message:"Note not found..."})

    res.status(200).json({message:"Note deleted successfully....."})
    
   } catch (error) {
    res.status(500).json({message:"Internal server error..."})
    console.log("deletes:error",error)
   }
}
export const updateNotes = async (req,res)=>{
    try {
        const { title, content } = req.body
        const notes = await Note.findByIdAndUpdate(req.params.id,
        {title,content},{new:true,runValidators:true})
        if(!notes) return res.status(404).json({message:"Note not found..."})

        res.status(201).json({message:"Notes updated successfully..."})
    } catch (error) {
        res.status(500).json({message:"Internal server error..."})
        console.log("updates:error",error)
        
    }
}

export const fetchNotes = async (req,res)=>{
    try {
        const notes = await Note.findById(req.params.id)
        if(!notes) return res.status(404).json({message:"Note not found..."})

        res.status(200).json(notes)
    } catch (error) {
        res.status(500).json({message:"Internal server error..."})
        console.log("fetchNotes:error",error)
        
    }
}

