import Note from "../model/Notes.js";
export async function getNotes(req, res){
    try{
        const notes = await Note.find().sort({createdAt:-1});
        res.status(200).json(notes);
    }
    catch(error)
    {
        console.log("Error in getNotes "  , error);
        res.status(500).json("Internal server error");
    }
}
export async function createNotes(req , res){
    try{
        const {title , content} = req.body;
        console.log(title,content);
        const note = new Note({title , content});
        const savedNote = await note.save();
        res.status(201).json(savedNote);
    }
    catch(error)
    {
        console.log("Error in createNotes "  , error);
        res.status(500).json("Internal server error Error in createNotes");
    }
}


export async function updateNotes(req , res){
    try{
        const {title , content} = req.body;
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id , 
            {title,content},
            {new:true});

        if(!updatedNote){
            res.status(404).json({messege:"note not found"});
        }
        res.status(200).json({messege:"updated" , updatedNote});
    }
    catch(error)
    {
        console.log("Error in createNotes "  , error);
        res.status(500).json("Internal server error Error in update");
    }
}

export async function deleteNotes(req , res){
    try{
        const {title,content} = req.body;
        const id = req.params.id;
        const deletedNote = await Note.findByIdAndDelete(id);
        if(!deletedNote){return res.status(404).json({messege:"page not found"})};

        res.status(200).json({messege : "deleted" , deletedNote});
    }
    catch(error)
    {
        console.log("Error in createNotes "  , error);
        res.status(500).json("Internal server error Error in delete");
    }
}

export async function getNoteById(req ,res)
{
    try{
        const id = req.params.id;
        const note = await Note.findById(id);
        if(!note){
            return res.status(404).json({messege:"page not found"});
        }
        res.status(200).json({messege:"Found" , note});
    }
    catch(error)
    {
        res.status(500).json({messege:"error in getNoteById"});
    }
}