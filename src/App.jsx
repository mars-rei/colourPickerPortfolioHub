// edited code from https://dndkit.com

import { useState } from 'react';
import { DndContext } from '@dnd-kit/core';
import { Draggable } from './components/Draggable';
import { Canvas } from './components/Canvas';
import { Component as ColourPicker } from './components/ColourPicker';
import { EyeDropper } from './components/EyeDropperColourPicker';

function App() {
  const [draggable1Parent, setDraggable1Parent] = useState(null);
  const [draggable2Parent, setDraggable2Parent] = useState(null);

  function handleDragEnd(event) {
    const { active, over } = event;
    
    if (active.id === "draggable1") {
      setDraggable1Parent(over ? over.id : null);
    } else if (active.id === "draggable2") {
      setDraggable2Parent(over ? over.id : null);
    }
  }

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="flex justify-center overflow-hidden">
        <div className="bg-green-950 p-5 w-100 space-y-5">
          <h1 className="text-white font-bold text-xl">layers</h1>
        </div>

        <Canvas id="canvas">
          <div>
            {draggable1Parent === "canvas" && (
              <Draggable id="draggable1">
                type 1
              </Draggable>
            )}
            
            {draggable2Parent === "canvas" && (
              <Draggable id="draggable2">
                type 2
              </Draggable>
            )}
          </div>
        </Canvas>

        <div className="bg-green-950 p-5 w-100 space-y-5" id="draggableItemContainer">
          <h1 className="text-white font-bold text-xl">draggable items</h1>

          <h3 className="text-white font-bold"> type 1 objects</h3>
          {draggable1Parent !== "canvas" && (
            <Draggable id="draggable1">
              type 1
            </Draggable>
          )}

          <h3 className="text-white font-bold"> type 2 objects</h3>
          {draggable2Parent !== "canvas" && (
            <Draggable id="draggable2">
              type 2
            </Draggable>
          )}

          <h1 className="text-white font-bold text-xl">colour picker</h1>
          <ColourPicker />

          <h1 className="text-white font-bold text-xl">eye dropper</h1>
          <EyeDropper />
        </div>
      </div>
    </DndContext>
  );
}

export default App;