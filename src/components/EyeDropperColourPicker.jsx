// edited from https://www.react-beautiful-color.dev/docs/components/eye-dropper

import { ColorPicker, useColorState } from 'react-beautiful-color';
import { Pipette } from 'lucide-react';

export function EyeDropper() {
  const [{ colorInput, colorState }, setColor] = useColorState({ 
    type: 'hex', 
    value: '#ffffff' 
  });
  return (
    <div className="flex items-center gap-4">
      <ColorPicker color={colorInput} onChange={setColor} className="w-fit bg-green-700 h-fit shadow-none rounded-lg">
        <ColorPicker.EyeDropper>
          <Pipette size={20} />
        </ColorPicker.EyeDropper>
      </ColorPicker>

      <div 
        className="w-16 h-16 rounded-lg"
        style={{ backgroundColor: colorState.hex }}
      />
    </div>
  );
}