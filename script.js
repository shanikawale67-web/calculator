body {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  background: white;
  font-family: Arial, sans-serif;
}

.calculator {
  width: 280px;
  padding: 20px;
  background: black;
  border-radius: 15px;
}

#display {
  background:lightyellow;
  font-size: 28px;
  text-align: right;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 8px;
  overflow-x: auto;
  white-space: nowrap;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr); 
  gap: 10px;
}

button {
  padding: 18px 0;
  font-size: 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: white;
}

button:hover    { opacity: 0.8; }
.wide           { grid-column: span 2; }  
.operator       { background: gray; color: white; }
.equal          { background: skyblue; color: white; }
          
