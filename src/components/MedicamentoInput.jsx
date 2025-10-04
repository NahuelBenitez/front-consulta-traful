// src/components/MedicamentoInput.jsx
import { TextField } from '@mui/material';

function MedicamentoInput({ value, onChange }) {
  return (
    <TextField
      fullWidth
      size="small"
      placeholder="Ingrese el medicamento"
      variant="outlined"
      value={value}
      onChange={onChange}
    />
  );
}

export default MedicamentoInput;
