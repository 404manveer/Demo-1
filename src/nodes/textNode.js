import { useState, useEffect } from 'react';
import { useUpdateNodeInternals } from 'reactflow';
import { TextTemplate } from '../components/textTemplateNode';


export const TextNode = ({ id, data }) => {
    const [currText, setCurrText] = useState(data?.text || '{{input}}');
    const [vars, setVars] = useState([]);
    const updateNodeInternals = useUpdateNodeInternals();

    useEffect(() => {
    
        const regex = /{{\s*([a-zA-Z_$]*)\s*}}/g;
        // [0[]1[]]
        const matches = [...currText.matchAll(regex)];
        const uniqueVars = [...new Set(matches.map(m => m[1]))];
        
        setVars(uniqueVars);
        
        // This line is CRITICAL: it forces React Flow to re-calculate handle positions
        updateNodeInternals(id);
    }, [currText, id, updateNodeInternals]);

    return (
      <>
        <TextTemplate 
            id={id}
            text={currText}
            setText={setCurrText}
            variables={vars}
            />
            </>
    );
};