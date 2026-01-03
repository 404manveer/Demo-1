import { useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import { cn } from "../utils/cn";

export const TextTemplate = ({ 
    text, 
    setText, 
    id, 
    variables = [], 
    className = "" 
}) => {
    const textAreaRef = useRef(null);

    // Auto-resize logic: runs whenever text changes
    useEffect(() => {
        const textarea = textAreaRef.current;
        if (textarea) {
            textarea.style.height = 'auto';
            textarea.style.height = `${textarea.scrollHeight}px`;
        }
    }, [text]);

    return (
        <section className={cn(
            'w-fit min-w-60 shadow-lg p-4 flex flex-col gap-4 border border-slate-300 rounded-xl bg-white relative', 
            className
        )}>
            <h2 className="text-center font-bold text-slate-700 border-b pb-2 uppercase text-xs tracking-widest">
                Text Node
            </h2>
            
            <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Text Content:</label>
                <textarea 
                    ref={textAreaRef}
                    value={text} 
                    onChange={(e) => setText(e.target.value)} 
                    className="border border-slate-200 px-2 py-1 rounded text-sm resize-none overflow-hidden focus:ring-1 focus:ring-purple-400 outline-none min-h-[40px]" 
                />
            </div>

            {/* Source Handle (Always on the right) */}
            <Handle
                type="source"
                position={Position.Right}
                id={`${id}-output`}
                className="w-3 h-3 bg-purple-600 border-2 border-white"
            />

            {/* Dynamic Target Handles (On the left for variables) */}
            {variables.map((variable, index) => (
                <Handle
                    key={`${id}-${variable}`}
                    type="target"
                    position={Position.Left}
                    id={`${id}-${variable}`}
                    style={{ 
                        top: `${(index + 1) * (100 / (variables.length + 1))}%`,
                        background: '#7c3aed' 
                    }}
                    className="w-3 h-3 border-2 border-white"
                />
            ))}
        </section>
    );
};