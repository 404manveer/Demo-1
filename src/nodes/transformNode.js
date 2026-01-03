import { useState } from "react";
import { TemplateNode } from "../components/templateNode";

export const TransformNode = ({ id }) => {
    const [rule, setRule] = useState("Uppercase");
    return (
        <TemplateNode 
            type="Transform" 
            name={rule} 
            setName={setRule} 
            nameLable="Rule" 
            id={id} 
        />
    );
};