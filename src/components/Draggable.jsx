// edited code from https://dndkit.com

import {useDraggable} from '@dnd-kit/core';
import {CSS} from '@dnd-kit/utilities';

function Draggable(props) {
  const {attributes, listeners, setNodeRef, transform} = useDraggable({
    id: props.id,
  });
  
  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <button 
      ref={setNodeRef} 
      style={style} 
      {...listeners} 
      {...attributes}
      className="px-8 py-4 bg-green-700 text-white rounded-lg cursor-grab"
    >
      {props.children}
    </button>
  );
}

export { Draggable };