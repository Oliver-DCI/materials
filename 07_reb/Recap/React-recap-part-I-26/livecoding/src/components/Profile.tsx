/* 
scientist={{
            name: " Car Friedrich Gauß",
            src: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Carl_Friedrich_Gauss.jpg",
          }}
*/

type Scientist = {
  name: string;
  imgUrl: string;
};
type ProfileProps = {
  scientist: Scientist;
};

const Profile = ({ scientist }: ProfileProps) => {
  return (
    <div className="bg-blue-400 p-4 rounded-xl">
      <img
        src={scientist.imgUrl}
        alt={scientist.name}
        className="w-24 object-cover  border-4 border-white "
      />
      <p>{scientist.name}</p>
    </div>
  );
};

export default Profile;
