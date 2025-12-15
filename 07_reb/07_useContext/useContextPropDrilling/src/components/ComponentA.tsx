type Prop = {
  greet: string;
};

const styleData: React.CSSProperties = {
    backgroundColor: 'gray',
    padding: '10px',
    borderRadius: '15px'
}

function ComponentA({ greet }: Prop) {
  return (
    <>
      <div style={styleData}>
        <h3>ComponentA</h3>
        <p>{greet}</p>
      </div>
    </>
  );
}

export default ComponentA;
