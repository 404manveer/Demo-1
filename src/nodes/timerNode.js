import { useState } from "react";
import { TemplateNode } from "../components/templateNode";

export const TimerNode = ({ id }) => {
    const [seconds, setSeconds] = useState("5");
    return (
        <TemplateNode 
            type="Timer" 
            name={seconds} 
            setName={setSeconds} 
            nameLable="Seconds" 
            id={id} 
        />
    );
};

