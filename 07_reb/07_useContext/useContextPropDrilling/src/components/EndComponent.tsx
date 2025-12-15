type Prop = {
    greet: string
}

function EndComponent({greet}: Prop) {
    return (
        <>
            <p>Trage <b>{greet}</b> in die DB ein!</p>
        </>
    );
}

export default EndComponent;