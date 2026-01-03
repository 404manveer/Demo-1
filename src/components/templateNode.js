import { cn } from "../utils/cn"
import { Handle, Position } from 'reactflow';

export const TemplateNode = ({className="",type='output', data={},selectType="",setSelectType="",name='',setName='',nameLable='Name',handleType='source',id='',position='left', typlelable='Type'})=>{
    return (
        <section className={cn('w-fit min-w-60 shadow p-4 flex flex-col gap-4 border border-black rounded ',className)} >
            <h2 className="  capitalize text-center " >{type}</h2>
            <div className="flex gap-2" >
                <label>{nameLable}:</label>
                <input type='text' value={name} onChange={(e)=>setName(e.target.value)} className=" border px-2 rounded " />
            </div>
            {setSelectType && <div className="space-y-2">
                <label  >{typlelable}:</label>
                <select value={selectType} onChange={(e)=>setSelectType(e.target.value)} >
                    <option value={'Text'} >Text</option>
                    <option value={'Image'} >Image</option>
                </select>
            </div>}
              <Handle
        type={handleType}
        position={position=='left'? Position.Left:Position.Right}
        id={`${id}-value`}
      />
    
        </section>
    )
}