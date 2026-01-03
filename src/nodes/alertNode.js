import { useState } from "react";
import { TemplateNode } from "../components/templateNode";

export const AlertNode = ({ id }) => {
    const [alert,setAlert] = useState()
    return(
        <TemplateNode type="Alert" name={alert} setName={setAlert} nameLable="Content" id={id} />
    )
};