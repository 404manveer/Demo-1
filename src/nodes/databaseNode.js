import { useState } from "react";
import { TemplateNode } from "../components/templateNode";

export const DatabaseNode = ({ id }) => {
    const [table, setTable] = useState("users");
    return (
        <TemplateNode 
            type="Database" 
            name={table} 
            setName={setTable} 
            nameLable="Table Name" 
            id={id} 
            position="right" // Output on the right
        />
    );
};

