import Button from "./components/ui/Button";

const styleBox =
  "p-8 bg-slate-50 border border-slate-200 rounded-2xl shadow-sm text-center";
//❌ 📱 💙
const App = () => {
  return (
    <div className="flex flex-col">
      <h1>Meine Komponenten</h1>

      <div className={styleBox}>
        <h2>Counter: 📱</h2>
        <Button />
      </div>
      <div className={styleBox}>
        <h2>Fehler ❌</h2>
        <Button text="Fehler" bgAction="red" textColor="white" />
      </div>
      <div className={styleBox}>
        <h2>my Likes 💙 </h2>
        <Button text="Likes" bgAction="blue" textColor="white" />
      </div>
    </div>
  );
};

export default App;
