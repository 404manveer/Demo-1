import { useState } from "react";
import { TemplateNode } from "../components/templateNode";

export const NoteNode = ({ id }) => {
   const[note,setNote] = useState()

    return(
        <TemplateNode type="Note" name={note} setName={setNote} nameLable="Content" id={id} />
    )
};