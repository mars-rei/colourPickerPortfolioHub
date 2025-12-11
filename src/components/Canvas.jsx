// edited code from https://dndkit.com for Droppable

import {useDroppable} from '@dnd-kit/core';

export function Canvas(props) {
  const {isOver, setNodeRef} = useDroppable({
    id: props.id,
  });

  return (
    <div 
      ref={setNodeRef} 
      className={`flex h-screen w-screen
        ${isOver 
          ? 'bg-green-900 text-white ' 
          : 'bg-green-800 text-white'
        }
      `}
    >
      {props.children}
    </div>
  );
}