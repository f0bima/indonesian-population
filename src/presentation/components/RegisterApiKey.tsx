import Button from "./Button";

const RegisterApiKey = () => {
  return (
    <div className="w-full border-b py-4 border-gray-200 space-y-2">
      <h2 className="">Register BPS API Key</h2>
      <p className="text-black/80">
        Register your API key here to use the BPS API, configure it in the
        project.
      </p>
      <Button
        className="bg-green-400  hover:bg-green-700 w-full hover:text-white"
        onClick={() => {
          window.open("https://webapi.bps.go.id/developer/", "_blank");
        }}
      >
        Register API Key
      </Button>
    </div>
  );
};

export default RegisterApiKey;
