const Profile = () => {
  let user = "Thomas";
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center bg-gray-200">
      <h1 className="text-4xl font-bold text-slate-800 mb-4">Willkommen</h1>
      <p className="text-slate-600 mb-8 max-w-md">
        Hallo <span className="text-sm">{user}</span>
      </p>
    </div>
  );
};

export default Profile;
