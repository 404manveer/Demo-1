// inputNode.js

import { useState } from 'react';
import { TemplateNode } from '../components/templateNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

 
  return (
    <TemplateNode name={currName} setName={setCurrName} selectType={inputType} setSelectType={setInputType} handleType='source' id={id} type='input' /> 
  );
}
