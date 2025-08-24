import React, { useState } from 'react';

const ControlledComponent = () => {
  const [value, setValue] = useState('');

  const handleChange = (event) => {
    setValue(event.target.value);
  };

  return (
    <form>
      <label>
        Ім'я:
        <input type="text" value={value} onChange={handleChange} />
      </label>
    </form>
  );
};

export default ControlledComponent;