// outputNode.js

import { useState } from 'react';
import { TemplateNode } from '../components/templateNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');
  return (
    <TemplateNode
      name={currName}
      setName={setCurrName}
      selectType={outputType}
      setSelectType={setOutputType}
      id={id} position='right'
       />
  );
}
